import { useState } from 'react'
import { employees } from '../data/dummy.js'

const empty = {
  employeeId: '',
  period:     'November 1–30, 2025',
  daysWorked: '',
  overtimeHrs: '',
  allowances:  '',
  notes:       '',
}

export default function SlipEncoder() {
  const [form,    setForm]    = useState(empty)
  const [saved,   setSaved]   = useState([])
  const [success, setSuccess] = useState(false)

  const selectedEmp = employees.find(e => e.id === form.employeeId)

  function compute() {
    if (!selectedEmp || !form.daysWorked) return null
    const basic   = selectedEmp.dailyRate * Number(form.daysWorked)
    const ot      = (selectedEmp.dailyRate / 8) * 1.25 * Number(form.overtimeHrs || 0)
    const allow   = Number(form.allowances || 0)
    return { basic: basic.toFixed(2), ot: ot.toFixed(2), gross: (basic + ot + allow).toFixed(2) }
  }

  const computed = compute()

  function handleSubmit() {
    if (!selectedEmp || !form.daysWorked) return
    setSaved([{ ...form, empName: selectedEmp.name, ...computed, id: Date.now() }, ...saved])
    setForm(empty)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  function set(key, val) { setForm(f => ({ ...f, [key]: val })) }

  const inp = 'w-full bg-base border border-border rounded px-3 py-2 text-sm text-text focus:outline-none focus:border-gold'
  const lbl = 'block text-xs text-muted uppercase tracking-wider mb-1.5'

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-text">Slip Encoder</h1>
        <p className="text-sm text-muted mt-0.5">Encode a miner's submitted work slip</p>
      </div>

      {success && (
        <div className="bg-green-500/15 border border-green-500/30 text-green-400 text-sm px-4 py-3 rounded">
          ✓ Work slip encoded successfully.
        </div>
      )}

      <div className="bg-surface border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-semibold text-text border-b border-border pb-3">Work Slip Details</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={lbl}>Employee</label>
            <select value={form.employeeId} onChange={e => set('employeeId', e.target.value)} className={inp}>
              <option value="">— Select Employee —</option>
              {employees.filter(e => e.status === 'Active').map(e => (
                <option key={e.id} value={e.id}>{e.id} — {e.name}</option>
              ))}
            </select>
          </div>

          <div className="col-span-2">
            <label className={lbl}>Payroll Period</label>
            <input type="text" value={form.period} onChange={e => set('period', e.target.value)} className={inp} />
          </div>

          <div>
            <label className={lbl}>Days Worked</label>
            <input type="number" min="0" max="31" value={form.daysWorked} onChange={e => set('daysWorked', e.target.value)} className={inp} placeholder="0" />
          </div>

          <div>
            <label className={lbl}>Overtime Hours</label>
            <input type="number" min="0" value={form.overtimeHrs} onChange={e => set('overtimeHrs', e.target.value)} className={inp} placeholder="0" />
          </div>

          <div>
            <label className={lbl}>Allowances (₱)</label>
            <input type="number" min="0" value={form.allowances} onChange={e => set('allowances', e.target.value)} className={inp} placeholder="0.00" />
          </div>

          <div>
            <label className={lbl}>Notes</label>
            <input type="text" value={form.notes} onChange={e => set('notes', e.target.value)} className={inp} placeholder="Optional remarks" />
          </div>
        </div>

        {/* Preview */}
        {computed && (
          <div className="mt-2 bg-base rounded border border-border p-4 space-y-2">
            <div className="text-xs text-muted uppercase tracking-wider mb-3">Computed Preview</div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-muted text-xs">Basic Pay</div>
                <div className="font-mono text-text font-semibold">₱{Number(computed.basic).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</div>
              </div>
              <div>
                <div className="text-muted text-xs">Overtime Pay</div>
                <div className="font-mono text-text font-semibold">₱{Number(computed.ot).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</div>
              </div>
              <div>
                <div className="text-muted text-xs">Gross Pay</div>
                <div className="font-mono text-gold font-bold">₱{Number(computed.gross).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</div>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={!form.employeeId || !form.daysWorked}
          className="w-full bg-gold hover:bg-goldlt disabled:opacity-40 disabled:cursor-not-allowed font-semibold py-2.5 rounded text-sm transition-colors mt-2"
          style={{ color: '#0F1923' }}
        >
          Encode Work Slip
        </button>
      </div>

      {/* Encoded list */}
      {saved.length > 0 && (
        <div className="bg-surface border border-border rounded-lg overflow-hidden">
          <div className="px-5 py-3 border-b border-border text-sm font-semibold text-text">
            Encoded This Session
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                <th className="text-left px-5 py-2">Employee</th>
                <th className="text-right px-5 py-2">Days</th>
                <th className="text-right px-5 py-2">OT Hrs</th>
                <th className="text-right px-5 py-2">Gross Pay</th>
              </tr>
            </thead>
            <tbody>
              {saved.map(s => (
                <tr key={s.id} className="border-b border-border/50 hover:bg-white/5">
                  <td className="px-5 py-2 text-text">{s.empName}</td>
                  <td className="px-5 py-2 text-right font-mono text-muted">{s.daysWorked}</td>
                  <td className="px-5 py-2 text-right font-mono text-muted">{s.overtimeHrs || 0}</td>
                  <td className="px-5 py-2 text-right font-mono text-green-400">₱{Number(s.gross).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}