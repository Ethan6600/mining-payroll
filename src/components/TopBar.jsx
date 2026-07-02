export default function TopBar({ user, onLogout }) {
  return (
    <header className="h-14 bg-surface border-b border-border flex items-center justify-between px-6 flex-shrink-0">
      <div className="text-sm text-muted">
        Payroll Period: <span className="text-gold font-semibold">November 1–30, 2025</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-sm font-medium text-text">{user.name}</div>
          <div className="text-xs text-muted uppercase tracking-wider">{user.role}</div>
        </div>
        <button
          onClick={onLogout}
          className="text-xs bg-border hover:bg-red-800/40 hover:text-red-400 text-muted px-3 py-1.5 rounded transition-colors"
        >
          Log Out
        </button>
      </div>
    </header>
  )
}