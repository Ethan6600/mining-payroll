import { payrollData } from '../data/dummy.js'

function fmt(n) {
  return '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2 })
}

export default function PayrollComputation() {
  const totalBasic    = payrollData.reduce((s, r) => s + r.basicPay, 0)
  const totalOT       = payrollData.reduce((s, r) => s + r.overtimePay, 0)
  const totalDed      = payrollData.reduce((s, r) => s + r.sss + r.philhealth + r.pagibig + r.tax, 0)
  const totalNet      = payrollData.reduce((s, r) => s + r.netPay, 0)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-text">Payroll Computation</h1>
        <p className="text-sm text-muted mt-0.5">Period: November 1–30, 2025</p>
      </div>

      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider bg-base/50">
                <th className="text-left px-4 py-3">ID</th>
                <th className="text-left px-4 py-3">Employee</th>
                <th className="text-right px-4 py-3">Days</th>
                <th className="text-right px-4 py-3">OT Hrs</th>
                <th className="text-right px-4 py-3">Basic Pay</th>
                <th className="text-right px-4 py-3">OT Pay</th>
                <th className="text-right px-4 py-3">SSS</th>
                <th className="text-right px-4 py-3">PhilHealth</th>
                <th className="text-right px-4 py-3">Pag-IBIG</th>
                <th className="text-right px-4 py-3">W/Tax</th>
                <th className="text-right px-4 py-3 text-green-400">Net Pay</th>
              </tr>
            </thead>
            <tbody>
              {payrollData.map((r, i) => (
                <tr key={r.id} className={`border-b border-border/50 hover:bg-white/5 ${i % 2 === 0 ? '' : 'bg-white/[0.02]'}`}>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{r.id}</td>
                  <td className="px-4 py-3 text-text font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-right font-mono text-muted">{r.daysWorked}</td>
                  <td className="px-4 py-3 text-right font-mono text-muted">{r.overtimeHrs}</td>
                  <td className="px-4 py-3 text-right font-mono text-text">{fmt(r.basicPay)}</td>
                  <td className="px-4 py-3 text-right font-mono text-text">{fmt(r.overtimePay)}</td>
                  <td className="px-4 py-3 text-right font-mono text-red-400">{fmt(r.sss)}</td>
                  <td className="px-4 py-3 text-right font-mono text-red-400">{fmt(r.philhealth)}</td>
                  <td className="px-4 py-3 text-right font-mono text-red-400">{fmt(r.pagibig)}</td>
                  <td className="px-4 py-3 text-right font-mono text-red-400">{fmt(r.tax)}</td>
                  <td className="px-4 py-3 text-right font-mono text-green-400 font-bold">{fmt(r.netPay)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-border bg-base/60 font-semibold text-xs">
                <td colSpan={4} className="px-4 py-3 text-muted uppercase tracking-wider">Totals</td>
                <td className="px-4 py-3 text-right font-mono text-text">{fmt(totalBasic)}</td>
                <td className="px-4 py-3 text-right font-mono text-text">{fmt(totalOT)}</td>
                <td colSpan={4} className="px-4 py-3 text-right font-mono text-red-400">{fmt(totalDed)}</td>
                <td className="px-4 py-3 text-right font-mono text-green-400">{fmt(totalNet)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}