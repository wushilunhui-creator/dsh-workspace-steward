window.__ModuleLoader__.load({
  id: 'dsh-workspace-steward',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useMemo, useRef, useState, useSyncExternalStore } = React

    const NS = 'workspaceSteward'
    const PANEL_ID = 'workspace-steward'
    const PARENT_KEY = 'dsh.workspace-steward.parent'
    const PRESET_KEY = 'dsh.workspace-steward.agent-preset'
    const PARENT_INPUT_ID = 'dsh-ws-new-parent'
    const NAME_INPUT_ID = 'dsh-ws-new-name'
    const SEARCH_INPUT_ID = 'dsh-ws-search'

    const zh = {
      panel: '工作区管家',
      title: '工作区管家',
      subtitle: '集中辨别、整理和管理工作区。这里只改工作区登记，不移动你的文件。',
      'stats.label': '工作区概览',
      'stat.total': '工作区',
      'stat.totalHint': '按侧栏顺序显示',
      'stat.duplicate': '同名工作区',
      'stat.duplicateHint': '涉及 {groups} 组',
      'stat.empty': '暂无会话',
      'stat.emptyHint': '没有会话记录',
      'newSession.title': '开始新会话',
      'newSession.subtitle': '先选一个工作区；新会话的聊天和文件都会归到这里。',
      'newSession.listLabel': '选择已有工作区',
      'newSession.noWorkspaces': '还没有工作区。先新建一个文件夹，或在下方添加已有文件夹。',
      'newSession.noMatches': '没有匹配的工作区。',
      'newSession.useWorkspace': '在“{name}”中开始新会话',
      'newSession.createFolder': '新建工作区…',
      'newSession.manage': '管理工作区',
      'newSession.createTitle': '新建工作区并开始',
      'newSession.createSubtitle': '选一个保存位置和文件夹名；建好后会直接开始新会话。',
      'newSession.createAndStart': '创建并开始',
      'newSession.back': '返回选择',
      'newSession.mode': '模式',
      'newSession.modeLabel': '选择新会话模式',
      'preset.standard.name': '标准模式',
      'preset.standard.description': '处理代码、文件和资料，适合大多数任务。',
      'preset.chat.name': '聊天模式',
      'preset.chat.description': '接近 DeepSeek 网页端的对话体验，不读写文件或运行命令。',
      'preset.ptc.name': 'PTC 模式',
      'preset.ptc.description': '包含标准模式的能力，适合批量调用工具并整理结果。',
      'preset.minimal.name': '极简模式',
      'preset.minimal.description': '使用终端和图片读取，适合测试与比较基础表现。',
      'preset.cordis.name': '创造模式',
      'preset.cordis.description': '通过对话定制 DSH：编写插件，组合工具和提示词。',
      'hint.duplicates': '发现 {groups} 组同名工作区。可以切到“同名”筛选，再改成容易辨认的名字。',
      'hint.viewDuplicates': '只看同名',
      'create.title': '新建工作区',
      'create.subtitle': '输入一个文件夹名称，一步完成建目录和登记。',
      'field.location': '保存位置',
      'field.locationPlaceholder': '例如 D:\\Projects',
      'field.folderName': '文件夹名称',
      'field.folderNamePlaceholder': '例如 项目资料',
      'action.chooseLocation': '选择位置',
      'action.create': '创建并添加',
      'action.creating': '正在创建…',
      'action.addExisting': '添加已有文件夹…',
      'action.adding': '正在添加…',
      'create.helper': '父文件夹必须已存在。若同名文件夹已经存在，会直接把它添加为工作区。',
      'error.needLocation': '请填写或选择保存位置。',
      'error.needName': '请填写文件夹名称。',
      'error.badName': '名称不能包含 / 或 \\，不能是 . 或 ..，也不能使用系统保留字符。',
      'error.create': '创建失败：{message}',
      'error.addExisting': '添加已有文件夹失败：{message}',
      'error.pickLocation': '打开位置选择器失败：{message}',
      'error.parentNotFound': '保存位置不存在或无法读取，请重新选择。',
      'error.invalidLocation': '保存位置无效，请重新选择。',
      'error.existsNotDirectory': '这里已经有一个同名的非文件夹项目。',
      'error.forbidden': '当前连接没有权限执行此操作。',
      'error.network': '无法连接本地 DSH 服务，请稍后重试。',
      'filter.label': '工作区筛选',
      'filter.all': '全部',
      'filter.duplicate': '同名',
      'filter.empty': '暂无会话',
      'toolbar.searchPlaceholder': '搜索名称或路径',
      'toolbar.searchLabel': '搜索工作区',
      'action.clearSearch': '清除搜索',
      'toolbar.showing': '显示 {shown} / {total}',
      'list.heading': '工作区列表',
      'list.orderHint': '列表顺序就是侧栏顺序',
      'list.loading': '正在读取工作区…',
      'list.loadError': '无法读取工作区：{message}',
      'list.emptyNone': '还没有工作区',
      'list.emptyNoneHint': '在上方填写位置和名称，创建第一个工作区。',
      'list.emptyFiltered': '没有符合条件的工作区',
      'list.emptyFilteredHint': '换个关键词，或清除筛选再试。',
      'badge.sessions': '{count} 个会话',
      'badge.noSessions': '暂无会话',
      'badge.duplicate': '同名 · {count} 个',
      'badge.untitled': '未命名工作区',
      'action.open': '打开',
      'action.rename': '重命名',
      'action.save': '保存',
      'action.cancel': '取消',
      'action.remove': '移除',
      'action.up': '上移',
      'action.down': '下移',
      'action.dismiss': '关闭提示',
      'rename.label': '工作区名称',
      'rename.errorEmpty': '名称不能为空。',
      'rename.errorDuplicate': '已有同名工作区，请换一个名称。',
      'rename.errorFailed': '重命名失败：{message}',
      'remove.title': '移除这个工作区？',
      'remove.named': '即将移除“{name}”。',
      'remove.body': '只会移除工作区登记。文件夹内容与历史会话都会保留，之后可以重新添加这个文件夹。',
      'remove.working': '正在移除…',
      'remove.errorFailed': '移除失败：{message}',
      'notice.created': '已新增工作区“{name}”',
      'notice.already': '该文件夹已经是工作区“{name}”',
      'notice.renamed': '已重命名为“{name}”',
      'notice.removed': '已移除工作区“{name}”，文件和历史会话都没有改动',
      'notice.reordered': '已调整工作区顺序',
      'error.reorder': '调整顺序失败：{message}',
      'error.open': '打开工作区失败：{message}',
      'reorder.locked': '清除搜索和筛选后可调整顺序',
    }

    const en = {
      panel: 'Workspace steward',
      title: 'Workspace steward',
      subtitle: 'Identify, tidy, and manage workspaces in one place. Only workspace registrations change here; your files stay put.',
      'stats.label': 'Workspace overview',
      'stat.total': 'Workspaces',
      'stat.totalHint': 'In sidebar order',
      'stat.duplicate': 'Same-name workspaces',
      'stat.duplicateHint': 'Across {groups} groups',
      'stat.empty': 'No sessions',
      'stat.emptyHint': 'No session history yet',
      'newSession.title': 'Start a new session',
      'newSession.subtitle': 'Choose a workspace first. The new session and its files belong here.',
      'newSession.listLabel': 'Choose an existing workspace',
      'newSession.noWorkspaces': 'No workspaces yet. Create a folder below, or add an existing folder.',
      'newSession.noMatches': 'No matching workspaces.',
      'newSession.useWorkspace': 'Start a new session in “{name}”',
      'newSession.createFolder': 'New workspace…',
      'newSession.manage': 'Manage workspaces',
      'newSession.createTitle': 'Create a workspace and start',
      'newSession.createSubtitle': 'Choose a location and folder name. The new session starts here right away.',
      'newSession.createAndStart': 'Create and start',
      'newSession.back': 'Back to choices',
      'newSession.mode': 'Mode',
      'newSession.modeLabel': 'Choose the new session mode',
      'preset.standard.name': 'Standard mode',
      'preset.standard.description': 'Work with code, files, and information. Suitable for most tasks.',
      'preset.chat.name': 'Chat mode',
      'preset.chat.description': 'A conversation close to DeepSeek Chat on the web. Does not read or change files or run commands.',
      'preset.ptc.name': 'PTC mode',
      'preset.ptc.description': 'Includes all Standard mode capabilities, suited to batch tool calls and working through their results.',
      'preset.minimal.name': 'Minimal mode',
      'preset.minimal.description': 'Uses a terminal and image reading, useful for testing and comparing basic performance.',
      'preset.cordis.name': 'Creator mode',
      'preset.cordis.description': 'Customize DSH through conversation by writing plugins or combining tools and prompts.',
      'hint.duplicates': '{groups} duplicate-name groups found. Filter by “Same name” and rename them for easier recognition.',
      'hint.viewDuplicates': 'Show same-name only',
      'create.title': 'New workspace',
      'create.subtitle': 'Name a folder to create it and register it in one step.',
      'field.location': 'Location',
      'field.locationPlaceholder': 'e.g. D:\\Projects',
      'field.folderName': 'Folder name',
      'field.folderNamePlaceholder': 'e.g. Project files',
      'action.chooseLocation': 'Choose',
      'action.create': 'Create and add',
      'action.creating': 'Creating…',
      'action.addExisting': 'Add existing folder…',
      'action.adding': 'Adding…',
      'create.helper': 'The parent folder must exist. If a folder with this name is already there, it is added as a workspace instead.',
      'error.needLocation': 'Choose or enter a location first.',
      'error.needName': 'Enter a folder name.',
      'error.badName': 'The name cannot contain / or \\, be . or .., or use reserved system characters.',
      'error.create': 'Could not create: {message}',
      'error.addExisting': 'Could not add the existing folder: {message}',
      'error.pickLocation': 'Could not open the location picker: {message}',
      'error.parentNotFound': 'The location does not exist or cannot be read. Choose it again.',
      'error.invalidLocation': 'That location is invalid. Choose it again.',
      'error.existsNotDirectory': 'A non-folder item already exists with that name.',
      'error.forbidden': 'This connection is not allowed to do that.',
      'error.network': 'Could not reach the local DSH service. Try again.',
      'filter.label': 'Filter workspaces',
      'filter.all': 'All',
      'filter.duplicate': 'Same name',
      'filter.empty': 'No sessions',
      'toolbar.searchPlaceholder': 'Search name or path',
      'toolbar.searchLabel': 'Search workspaces',
      'action.clearSearch': 'Clear search',
      'toolbar.showing': 'Showing {shown} of {total}',
      'list.heading': 'Workspaces',
      'list.orderHint': 'This order matches the sidebar',
      'list.loading': 'Loading workspaces…',
      'list.loadError': 'Could not load workspaces: {message}',
      'list.emptyNone': 'No workspaces yet',
      'list.emptyNoneHint': 'Enter a location and name above to create your first one.',
      'list.emptyFiltered': 'No matching workspaces',
      'list.emptyFilteredHint': 'Try another search or clear the filters.',
      'badge.sessions': '{count} sessions',
      'badge.noSessions': 'No sessions',
      'badge.duplicate': 'Same name · {count}',
      'badge.untitled': 'Untitled workspace',
      'action.open': 'Open',
      'action.rename': 'Rename',
      'action.save': 'Save',
      'action.cancel': 'Cancel',
      'action.remove': 'Remove',
      'action.up': 'Move up',
      'action.down': 'Move down',
      'action.dismiss': 'Dismiss notification',
      'rename.label': 'Workspace name',
      'rename.errorEmpty': 'Name cannot be empty.',
      'rename.errorDuplicate': 'Another workspace already uses this name.',
      'rename.errorFailed': 'Rename failed: {message}',
      'remove.title': 'Remove this workspace?',
      'remove.named': 'You are removing “{name}”.',
      'remove.body': 'Only the workspace registration is removed. The folder and its session history remain, and you can add this folder again later.',
      'remove.working': 'Removing…',
      'remove.errorFailed': 'Remove failed: {message}',
      'notice.created': 'Added workspace “{name}”',
      'notice.already': 'That folder is already the workspace “{name}”',
      'notice.renamed': 'Renamed to “{name}”',
      'notice.removed': 'Removed workspace “{name}”. Files and session history were left intact.',
      'notice.reordered': 'Workspace order updated',
      'error.reorder': 'Reorder failed: {message}',
      'error.open': 'Could not open the workspace: {message}',
      'reorder.locked': 'Clear the search and filters to reorder',
    }

    const CSS = `
      .dsh-ws-page {
        display: flex;
        width: 100%;
        height: 100%;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
        color: var(--dsw-alias-label-primary);
        background: var(--dsw-alias-bg-base);
        font-size: 14px;
        line-height: 1.55;
      }
      .dsh-ws-page * { box-sizing: border-box; }
      .dsh-ws-page button, .dsh-ws-page input { font: inherit; }
      .dsh-ws-scroll {
        flex: 1;
        min-width: 0;
        min-height: 0;
        overflow: auto;
        scrollbar-gutter: stable;
        container-type: inline-size;
        container-name: dsh-ws;
      }
      .dsh-ws-content {
        display: flex;
        flex-direction: column;
        gap: 16px;
        width: 100%;
        max-width: calc(1040px + 2 * clamp(24px, 4vw, 48px));
        min-height: 100%;
        margin: 0 auto;
        padding: 28px clamp(24px, 4vw, 48px) 48px;
      }
      .dsh-ws-header { display: flex; align-items: center; }
      .dsh-ws-titleGroup { display: flex; align-items: center; gap: 12px; min-width: 0; }
      .dsh-ws-titleIcon {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-layer-1));
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-border-l1));
        border-radius: 11px;
      }
      .dsh-ws-titleGroup h1 {
        margin: 0;
        font-size: 20px;
        font-weight: 600;
        line-height: 28px;
      }
      .dsh-ws-titleGroup p {
        margin: 2px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        line-height: 20px;
      }
      .dsh-ws-stats {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
      }
      .dsh-ws-stat {
        min-width: 0;
        padding: 13px 16px 12px;
        background: var(--dsw-alias-bg-layer-1);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
      }
      .dsh-ws-statValue {
        font-size: 24px;
        font-weight: 600;
        line-height: 31px;
        letter-spacing: -0.02em;
        font-variant-numeric: tabular-nums;
      }
      .dsh-ws-stat.isWarn .dsh-ws-statValue { color: var(--dsw-alias-state-warn-primary); }
      .dsh-ws-statLabel { font-size: 13px; font-weight: 500; line-height: 19px; }
      .dsh-ws-statHint {
        margin-top: 1px;
        overflow: hidden;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsh-ws-notice {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 9px 10px 9px 12px;
        position: sticky;
        top: 8px;
        z-index: 20;
        border: 1px solid var(--dsw-alias-border-l1);
        box-shadow: 0 4px 18px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
        border-radius: 10px;
        font-size: 13px;
        line-height: 20px;
      }
      .dsh-ws-notice.isSuccess {
        color: var(--dsw-alias-state-success-primary);
        border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 30%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 7%, var(--dsw-alias-bg-layer-1));
      }
      .dsh-ws-notice.isError {
        color: var(--dsw-alias-state-error-primary);
        border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-layer-1));
      }
      .dsh-ws-noticeText { flex: 1; min-width: 0; overflow-wrap: anywhere; }
      .dsh-ws-notice .dsh-ws-glyph { flex: none; margin-top: 2px; }
      .dsh-ws-banner {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
        padding: 9px 12px;
        color: var(--dsw-alias-label-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-layer-1));
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, var(--dsw-alias-border-l1));
        border-radius: 10px;
        font-size: 13px;
        line-height: 20px;
      }
      .dsh-ws-banner > .dsh-ws-glyph {
        flex: none;
        color: var(--dsw-alias-state-warn-primary);
      }
      .dsh-ws-bannerText { flex: 1 1 260px; min-width: 0; }
      .dsh-ws-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 32px;
        padding: 0 10px;
        color: var(--dsw-alias-label-primary);
        background: transparent;
        border: 1px solid transparent;
        border-radius: 8px;
        font-size: 13px;
        line-height: 20px;
        white-space: nowrap;
        cursor: pointer;
        appearance: none;
        -webkit-appearance: none;
        transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
      }
      .dsh-ws-btn:hover:not(:disabled) {
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
      }
      .dsh-ws-btn:disabled { opacity: 0.42; cursor: default; }
      .dsh-ws-btn-outline {
        background: var(--dsw-alias-bg-layer-1);
        border-color: var(--dsw-alias-border-l1);
      }
      .dsh-ws-btn-outline:hover:not(:disabled) {
        background: var(--dsw-alias-bg-layer-2);
        border-color: var(--dsw-alias-border-l2);
      }
      .dsh-ws-btn-primary {
        color: var(--dsw-alias-label-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, var(--dsw-alias-bg-layer-1));
        border-color: var(--dsw-alias-brand-primary);
        font-weight: 500;
      }
      .dsh-ws-btn-primary:hover:not(:disabled) {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-bg-layer-1));
      }
      .dsh-ws-btn-danger {
        color: var(--dsw-alias-state-error-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 6%, var(--dsw-alias-bg-layer-1));
        border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, var(--dsw-alias-border-l1));
      }
      .dsh-ws-btn-danger:hover:not(:disabled) {
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, var(--dsw-alias-bg-layer-1));
      }
      .dsh-ws-btn-icon { width: 28px; min-height: 28px; padding: 0; }
      .dsh-ws-page button:focus-visible,
      .dsh-ws-page input:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .dsh-ws-create {
        display: flex;
        flex-direction: column;
        gap: 11px;
        padding: 16px 18px 13px;
        background: var(--dsw-alias-bg-layer-1);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 14px;
      }
      .dsh-ws-sectionTitle { margin: 0; font-size: 15px; font-weight: 600; line-height: 22px; }
      .dsh-ws-sectionSub {
        margin: 1px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12.5px;
        line-height: 19px;
      }
      .dsh-ws-createGrid {
        display: grid;
        grid-template-columns: minmax(0, 1.45fr) minmax(160px, 0.75fr) auto;
        gap: 10px;
        align-items: end;
      }
      .dsh-ws-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
      .dsh-ws-field > label {
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        font-weight: 500;
        line-height: 18px;
      }
      .dsh-ws-input {
        width: 100%;
        min-width: 0;
        height: 36px;
        padding: 0 10px;
        color: var(--dsw-alias-label-primary);
        background: var(--dsw-alias-bg-layer-2);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px;
        font-size: 13px;
        line-height: 20px;
        outline: none;
        appearance: none;
        -webkit-appearance: none;
      }
      .dsh-ws-input:hover { border-color: var(--dsw-alias-border-l2); }
      .dsh-ws-input:focus {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent);
      }
      .dsh-ws-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.82; }
      .dsh-ws-pathControl { display: flex; align-items: stretch; gap: 6px; min-width: 0; }
      .dsh-ws-pathControl .dsh-ws-input { flex: 1; }
      .dsh-ws-pathControl .dsh-ws-btn { min-height: 36px; flex: none; }
      .dsh-ws-createBtn { min-height: 36px; padding: 0 14px; }
      .dsh-ws-createFoot {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px 12px;
      }
      .dsh-ws-helper {
        flex: 1 1 260px;
        min-width: 0;
        margin: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .dsh-ws-error {
        margin: 0;
        color: var(--dsw-alias-state-error-primary);
        font-size: 12.5px;
        line-height: 19px;
        overflow-wrap: anywhere;
      }
      .dsh-ws-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px 16px;
      }
      .dsh-ws-filters { display: flex; flex-wrap: wrap; gap: 6px; }
      .dsh-ws-filter {
        display: inline-flex;
        align-items: center;
        min-height: 30px;
        padding: 3px 10px;
        color: var(--dsw-alias-label-secondary);
        background: transparent;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px;
        font-size: 12.5px;
        line-height: 20px;
        cursor: pointer;
        appearance: none;
        -webkit-appearance: none;
      }
      .dsh-ws-filter:hover {
        color: var(--dsw-alias-label-primary);
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
        border-color: var(--dsw-alias-border-l2);
      }
      .dsh-ws-filter[aria-pressed="true"] {
        color: var(--dsw-alias-label-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 48%, var(--dsw-alias-border-l1));
        font-weight: 500;
      }
      .dsh-ws-filterCount {
        margin-left: 4px;
        font-size: 11.5px;
        font-weight: 400;
        font-variant-numeric: tabular-nums;
        opacity: 0.75;
      }
      .dsh-ws-search {
        display: flex;
        align-items: center;
        gap: 4px;
        width: min(290px, 100%);
        height: 34px;
        padding: 0 4px 0 10px;
        color: var(--dsw-alias-label-secondary);
        background: var(--dsw-alias-bg-layer-1);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px;
      }
      .dsh-ws-search:focus-within {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
      }
      .dsh-ws-search input {
        flex: 1;
        min-width: 0;
        height: 30px;
        padding: 0 4px;
        color: var(--dsw-alias-label-primary);
        background: transparent;
        border: 0;
        outline: none;
        font-size: 13px;
        line-height: 20px;
      }
      .dsh-ws-search input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.82; }
      .dsh-ws-search input:focus-visible { outline: none; }
      .dsh-ws-search .dsh-ws-btn { width: 26px; min-height: 26px; color: var(--dsw-alias-label-secondary); }
      .dsh-ws-listHead {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 4px 14px;
        margin-top: 2px;
      }
      .dsh-ws-listHead:focus { outline: none; }
      .dsh-ws-listHead:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 4px;
        border-radius: 4px;
      }
      .dsh-ws-listTitle { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }
      .dsh-ws-listTitle h2 { margin: 0; font-size: 14px; font-weight: 600; line-height: 22px; }
      .dsh-ws-listMeta { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
      .dsh-ws-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .dsh-ws-row {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        padding: 11px 13px 11px 15px;
        background: var(--dsw-alias-bg-layer-1);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        transition: border-color 120ms ease, background-color 120ms ease;
      }
      .dsh-ws-row:hover { border-color: var(--dsw-alias-border-l2); }
      .dsh-ws-row.isBusy { opacity: 0.68; }
      .dsh-ws-rowMain {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .dsh-ws-rowTitleLine {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 8px;
        min-width: 0;
      }
      .dsh-ws-rowTitle {
        min-width: 0;
        font-size: 14px;
        font-weight: 600;
        line-height: 21px;
        overflow-wrap: anywhere;
      }
      .dsh-ws-rowPath {
        display: -webkit-box;
        min-width: 0;
        overflow: hidden;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        overflow-wrap: anywhere;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }
      .dsh-ws-badge {
        display: inline-flex;
        align-items: center;
        max-width: 100%;
        padding: 1px 7px;
        color: var(--dsw-alias-label-secondary);
        background: transparent;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px;
        font-size: 11px;
        font-weight: 400;
        line-height: 17px;
        white-space: nowrap;
      }
      .dsh-ws-badge.isWarn {
        color: var(--dsw-alias-state-warn-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
        border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 35%, var(--dsw-alias-border-l1));
      }
      .dsh-ws-rowActions {
        display: flex;
        flex: none;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-end;
        gap: 1px;
      }
      .dsh-ws-rowActions .dsh-ws-btn { min-height: 30px; padding: 0 8px; font-size: 12.5px; }
      .dsh-ws-rename {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        width: 100%;
      }
      .dsh-ws-rename .dsh-ws-input {
        flex: 1 1 180px;
        min-width: 120px;
        height: 32px;
        font-size: 14px;
        font-weight: 500;
      }
      .dsh-ws-rename .dsh-ws-btn { min-height: 30px; padding: 0 9px; font-size: 12.5px; }
      .dsh-ws-removeBox {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 10px;
        margin-top: 5px;
        padding: 9px 10px 9px 12px;
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 5%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, var(--dsw-alias-border-l1));
        border-radius: 9px;
      }
      .dsh-ws-removeText { flex: 1 1 280px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 19px; }
      .dsh-ws-removeText strong { display: block; margin-bottom: 1px; color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 600; line-height: 19px; }
      .dsh-ws-removeActions { display: flex; flex: none; flex-wrap: wrap; gap: 5px; }
      .dsh-ws-removeActions .dsh-ws-btn { min-height: 30px; padding: 0 9px; font-size: 12.5px; }
      .dsh-ws-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 34px 20px;
        color: var(--dsw-alias-label-secondary);
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 62%, transparent);
        border: 1px dashed var(--dsw-alias-border-l2);
        border-radius: 12px;
        text-align: center;
      }
      .dsh-ws-emptyIcon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        margin-bottom: 3px;
        color: var(--dsw-alias-label-secondary);
        background: var(--dsw-alias-bg-layer-2);
        border-radius: 11px;
      }
      .dsh-ws-emptyTitle { margin: 0; color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 600; line-height: 21px; }
      .dsh-ws-emptyHint { margin: 0; font-size: 12.5px; line-height: 19px; }
      .dsh-ws-loading { padding: 20px 2px; color: var(--dsw-alias-label-secondary); font-size: 13px; }
      .dsh-ws-glyph { flex: none; display: block; }
      @container dsh-ws (max-width: 820px) {
        .dsh-ws-content { gap: 14px; padding: 20px 20px 36px; }
        .dsh-ws-stats { gap: 8px; }
        .dsh-ws-stat { padding: 11px 12px; }
        .dsh-ws-statValue { font-size: 21px; }
        .dsh-ws-createGrid { grid-template-columns: 1fr; }
        .dsh-ws-createBtn { width: 100%; }
        .dsh-ws-toolbar { align-items: stretch; }
        .dsh-ws-search { width: 100%; }
        .dsh-ws-row { flex-wrap: wrap; align-items: flex-start; }
        .dsh-ws-rowMain { flex-basis: 100%; }
        .dsh-ws-rowActions { width: 100%; justify-content: flex-start; padding-left: 0; }
      }
    `

    const NEW_SESSION_CSS = `
      .dsh-ns-backdrop {
        position: fixed;
        inset: 0;
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent);
      }
      .dsh-ns-dialog {
        display: flex;
        flex-direction: column;
        width: min(640px, 100%);
        max-height: min(78vh, 760px);
        min-height: 0;
        overflow: hidden;
        color: var(--dsw-alias-label-primary);
        background: var(--dsw-alias-bg-overlay);
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 16px;
        box-shadow: 0 24px 70px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);
      }
      .dsh-ns-dialog *, .dsh-ns-dialog *::before, .dsh-ns-dialog *::after { box-sizing: border-box; }
      .dsh-ns-dialog button, .dsh-ns-dialog input { font: inherit; }
      .dsh-ns-dialog button:focus-visible, .dsh-ns-dialog input:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .dsh-ns-head {
        display: flex;
        align-items: flex-start;
        gap: 11px;
        padding: 18px 18px 10px 20px;
      }
      .dsh-ns-headIcon {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-layer-1));
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-border-l1));
        border-radius: 10px;
      }
      .dsh-ns-headText { flex: 1; min-width: 0; }
      .dsh-ns-headText h2 { margin: 0; font-size: 18px; font-weight: 600; line-height: 26px; }
      .dsh-ns-headText p {
        margin: 2px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12.5px;
        line-height: 19px;
      }
      .dsh-ns-close { flex: none; margin-left: auto; margin-top: -3px; color: var(--dsw-alias-label-secondary); }
      .dsh-ns-modeRow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px 9px;
        padding: 0 20px 10px;
      }
      .dsh-ns-modeLabel {
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        font-weight: 500;
        line-height: 20px;
        white-space: nowrap;
      }
      .dsh-ns-modes { display: flex; flex-wrap: wrap; gap: 5px; }
      .dsh-ns-mode {
        min-height: 28px;
        padding: 3px 10px;
        color: var(--dsw-alias-label-secondary);
        background: transparent;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px;
        font-size: 12px;
        line-height: 20px;
        cursor: pointer;
        appearance: none;
        -webkit-appearance: none;
      }
      .dsh-ns-mode:hover:not(:disabled) {
        color: var(--dsw-alias-label-primary);
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
        border-color: var(--dsw-alias-border-l2);
      }
      .dsh-ns-mode[aria-pressed="true"] {
        color: var(--dsw-alias-label-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 48%, var(--dsw-alias-border-l1));
        font-weight: 500;
      }
      .dsh-ns-mode:disabled { opacity: 0.45; cursor: default; }
      .dsh-ns-searchRow { padding: 2px 20px 10px; }
      .dsh-ns-search {
        display: flex;
        align-items: center;
        gap: 6px;
        height: 36px;
        padding: 0 6px 0 10px;
        color: var(--dsw-alias-label-secondary);
        background: var(--dsw-alias-bg-layer-2);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px;
      }
      .dsh-ns-search:focus-within {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
      }
      .dsh-ns-search input {
        flex: 1;
        min-width: 0;
        height: 30px;
        padding: 0 3px;
        color: var(--dsw-alias-label-primary);
        background: transparent;
        border: 0;
        outline: none;
        font-size: 13px;
        line-height: 20px;
      }
      .dsh-ns-search input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.82; }
      .dsh-ns-search input:focus-visible { outline: none; }
      .dsh-ns-search .dsh-ws-btn { width: 26px; min-height: 26px; color: var(--dsw-alias-label-secondary); }
      .dsh-ns-listWrap { display: flex; flex: 1; flex-direction: column; min-height: 0; overflow: hidden; }
      .dsh-ns-list {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 3px;
        min-height: 0;
        margin: 0;
        padding: 0 12px 8px;
        overflow: auto;
        list-style: none;
        scrollbar-gutter: stable;
      }
      .dsh-ns-list > li { margin: 0; padding: 0; }
      .dsh-ns-item {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        padding: 8px 10px;
        color: var(--dsw-alias-label-primary);
        text-align: left;
        background: transparent;
        border: 1px solid transparent;
        border-radius: 9px;
        cursor: pointer;
        appearance: none;
        -webkit-appearance: none;
        transition: background-color 120ms ease, border-color 120ms ease;
      }
      .dsh-ns-item:hover:not(:disabled),
      .dsh-ns-item:focus-visible {
        background: var(--dsw-alias-bg-layer-2);
        border-color: var(--dsw-alias-border-l1);
      }
      .dsh-ns-item:disabled { opacity: 0.45; cursor: default; }
      .dsh-ns-itemIcon {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        color: var(--dsw-alias-label-secondary);
        background: var(--dsw-alias-bg-layer-2);
        border-radius: 8px;
      }
      .dsh-ns-itemText { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
      .dsh-ns-itemTitleLine { display: flex; flex-wrap: wrap; align-items: center; gap: 3px 7px; min-width: 0; }
      .dsh-ns-itemTitle {
        min-width: 0;
        font-size: 13.5px;
        font-weight: 600;
        line-height: 20px;
        overflow-wrap: anywhere;
      }
      .dsh-ns-itemPath {
        display: -webkit-box;
        min-width: 0;
        overflow: hidden;
        color: var(--dsw-alias-label-secondary);
        font-size: 11.5px;
        line-height: 17px;
        overflow-wrap: anywhere;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }
      .dsh-ns-itemAction {
        display: inline-flex;
        flex: none;
        align-items: center;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ns-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 30px 24px 34px;
        color: var(--dsw-alias-label-secondary);
        text-align: center;
        font-size: 12.5px;
        line-height: 19px;
      }
      .dsh-ns-emptyIcon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        margin-bottom: 3px;
        background: var(--dsw-alias-bg-layer-2);
        border-radius: 10px;
      }
      .dsh-ns-emptyTitle { margin: 0; color: var(--dsw-alias-label-primary); font-size: 13.5px; font-weight: 600; line-height: 20px; }
      .dsh-ns-emptyHint { margin: 0; }
      .dsh-ns-error { margin: 0 20px 4px; padding: 8px 10px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, var(--dsw-alias-border-l1)); border-radius: 8px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-layer-1)); }
      .dsh-ns-footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 7px;
        padding: 11px 16px 14px 20px;
        background: var(--dsw-alias-bg-layer-1);
        border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .dsh-ns-footerSpacer { flex: 1; }
      .dsh-ns-footer .dsh-ws-btn { min-height: 32px; }
      .dsh-ns-form { display: flex; flex: 1; flex-direction: column; min-height: 0; }
      .dsh-ns-formBody { display: flex; flex: 1; flex-direction: column; gap: 12px; min-height: 0; padding: 0 20px 12px; overflow: auto; }
      .dsh-ns-formSub { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 19px; }
      .dsh-ns-fields { display: flex; flex-direction: column; gap: 10px; }
      .dsh-ns-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
      .dsh-ns-field > label { color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 500; line-height: 18px; }
      .dsh-ns-fieldRow { display: flex; align-items: stretch; gap: 6px; min-width: 0; }
      .dsh-ns-fieldRow .dsh-ws-input { flex: 1; }
      .dsh-ns-fieldRow .dsh-ws-btn { flex: none; min-height: 36px; }
      .dsh-ns-formActions { display: flex; flex: none; flex-wrap: wrap; align-items: center; gap: 8px; padding: 11px 16px 14px 20px; background: var(--dsw-alias-bg-layer-1); border-top: 1px solid var(--dsw-alias-border-l1); }
      .dsh-ns-help { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
      @media (max-width: 720px) {
        .dsh-ns-backdrop { align-items: flex-end; padding: 12px; }
        .dsh-ns-dialog { width: 100%; max-height: 88vh; border-radius: 16px 16px 12px 12px; }
        .dsh-ns-head { padding: 16px 14px 8px 16px; }
        .dsh-ns-modeRow { padding: 0 16px 10px; }
        .dsh-ns-searchRow { padding: 2px 16px 10px; }
        .dsh-ns-list { padding: 0 8px 6px; }
        .dsh-ns-footer, .dsh-ns-formActions { padding: 10px 12px 12px 16px; }
        .dsh-ns-formBody { padding: 0 16px 12px; }
        .dsh-ns-error { margin: 0 16px 4px; }
      }
    `

    const ICONS = {
      search: [
        ['circle', { cx: 11, cy: 11, r: 6.5 }],
        ['path', { d: 'm16 16 4.3 4.3' }],
      ],
      plus: [['path', { d: 'M12 5v14M5 12h14' }]],
      folder: [[
        'path',
        { d: 'M3.5 7.3a2 2 0 0 1 2-2h4.1l2 2h6.9a2 2 0 0 1 2 2v7.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z' },
      ]],
      pencil: [
        ['path', { d: 'M4 20h4L18.5 9.5l-4-4L4 16v4Z' }],
        ['path', { d: 'm13.5 6.5 4 4' }],
      ],
      trash: [
        ['path', { d: 'M4 7h16' }],
        ['path', { d: 'M9 7V4.5h6V7' }],
        ['path', { d: 'm6.5 7 .8 12.5h9.4L17.5 7' }],
        ['path', { d: 'M10 11v5M14 11v5' }],
      ],
      up: [['path', { d: 'm6 14 6-6 6 6' }]],
      down: [['path', { d: 'm6 10 6 6 6-6' }]],
      arrowRight: [['path', { d: 'M5 12h14M13 6l6 6-6 6' }]],
      check: [['path', { d: 'm5 12.5 4.2 4.2L19 7' }]],
      x: [['path', { d: 'm6 6 12 12M18 6 6 18' }]],
      alert: [
        ['path', { d: 'M12 4 3.5 19h17L12 4Z' }],
        ['path', { d: 'M12 9.5v4.5' }],
        ['circle', { cx: 12, cy: 16.7, r: 0.8, fill: 'currentColor', stroke: 'none' }],
      ],
    }

    function Glyph({ name, size = 16 }) {
      return h(
        'svg',
        {
          className: 'dsh-ws-glyph',
          viewBox: '0 0 24 24',
          width: size,
          height: size,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.75,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        (ICONS[name] || []).map(([tag, attrs], index) => h(tag, { ...attrs, key: index })),
      )
    }

    function WorkspaceStewardIcon({ size = 16, active = false }) {
      return h(
        'svg',
        {
          viewBox: '0 0 24 24',
          width: size,
          height: size,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: active ? 1.95 : 1.75,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M3.5 7.3a2 2 0 0 1 2-2h4.1l2 2h6.9a2 2 0 0 1 2 2v7.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z',
        }),
        h('path', { d: 'm8.3 13 2.3 2.3 4.5-4.6' }),
      )
    }

    function format(t, key, vars) {
      let text = t(key)
      if (vars) {
        for (const name of Object.keys(vars)) {
          text = text.split('{' + name + '}').join(String(vars[name]))
        }
      }
      return text
    }

    function errorMessage(error) {
      if (error && typeof error === 'object') {
        if (error.rpcError && typeof error.rpcError.message === 'string') return error.rpcError.message
        if (typeof error.message === 'string') return error.message
      }
      return String(error)
    }

    function readableError(t, error) {
      if (error && typeof error === 'object') {
        if (error.code === 'invalid-name') return t('error.badName')
        if (error.code === 'parent-not-found') return t('error.parentNotFound')
        if (error.code === 'invalid-parent') return t('error.invalidLocation')
        if (error.code === 'exists-not-directory') return t('error.existsNotDirectory')
        if (error.code === 'forbidden') return t('error.forbidden')
        if (error.code === 'request-failed' || error instanceof TypeError) return t('error.network')
      }
      return errorMessage(error)
    }

    function cleanPath(value) {
      let text = String(value == null ? '' : value).trim()
      if (text.length >= 2) {
        const first = text[0]
        const last = text[text.length - 1]
        if ((first === '"' && last === '"') || (first === "'" && last === "'")) {
          text = text.slice(1, -1).trim()
        }
      }
      return text
    }

    function joinPath(parent, name) {
      const clean = parent.replace(/[\\/]+$/, '')
      const separator = parent.includes('\\') && !parent.includes('/') ? '\\' : '/'
      if (clean === '') return parent + name
      if (/^[A-Za-z]:$/.test(clean)) return clean + '\\' + name
      return clean + separator + name
    }

    function parentPath(value) {
      const text = String(value || '').replace(/[\\/]+$/, '')
      const slash = Math.max(text.lastIndexOf('/'), text.lastIndexOf('\\'))
      if (slash < 0) return ''
      if (slash === 0) return text.slice(0, 1)
      if (/^[A-Za-z]:$/.test(text.slice(0, slash))) return text.slice(0, slash + 1)
      return text.slice(0, slash)
    }

    function mostCommonParent(workspaces) {
      const counts = new Map()
      for (const workspace of workspaces) {
        const parent = parentPath(workspace.path)
        if (parent) counts.set(parent, (counts.get(parent) || 0) + 1)
      }
      let best = ''
      let bestCount = 0
      for (const [parent, count] of counts) {
        if (count > bestCount) {
          best = parent
          bestCount = count
        }
      }
      return best
    }

    function loadParentPreference() {
      try {
        return window.localStorage.getItem(PARENT_KEY) || ''
      } catch {
        return ''
      }
    }

    function rememberParentPreference(value) {
      try {
        window.localStorage.setItem(PARENT_KEY, value)
      } catch {
        // A blocked localStorage only costs the remembered location.
      }
    }

    function loadPresetPreference() {
      try {
        return window.localStorage.getItem(PRESET_KEY) || ''
      } catch {
        return ''
      }
    }

    function rememberPresetPreference(value) {
      if (!value) return
      try {
        window.localStorage.setItem(PRESET_KEY, value)
      } catch {
        // A blocked localStorage only costs the remembered mode.
      }
    }

    const BUILTIN_PRESET_IDS = new Set(['standard', 'chat', 'ptc', 'minimal', 'cordis'])

    function presetView(preset, t) {
      if (preset && preset.name === undefined && BUILTIN_PRESET_IDS.has(preset.id)) {
        return {
          name: t('preset.' + preset.id + '.name'),
          description: t('preset.' + preset.id + '.description'),
        }
      }
      return {
        name: (preset && (preset.name || preset.id)) || '',
        description: (preset && preset.description) || '',
      }
    }

    function createNewSessionStore() {
      let open = false
      let previousFocus = null
      const listeners = new Set()
      return {
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        getSnapshot() {
          return open
        },
        open() {
          if (open) return
          try {
            previousFocus = document.activeElement
          } catch {}
          open = true
          for (const listener of [...listeners]) listener()
        },
        close() {
          if (!open) return
          open = false
          for (const listener of [...listeners]) listener()
          const previous = previousFocus
          previousFocus = null
          if (previous && previous.isConnected) {
            window.setTimeout(() => {
              try {
                previous.focus({ preventScroll: true })
              } catch {}
            }, 0)
          }
        },
      }
    }

    function NewSessionTrigger({ children, openChooser }) {
      return h('span', {
        style: { display: 'contents' },
        onClickCapture: event => {
          if (event.button !== 0) return
          event.preventDefault()
          event.stopPropagation()
          openChooser()
        },
      }, children)
    }

    function NewSessionOverlay(props) {
      const open = useSyncExternalStore(props.store.subscribe, props.store.getSnapshot)
      if (!open) return null
      const t = typeof props.t === 'function' ? props.t : props.translate
      return h(NewSessionChooser, {
        onClose: props.store.close,
        actions: props.actions,
        t,
        useWorkspaces: props.useWorkspaces,
      })
    }

    function NewSessionChooser({ actions, onClose, t, useWorkspaces }) {
      const snapshot = useWorkspaces(value => value)
      const workspaces = snapshot && Array.isArray(snapshot.items) ? snapshot.items : []
      const phase = snapshot && snapshot.phase ? snapshot.phase : 'pending'
      const state = snapshot && snapshot.state ? snapshot.state : 'loading'
      const [query, setQuery] = useState('')
      const [mode, setMode] = useState('list')
      const [parent, setParent] = useState(() => loadParentPreference() || mostCommonParent(workspaces) || '')
      const [name, setName] = useState('')
      const [busy, setBusy] = useState(false)
      const [addBusy, setAddBusy] = useState(false)
      const [error, setError] = useState(null)
      const [presets, setPresets] = useState([])
      const [presetChoice, setPresetChoice] = useState('')
      const dialogRef = useRef(null)
      const blocked = busy || addBusy

      useEffect(() => {
        let cancelled = false
        Promise.resolve()
          .then(() => actions.hostInfo())
          .then(info => {
            if (cancelled || !info) return
            if (info.home) setParent(current => current || info.home)
            if (Array.isArray(info.presets)) {
              setPresets(info.presets.filter(preset =>
                preset && typeof preset.id === 'string' && preset.broken === undefined))
            }
          })
          .catch(() => {})
        return () => {
          cancelled = true
        }
      }, [])

      useEffect(() => {
        function onKeyDown(event) {
          if (event.key === 'Escape') {
            if (!blocked) {
              event.preventDefault()
              event.stopPropagation()
              onClose()
            }
            return
          }
          if (event.key !== 'Tab') return
          const root = dialogRef.current
          if (!root) return
          const focusable = Array.from(root.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          )).filter(element => element.getClientRects().length > 0)
          if (focusable.length === 0) {
            event.preventDefault()
            return
          }
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          if (event.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) {
            event.preventDefault()
            first.focus()
          }
        }
        window.addEventListener('keydown', onKeyDown, true)
        return () => window.removeEventListener('keydown', onKeyDown, true)
      }, [blocked, onClose])

      const titleCounts = new Map()
      for (const workspace of workspaces) {
        const key = String(workspace.title || '').trim()
        titleCounts.set(key, (titleCounts.get(key) || 0) + 1)
      }
      const normalizedQuery = query.trim().toLocaleLowerCase()
      const visibleWorkspaces = workspaces.filter(workspace => {
        if (normalizedQuery === '') return true
        return (String(workspace.title || '') + '\n' + String(workspace.path || ''))
          .toLocaleLowerCase().includes(normalizedQuery)
      })
      const savedPreset = loadPresetPreference()
      const selectedPreset = presets.find(preset => preset.id === presetChoice)?.id
        || presets.find(preset => preset.id === savedPreset)?.id
        || presets.find(preset => preset.id === 'standard')?.id
        || presets.find(preset => preset.isDefault)?.id
        || presets[0]?.id
        || ''

      function startInWorkspace(workspaceId) {
        rememberPresetPreference(selectedPreset)
        actions.startSession(workspaceId, selectedPreset ? { agentPreset: selectedPreset } : undefined)
      }

      function closeSafely() {
        if (!blocked) onClose()
      }

      function chooseWorkspace(workspace) {
        if (blocked) return
        onClose()
        startInWorkspace(workspace.workspaceId)
      }

      function openCreate() {
        if (blocked) return
        setError(null)
        setMode('create')
      }

      function backToList() {
        if (blocked) return
        setError(null)
        setMode('list')
      }

      function goManage() {
        if (blocked) return
        onClose()
        actions.openManager()
      }

      async function chooseLocation() {
        if (blocked) return
        try {
          const picked = await actions.pickDirectory()
          if (typeof picked === 'string' && picked.trim() !== '') {
            setParent(cleanPath(picked))
            setError(null)
          }
        } catch (pickError) {
          setError(format(t, 'error.pickLocation', { message: readableError(t, pickError) }))
        }
      }

      async function addExistingFromList() {
        if (blocked) return
        setAddBusy(true)
        setError(null)
        let picked = null
        try {
          picked = await actions.pickDirectory()
        } catch (pickError) {
          setError(format(t, 'error.pickLocation', { message: readableError(t, pickError) }))
          setAddBusy(false)
          return
        }
        if (typeof picked !== 'string' || picked.trim() === '') {
          setAddBusy(false)
          return
        }
        try {
          const workspace = await actions.addWorkspace(cleanPath(picked))
          setAddBusy(false)
          onClose()
          startInWorkspace(workspace.workspaceId)
        } catch (addError) {
          setAddBusy(false)
          setError(format(t, 'error.addExisting', { message: readableError(t, addError) }))
        }
      }

      async function createAndStart(event) {
        if (event && typeof event.preventDefault === 'function') event.preventDefault()
        if (blocked) return
        const location = cleanPath(parent)
        const folder = name.trim()
        if (!location) {
          setError(t('error.needLocation'))
          return
        }
        if (!folder) {
          setError(t('error.needName'))
          return
        }
        if (folder === '.' || folder === '..' || /[\\/]/.test(folder) || /[\u0000-\u001f\u007f]/.test(folder)) {
          setError(t('error.badName'))
          return
        }
        setBusy(true)
        setError(null)
        let target = joinPath(location, folder)
        let directoryError = null
        try {
          const made = await actions.createDirectory(location, folder)
          if (typeof made === 'string' && made.trim() !== '') target = made
        } catch (createError) {
          directoryError = createError
        }
        try {
          const workspace = await actions.addWorkspace(target)
          rememberParentPreference(location)
          setBusy(false)
          onClose()
          startInWorkspace(workspace.workspaceId)
        } catch (addError) {
          setBusy(false)
          setError(format(t, 'error.create', { message: readableError(t, directoryError || addError) }))
        }
      }

      const titleKey = mode === 'list' ? 'newSession.title' : 'newSession.createTitle'
      const subtitleKey = mode === 'list' ? 'newSession.subtitle' : 'newSession.createSubtitle'
      const errorNode = error
        ? h('p', { className: 'dsh-ws-error dsh-ns-error', role: 'alert' }, error)
        : null
      const modeRowNode = presets.length > 0
        ? h('div', { className: 'dsh-ns-modeRow' },
            h('span', { className: 'dsh-ns-modeLabel' }, t('newSession.mode')),
            h('div', { className: 'dsh-ns-modes', role: 'group', 'aria-label': t('newSession.modeLabel') },
              presets.map(preset => {
                const display = presetView(preset, t)
                return h('button', {
                  key: preset.id,
                  type: 'button',
                  className: 'dsh-ns-mode',
                  'aria-pressed': selectedPreset === preset.id ? 'true' : 'false',
                  title: display.description || undefined,
                  disabled: blocked,
                  onClick: () => setPresetChoice(preset.id),
                }, display.name)
              })))
        : null

      let content
      if (mode === 'list') {
        let listBody
        if (workspaces.length === 0) {
          if (state === 'error') {
            listBody = h('div', { className: 'dsh-ns-empty', role: 'alert' },
              h('span', { className: 'dsh-ns-emptyIcon' }, h(Glyph, { name: 'alert', size: 19 })),
              h('p', { className: 'dsh-ns-emptyHint' },
                format(t, 'list.loadError', { message: readableError(t, snapshot.error) })))
          } else if (phase !== 'ready') {
            listBody = h('div', { className: 'dsh-ns-empty', role: 'status' }, t('list.loading'))
          } else {
            listBody = h('div', { className: 'dsh-ns-empty' },
              h('span', { className: 'dsh-ns-emptyIcon' }, h(Glyph, { name: 'folder', size: 19 })),
              h('p', { className: 'dsh-ns-emptyTitle' }, t('newSession.noWorkspaces')))
          }
        } else if (visibleWorkspaces.length === 0) {
          listBody = h('div', { className: 'dsh-ns-empty' },
            h('span', { className: 'dsh-ns-emptyIcon' }, h(Glyph, { name: 'search', size: 19 })),
            h('p', { className: 'dsh-ns-emptyTitle' }, t('newSession.noMatches')))
        } else {
          listBody = h('div', { className: 'dsh-ns-listWrap', role: 'group', 'aria-label': t('newSession.listLabel') },
            h('ul', { className: 'dsh-ns-list' },
              visibleWorkspaces.map(workspace => {
                const workspaceTitle = workspace.title || t('badge.untitled')
                const sameName = titleCounts.get(String(workspace.title || '').trim()) || 1
                return h('li', { key: workspace.workspaceId },
                  h('button', {
                    type: 'button',
                    className: 'dsh-ns-item',
                    disabled: blocked,
                    'aria-label': format(t, 'newSession.useWorkspace', { name: workspaceTitle }),
                    onClick: () => chooseWorkspace(workspace),
                  },
                  h('span', { className: 'dsh-ns-itemIcon' }, h(Glyph, { name: 'folder', size: 17 })),
                  h('span', { className: 'dsh-ns-itemText' },
                    h('span', { className: 'dsh-ns-itemTitleLine' },
                      h('span', { className: 'dsh-ns-itemTitle' }, workspaceTitle),
                      sameName > 1
                        ? h('span', { className: 'dsh-ws-badge isWarn' },
                            format(t, 'badge.duplicate', { count: sameName }))
                        : null),
                    h('span', { className: 'dsh-ns-itemPath', title: workspace.path }, workspace.path)),
                  h('span', { className: 'dsh-ns-itemAction' }, h(Glyph, { name: 'arrowRight', size: 16 })))
                )
              })))
        }

        content = h(React.Fragment, null,
          h('div', { className: 'dsh-ns-searchRow' },
            h('div', { className: 'dsh-ns-search' },
              h(Glyph, { name: 'search', size: 15 }),
              h('input', {
                type: 'text',
                value: query,
                autoFocus: true,
                placeholder: t('toolbar.searchPlaceholder'),
                'aria-label': t('toolbar.searchLabel'),
                disabled: blocked,
                onChange: event => setQuery(event.currentTarget.value),
              }),
              query !== ''
                ? h('button', {
                    type: 'button',
                    className: 'dsh-ws-btn dsh-ws-btn-icon',
                    'aria-label': t('action.clearSearch'),
                    disabled: blocked,
                    onClick: () => setQuery(''),
                  }, h(Glyph, { name: 'x', size: 14 }))
                : null)),
          listBody,
          errorNode,
          h('div', { className: 'dsh-ns-footer' },
            h('button', {
              type: 'button',
              className: 'dsh-ws-btn dsh-ws-btn-primary',
              disabled: blocked,
              onClick: openCreate,
            }, h(Glyph, { name: 'plus', size: 15 }), t('newSession.createFolder')),
            h('button', {
              type: 'button',
              className: 'dsh-ws-btn dsh-ws-btn-outline',
              disabled: blocked,
              onClick: addExistingFromList,
            }, addBusy ? t('action.adding') : t('action.addExisting')),
            h('span', { className: 'dsh-ns-footerSpacer' }),
            h('button', {
              type: 'button',
              className: 'dsh-ws-btn',
              disabled: blocked,
              onClick: goManage,
            }, t('newSession.manage')),
            h('button', {
              type: 'button',
              className: 'dsh-ws-btn',
              disabled: blocked,
              onClick: closeSafely,
            }, t('action.cancel'))),
        )
      } else {
        content = h('form', {
          className: 'dsh-ns-form',
          onSubmit: createAndStart,
          noValidate: true,
        },
        h('div', { className: 'dsh-ns-formBody' },
          h('p', { className: 'dsh-ns-formSub' }, t('newSession.createSubtitle')),
          h('div', { className: 'dsh-ns-fields' },
            h('div', { className: 'dsh-ns-field' },
              h('label', { htmlFor: 'dsh-ns-parent' }, t('field.location')),
              h('div', { className: 'dsh-ns-fieldRow' },
                h('input', {
                  id: 'dsh-ns-parent',
                  className: 'dsh-ws-input',
                  value: parent,
                  placeholder: t('field.locationPlaceholder'),
                  disabled: blocked,
                  onChange: event => {
                    setParent(event.currentTarget.value)
                    if (error) setError(null)
                  },
                }),
                h('button', {
                  type: 'button',
                  className: 'dsh-ws-btn dsh-ws-btn-outline',
                  disabled: blocked,
                  onClick: chooseLocation,
                }, t('action.chooseLocation')))),
            h('div', { className: 'dsh-ns-field' },
              h('label', { htmlFor: 'dsh-ns-name' }, t('field.folderName')),
              h('input', {
                id: 'dsh-ns-name',
                className: 'dsh-ws-input',
                value: name,
                autoFocus: true,
                placeholder: t('field.folderNamePlaceholder'),
                disabled: blocked,
                onChange: event => {
                  setName(event.currentTarget.value)
                  if (error) setError(null)
                },
              }))),
          h('p', { className: 'dsh-ns-help' }, t('create.helper')),
          errorNode),
        h('div', { className: 'dsh-ns-formActions' },
          h('button', {
            type: 'button',
            className: 'dsh-ws-btn',
            disabled: blocked,
            onClick: backToList,
          }, t('newSession.back')),
          h('span', { className: 'dsh-ns-footerSpacer' }),
          h('button', {
            type: 'submit',
            className: 'dsh-ws-btn dsh-ws-btn-primary',
            disabled: blocked,
          }, busy ? t('action.creating') : t('newSession.createAndStart'))))
      }

      return h('div', {
        className: 'dsh-ns-backdrop',
        onMouseDown: event => {
          if (event.target === event.currentTarget) closeSafely()
        },
      },
      h('style', null, CSS + NEW_SESSION_CSS),
      h('div', {
        ref: dialogRef,
        className: 'dsh-ns-dialog',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'dsh-ns-title',
        'aria-describedby': 'dsh-ns-subtitle',
      },
      h('div', { className: 'dsh-ns-head' },
        h('span', { className: 'dsh-ns-headIcon' },
          h(WorkspaceStewardIcon, { size: 20, active: true })),
        h('div', { className: 'dsh-ns-headText' },
          h('h2', { id: 'dsh-ns-title' }, t(titleKey)),
          h('p', { id: 'dsh-ns-subtitle' }, t(subtitleKey))),
        h('button', {
          type: 'button',
          className: 'dsh-ws-btn dsh-ws-btn-icon dsh-ns-close',
          'aria-label': t('action.cancel'),
          disabled: blocked,
          onClick: closeSafely,
        }, h(Glyph, { name: 'x', size: 16 }))),
      modeRowNode,
      content))
    }

    function createWorkspaceStewardPage(actions, fallbackT) {
      return function WorkspaceStewardPage(props) {
        const t = typeof props.t === 'function' ? props.t : fallbackT
        const useWorkspaces = props.useWorkspaces
        const snapshot = useWorkspaces(value => value)
        const workspaces = snapshot && Array.isArray(snapshot.items) ? snapshot.items : []
        const phase = snapshot && snapshot.phase ? snapshot.phase : 'pending'
        const state = snapshot && snapshot.state ? snapshot.state : 'loading'

        const [query, setQuery] = useState('')
        const [filter, setFilter] = useState('all')
        const [newParent, setNewParent] = useState('')
        const [newName, setNewName] = useState('')
        const [createBusy, setCreateBusy] = useState(false)
        const [addBusy, setAddBusy] = useState(false)
        const [createError, setCreateError] = useState(null)
        const [notice, setNotice] = useState(null)
        const [busyId, setBusyId] = useState(null)
        const [renamingId, setRenamingId] = useState(null)
        const [renameDraft, setRenameDraft] = useState('')
        const [renameError, setRenameError] = useState(null)
        const [deleteId, setDeleteId] = useState(null)
        const [deleteError, setDeleteError] = useState(null)
        const [homeDir, setHomeDir] = useState('')
        const parentTouchedRef = useRef(false)
        const composingRef = useRef(false)

        useEffect(() => {
          const saved = loadParentPreference()
          if (saved) {
            parentTouchedRef.current = true
            setNewParent(saved)
          }
          let cancelled = false
          Promise.resolve()
            .then(() => actions.hostInfo())
            .then(info => {
              if (!cancelled && info) setHomeDir(info.home || '')
            })
            .catch(() => {})
          return () => {
            cancelled = true
          }
        }, [])

        useEffect(() => {
          if (parentTouchedRef.current || newParent.trim() !== '') return
          const suggested = mostCommonParent(workspaces) || homeDir
          if (suggested) setNewParent(suggested)
        }, [workspaces, homeDir, newParent])

        useEffect(() => {
          if (!notice) return undefined
          const timer = setTimeout(() => {
            setNotice(current => (current === notice ? null : current))
          }, notice.kind === 'error' ? 8000 : 5000)
          return () => clearTimeout(timer)
        }, [notice])

        useEffect(() => {
          if (renamingId !== null && !workspaces.some(item => item.workspaceId === renamingId)) {
            setRenamingId(null)
            setRenameError(null)
          }
          if (deleteId !== null && !workspaces.some(item => item.workspaceId === deleteId)) {
            setDeleteId(null)
            setDeleteError(null)
          }
        }, [workspaces, renamingId, deleteId])

        const duplicateCounts = useMemo(() => {
          const counts = new Map()
          for (const workspace of workspaces) {
            const key = String(workspace.title || '').trim()
            counts.set(key, (counts.get(key) || 0) + 1)
          }
          return counts
        }, [workspaces])

        let duplicateCount = 0
        let duplicateGroups = 0
        for (const count of duplicateCounts.values()) {
          if (count > 1) {
            duplicateGroups += 1
            duplicateCount += count
          }
        }
        const emptyCount = workspaces.filter(item => item.sessionIds.length === 0).length
        const normalizedSearch = query.trim().toLocaleLowerCase()
        const visible = workspaces.filter(workspace => {
          if (normalizedSearch) {
            const haystack = (String(workspace.title || '') + '\n' + String(workspace.path || '')).toLocaleLowerCase()
            if (!haystack.includes(normalizedSearch)) return false
          }
          if (filter === 'duplicate') return (duplicateCounts.get(String(workspace.title || '').trim()) || 0) > 1
          if (filter === 'empty') return workspace.sessionIds.length === 0
          return true
        })
        const subsetView = normalizedSearch !== '' || filter !== 'all'
        const anyRowBusy = busyId !== null

        function showNotice(kind, text) {
          setNotice({ kind, text })
        }

        function clearDelete() {
          if (busyId !== null) return
          setDeleteId(null)
          setDeleteError(null)
        }

        function startDelete(workspace) {
          if (anyRowBusy) return
          setRenamingId(null)
          setRenameError(null)
          setDeleteError(null)
          setDeleteId(workspace.workspaceId)
        }

        function startRename(workspace) {
          if (anyRowBusy) return
          setDeleteId(null)
          setDeleteError(null)
          setRenamingId(workspace.workspaceId)
          setRenameDraft(workspace.title || '')
          setRenameError(null)
        }

        function cancelRename() {
          if (anyRowBusy) return
          setRenamingId(null)
          setRenameError(null)
        }

        async function commitRename(workspace) {
          if (anyRowBusy) return
          const nextTitle = renameDraft.trim()
          if (nextTitle === '') {
            setRenameError(t('rename.errorEmpty'))
            return
          }
          if (nextTitle === workspace.title) {
            setRenamingId(null)
            setRenameError(null)
            return
          }
          const conflict = workspaces.some(other =>
            other.workspaceId !== workspace.workspaceId && String(other.title || '').trim() === nextTitle)
          if (conflict) {
            setRenameError(t('rename.errorDuplicate'))
            return
          }
          setBusyId(workspace.workspaceId)
          setRenameError(null)
          try {
            await actions.renameWorkspace(workspace.workspaceId, nextTitle)
            setRenamingId(null)
            setRenameDraft('')
            showNotice('success', format(t, 'notice.renamed', { name: nextTitle }))
          } catch (error) {
            setRenameError(format(t, 'rename.errorFailed', { message: readableError(t, error) }))
          } finally {
            setBusyId(null)
          }
        }

        async function removeWorkspace(workspace) {
          if (anyRowBusy) return
          setBusyId(workspace.workspaceId)
          setDeleteError(null)
          try {
            await actions.removeWorkspace(workspace.workspaceId)
            setDeleteId(null)
            showNotice('success', format(t, 'notice.removed', {
              name: workspace.title || t('badge.untitled'),
            }))
          } catch (error) {
            setDeleteError(format(t, 'remove.errorFailed', { message: readableError(t, error) }))
          } finally {
            setBusyId(null)
          }
        }

        async function moveWorkspace(workspace, delta) {
          if (anyRowBusy || subsetView) return
          const index = workspaces.findIndex(item => item.workspaceId === workspace.workspaceId)
          const nextIndex = index + delta
          if (index < 0 || nextIndex < 0 || nextIndex >= workspaces.length) return
          const beforeId = delta < 0
            ? workspaces[nextIndex].workspaceId
            : (workspaces[nextIndex + 1] ? workspaces[nextIndex + 1].workspaceId : undefined)
          setBusyId(workspace.workspaceId)
          try {
            await actions.reorderWorkspace(workspace.workspaceId, beforeId)
            showNotice('success', t('notice.reordered'))
          } catch (error) {
            showNotice('error', format(t, 'error.reorder', { message: readableError(t, error) }))
          } finally {
            setBusyId(null)
          }
        }

        async function openWorkspace(workspace) {
          if (anyRowBusy) return
          setBusyId(workspace.workspaceId)
          try {
            await actions.openWorkspace(workspace.workspaceId)
          } catch (error) {
            showNotice('error', format(t, 'error.open', { message: readableError(t, error) }))
            setBusyId(null)
          }
        }

        async function pickParent() {
          if (createBusy) return
          try {
            const picked = await actions.pickDirectory()
            if (typeof picked === 'string' && picked.trim() !== '') {
              const clean = cleanPath(picked)
              parentTouchedRef.current = true
              setNewParent(clean)
              rememberParentPreference(clean)
              setCreateError(null)
            }
          } catch (error) {
            setCreateError(format(t, 'error.pickLocation', { message: readableError(t, error) }))
          }
        }

        async function createWorkspace(event) {
          if (event && typeof event.preventDefault === 'function') event.preventDefault()
          if (createBusy) return
          const parent = cleanPath(newParent)
          const name = newName.trim()
          if (!parent) {
            setCreateError(t('error.needLocation'))
            return
          }
          if (!name) {
            setCreateError(t('error.needName'))
            return
          }
          if (name === '.' || name === '..' || /[\\/]/.test(name) || /[\u0000-\u001f\u007f]/.test(name)) {
            setCreateError(t('error.badName'))
            return
          }
          setCreateBusy(true)
          setCreateError(null)
          let target = joinPath(parent, name)
          let directoryError = null
          try {
            const made = await actions.createDirectory(parent, name)
            if (typeof made === 'string' && made.trim() !== '') target = made
          } catch (error) {
            // The folder may already exist. Adding it below is the useful fallback;
            // if that also fails, the directory error is the better diagnostic.
            directoryError = error
          }
          try {
            const existingIds = new Set(workspaces.map(item => item.workspaceId))
            const workspace = await actions.addWorkspace(target)
            parentTouchedRef.current = true
            rememberParentPreference(parent)
            setNewName('')
            if (existingIds.has(workspace.workspaceId)) {
              showNotice('success', format(t, 'notice.already', { name: workspace.title }))
            } else {
              showNotice('success', format(t, 'notice.created', { name: workspace.title }))
            }
          } catch (error) {
            setCreateError(format(t, 'error.create', { message: readableError(t, directoryError || error) }))
          } finally {
            setCreateBusy(false)
          }
        }

        async function addExistingFolder() {
          if (addBusy || createBusy) return
          setAddBusy(true)
          setCreateError(null)
          let picked = null
          try {
            picked = await actions.pickDirectory()
          } catch (error) {
            setCreateError(format(t, 'error.pickLocation', { message: readableError(t, error) }))
            setAddBusy(false)
            return
          }
          if (typeof picked !== 'string' || picked.trim() === '') {
            setAddBusy(false)
            return
          }
          try {
            const existingIds = new Set(workspaces.map(item => item.workspaceId))
            const workspace = await actions.addWorkspace(cleanPath(picked))
            if (existingIds.has(workspace.workspaceId)) {
              showNotice('success', format(t, 'notice.already', { name: workspace.title }))
            } else {
              showNotice('success', format(t, 'notice.created', { name: workspace.title }))
            }
          } catch (error) {
            setCreateError(format(t, 'error.addExisting', { message: readableError(t, error) }))
          } finally {
            setAddBusy(false)
          }
        }

        function renderRow(workspace) {
          const isEditing = renamingId === workspace.workspaceId
          const isConfirming = deleteId === workspace.workspaceId
          const rowBusy = busyId === workspace.workspaceId
          const title = workspace.title || t('badge.untitled')
          const titleKey = String(workspace.title || '').trim()
          const sameNameCount = duplicateCounts.get(titleKey) || 1
          const globalIndex = workspaces.findIndex(item => item.workspaceId === workspace.workspaceId)
          const upLocked = anyRowBusy || subsetView || globalIndex <= 0
          const downLocked = anyRowBusy || subsetView || globalIndex < 0 || globalIndex >= workspaces.length - 1
          const moveUpTitle = subsetView ? t('reorder.locked') : t('action.up')
          const moveDownTitle = subsetView ? t('reorder.locked') : t('action.down')
          const sessionText = workspace.sessionIds.length === 0
            ? t('badge.noSessions')
            : format(t, 'badge.sessions', { count: workspace.sessionIds.length })

          return h(
            'li',
            {
              key: workspace.workspaceId,
              className: 'dsh-ws-row' + (rowBusy ? ' isBusy' : ''),
              'aria-busy': rowBusy ? 'true' : undefined,
            },
            h(
              'div',
              { className: 'dsh-ws-rowMain' },
              isEditing
                ? h(
                    'div',
                    { className: 'dsh-ws-rename' },
                    h('input', {
                      className: 'dsh-ws-input',
                      value: renameDraft,
                      'aria-label': t('rename.label'),
                      autoFocus: true,
                      onFocus: event => event.currentTarget.select(),
                      onChange: event => {
                        setRenameDraft(event.currentTarget.value)
                        if (renameError) setRenameError(null)
                      },
                      onCompositionStart: () => {
                        composingRef.current = true
                      },
                      onCompositionEnd: () => {
                        composingRef.current = false
                      },
                      onKeyDown: event => {
                        if (event.key === 'Enter' && !composingRef.current) {
                          event.preventDefault()
                          void commitRename(workspace)
                        } else if (event.key === 'Escape') {
                          event.preventDefault()
                          cancelRename()
                        }
                      },
                    }),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsh-ws-btn dsh-ws-btn-primary',
                        disabled: rowBusy || renameDraft.trim() === '',
                        onClick: () => void commitRename(workspace),
                      },
                      t('action.save'),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsh-ws-btn',
                        disabled: rowBusy,
                        onClick: cancelRename,
                      },
                      t('action.cancel'),
                    ),
                  )
                : h(
                    'div',
                    { className: 'dsh-ws-rowTitleLine' },
                    h('span', { className: 'dsh-ws-rowTitle' }, title),
                    h('span', { className: 'dsh-ws-badge' }, sessionText),
                    sameNameCount > 1
                      ? h('span', { className: 'dsh-ws-badge isWarn' }, format(t, 'badge.duplicate', { count: sameNameCount }))
                      : null,
                  ),
              isEditing && renameError
                ? h('p', { className: 'dsh-ws-error', role: 'alert' }, renameError)
                : null,
              !isEditing ? h('div', { className: 'dsh-ws-rowPath', title: workspace.path }, workspace.path) : null,
              isConfirming
                ? h(
                    'div',
                    { className: 'dsh-ws-removeBox', role: 'group', 'aria-label': t('remove.title') },
                    h(
                      'div',
                      { className: 'dsh-ws-removeText' },
                      h('strong', null, t('remove.title')),
                      h('span', null, format(t, 'remove.named', { name: title }) + ' ' + t('remove.body')),
                    ),
                    h(
                      'div',
                      { className: 'dsh-ws-removeActions' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dsh-ws-btn',
                          disabled: rowBusy,
                          onClick: clearDelete,
                          autoFocus: true,
                        },
                        t('action.cancel'),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dsh-ws-btn dsh-ws-btn-danger',
                          disabled: rowBusy,
                          onClick: () => void removeWorkspace(workspace),
                        },
                        rowBusy ? t('remove.working') : t('action.remove'),
                      ),
                    ),
                    deleteError
                      ? h('p', { className: 'dsh-ws-error', role: 'alert', style: { width: '100%' } }, deleteError)
                      : null,
                  )
                : null,
            ),
            !isEditing && !isConfirming
              ? h(
                  'div',
                  { className: 'dsh-ws-rowActions' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-ws-btn dsh-ws-btn-outline',
                      disabled: anyRowBusy,
                      onClick: () => void openWorkspace(workspace),
                    },
                    t('action.open'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-ws-btn',
                      disabled: anyRowBusy,
                      onClick: () => startRename(workspace),
                    },
                    h(Glyph, { name: 'pencil', size: 14 }),
                    t('action.rename'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-ws-btn dsh-ws-btn-icon',
                      'aria-label': t('action.up'),
                      title: moveUpTitle,
                      disabled: upLocked,
                      onClick: () => void moveWorkspace(workspace, -1),
                    },
                    h(Glyph, { name: 'up', size: 15 }),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-ws-btn dsh-ws-btn-icon',
                      'aria-label': t('action.down'),
                      title: moveDownTitle,
                      disabled: downLocked,
                      onClick: () => void moveWorkspace(workspace, 1),
                    },
                    h(Glyph, { name: 'down', size: 15 }),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-ws-btn',
                      disabled: anyRowBusy,
                      onClick: () => startDelete(workspace),
                    },
                    h(Glyph, { name: 'trash', size: 14 }),
                    t('action.remove'),
                  ),
                )
              : null,
          )
        }

        const stats = [
          {
            key: 'total',
            value: workspaces.length,
            label: t('stat.total'),
            hint: t('stat.totalHint'),
            warn: false,
          },
          {
            key: 'duplicate',
            value: duplicateCount,
            label: t('stat.duplicate'),
            hint: format(t, 'stat.duplicateHint', { groups: duplicateGroups }),
            warn: duplicateGroups > 0,
          },
          {
            key: 'empty',
            value: emptyCount,
            label: t('stat.empty'),
            hint: t('stat.emptyHint'),
            warn: false,
          },
        ]

        const filterOptions = [
          { key: 'all', label: t('filter.all'), count: workspaces.length },
          { key: 'duplicate', label: t('filter.duplicate'), count: duplicateCount },
          { key: 'empty', label: t('filter.empty'), count: emptyCount },
        ]

        let listBody
        if (workspaces.length === 0) {
          if (state === 'error') {
            listBody = h('div', { className: 'dsh-ws-loading', role: 'alert' },
              format(t, 'list.loadError', { message: readableError(t, snapshot.error) }))
          } else if (phase !== 'ready') {
            listBody = h('div', { className: 'dsh-ws-loading', role: 'status' }, t('list.loading'))
          } else {
            listBody = h(
              'div',
              { className: 'dsh-ws-empty' },
              h('span', { className: 'dsh-ws-emptyIcon' }, h(Glyph, { name: 'folder', size: 20 })),
              h('p', { className: 'dsh-ws-emptyTitle' }, t('list.emptyNone')),
              h('p', { className: 'dsh-ws-emptyHint' }, t('list.emptyNoneHint')),
            )
          }
        } else if (visible.length === 0) {
          listBody = h(
            'div',
            { className: 'dsh-ws-empty' },
            h('span', { className: 'dsh-ws-emptyIcon' }, h(Glyph, { name: 'search', size: 20 })),
            h('p', { className: 'dsh-ws-emptyTitle' }, t('list.emptyFiltered')),
            h('p', { className: 'dsh-ws-emptyHint' }, t('list.emptyFilteredHint')),
          )
        } else {
          listBody = h(
            'ul',
            { className: 'dsh-ws-list', 'aria-busy': anyRowBusy ? 'true' : undefined },
            visible.map(renderRow),
          )
        }

        return h(
          'div',
          { className: 'dsh-ws-page' },
          h('style', null, CSS),
          h(
            'div',
            { className: 'dsh-ws-scroll' },
            h(
              'div',
              { className: 'dsh-ws-content' },
              h(
                'header',
                { className: 'dsh-ws-header' },
                h(
                  'div',
                  { className: 'dsh-ws-titleGroup' },
                  h('span', { className: 'dsh-ws-titleIcon' }, h(WorkspaceStewardIcon, { size: 22, active: true })),
                  h(
                    'div',
                    null,
                    h('h1', null, t('title')),
                    h('p', null, t('subtitle')),
                  ),
                ),
              ),
              notice
                ? h(
                    'div',
                    {
                      className: 'dsh-ws-notice ' + (notice.kind === 'error' ? 'isError' : 'isSuccess'),
                      role: notice.kind === 'error' ? 'alert' : 'status',
                    },
                    h(Glyph, { name: notice.kind === 'error' ? 'alert' : 'check', size: 15 }),
                    h('span', { className: 'dsh-ws-noticeText' }, notice.text),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsh-ws-btn dsh-ws-btn-icon',
                        'aria-label': t('action.dismiss'),
                        onClick: () => setNotice(null),
                      },
                      h(Glyph, { name: 'x', size: 14 }),
                    ),
                  )
                : null,
              h(
                'section',
                { className: 'dsh-ws-stats', 'aria-label': t('stats.label') },
                stats.map(item => h(
                  'div',
                  { key: item.key, className: 'dsh-ws-stat' + (item.warn ? ' isWarn' : '') },
                  h('div', { className: 'dsh-ws-statValue' }, String(item.value)),
                  h('div', { className: 'dsh-ws-statLabel' }, item.label),
                  h('div', { className: 'dsh-ws-statHint' }, item.hint),
                )),
              ),
              duplicateGroups > 0 && filter !== 'duplicate'
                ? h(
                    'div',
                    { className: 'dsh-ws-banner' },
                    h(Glyph, { name: 'alert', size: 16 }),
                    h('span', { className: 'dsh-ws-bannerText' },
                      format(t, 'hint.duplicates', { groups: duplicateGroups })),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsh-ws-btn dsh-ws-btn-outline',
                        onClick: () => {
                          setFilter('duplicate')
                          setTimeout(() => {
                            const target = document.querySelector('.dsh-ws-listHead')
                            if (!target) return
                            target.scrollIntoView({ block: 'start', behavior: 'smooth' })
                            target.focus({ preventScroll: true })
                          }, 0)
                        },
                      },
                      t('hint.viewDuplicates'),
                    ),
                  )
                : null,
              h(
                'form',
                { className: 'dsh-ws-create', onSubmit: createWorkspace, 'aria-labelledby': 'dsh-ws-create-title' },
                h(
                  'div',
                  null,
                  h('h2', { id: 'dsh-ws-create-title', className: 'dsh-ws-sectionTitle' }, t('create.title')),
                  h('p', { className: 'dsh-ws-sectionSub' }, t('create.subtitle')),
                ),
                h(
                  'div',
                  { className: 'dsh-ws-createGrid' },
                  h(
                    'div',
                    { className: 'dsh-ws-field' },
                    h('label', { htmlFor: PARENT_INPUT_ID }, t('field.location')),
                    h(
                      'div',
                      { className: 'dsh-ws-pathControl' },
                      h('input', {
                        id: PARENT_INPUT_ID,
                        className: 'dsh-ws-input',
                        value: newParent,
                        placeholder: t('field.locationPlaceholder'),
                        disabled: createBusy,
                        onChange: event => {
                          parentTouchedRef.current = true
                          setNewParent(event.currentTarget.value)
                          if (createError) setCreateError(null)
                        },
                      }),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'dsh-ws-btn dsh-ws-btn-outline',
                          disabled: createBusy,
                          onClick: pickParent,
                        },
                        t('action.chooseLocation'),
                      ),
                    ),
                  ),
                  h(
                    'div',
                    { className: 'dsh-ws-field' },
                    h('label', { htmlFor: NAME_INPUT_ID }, t('field.folderName')),
                    h('input', {
                      id: NAME_INPUT_ID,
                      className: 'dsh-ws-input',
                      value: newName,
                      placeholder: t('field.folderNamePlaceholder'),
                      disabled: createBusy,
                      onChange: event => {
                        setNewName(event.currentTarget.value)
                        if (createError) setCreateError(null)
                      },
                    }),
                  ),
                  h(
                    'button',
                    {
                      type: 'submit',
                      className: 'dsh-ws-btn dsh-ws-btn-primary dsh-ws-createBtn',
                      disabled: createBusy || addBusy,
                    },
                    createBusy ? t('action.creating') : t('action.create'),
                  ),
                ),
                createError ? h('p', { className: 'dsh-ws-error', role: 'alert' }, createError) : null,
                h(
                  'div',
                  { className: 'dsh-ws-createFoot' },
                  h('p', { className: 'dsh-ws-helper' }, t('create.helper')),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-ws-btn',
                      disabled: createBusy || addBusy,
                      onClick: addExistingFolder,
                    },
                    addBusy ? t('action.adding') : t('action.addExisting'),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'dsh-ws-toolbar' },
                h(
                  'div',
                  { className: 'dsh-ws-filters', role: 'group', 'aria-label': t('filter.label') },
                  filterOptions.map(option => h(
                    'button',
                    {
                      key: option.key,
                      type: 'button',
                      className: 'dsh-ws-filter',
                      'aria-pressed': filter === option.key ? 'true' : 'false',
                      onClick: () => setFilter(option.key),
                    },
                    option.label,
                    h('span', { className: 'dsh-ws-filterCount' }, String(option.count)),
                  )),
                ),
                h(
                  'label',
                  { className: 'dsh-ws-search', htmlFor: SEARCH_INPUT_ID },
                  h(Glyph, { name: 'search', size: 15 }),
                  h('input', {
                    id: SEARCH_INPUT_ID,
                    type: 'text',
                    value: query,
                    placeholder: t('toolbar.searchPlaceholder'),
                    'aria-label': t('toolbar.searchLabel'),
                    onChange: event => setQuery(event.currentTarget.value),
                  }),
                  query !== ''
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'dsh-ws-btn dsh-ws-btn-icon',
                          'aria-label': t('action.clearSearch'),
                          onClick: () => setQuery(''),
                        },
                        h(Glyph, { name: 'x', size: 14 }),
                      )
                    : null,
                ),
              ),
              h(
                'div',
                { className: 'dsh-ws-listHead', tabIndex: -1 },
                h(
                  'div',
                  { className: 'dsh-ws-listTitle' },
                  h('h2', null, t('list.heading')),
                  h('span', { className: 'dsh-ws-listMeta' }, t('list.orderHint')),
                ),
                h(
                  'span',
                  { className: 'dsh-ws-listMeta' },
                  format(t, 'toolbar.showing', { shown: visible.length, total: workspaces.length }),
                ),
              ),
              listBody,
            ),
          ),
        )
      }
    }

    return {
      inject: ['slots', 'locale', 'workspaces', 'uiWorkspace'],
      apply(ctx) {
        ctx.effect(() => {
          const disposeZh = ctx.locale.register(NS, 'zh', zh)
          const disposeEn = ctx.locale.register(NS, 'en', en)
          return () => {
            disposeEn()
            disposeZh()
          }
        }, 'workspace-steward: dictionaries')

        const t = ctx.locale.bind(NS)
        async function hostRequest(route, init) {
          const response = await fetch('/api/workspace-steward' + route, {
            credentials: 'same-origin',
            ...init,
          })
          let body = null
          try {
            body = await response.json()
          } catch {}
          if (!response.ok || !body || body.ok !== true) {
            const error = new Error(body && body.error && typeof body.error.message === 'string'
              ? body.error.message
              : 'Host request failed (' + response.status + ').')
            error.code = body && body.error && typeof body.error.code === 'string' ? body.error.code : 'request-failed'
            throw error
          }
          return body
        }
        const newSessionStore = createNewSessionStore()
        const actions = {
          hostInfo: () => hostRequest('/info', { method: 'GET' }),
          pickDirectory: () => ctx.uiWorkspace.pickDirectory(),
          createDirectory: async (parent, name) => {
            const result = await hostRequest('/create-directory', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ parent, name }),
            })
            return result.path
          },
          addWorkspace: path => ctx.workspaces.create({ path }),
          renameWorkspace: (workspaceId, title) => ctx.workspaces.rename(workspaceId, title),
          removeWorkspace: workspaceId => ctx.workspaces.delete(workspaceId),
          reorderWorkspace: (workspaceId, beforeWorkspaceId) => ctx.workspaces.insertBefore(workspaceId, beforeWorkspaceId),
          openWorkspace: workspaceId => ctx.uiWorkspace.openWorkspace(workspaceId),
          startSession: (workspaceId, options) => ctx.uiWorkspace.startSession(workspaceId, options),
          openManager: () => ctx.get('layout')?.selectPanel(PANEL_ID),
        }
        const Page = createWorkspaceStewardPage(actions, t)

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
          inject: () => ({ translate: t }),
        }, Page))

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 20,
          label: () => t('panel'),
          locale: NS,
        }, WorkspaceStewardIcon))

        ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
          name: 'sidebar.session.action',
          id: 'workspace-steward.new-session',
          order: 0,
          inject: () => ({ openChooser: () => newSessionStore.open() }),
        }, NewSessionTrigger))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'workspace-steward.new-session',
          locale: NS,
          inject: () => ({ store: newSessionStore, actions, translate: t }),
        }, NewSessionOverlay))
      },
    }
  },
})
