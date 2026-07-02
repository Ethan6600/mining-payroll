import { payrollData, currentPeriod } from '../data/dummy.js'

function fmt(n) {
  return '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2 })
}

export default function Reports() {
  const totalGross = payrollData.reduce((s, r) => s + r.basicPay + r.overtimePay, 0)
  const totalDed   = payrollData.reduce((s, r) => s + r.sss + r.philhealth + r.pagibig + r.tax, 0)
  const totalNet   = payrollData.reduce((s, r) => s + r.netPay, 0)

  function handleExport() {
    const headers = ['ID', 'Name', 'Days', 'OT Hrs', 'Basic Pay', 'OT Pay', 'SSS', 'PhilHealth', 'Pag-IBIG', 'Tax', 'Net Pay']
    const rows = payrollData.map(r =>
      [r.id, r.name, r.daysWorked, r.overtimeHrs, r.basicPay, r.overtimePay, r.sss, r.philhealth, r.pagibig, r.tax, r.netPay].join(',')
    )
    const csv  = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url
    a.download = `payroll_report_${currentPeriod.replace(/\s/g, '_')}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text">Payroll Reports</h1>
          <p className="text-sm text-muted mt-0.5">Period: {currentPeriod}</p>
        </div>
        <button
          onClick={handleExport}
          className="bg-gold hover:bg-goldlt font-semibold text-sm px-4 py-2 rounded transition-colors"
          style={{ color: '#0F1923' }}
        >
          ↓ Export CSV
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Gross Payroll', value: fmt(totalGross), color: 'border-t-gold' },
          { label: 'Total Deductions',    value: fmt(totalDed),   color: 'border-t-red-500' },
          { label: 'Total Net Payroll',   value: fmt(totalNet),   color: 'border-t-green-500' },
        ].map(c => (
          <div key={c.label} className={`bg-surface border border-border border-t-2 ${c.color} rounded-lg p-5`}>
            <div className="text-xs text-muted uppercase tracking-wider mb-2">{c.label}</div>
            <div className="text-xl font-bold font-mono text-text">{c.value}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-3 border-b border-border text-sm font-semibold text-text flex items-center justify-between">
          <span>Payroll Summary — {currentPeriod}</span>
          <span className="text-xs text-muted">{payrollData.length} employees</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                <th className="text-left px-5 py-3">ID</th>
                <th className="text-left px-5 py-3">Employee</th>
                <th className="text-right px-5 py-3">Gross Pay</th>
                <th className="text-right px-5 py-3">Total Deductions</th>
                <th className="text-right px-5 py-3">Net Pay</th>
              </tr>
            </thead>
            <tbody>
              {payrollData.map((r, i) => {
                const gross = r.basicPay + r.overtimePay
                const ded   = r.sss + r.philhealth + r.pagibig + r.tax
                return (
                  <tr key={r.id} className={`border-b border-border/50 hover:bg-white/5 ${i % 2 === 0 ? '' : 'bg-white/[0.02]'}`}>
                    <td className="px-5 py-3 font-mono text-xs text-muted">{r.id}</td>
                    <td className="px-5 py-3 font-medium text-text">{r.name}</td>
                    <td className="px-5 py-3 text-right font-mono text-text">{fmt(gross)}</td>
                    <td className="px-5 py-3 text-right font-mono text-red-400">{fmt(ded)}</td>
                    <td className="px-5 py-3 text-right font-mono text-green-400 font-bold">{fmt(r.netPay)}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-border bg-base/60 text-xs font-bold">
                <td colSpan={2} className="px-5 py-3 text-muted uppercase tracking-wider">Grand Total</td>
                <td className="px-5 py-3 text-right font-mono text-text">{fmt(totalGross)}</td>
                <td className="px-5 py-3 text-right font-mono text-red-400">{fmt(totalDed)}</td>
                <td className="px-5 py-3 text-right font-mono text-green-400">{fmt(totalNet)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}