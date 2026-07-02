import { useState } from 'react'
import Login               from './pages/Login.jsx'
import Dashboard           from './pages/Dashboard.jsx'
import EmployeeManagement  from './pages/EmployeeManagement.jsx'
import SlipEncoder         from './pages/SlipEncoder.jsx'
import PayrollComputation  from './pages/PayrollComputation.jsx'
import PayslipGenerator    from './pages/PayslipGenerator.jsx'
import Reports             from './pages/Reports.jsx'
import Sidebar             from './components/Sidebar.jsx'
import TopBar              from './components/TopBar.jsx'

export default function App() {
  const [user,        setUser]        = useState(null)   // null = logged out
  const [activePage,  setActivePage]  = useState('dashboard')

  if (!user) {
    return <Login onLogin={setUser} />
  }

  const pages = {
    dashboard:   <Dashboard />,
    employees:   <EmployeeManagement />,
    encoder:     <SlipEncoder />,
    payroll:     <PayrollComputation />,
    payslip:     <PayslipGenerator />,
    reports:     <Reports />,
  }

  return (
    <div className="flex h-screen overflow-hidden bg-base text-text">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        role={user.role}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopBar user={user} onLogout={() => setUser(null)} />
        <main className="flex-1 overflow-y-auto p-6">
          {pages[activePage] ?? <Dashboard />}
        </main>
      </div>
    </div>
  )
}