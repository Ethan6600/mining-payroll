export const employees = [
  { id: 'E001', name: 'Ricardo dela Cruz',  position: 'Shaft Miner',      department: 'Underground Ops', dailyRate: 620,  status: 'Active' },
  { id: 'E002', name: 'Bernardo Salcedo',   position: 'Drill Operator',   department: 'Drilling',        dailyRate: 710,  status: 'Active' },
  { id: 'E003', name: 'Maximo Villanueva',  position: 'Blasting Technician', department: 'Explosives',   dailyRate: 850,  status: 'Active' },
  { id: 'E004', name: 'Arturo Mendez',      position: 'Haulage Driver',   department: 'Logistics',       dailyRate: 680,  status: 'Active' },
  { id: 'E005', name: 'Feliciano Reyes',    position: 'Safety Officer',   department: 'HSE',             dailyRate: 780,  status: 'Active' },
  { id: 'E006', name: 'Domingo Castillo',   position: 'Ore Sorter',       department: 'Processing',      dailyRate: 590,  status: 'Inactive' },
  { id: 'E007', name: 'Rodrigo Aquino',     position: 'Equipment Tech',   department: 'Maintenance',     dailyRate: 730,  status: 'Active' },
  { id: 'E008', name: 'Salvador Bautista',  position: 'Shaft Miner',      department: 'Underground Ops', dailyRate: 620,  status: 'Active' },
]

export const payrollData = [
  { id: 'E001', name: 'Ricardo dela Cruz',  daysWorked: 22, overtimeHrs: 8,  basicPay: 13640, overtimePay: 825,  sss: 581,  philhealth: 400, pagibig: 100, tax: 412,  netPay: 12972 },
  { id: 'E002', name: 'Bernardo Salcedo',   daysWorked: 20, overtimeHrs: 12, basicPay: 14200, overtimePay: 1420, sss: 636,  philhealth: 400, pagibig: 100, tax: 680,  netPay: 13804 },
  { id: 'E003', name: 'Maximo Villanueva',  daysWorked: 23, overtimeHrs: 6,  basicPay: 19550, overtimePay: 850,  sss: 900,  philhealth: 400, pagibig: 100, tax: 1240, netPay: 17760 },
  { id: 'E004', name: 'Arturo Mendez',      daysWorked: 21, overtimeHrs: 0,  basicPay: 14280, overtimePay: 0,    sss: 636,  philhealth: 400, pagibig: 100, tax: 520,  netPay: 12624 },
  { id: 'E005', name: 'Feliciano Reyes',    daysWorked: 22, overtimeHrs: 10, basicPay: 17160, overtimePay: 1300, sss: 810,  philhealth: 400, pagibig: 100, tax: 980,  netPay: 16170 },
  { id: 'E006', name: 'Domingo Castillo',   daysWorked: 18, overtimeHrs: 0,  basicPay: 10620, overtimePay: 0,    sss: 472,  philhealth: 400, pagibig: 100, tax: 0,    netPay: 9648  },
  { id: 'E007', name: 'Rodrigo Aquino',     daysWorked: 23, overtimeHrs: 4,  basicPay: 16790, overtimePay: 487,  sss: 760,  philhealth: 400, pagibig: 100, tax: 860,  netPay: 15157 },
  { id: 'E008', name: 'Salvador Bautista',  daysWorked: 20, overtimeHrs: 6,  basicPay: 12400, overtimePay: 619,  sss: 581,  philhealth: 400, pagibig: 100, tax: 310,  netPay: 11628 },
]

export const currentPeriod = 'November 1–30, 2025'
export const currentYear   = '2025'

export const kpis = {
  totalEmployees:  8,
  activeEmployees: 7,
  totalPayroll:    109763,
  totalDeductions: 12488,
  avgNetPay:       13745,
  periodLabel:     currentPeriod,
}

export const recentPayroll = payrollData.slice(0, 5)