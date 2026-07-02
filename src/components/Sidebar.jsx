const navItems = [
  { key: 'dashboard', label: 'Dashboard',         icon: '⬛', roles: ['admin','encoder'] },
  { key: 'employees', label: 'Employee Management',icon: '👷', roles: ['admin'] },
  { key: 'encoder',   label: 'Slip Encoder',       icon: '📋', roles: ['admin','encoder'] },
  { key: 'payroll',   label: 'Payroll Computation', icon: '💰', roles: ['admin'] },
  { key: 'payslip',   label: 'Payslip Generator',  icon: '📄', roles: ['admin'] },
  { key: 'reports',   label: 'Reports',             icon: '📊', roles: ['admin'] },
]

export default function Sidebar({ activePage, setActivePage, role }) {
  const allowed = navItems.filter(n => n.roles.includes(role))

  return (
    <aside className="w-60 flex-shrink-0 bg-surface border-r border-border flex flex-col">
      {/* Logo area */}
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-gold text-xl">⛏</span>
          <div>
            <div className="text-text font-bold text-sm leading-tight tracking-wide">MINECORE</div>
            <div className="text-muted text-xs tracking-widest uppercase">Payroll System</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {allowed.map(item => {
          const active = activePage === item.key
          return (
            <button
              key={item.key}
              onClick={() => setActivePage(item.key)}
              className={`w-full flex items-center gap-3 px-5 py-3 text-sm transition-colors relative
                ${active
                  ? 'bg-gold/10 text-gold font-semibold'
                  : 'text-muted hover:text-text hover:bg-white/5'
                }`}
            >
              {active && (
                <span className="absolute left-0 top-0 h-full w-0.5 bg-gold rounded-r" />
              )}
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-border">
        <div className="text-xs text-muted">v1.0.0 — April 2025</div>
      </div>
    </aside>
  )
}