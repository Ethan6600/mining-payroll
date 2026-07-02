import { useState } from 'react'
import { employees, payrollData, currentPeriod } from '../data/dummy.js'

function fmt(n) {
  return '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2 })
}

export default function PayslipGenerator() {
  const [selectedId, setSelectedId] = useState('')

  const emp     = employees.find(e => e.id === selectedId)
  const payroll = payrollData.find(p => p.id === selectedId)

  function handlePrint() { window.print() }

  return (
    <div className="space-y-5">
      <div className="no-print flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text">Payslip Generator</h1>
          <p className="text-sm text-muted mt-0.5">Select an employee to generate their payslip</p>
        </div>
        {payroll && (
          <button
            onClick={handlePrint}
            className="bg-gold hover:bg-goldlt font-semibold text-sm px-4 py-2 rounded transition-colors"
            style={{ color: '#0F1923' }}
          >
            🖨 Print Payslip
          </button>
        )}
      </div>

      <div className="no-print">
        <select
          value={selectedId}
          onChange={e => setSelectedId(e.target.value)}
          className="bg-surface border border-border rounded px-3 py-2 text-sm text-text focus:outline-none focus:border-gold w-full max-w-sm"
        >
          <option value="">— Select Employee —</option>
          {employees.map(e => (
            <option key={e.id} value={e.id}>{e.id} — {e.name}</option>
          ))}
        </select>
      </div>

      {emp && payroll && (
        <div id="payslip" className="bg-white text-gray-900 rounded-lg p-8 max-w-2xl text-sm print:shadow-none">
          {/* Header */}
          <div className="flex items-start justify-between border-b-2 border-yellow-500 pb-4 mb-5">
            <div>
              <div className="text-xl font-bold text-gray-900 tracking-tight">⛏ MINECORE CORP.</div>
              <div className="text-xs text-gray-500 mt-0.5">Mining Operations — Payroll Division</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 uppercase tracking-wider">PAYSLIP</div>
              <div className="font-bold text-gray-900">{currentPeriod}</div>
            </div>
          </div>

          {/* Employee Info */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="space-y-1">
              <Row label="Employee ID"  value={emp.id} />
              <Row label="Name"         value={emp.name} />
              <Row label="Position"     value={emp.position} />
            </div>
            <div className="space-y-1">
              <Row label="Department"   value={emp.department} />
              <Row label="Daily Rate"   value={fmt(emp.dailyRate)} />
              <Row label="Status"       value={emp.status} />
            </div>
          </div>

          {/* Earnings */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-200 pb-1 mb-2">Earnings</div>
              <table className="w-full text-xs">
                <tbody>
                  <PayRow label="Basic Pay"         value={fmt(payroll.basicPay)} />
                  <PayRow label="Overtime Pay"      value={fmt(payroll.overtimePay)} />
                  <PayRow label={`Days Worked: ${payroll.daysWorked}`} value="" />
                  <PayRow label={`OT Hours: ${payroll.overtimeHrs}`}   value="" />
                </tbody>
              </table>
              <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold text-sm">
                <span>Gross Pay</span>
                <span>{fmt(payroll.basicPay + payroll.overtimePay)}</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-200 pb-1 mb-2">Deductions</div>
              <table className="w-full text-xs">
                <tbody>
                  <PayRow label="SSS"         value={fmt(payroll.sss)} red />
                  <PayRow label="PhilHealth"  value={fmt(payroll.philhealth)} red />
                  <PayRow label="Pag-IBIG"    value={fmt(payroll.pagibig)} red />
                  <PayRow label="W/Tax"       value={fmt(payroll.tax)} red />
                </tbody>
              </table>
              <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold text-sm text-red-600">
                <span>Total Deductions</span>
                <span>{fmt(payroll.sss + payroll.philhealth + payroll.pagibig + payroll.tax)}</span>
              </div>
            </div>
          </div>

          {/* Net Pay */}
          <div className="mt-5 bg-yellow-500 rounded px-5 py-4 flex justify-between items-center">
            <div className="font-bold text-gray-900 text-base">NET PAY</div>
            <div className="font-bold text-gray-900 text-2xl font-mono">{fmt(payroll.netPay)}</div>
          </div>

          {/* Signature */}
          <div className="mt-8 grid grid-cols-2 gap-8 text-xs text-gray-500">
            <div>
              <div className="border-t border-gray-400 pt-1">Prepared by</div>
            </div>
            <div>
              <div className="border-t border-gray-400 pt-1">Received by (Employee Signature)</div>
            </div>
          </div>
        </div>
      )}

      {!emp && (
        <div className="bg-surface border border-border rounded-lg px-6 py-12 text-center text-muted text-sm">
          Select an employee above to preview and print their payslip.
        </div>
      )}
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex gap-2 text-xs">
      <span className="text-gray-500 w-24 flex-shrink-0">{label}:</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  )
}

function PayRow({ label, value, red }) {
  return (
    <tr>
      <td className="py-0.5 text-gray-600">{label}</td>
      <td className={`py-0.5 text-right font-mono ${red ? 'text-red-600' : 'text-gray-900'}`}>{value}</td>
    </tr>
  )
}