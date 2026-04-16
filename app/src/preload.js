const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  listPatients: (payload) => ipcRenderer.invoke('patients:list', payload),
  listPatientsBasic: (payload) => ipcRenderer.invoke('patients:list-basic', payload),
  findPatientsByPhoneOrName: (query, payload) =>
    ipcRenderer.invoke('patients:find-by-phone', query, payload),
  addPatient: (payload) => ipcRenderer.invoke('patients:add', payload),
  login: (payload) => ipcRenderer.invoke('auth:login', payload),
  logout: (payload) => ipcRenderer.invoke('auth:logout', payload),
  changePassword: (userId, password, username) =>
    ipcRenderer.invoke('auth:change-password', userId, password, username),
  listUsers: (payload) => ipcRenderer.invoke('users:list', payload),
  addUser: (payload) => ipcRenderer.invoke('users:add', payload),
  updateUser: (id, payload) => ipcRenderer.invoke('users:update', id, payload),
  resetUserPassword: (id, password, payload) =>
    ipcRenderer.invoke('users:reset-password', id, password, payload),
  deleteUser: (id, payload) => ipcRenderer.invoke('users:delete', id, payload),
  listAuditLogs: (filters) => ipcRenderer.invoke('audit:list', filters),
  listDoctors: () => ipcRenderer.invoke('doctors:list'),
  listDoctorsBasic: () => ipcRenderer.invoke('doctors:list-basic'),
  addDoctor: (payload) => ipcRenderer.invoke('doctors:add', payload),
  getPatient: (id) => ipcRenderer.invoke('patients:get', id),
  updatePatient: (id, payload) => ipcRenderer.invoke('patients:update', id, payload),
  deletePatient: (id, payload) => ipcRenderer.invoke('patients:delete', id, payload),
  listVisits: (payload) => ipcRenderer.invoke('visits:list', payload),
  listVisitsBasic: (payload) => ipcRenderer.invoke('visits:list-basic', payload),
  getVisitsByPatientId: (patientId, payload) => ipcRenderer.invoke('visits:by-patient', patientId, payload),
  addVisit: (payload) => ipcRenderer.invoke('visits:add', payload),
  getPatientTodayAppointment: (patientId, date, payload) => 
    ipcRenderer.invoke('visits:get-patient-appointment', patientId, date, payload),
  listTreatments: (payload) => ipcRenderer.invoke('treatments:list', payload),
  addTreatment: (payload) => ipcRenderer.invoke('treatments:add', payload),
  listAppointments: (payload) => ipcRenderer.invoke('appointments:list', payload),
  addAppointment: (payload) => ipcRenderer.invoke('appointments:add', payload),
  updateAppointmentStatus: (id, status, payload) =>
    ipcRenderer.invoke('appointments:update-status', id, status, payload),
  reportPatients: (filters) => ipcRenderer.invoke('reports:patients', filters),
  reportAppointments: (filters) => ipcRenderer.invoke('reports:appointments', filters),
  listInvoices: (payload) => ipcRenderer.invoke('invoices:list', payload),
  addInvoice: (payload) => ipcRenderer.invoke('invoices:add', payload),
  listInvoiceItems: (payload) => ipcRenderer.invoke('invoice-items:list', payload),
  addInvoiceItem: (payload) => ipcRenderer.invoke('invoice-items:add', payload),
  listPayments: (payload) => ipcRenderer.invoke('payments:list', payload),
  addPayment: (payload) => ipcRenderer.invoke('payments:add', payload),
  printInvoice: (invoiceId) => ipcRenderer.invoke('invoices:print', invoiceId),
  saveInvoicePdf: (invoiceId) => ipcRenderer.invoke('invoices:pdf', invoiceId),
  listPrescriptions: (payload) => ipcRenderer.invoke('prescriptions:list', payload),
  addPrescription: (payload) => ipcRenderer.invoke('prescriptions:add', payload),
  listPrescriptionItems: (payload) => ipcRenderer.invoke('prescription-items:list', payload),
  addPrescriptionItem: (payload) => ipcRenderer.invoke('prescription-items:add', payload),
  printPrescription: (prescriptionId) =>
    ipcRenderer.invoke('prescriptions:print', prescriptionId),
  savePrescriptionPdf: (prescriptionId) =>
    ipcRenderer.invoke('prescriptions:pdf', prescriptionId)
  ,
  testWhatsApp: (payload) => ipcRenderer.invoke('whatsapp:test', payload)
  ,
  debugWhatsApp: () => ipcRenderer.invoke('whatsapp:debug')
  ,
  getClinicSettings: (payload) => ipcRenderer.invoke('clinic:get', payload),
  updateClinicSettings: (payload) => ipcRenderer.invoke('clinic:update', payload)
  ,
  sendAppointmentReminder: (payload) => ipcRenderer.invoke('whatsapp:appointment-reminder', payload),
  generateVisitSummaryPdf: (visitId, payload) => ipcRenderer.invoke('summary:pdf', visitId, payload),
  generateCaseSummaryPdf: (caseId, payload) => ipcRenderer.invoke('summary:pdf-by-case', caseId, payload),
  getVisitsByPatient: (patientId, payload) => ipcRenderer.invoke('visits:by-patient', patientId, payload)
});
