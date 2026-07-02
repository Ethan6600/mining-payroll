import { kpis, recentPayroll } from '../data/dummy.js'

function fmt(n) {
  return '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2 })
}

function KpiCard({ label, value, sub, accent }) {
  return (
    <div className={`bg-surface border border-border rounded-lg p-5 border-t-2 ${accent}`}>
      <div className="text-xs text-muted uppercase tracking-wider mb-2">{label}</div>
      <div className="text-2xl font-bold text-text font-mono">{value}</div>
      {sub && <div className="text-xs text-muted mt-1">{sub}</div>}
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-text">Dashboard</h1>
        <p className="text-sm text-muted mt-0.5">Period: {kpis.periodLabel}</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total Employees"
          value={kpis.totalEmployees}
          sub={`${kpis.activeEmployees} active`}
          accent="border-t-gold"
        />
        <KpiCard
          label="Total Payroll"
          value={fmt(kpis.totalPayroll)}
          sub="Gross this period"
          accent="border-t-gold"
        />
        <KpiCard
          label="Total Deductions"
          value={fmt(kpis.totalDeductions)}
          sub="SSS + PhilHealth + Pag-IBIG + Tax"
          accent="border-t-red-500"
        />
        <KpiCard
          label="Avg Net Pay"
          value={fmt(kpis.avgNetPay)}
          sub="Per employee"
          accent="border-t-green-500"
        />
      </div>

      {/* Recent Payroll Table */}
      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold text-text text-sm">Recent Payroll Summary</h2>
          <span className="text-xs text-muted">Top 5 employees</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                <th className="text-left px-5 py-3">ID</th>
                <th className="text-left px-5 py-3">Employee</th>
                <th className="text-right px-5 py-3">Days</th>
                <th className="text-right px-5 py-3">Basic Pay</th>
                <th className="text-right px-5 py-3">Deductions</th>
                <th className="text-right px-5 py-3">Net Pay</th>
              </tr>
            </thead>
            <tbody>
              {recentPayroll.map((r, i) => (
                <tr key={r.id} className={`border-b border-border/50 hover:bg-white/5 transition-colors ${i % 2 === 0 ? '' : 'bg-white/[0.02]'}`}>
                  <td className="px-5 py-3 font-mono text-xs text-muted">{r.id}</td>
                  <td className="px-5 py-3 text-text font-medium">{r.name}</td>
                  <td className="px-5 py-3 text-right font-mono text-muted">{r.daysWorked}</td>
                  <td className="px-5 py-3 text-right font-mono text-text">{fmt(r.basicPay)}</td>
                  <td className="px-5 py-3 text-right font-mono text-red-400">{fmt(r.sss + r.philhealth + r.pagibig + r.tax)}</td>
                  <td className="px-5 py-3 text-right font-mono text-green-400 font-semibold">{fmt(r.netPay)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}