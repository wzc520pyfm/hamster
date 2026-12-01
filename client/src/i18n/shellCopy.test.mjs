/**
 * Shell hierarchy pass — locked copy + warm-paper surface contracts (no React mount).
 * Official EN/ZH strings must stay verbatim; approval dock must not expose Approve.
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const src = (...parts) => path.join(root, 'src', ...parts)

function read(rel) {
  return fs.readFileSync(src(...rel.split('/')), 'utf8')
}

test('official EN/ZH task / control / approval / freshness copy stay locked', async () => {
  const {
    TASK_STATUS,
    CONTROL_STATUS,
    APPROVAL_STATUS,
    FRESHNESS,
    getCopy,
    approvalActionLabel,
  } = await import('./messages.ts')

  assert.equal(TASK_STATUS.queued.en, 'Queued')
  assert.equal(TASK_STATUS.queued.zh, '排队')
  assert.equal(TASK_STATUS.running.en, 'Running')
  assert.equal(TASK_STATUS.running.zh, '运行中')
  assert.equal(TASK_STATUS.waiting_for_approval.en, 'Waiting for approval')
  assert.equal(TASK_STATUS.waiting_for_approval.zh, '等待审批')
  assert.equal(TASK_STATUS.succeeded.en, 'Succeeded')
  assert.equal(TASK_STATUS.succeeded.zh, '已成功')
  assert.equal(TASK_STATUS.failed.en, 'Failed')
  assert.equal(TASK_STATUS.failed.zh, '已失败')
  assert.equal(TASK_STATUS.cancelled.en, 'Cancelled')
  assert.equal(TASK_STATUS.cancelled.zh, '已取消')

  assert.equal(CONTROL_STATUS.received.en, 'Received')
  assert.equal(CONTROL_STATUS.received.zh, '已收到')
  assert.equal(CONTROL_STATUS.pending_apply.en, 'Pending apply')
  assert.equal(CONTROL_STATUS.pending_apply.zh, '待应用')
  assert.equal(CONTROL_STATUS.applied.en, 'Applied')
  assert.equal(CONTROL_STATUS.applied.zh, '已应用')

  assert.equal(APPROVAL_STATUS.pending.en, 'Needs approval')
  assert.equal(APPROVAL_STATUS.pending.zh, '需要批准')
  assert.equal(APPROVAL_STATUS.approved.en, 'Approved for this action only')
  assert.equal(APPROVAL_STATUS.approved.zh, '仅批准此次动作')
  assert.equal(APPROVAL_STATUS.denied.en, 'Denied')
  assert.equal(APPROVAL_STATUS.denied.zh, '已拒绝')
  assert.equal(
    APPROVAL_STATUS.expired.en,
    'Expired — not approved, so it did not run',
  )
  assert.equal(APPROVAL_STATUS.expired.zh, '已过期，未获批准，动作未执行')
  assert.equal(APPROVAL_STATUS.invalidated.en, 'Invalidated — approve again')
  assert.equal(APPROVAL_STATUS.invalidated.zh, '已失效，请重新审批')

  assert.equal(FRESHNESS.stale.en, 'Stale — still showing last success')
  assert.equal(FRESHNESS.stale.zh, '仍显示上次成功结果')
  assert.equal(
    FRESHNESS.refreshFailed.en,
    'Refresh failed — still showing last success',
  )
  assert.equal(FRESHNESS.refreshFailed.zh, '刷新失败，仍保留上次成功结果')
  assert.match(FRESHNESS.lastSucceeded.en('noon'), /Last succeeded at noon/)
  assert.match(FRESHNESS.lastSucceeded.zh('中午'), /上次成功：中午/)

  const en = getCopy('en')
  const zh = getCopy('zh')
  assert.equal(en.send, 'Send')
  assert.equal(zh.send, '发送')
  assert.equal(en.deny, 'Deny')
  assert.equal(zh.deny, '拒绝')
  assert.equal(en.approveThisAction, 'Approve this action')
  assert.equal(zh.approveThisAction, '批准此次动作')
  assert.equal(en.viewDetails, 'View details')
  assert.equal(zh.viewDetails, '查看详情')
  assert.equal(en.checkProgress, 'Check progress')
  assert.equal(zh.checkProgress, '查看进度')
  assert.equal(en.cancel, 'Cancel this task')
  assert.equal(zh.cancel, '取消此任务')
  assert.equal(en.steer, 'Steer this task')
  assert.equal(zh.steer, '转向此任务')
  assert.equal(en.openDashboard, 'Open dashboard')
  assert.equal(zh.openDashboard, '打开 Dashboard')
  assert.equal(
    en.composerPlaceholder,
    'Message Hamster… Use “start task: …” to dispatch.',
  )
  assert.equal(
    zh.composerPlaceholder,
    '给 Hamster 发消息… 用 “start task: …” 派发任务。',
  )
  assert.equal(
    en.noMessages,
    'No messages yet. Dispatch a task or ask a question.',
  )
  assert.equal(zh.noMessages, '还没有消息。可以派发任务或直接提问。')
  assert.equal(en.preview, 'Private preview')
  assert.equal(zh.preview, 'Private preview')
  assert.equal(en.connectGateTitle, 'Connect to Hamster')
  assert.equal(zh.connectGateTitle, '连接Hamster')
  assert.equal(en.connectAddressLabel, 'Client origin')
  assert.equal(zh.connectAddressLabel, '客户端源地址')
  assert.equal(en.connecting, 'Connecting…')
  assert.equal(zh.connecting, '正在连接…')
  assert.equal(en.updatesCount(3), '3 updates')
  assert.equal(zh.updatesCount(3), '3 条更新')
  assert.equal(
    approvalActionLabel('create_or_start_isolated_desktop', null, 'en'),
    'Create or start the isolated desktop',
  )
  assert.equal(
    approvalActionLabel('create_or_start_isolated_desktop', null, 'zh'),
    '创建或启动隔离桌面',
  )

  // Forbidden PiBot-style permission copy must never appear.
  const messagesSrc = read('i18n/messages.ts')
  for (const banned of ['Allow this time', 'Always allow', 'Approve all', 'Full Access']) {
    assert.equal(messagesSrc.includes(banned), false, `banned copy present: ${banned}`)
  }
})

test('shell is full-bleed warm paper: floating sheet, no cold centering stage', () => {
  const shell = read('components/Shell.tsx')
  assert.equal(shell.includes('max-w-6xl'), false)
  assert.equal(shell.includes('md:p-4'), false)
  assert.equal(shell.includes('md:gap-4'), false)
  assert.match(shell, /data-shell-fullbleed="true"/)
  assert.match(shell, /data-shell-warm-paper="true"/)
  assert.match(shell, /--shell-sidebar-width/)
  assert.match(shell, /data-testid="shell-sheet"/)
  assert.match(shell, /color-canvas/)
  assert.match(shell, /color-sheet/)
  assert.match(shell, /radius-sheet/)
  assert.match(shell, /shadow-sheet/)
  // No vertical hard rule between sidebar and sheet.
  assert.equal(shell.includes('border-r border-[var(--color-border)]'), false)
  // Selected nav uses sunken surface, not a cold-blue selected bar.
  assert.match(shell, /color-sunken/)
  assert.equal(shell.includes('eef3f7'), false)
  assert.equal(shell.includes('f3f6f9'), false)
})

test('sidebar/top-bar brand mark uses mascot icon beside plain-text Hamster', () => {
  const shell = read('components/Shell.tsx')
  assert.match(shell, /data-testid="shell-brand-mark"/)
  assert.match(shell, /\/icons\/hamster-mark\.png/)
  assert.match(shell, /\{t\.brand\}/)
  assert.match(shell, /\{t\.preview\}/)
  // Marketing sheet copy must not enter the shell chrome.
  for (const banned of ['你的贴心 AI 助手', '有我在，更轻松！', '仓鼠']) {
    assert.equal(shell.includes(banned), false, `banned marketing copy in Shell: ${banned}`)
  }
})

test('narrow drawer keeps official Close menu fully inside the panel', async () => {
  const shell = read('components/Shell.tsx')
  const { getCopy } = await import('./messages.ts')
  assert.equal(getCopy('en').closeMenu, 'Close menu')
  assert.equal(getCopy('zh').closeMenu, '关闭菜单')
  assert.equal(getCopy('en').openMenu, 'Menu')
  assert.equal(getCopy('zh').openMenu, '菜单')
  assert.equal(getCopy('en').brand, 'Hamster')
  assert.equal(getCopy('zh').brand, 'Hamster')
  // Close control is rendered inside the drawer panel, not on the obscured top bar.
  assert.match(shell, /data-testid="shell-drawer"/)
  const drawerIdx = shell.indexOf('data-testid="shell-drawer"')
  // Prefer the visible button label (not the backdrop aria-label={t.closeMenu}).
  const closeChildIdx = shell.indexOf('>\n                  {t.closeMenu}', drawerIdx)
  assert.ok(drawerIdx > 0)
  assert.ok(closeChildIdx > drawerIdx, 'Close menu must render inside the drawer')
  // Top-bar open control must not switch to Close menu (that was the clip).
  const narrowHeader = shell.slice(
    shell.indexOf('Narrow top bar — lives inside the sheet'),
    shell.indexOf('standalone && location.pathname'),
  )
  assert.equal(narrowHeader.includes('{t.closeMenu}'), false)
  assert.match(narrowHeader, /\{t\.openMenu\}/)
  // Close menu keeps whitespace-nowrap so the official label stays fully visible.
  const closeBtnSlice = shell.slice(Math.max(drawerIdx, closeChildIdx - 400), closeChildIdx)
  assert.match(closeBtnSlice, /whitespace-nowrap/)
  assert.match(closeBtnSlice, /shrink-0/)
})

test('narrow drawer brand wordmark cannot shrink-to-clip; header may wrap', () => {
  const shell = read('components/Shell.tsx')
  assert.match(shell, /data-testid="shell-drawer-header"/)
  assert.match(shell, /data-testid="shell-drawer-brand"/)
  const drawerIdx = shell.indexOf('data-testid="shell-drawer"')
  const headerIdx = shell.indexOf('data-testid="shell-drawer-header"', drawerIdx)
  const brandIdx = shell.indexOf('data-testid="shell-drawer-brand"', headerIdx)
  const closeInHeaderIdx = shell.indexOf('>\n                  {t.closeMenu}', headerIdx)
  assert.ok(headerIdx > drawerIdx)
  assert.ok(brandIdx > headerIdx)
  assert.ok(closeInHeaderIdx > brandIdx, 'Close menu stays in the drawer header')
  // Include the header className (just before the test id) so flex-wrap is locked.
  const headerBlock = shell.slice(Math.max(drawerIdx, headerIdx - 160), closeInHeaderIdx)
  assert.match(headerBlock, /flex-wrap/)
  // Brand cluster + wordmark must not be truncatable (min-w-0 / truncate / ellipsis).
  const brandBlock = shell.slice(headerIdx, brandIdx + 220)
  assert.match(brandBlock, /whitespace-nowrap/)
  assert.equal(brandBlock.includes('min-w-0'), false)
  assert.equal(brandBlock.includes('truncate'), false)
  assert.equal(brandBlock.includes('text-ellipsis'), false)
  assert.equal(brandBlock.includes('overflow-hidden'), false)
})

test('default control-plane title maps to locked t.mainConversation for sidebar subtitle', async () => {
  const shell = read('components/Shell.tsx')
  const { getCopy } = await import('./messages.ts')
  assert.equal(getCopy('en').mainConversation, 'Main conversation')
  assert.equal(getCopy('zh').mainConversation, '主对话')
  assert.match(shell, /conversationTitle === 'Main conversation'/)
  assert.match(shell, /t\.mainConversation/)
  assert.match(shell, /data-testid="shell-conversation-subtitle"/)
  assert.match(shell, /conversationSubtitle/)
})

test('conversation messages are bubbles without visible USER/ASSISTANT labels', () => {
  const page = read('pages/ConversationPage.tsx')
  // Role may appear in data-role / aria-label wiring, but not as a visible text node.
  assert.equal(page.includes('>{message.role}<'), false)
  assert.equal(page.includes('uppercase tracking-wide'), false)
  assert.match(page, /data-testid="chat-bubble"/)
  assert.match(page, /aria-label=\{isUser \? t\.messageRoleUser : t\.messageRoleAssistant\}/)
  assert.match(page, /color-bubble-user/)
  assert.match(page, /color-bubble-assistant/)
  assert.match(page, /radius-composer/)
  assert.match(page, /data-testid="conversation-composer"/)
  assert.match(page, /ExpandableIdentifiers/)
  assert.match(page, /data-conversation-id/)
  // Circular send: accessible name required; arrow-only visible style (no clipped 发).
  assert.match(page, /aria-label=\{t\.send\}/)
  assert.match(page, /data-testid="conversation-send"/)
  assert.equal(/>\s*\{t\.send\}\s*</.test(page), false)
  // Quiet header control — Show identifiers is not a competing subtitle.
  assert.match(page, /quiet/)
})

test('task cards collapse ids, keep failure + receipts visible, use N updates', () => {
  const card = read('components/TaskCard.tsx')
  assert.match(card, /data-testid="task-card"/)
  assert.match(card, /ExpandableIdentifiers/)
  assert.match(card, /data-testid="task-failure-reason"/)
  assert.match(card, /data-testid="task-control-receipt"/)
  assert.match(card, /t\.updatesCount/)
  assert.equal(card.includes('t.events'), false)
  assert.equal(/#{ev\.seq}/.test(card), false)
  assert.match(card, /t\.checkProgress/)
  assert.match(card, /t\.cancel/)
  assert.match(card, /t\.steer/)
  assert.match(card, /t\.openDashboard/)
  assert.match(card, /color-raised/)
})

test('approval dock has View details + Deny only; full card Deny then Approve', () => {
  const dock = read('components/PendingApprovalDock.tsx')
  const full = read('components/ApprovalCard.tsx')

  assert.match(dock, /data-testid="pending-approvals-dock"/)
  assert.match(dock, /max-h-\[min\(28vh,16rem\)\]/)
  assert.match(dock, /approval-view-details/)
  assert.match(dock, /approval-deny/)
  assert.equal(dock.includes('approval-approve'), false)
  assert.equal(dock.includes('approveThisAction'), false)
  assert.match(dock, /\/approvals\?id=/)

  assert.match(full, /data-testid="approval-full-action"/)
  assert.match(full, /data-testid="approval-full-params"/)
  assert.match(full, /data-testid="approval-full-expires"/)
  assert.match(full, /data-testid="approval-actions"/)
  assert.match(full, /data-testid="approval-deny"/)
  assert.match(full, /data-testid="approval-approve"/)
  assert.match(full, /ExpandableIdentifiers/)

  const actionsIdx = full.indexOf('data-testid="approval-actions"')
  const denyIdx = full.indexOf('data-testid="approval-deny"', actionsIdx)
  const approveIdx = full.indexOf('data-testid="approval-approve"', actionsIdx)
  assert.ok(actionsIdx > 0)
  assert.ok(denyIdx > actionsIdx)
  assert.ok(approveIdx > denyIdx)

  // Approve primary is warm ink — never success green / green-check affordances.
  assert.match(full, /color-ink/)
  assert.equal(full.includes('#2C5E45'), false)
  assert.equal(full.includes('#1084fe'), false)
  assert.equal(full.includes('#0c64c1'), false)
  assert.equal(full.includes('#9159fe'), false)
  assert.equal(full.includes('#B83A0A'), false)
})

test('dashboard / assets / approvals pages share reading-column shell chrome', () => {
  const assets = read('pages/AssetsLibraryPage.tsx')
  const approvals = read('pages/ApprovalsPage.tsx')
  const dash = read('components/DashboardView.tsx')
  for (const src of [assets, approvals, dash]) {
    assert.match(src, /--reading-column/)
    assert.equal(src.includes('font-[family-name:var(--font-display)]'), false)
  }
  assert.match(dash, /freshnessLabel/)
  assert.match(dash, /ExpandableIdentifiers/)
})

test('tokens: warm paper palette, system font stack, Fraunces only as display token', () => {
  const css = read('index.css')
  assert.match(css, /--color-canvas: #f3f1ec/)
  assert.match(css, /--color-sheet: #fcfaf7/)
  assert.match(css, /--color-raised: #fffefb/)
  assert.match(css, /--color-sunken: #ebe8e2/)
  assert.match(css, /--color-ink: #1b1916/)
  assert.match(css, /--color-steel: #2c4f73/)
  assert.match(css, /--color-steel-foreground: #f7fbff/)
  assert.match(css, /--color-attention: #8a4e10/)
  assert.match(css, /--color-attention-wash: #f3e4c8/)
  assert.match(css, /--color-success: #2c5e45/)
  assert.match(css, /--color-destructive: #8b3a3a/)
  assert.match(css, /--color-bubble-user: #1b1916/)
  assert.match(css, /--color-bubble-assistant: #ebe8e2/)
  assert.match(css, /-apple-system/)
  assert.match(css, /--font-display: "Fraunces"/)
  assert.match(css, /--radius-composer: 1\.5rem/)
  assert.match(css, /--bubble-max: 36rem/)
  // Forbidden cold wash / reference-product colors must not ship as tokens.
  assert.equal(css.includes('#eef3f7'), false)
  assert.equal(css.includes('#f3f6f9'), false)
  assert.equal(css.includes('#B83A0A'), false)
  assert.equal(css.includes('#F5F4F2'), false)
  assert.equal(css.includes('#FCFBF9'), false)
  assert.equal(css.includes('#E8E4DC'), false)
  assert.equal(css.includes('radial-gradient(1200px'), false)
})
