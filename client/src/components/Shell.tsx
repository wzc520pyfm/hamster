import { useEffect, useId, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { PwaUpdateBanner } from '@/components/PwaUpdateBanner'
import { InstallPrompt } from '@/components/InstallPrompt'
import { useLocale } from '@/i18n/LocaleContext'
import { isStandaloneDisplay } from '@/lib/hamsterEnv'
import { cn } from '@/lib/utils'

export function Shell({
  pendingApprovals,
  conversationTitle,
  connectionError = false,
  onRetryConnection,
}: {
  pendingApprovals: number
  conversationTitle: string
  /** Single shell-level disconnect notice — counted inside 100dvh; pages must not duplicate. */
  connectionError?: boolean
  onRetryConnection?: () => void
}) {
  const { locale, t, setLocale } = useLocale()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const panelId = useId()
  const standalone = isStandaloneDisplay()

  // Close the narrow drawer after navigation so the main column stays full-width.
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'block rounded-[10px] px-2.5 py-2 text-sm transition-colors',
      isActive
        ? 'bg-[var(--color-sunken)] text-[var(--color-ink)]'
        : 'text-[var(--color-ink)] hover:bg-[var(--color-sunken)]/70',
    )

  // Control-plane default title is the literal EN string; map it to locked locale copy.
  const conversationSubtitle =
    !conversationTitle.trim() || conversationTitle === 'Main conversation'
      ? t.mainConversation
      : conversationTitle

  const brandMark = (
    <img
      src="/icons/hamster-mark.png"
      alt=""
      width={32}
      height={32}
      draggable={false}
      className="size-8 shrink-0"
      data-testid="shell-brand-mark"
    />
  )

  const brandBlock = (
    <div className="mb-5 flex items-center gap-2 px-1">
      {brandMark}
      <div className="min-w-0">
        <div className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight text-[var(--color-ink)]">
          {t.brand}
        </div>
        <div className="mt-0.5 text-[10.5px] text-[var(--color-tertiary)]">{t.preview}</div>
      </div>
    </div>
  )

  const pendingCountBadge = (withTestId: boolean) =>
    pendingApprovals > 0 ? (
      <span
        {...(withTestId ? { 'data-testid': 'shell-pending-badge' } : {})}
        className="inline-flex min-w-[1.125rem] items-center justify-center rounded-full bg-[var(--color-attention)] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[var(--color-sheet)]"
      >
        {pendingApprovals}
      </span>
    ) : null

  const links = (
    <nav className="flex flex-col gap-0.5">
      <NavLink to="/" end className={linkClass} onClick={() => setMenuOpen(false)}>
        <div className="font-medium">{t.conversation}</div>
        <div
          className="truncate text-[11.5px] text-[var(--color-tertiary)]"
          data-testid="shell-conversation-subtitle"
        >
          {conversationSubtitle}
        </div>
      </NavLink>
      <NavLink to="/assets" className={linkClass} onClick={() => setMenuOpen(false)}>
        <div className="font-medium">{t.dashboards}</div>
      </NavLink>
      <NavLink to="/approvals" className={linkClass} onClick={() => setMenuOpen(false)}>
        <span className="inline-flex w-full items-center justify-between gap-2">
          <span className="font-medium">{t.approvals}</span>
          {pendingCountBadge(false)}
        </span>
      </NavLink>
    </nav>
  )

  const localeToggle = (
    <div className="mt-auto flex items-center gap-1 pt-3" role="group" aria-label="Language">
      <button
        type="button"
        data-testid="locale-en"
        className={cn(
          'h-8 rounded-lg px-2.5 text-xs font-medium transition-colors',
          locale === 'en'
            ? 'bg-[var(--color-sunken)] text-[var(--color-ink)]'
            : 'text-[var(--color-secondary)] hover:bg-[var(--color-sunken)]/70',
        )}
        aria-pressed={locale === 'en'}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
      <button
        type="button"
        data-testid="locale-zh"
        className={cn(
          'h-8 rounded-lg px-2.5 text-xs font-medium transition-colors',
          locale === 'zh'
            ? 'bg-[var(--color-sunken)] text-[var(--color-ink)]'
            : 'text-[var(--color-secondary)] hover:bg-[var(--color-sunken)]/70',
        )}
        aria-pressed={locale === 'zh'}
        onClick={() => setLocale('zh')}
      >
        中文
      </button>
    </div>
  )

  return (
    <div
      className="flex h-[100dvh] max-h-[100dvh] min-h-0 w-full flex-col bg-[var(--color-canvas)]"
      data-shell-bounded="true"
      data-shell-fullbleed="true"
      data-shell-warm-paper="true"
    >
      {/* One connection-error layer only — shrink-0 inside 100dvh; remaining height for shell body. */}
      {connectionError ? (
        <div
          className="mx-2 mt-2 flex shrink-0 items-center justify-between gap-3 rounded-[12px] bg-[var(--color-attention-wash)]/40 px-4 py-2"
          data-testid="connection-banner"
          role="alert"
        >
          <p className="text-sm text-[var(--color-destructive)] whitespace-normal">{t.connect}</p>
          <Button type="button" size="sm" variant="outline" onClick={() => onRetryConnection?.()}>
            {t.retry}
          </Button>
        </div>
      ) : null}

      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-0 md:flex-row">
        {/* Desktop sidebar — sits on canvas; no vertical hard rule. */}
        <aside
          className="hidden min-h-0 w-[var(--shell-sidebar-width)] shrink-0 flex-col bg-transparent px-3 py-3 md:flex"
          style={{ animation: 'shell-in 420ms ease-out' }}
          data-testid="shell-sidebar"
        >
          {brandBlock}
          {links}
          {localeToggle}
        </aside>

        {/* Narrow drawer overlay — nav + Close menu inside the panel; locale stays on the top bar. */}
        {menuOpen ? (
          <div className="fixed inset-0 z-40 md:hidden" role="presentation">
            <button
              type="button"
              className="absolute inset-0 bg-[rgba(27,25,22,0.28)]"
              aria-label={t.closeMenu}
              onClick={() => setMenuOpen(false)}
            />
            <aside
              id={panelId}
              className="absolute inset-y-2 left-2 flex w-[min(18rem,88vw)] flex-col rounded-[14px] bg-[var(--color-sheet)] px-3 py-4 shadow-[var(--shadow-sheet)]"
              style={{ animation: 'shell-in 280ms ease-out' }}
              data-testid="shell-drawer"
            >
              {/* Brand stays full-width natural size (no shrink-to-clip); wrap Close menu
                  when EN “Close menu” + badge cannot share a single 18rem row with Hamster. */}
              <div
                className="mb-5 flex flex-wrap items-start justify-between gap-x-2 gap-y-2"
                data-testid="shell-drawer-header"
              >
                <div className="flex shrink-0 items-center gap-2 px-1">
                  {brandMark}
                  <div>
                    <div
                      className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight whitespace-nowrap text-[var(--color-ink)]"
                      data-testid="shell-drawer-brand"
                    >
                      {t.brand}
                    </div>
                    <div className="mt-0.5 text-[10.5px] text-[var(--color-tertiary)]">
                      {t.preview}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  data-testid="shell-menu-toggle"
                  className="ml-auto inline-flex h-9 shrink-0 items-center rounded-md bg-[var(--color-raised)] px-3 text-sm font-medium whitespace-nowrap shadow-[var(--shadow-raised)]"
                  aria-expanded={true}
                  aria-controls={panelId}
                  onClick={() => setMenuOpen(false)}
                >
                  {t.closeMenu}
                  {pendingApprovals > 0 ? (
                    <span className="ml-1.5">{pendingCountBadge(true)}</span>
                  ) : null}
                </button>
              </div>
              {links}
            </aside>
          </div>
        ) : null}

        {/* Floating sheet — 8px inset from window edges (and sidebar gap); soft warm shadow. */}
        <main
          className="m-2 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[var(--radius-sheet)] bg-[var(--color-sheet)] shadow-[var(--shadow-sheet)]"
          data-testid="shell-sheet"
        >
          {/* Narrow top bar — lives inside the sheet; no hard dividing rule. */}
          <header className="safe-area-top sticky top-0 z-30 flex shrink-0 items-center justify-between gap-3 px-3 py-2.5 md:hidden">
            <div className="flex min-w-0 items-center gap-2">
              {brandMark}
              <div className="min-w-0">
                <div className="font-[family-name:var(--font-display)] text-xl font-medium tracking-tight text-[var(--color-ink)]">
                  {t.brand}
                </div>
                <div className="text-[11px] text-[var(--color-tertiary)]">{t.preview}</div>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <div className="flex items-center gap-0.5" role="group" aria-label="Language">
                <button
                  type="button"
                  data-testid="locale-en"
                  className={cn(
                    'h-8 rounded-lg px-2 text-xs font-medium transition-colors',
                    locale === 'en'
                      ? 'bg-[var(--color-sunken)] text-[var(--color-ink)]'
                      : 'text-[var(--color-secondary)] hover:bg-[var(--color-sunken)]/70',
                  )}
                  aria-pressed={locale === 'en'}
                  onClick={() => setLocale('en')}
                >
                  EN
                </button>
                <button
                  type="button"
                  data-testid="locale-zh"
                  className={cn(
                    'h-8 rounded-lg px-2 text-xs font-medium transition-colors',
                    locale === 'zh'
                      ? 'bg-[var(--color-sunken)] text-[var(--color-ink)]'
                      : 'text-[var(--color-secondary)] hover:bg-[var(--color-sunken)]/70',
                  )}
                  aria-pressed={locale === 'zh'}
                  onClick={() => setLocale('zh')}
                >
                  中文
                </button>
              </div>
              {/* Open control stays on the top bar; Close menu lives inside the drawer so
                  the official label is never clipped by the panel (EN "Close menu"). */}
              {!menuOpen ? (
                <button
                  type="button"
                  data-testid="shell-menu-toggle"
                  className="inline-flex h-9 items-center rounded-md bg-[var(--color-raised)] px-3 text-sm font-medium shadow-[var(--shadow-raised)]"
                  aria-expanded={false}
                  aria-controls={panelId}
                  onClick={() => setMenuOpen(true)}
                >
                  {t.openMenu}
                  {pendingApprovals > 0 ? (
                    <span className="ml-1.5">{pendingCountBadge(true)}</span>
                  ) : null}
                </button>
              ) : null}
            </div>
          </header>

          {standalone && location.pathname !== '/' ? (
            <div className="shrink-0 px-3 pt-2 md:px-4">
              <Button asChild variant="ghost" size="sm">
                <Link to="/">{t.backToConversation}</Link>
              </Button>
            </div>
          ) : null}
          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto">
            <Outlet />
            {/* In-flow update banner — user-controlled Reload; never forced. */}
            <PwaUpdateBanner />
          </div>
          {/* In-flow install affordance (standalone PWA only; never a fixed overlay). */}
          {standalone ? <InstallPrompt /> : null}
        </main>
      </div>

      <style>{`
        @keyframes shell-in {
          from { opacity: 0; transform: translateX(-6px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}
