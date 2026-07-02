import { useState } from 'react'
import { employees as initial } from '../data/dummy.js'

const empty = { id: '', name: '', position: '', department: '', dailyRate: '', status: 'Active' }

export default function EmployeeManagement() {
  const [list,     setList]     = useState(initial)
  const [modal,    setModal]    = useState(null)   // null | 'add' | 'edit'
  const [form,     setForm]     = useState(empty)
  const [delId,    setDelId]    = useState(null)
  const [search,   setSearch]   = useState('')

  const filtered = list.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.department.toLowerCase().includes(search.toLowerCase())
  )

  function openAdd() { setForm(empty); setModal('add') }
  function openEdit(emp) { setForm({ ...emp }); setModal('edit') }

  function saveForm() {
    if (modal === 'add') {
      const newId = 'E' + String(list.length + 1).padStart(3, '0')
      setList([...list, { ...form, id: newId, dailyRate: Number(form.dailyRate) }])
    } else {
      setList(list.map(e => e.id === form.id ? { ...form, dailyRate: Number(form.dailyRate) } : e))
    }
    setModal(null)
  }

  function confirmDelete() {
    setList(list.filter(e => e.id !== delId))
    setDelId(null)
  }

  function field(label, key, type = 'text') {
    return (
      <div>
        <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">{label}</label>
        <input
          type={type}
          value={form[key]}
          onChange={e => setForm({ ...form, [key]: e.target.value })}
          className="w-full bg-base border border-border rounded px-3 py-2 text-sm text-text focus:outline-none focus:border-gold"
        />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text">Employee Management</h1>
          <p className="text-sm text-muted mt-0.5">{list.length} employees on record</p>
        </div>
        <button
          onClick={openAdd}
          className="bg-gold hover:bg-goldlt text-base font-semibold text-sm px-4 py-2 rounded transition-colors"
          style={{ color: '#0F1923' }}
        >
          + Add Employee
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or department…"
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full max-w-sm bg-surface border border-border rounded px-3 py-2 text-sm text-text placeholder-muted/50 focus:outline-none focus:border-gold"
      />

      {/* Table */}
      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted uppercase tracking-wider">
                <th className="text-left px-5 py-3">ID</th>
                <th className="text-left px-5 py-3">Name</th>
                <th className="text-left px-5 py-3">Position</th>
                <th className="text-left px-5 py-3">Department</th>
                <th className="text-right px-5 py-3">Daily Rate</th>
                <th className="text-center px-5 py-3">Status</th>
                <th className="text-center px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e, i) => (
                <tr key={e.id} className={`border-b border-border/50 hover:bg-white/5 ${i % 2 === 0 ? '' : 'bg-white/[0.02]'}`}>
                  <td className="px-5 py-3 font-mono text-xs text-muted">{e.id}</td>
                  <td className="px-5 py-3 font-medium text-text">{e.name}</td>
                  <td className="px-5 py-3 text-muted">{e.position}</td>
                  <td className="px-5 py-3 text-muted">{e.department}</td>
                  <td className="px-5 py-3 text-right font-mono text-text">₱{e.dailyRate.toLocaleString()}</td>
                  <td className="px-5 py-3 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${e.status === 'Active' ? 'bg-green-500/15 text-green-400' : 'bg-muted/15 text-muted'}`}>
                      {e.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-center space-x-2">
                    <button onClick={() => openEdit(e)} className="text-xs text-gold hover:underline">Edit</button>
                    <button onClick={() => setDelId(e.id)} className="text-xs text-red-400 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-8 text-center text-muted text-sm">No employees found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-surface border border-border rounded-lg p-6 w-full max-w-md space-y-4">
            <h2 className="font-semibold text-text">{modal === 'add' ? 'Add Employee' : 'Edit Employee'}</h2>
            {field('Full Name', 'name')}
            {field('Position', 'position')}
            {field('Department', 'department')}
            {field('Daily Rate (₱)', 'dailyRate', 'number')}
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Status</label>
              <select
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
                className="w-full bg-base border border-border rounded px-3 py-2 text-sm text-text focus:outline-none focus:border-gold"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={saveForm}
                className="flex-1 bg-gold hover:bg-goldlt font-semibold py-2 rounded text-sm transition-colors"
                style={{ color: '#0F1923' }}
              >
                {modal === 'add' ? 'Add Employee' : 'Save Changes'}
              </button>
              <button
                onClick={() => setModal(null)}
                className="flex-1 bg-border hover:bg-border/70 text-text py-2 rounded text-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {delId && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-surface border border-border rounded-lg p-6 w-full max-w-sm space-y-4">
            <h2 className="font-semibold text-text">Delete Employee?</h2>
            <p className="text-sm text-muted">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={confirmDelete} className="flex-1 bg-red-700 hover:bg-red-600 text-white py-2 rounded text-sm">Delete</button>
              <button onClick={() => setDelId(null)} className="flex-1 bg-border text-text py-2 rounded text-sm">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}