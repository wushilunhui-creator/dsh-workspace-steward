/**
 * Host half of Workspace steward.
 *
 * The browser page uses DSH's own Workspace Controller Remote for every
 * registration change. It only needs this Host route for one thing the native
 * desktop directory picker does not expose: creating one new child directory
 * before registering it as a Workspace.
 */
import { mkdir, realpath, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'

export const name = 'workspace-steward'
export const inject = ['webServer']

const ROUTE_BASE = '/api/workspace-steward'
const MAX_BODY_BYTES = 16 * 1024

function sendJson(res, status, value) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(value))
}

function methodNotAllowed(res, allow) {
  res.setHeader('allow', allow)
  sendJson(res, 405, { ok: false, error: { code: 'method-not-allowed', message: `Use ${allow}.` } })
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) {
      const error = new Error('The request body is too large.')
      error.status = 413
      throw error
    }
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    const error = new Error('The request body must be valid JSON.')
    error.status = 400
    throw error
  }
}

function isOwner(peer) {
  return peer?.principal?.kind === 'owner'
}

function isWindowsReservedName(name) {
  if (/[<>:"|?*]/.test(name) || /[ .]$/.test(name)) return true
  const stem = name.split('.', 1)[0].toUpperCase()
  return /^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/.test(stem)
}

/**
 * Create one direct child directory of an existing, absolute parent directory.
 * An existing directory with that name is accepted; an existing non-directory
 * is refused. This never creates parents recursively and never touches files.
 */
export async function createChildDirectory(parentInput, nameInput) {
  if (typeof parentInput !== 'string' || parentInput.trim() === '') {
    const error = new Error('Choose or enter a location first.')
    error.code = 'invalid-parent'
    throw error
  }
  if (typeof nameInput !== 'string' || nameInput.trim() === '') {
    const error = new Error('Enter a folder name.')
    error.code = 'invalid-name'
    throw error
  }
  const parentText = parentInput.trim()
  const name = nameInput.trim()
  if (name === '.' || name === '..' || /[\\/]/.test(name) || /[\u0000-\u001f\u007f]/.test(name)) {
    const error = new Error('The folder name must be a single name without / or \\.')
    error.code = 'invalid-name'
    throw error
  }
  if (process.platform === 'win32' && isWindowsReservedName(name)) {
    const error = new Error('The folder name uses characters or a reserved name Windows does not allow.')
    error.code = 'invalid-name'
    throw error
  }
  if (!path.isAbsolute(parentText)) {
    const error = new Error('The location must be an absolute path.')
    error.code = 'invalid-parent'
    throw error
  }
  let parent
  try {
    parent = await realpath(parentText)
  } catch {
    const error = new Error('The location does not exist or cannot be read.')
    error.code = 'parent-not-found'
    throw error
  }
  const parentInfo = await stat(parent)
  if (!parentInfo.isDirectory()) {
    const error = new Error('The location is not a directory.')
    error.code = 'invalid-parent'
    throw error
  }
  if (path.basename(name) !== name) {
    const error = new Error('The folder name must be a single name.')
    error.code = 'invalid-name'
    throw error
  }
  const child = path.join(parent, name)
  if (path.dirname(child) !== parent) {
    const error = new Error('The folder name escapes the selected location.')
    error.code = 'invalid-name'
    throw error
  }
  try {
    await mkdir(child)
    return { path: child, created: true }
  } catch (error) {
    if (error?.code !== 'EEXIST') throw error
  }
  try {
    const info = await stat(child)
    if (info.isDirectory()) return { path: child, created: false }
  } catch {
    // Fall through to the explicit conflict error below.
  }
  const error = new Error('A non-directory item already exists with that name.')
  error.code = 'exists-not-directory'
  throw error
}

export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: `${ROUTE_BASE}/info`,
    auth: 'required',
    handler: async (req, res, peer) => {
      if (!isOwner(peer)) {
        sendJson(res, 403, { ok: false, error: { code: 'forbidden', message: 'Owner access is required.' } })
        return
      }
      if (req.method !== 'GET') {
        methodNotAllowed(res, 'GET')
        return
      }
      let presets = []
      try {
        const registry = ctx.get('agentPresets')
        if (registry !== undefined) {
          const roster = await registry.remoteExportList()
          if (Array.isArray(roster?.presets)) presets = roster.presets
        }
      } catch {
        // The preset roster is optional; keep the folder-management paths usable without it.
      }
      sendJson(res, 200, { ok: true, home: homedir(), presets })
    },
  }), 'workspace-steward: GET info')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: `${ROUTE_BASE}/create-directory`,
    auth: 'required',
    handler: async (req, res, peer) => {
      if (!isOwner(peer)) {
        sendJson(res, 403, { ok: false, error: { code: 'forbidden', message: 'Owner access is required.' } })
        return
      }
      if (req.method !== 'POST') {
        methodNotAllowed(res, 'POST')
        return
      }
      const essence = String(req.headers['content-type']).split(';', 1)[0]?.trim().toLowerCase()
      if (essence !== 'application/json') {
        sendJson(res, 415, { ok: false, error: { code: 'unsupported-media-type', message: 'Content-Type must be application/json.' } })
        return
      }
      let body
      try {
        body = await readJson(req)
      } catch (error) {
        sendJson(res, error.status || 400, { ok: false, error: { code: 'bad-request', message: error.message } })
        return
      }
      try {
        const result = await createChildDirectory(body?.parent, body?.name)
        sendJson(res, 200, { ok: true, ...result })
      } catch (error) {
        const status = error.code === 'invalid-parent' || error.code === 'invalid-name' ? 400
          : error.code === 'parent-not-found' ? 404
            : error.code === 'exists-not-directory' ? 409 : 500
        const code = typeof error.code === 'string' && error.code !== 'ENOENT' && error.code !== 'EACCES' && error.code !== 'EPERM'
          ? error.code : 'create-failed'
        sendJson(res, status, {
          ok: false,
          error: { code, message: error instanceof Error ? error.message : String(error) },
        })
      }
    },
  }), 'workspace-steward: POST create-directory')
}
