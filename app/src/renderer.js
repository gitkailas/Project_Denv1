const form = document.getElementById('patientForm');
const statusEl = document.getElementById('status');
const tableBody = document.getElementById('patientsTable');
const patientDetailForm = document.getElementById('patientDetailForm');
const patientDetailStatus = document.getElementById('patientDetailStatus');
const patientDetailsSection = document.getElementById('patient-details');
const deletePatientBtn = document.getElementById('deletePatientBtn');
const loginCard = document.getElementById('loginCard');
const loginForm = document.getElementById('loginForm');
const loginStatus = document.getElementById('loginStatus');
const appMain = document.getElementById('appMain');
const patientSearchInput = document.getElementById('patientSearchInput');
const patientSearchBtn = document.getElementById('patientSearchBtn');
const patientSearchStatus = document.getElementById('patientSearchStatus');
const appHeader = document.getElementById('appHeader');
const appSidebar = document.getElementById('appSidebar');
const logoutBtn = document.getElementById('logoutBtn');
const changePasswordBtn = document.getElementById('changePasswordBtn');
const adminSections = document.querySelectorAll('.admin-only');
const userForm = document.getElementById('userForm');
const userStatus = document.getElementById('userStatus');
const usersTable = document.getElementById('usersTable');
const auditForm = document.getElementById('auditForm');
const auditStatus = document.getElementById('auditStatus');
const auditTable = document.getElementById('auditTable');
const whatsappTestForm = document.getElementById('whatsappTestForm');
const whatsappTestStatus = document.getElementById('whatsappTestStatus');
const whatsappDebug = document.getElementById('whatsappDebug');
const clinicForm = document.getElementById('clinicForm');
const clinicStatus = document.getElementById('clinicStatus');
const changePasswordCard = document.getElementById('changePasswordCard');
const changePasswordForm = document.getElementById('changePasswordForm');
const changePasswordStatus = document.getElementById('changePasswordStatus');
const editUserModal = document.getElementById('editUserModal');
const editUserForm = document.getElementById('editUserForm');
const editUserStatus = document.getElementById('editUserStatus');
const visitForm = document.getElementById('visitForm');
const visitStatusEl = document.getElementById('visitStatus');
const visitPatientSelect = document.getElementById('visitPatient');
const visitsTableBody = document.getElementById('visitsTable');
const visitPhoneSearchInput = document.getElementById('visitPhoneSearch');
const visitPhoneSearchBtn = document.getElementById('visitPhoneSearchBtn');
const visitPhoneSearchStatus = document.getElementById('visitPhoneSearchStatus');
const visitDoctorSelect = document.getElementById('visitDoctor');
const visitTokenNumberInput = document.getElementById('visitTokenNumber');
const visitIsWalkInInput = document.getElementById('visitIsWalkIn');
const appointmentInfoDiv = document.getElementById('appointmentInfo');
const appointmentTokenSpan = document.getElementById('appointmentToken');
const appointmentDoctorNameSpan = document.getElementById('appointmentDoctorName');
const visitAppointmentIdInput = document.getElementById('visitAppointmentId');
const visitDateInput = document.getElementById('visitDate');
const treatmentForm = document.getElementById('treatmentForm');
const treatmentStatusEl = document.getElementById('treatmentStatus');
const treatmentVisitSelect = document.getElementById('treatmentVisit');
const treatmentsTableBody = document.getElementById('treatmentsTable');
const appointmentForm = document.getElementById('appointmentForm');
const appointmentStatusEl = document.getElementById('appointmentStatus');
const appointmentPatientSelect = document.getElementById('appointmentPatient');
const appointmentsTableBody = document.getElementById('appointmentsTable');
const appointmentDoctorSelect = document.getElementById('appointmentDoctor');
const appointmentDateInput = document.getElementById('appointmentDate');
const appointmentReminderStatus = document.getElementById('appointmentReminderStatus');
const appointmentFilterDate = document.getElementById('appointmentFilterDate');
const appointmentFilterBtn = document.getElementById('appointmentFilterBtn');
const appointmentClearFilterBtn = document.getElementById('appointmentClearFilterBtn');
const doctorForm = document.getElementById('doctorForm');
const doctorStatusEl = document.getElementById('doctorStatus');
const doctorsTableBody = document.getElementById('doctorsTable');
const invoicePrintSelect = document.getElementById('invoicePrintSelect');
const printInvoiceBtn = document.getElementById('printInvoiceBtn');
const saveInvoicePdfBtn = document.getElementById('saveInvoicePdfBtn');
const invoicePrintStatus = document.getElementById('invoicePrintStatus');
const invoiceForm = document.getElementById('invoiceForm');
const invoiceStatusEl = document.getElementById('invoiceStatus');
const invoicePatientSelect = document.getElementById('invoicePatient');
const invoicesTableBody = document.getElementById('invoicesTable');
const invoiceItemForm = document.getElementById('invoiceItemForm');
const invoiceItemStatusEl = document.getElementById('invoiceItemStatus');
const invoiceItemInvoiceSelect = document.getElementById('invoiceItemInvoice');
const invoiceItemsTableBody = document.getElementById('invoiceItemsTable');
const paymentForm = document.getElementById('paymentForm');
const paymentStatusEl = document.getElementById('paymentStatus');
const paymentInvoiceSelect = document.getElementById('paymentInvoice');
const paymentsTableBody = document.getElementById('paymentsTable');
const prescriptionForm = document.getElementById('prescriptionForm');
const prescriptionStatusEl = document.getElementById('prescriptionStatus');
const prescriptionPatientSelect = document.getElementById('prescriptionPatient');
const prescriptionVisitSelect = document.getElementById('prescriptionVisit');
const prescriptionsTableBody = document.getElementById('prescriptionsTable');
const prescriptionItemForm = document.getElementById('prescriptionItemForm');
const prescriptionItemStatusEl = document.getElementById('prescriptionItemStatus');
const prescriptionItemPrescriptionSelect = document.getElementById('prescriptionItemPrescription');
const prescriptionItemsTableBody = document.getElementById('prescriptionItemsTable');
const prescriptionPrintSelect = document.getElementById('prescriptionPrintSelect');
const printPrescriptionBtn = document.getElementById('printPrescriptionBtn');
const savePrescriptionPdfBtn = document.getElementById('savePrescriptionPdfBtn');
const prescriptionPrintStatus = document.getElementById('prescriptionPrintStatus');
const patientReportForm = document.getElementById('patientReportForm');
const patientReportStatus = document.getElementById('patientReportStatus');
const patientReportTable = document.getElementById('patientReportTable');
const appointmentReportForm = document.getElementById('appointmentReportForm');
const appointmentReportStatus = document.getElementById('appointmentReportStatus');
const appointmentReportTable = document.getElementById('appointmentReportTable');
const statPatients = document.getElementById('statPatients');
const statVisits = document.getElementById('statVisits');
const statTreatments = document.getElementById('statTreatments');
const statAppointments = document.getElementById('statAppointments');
const statInvoices = document.getElementById('statInvoices');
const statPrescriptions = document.getElementById('statPrescriptions');
const statDoctors = document.getElementById('statDoctors');
const summaryForm = document.getElementById('summaryForm');
const summaryStatus = document.getElementById('summaryStatus');
const summaryVisitSelect = document.getElementById('summaryVisit');
const summaryCaseSelect = document.getElementById('summaryCase');
const summaryTypeSelect = document.getElementById('summaryType');
const summaryPatientSelect = document.getElementById('summaryPatient');
let currentUser = null;
let isPatientFormEditing = false;
let pendingNavigation = null;

function resetPatientDetailForm() {
  patientDetailForm.reset();
  patientDetailForm.id.value = '';
  setPatientDetailReadonly(true);
  patientDetailStatus.textContent = '';
  isPatientFormEditing = false;
}

function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return '';
  const dob = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age >= 0 ? age : '';
}

async function searchPatients(query) {
  resetPatientDetailForm();
  if (patientDetailsSection) {
    patientDetailsSection.classList.add('hidden');
  }
  if (!query || query.trim() === '') {
    tableBody.innerHTML = '';
    if (patientSearchStatus) patientSearchStatus.textContent = 'Enter search term to find patients.';
    return;
  }
  patientSearchStatus.textContent = 'Searching...';
  const rows = await window.api.findPatientsByPhoneOrName(query, { actor: currentUser || null });
  tableBody.innerHTML = '';
  if (rows.length === 0) {
    patientSearchStatus.textContent = 'No patients found.';
    if (patientDetailsSection) {
      patientDetailsSection.classList.add('hidden');
    }
    return;
  }
  rows.forEach((row) => {
    const age = calculateAge(row.date_of_birth);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.patient_code}</td>
      <td>${row.first_name} ${row.last_name}</td>
      <td>${age}</td>
      <td>${row.gender || ''}</td>
      <td>${row.phone || ''}</td>
      <td class="actions">
        <button type="button" data-action="view" data-id="${row.id}">View</button>
        <button type="button" data-action="edit" data-id="${row.id}">Edit</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
  patientSearchStatus.textContent = `${rows.length} patient(s) found.`;
}

async function loadPatients() {
  const rows = await window.api.listPatients({ actor: currentUser || null });
  tableBody.innerHTML = '';
  rows.forEach((row) => {
    const age = calculateAge(row.date_of_birth);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.patient_code}</td>
      <td>${row.first_name} ${row.last_name}</td>
      <td>${age}</td>
      <td>${row.gender || ''}</td>
      <td>${row.phone || ''}</td>
      <td class="actions">
        <button type="button" data-action="view" data-id="${row.id}">View</button>
        <button type="button" data-action="edit" data-id="${row.id}">Edit</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
  if (statPatients) statPatients.textContent = `${rows.length} records`;
}

function showApp() {
  loginCard.classList.add('hidden');
  document.querySelector('.login-wrapper').classList.add('hidden');
  appMain.classList.remove('hidden');
  appHeader.classList.remove('hidden');
  appSidebar.classList.remove('hidden');
  changePasswordCard.classList.add('hidden');
  document.body.classList.remove('login-mode');
  location.hash = 'home';
}

function showLogin() {
  loginCard.classList.remove('hidden');
  document.querySelector('.login-wrapper').classList.remove('hidden');
  changePasswordCard.classList.add('hidden');
  appMain.classList.remove('hidden');
  appHeader.classList.add('hidden');
  appSidebar.classList.add('hidden');
  document.querySelectorAll('[data-section]').forEach(el => el.classList.add('hidden'));
  loginCard.classList.remove('hidden');
  document.body.classList.add('login-mode');
}

function setAdminVisibility(isAdmin) {
  adminSections.forEach((el) => {
    if (isAdmin) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
  const adminNavLinks = document.querySelectorAll('.nav-item[data-section="admin"]');
  adminNavLinks.forEach((el) => {
    if (isAdmin) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
}

function applyPrivileges(user) {
  const allSections = document.querySelectorAll('[data-section]');
  const navLinks = appSidebar.querySelectorAll('.nav-item');
  const fullAccess = user.role === 'admin' || (user.privileges && user.privileges.full_access);
  const allowed = new Set();

  if (fullAccess) {
    allSections.forEach((el) => {
      if (el.id !== 'patient-details') {
        el.classList.remove('hidden');
      }
    });
    navLinks.forEach((el) => el.classList.remove('hidden'));
    return;
  }

  if (Array.isArray(user.privileges)) {
    user.privileges.forEach((p) => allowed.add(p));
  }

  if (allowed.size === 0) {
    allowed.add('home');
  }

  allSections.forEach((el) => {
    const key = el.getAttribute('data-section');
    if (el.id === 'patient-details') {
      el.classList.add('hidden');
    } else if (!key || allowed.has(key)) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });

  navLinks.forEach((el) => {
    const key = el.getAttribute('data-section');
    if (key === 'admin') {
      el.classList.add('hidden');
    } else if (!key || allowed.has(key)) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
}

function canAccessSection(section) {
  if (!currentUser) return false;
  if (currentUser.role === 'admin') return true;
  const privileges = Array.isArray(currentUser.privileges) ? currentUser.privileges : [];
  if (section === 'doctors') {
    return privileges.includes('doctors') || privileges.includes('visits') || privileges.includes('appointments');
  }
  return privileges.includes(section);
}

async function loadUsers() {
  if (!currentUser || currentUser.role !== 'admin') return;
  const rows = await window.api.listUsers({ actor: currentUser });
  usersTable.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    let privilegesDisplay = '';
    let privilegesAttr = '';
    
    if (row.privileges) {
      try {
        const parsed = typeof row.privileges === 'string' ? JSON.parse(row.privileges) : row.privileges;
        if (parsed && parsed.full_access === true) {
          privilegesDisplay = 'Full Access (Admin)';
          privilegesAttr = JSON.stringify({ full_access: true });
        } else if (Array.isArray(parsed)) {
          privilegesDisplay = parsed.join(', ');
          privilegesAttr = JSON.stringify(parsed);
        } else {
          privilegesDisplay = String(row.privileges);
          privilegesAttr = String(row.privileges).replace(/"/g, '&quot;');
        }
      } catch {
        privilegesDisplay = String(row.privileges);
        privilegesAttr = String(row.privileges).replace(/"/g, '&quot;');
      }
    }
    
    tr.innerHTML = `
      <td>${row.username}</td>
      <td>${row.role}</td>
      <td>${row.active ? 'Yes' : 'No'}</td>
      <td>${privilegesDisplay}</td>
      <td class="actions">
        <button type="button" data-action="edit" data-id="${row.id}" data-username="${row.username}" data-active="${row.active}" data-role="${row.role}" data-privileges="${privilegesAttr}">Edit</button>
        <button type="button" data-action="toggle" data-id="${row.id}" data-active="${row.active}" data-role="${row.role}" data-privileges="${privilegesAttr}">${row.active ? 'Disable' : 'Enable'}</button>
        <button type="button" data-action="reset" data-id="${row.id}">Reset Password</button>
        <button type="button" data-action="delete" data-id="${row.id}">Delete</button>
      </td>
    `;
    usersTable.appendChild(tr);
  });
}

async function loadClinicSettings() {
  if (!currentUser || currentUser.role !== 'admin') return;
  const settings = await window.api.getClinicSettings({ actor: currentUser });
  if (!settings) return;
  clinicForm.clinic_name.value = settings.clinic_name || '';
  clinicForm.clinic_phone.value = settings.clinic_phone || '';
  clinicForm.clinic_address.value = settings.clinic_address || '';
}

async function loadPatientOptions() {
  const rows = await window.api.listPatientsBasic({ actor: currentUser || null });
  visitPatientSelect.innerHTML = '';
  appointmentPatientSelect.innerHTML = '';
  invoicePatientSelect.innerHTML = '';
  prescriptionPatientSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select patient';
  visitPatientSelect.appendChild(placeholder);
  appointmentPatientSelect.appendChild(placeholder.cloneNode(true));
  invoicePatientSelect.appendChild(placeholder.cloneNode(true));
  prescriptionPatientSelect.appendChild(placeholder.cloneNode(true));

  rows.forEach((row) => {
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = `${row.patient_code} - ${row.first_name} ${row.last_name}`;
    visitPatientSelect.appendChild(option);
    const option2 = option.cloneNode(true);
    appointmentPatientSelect.appendChild(option2);
    const option3 = option.cloneNode(true);
    invoicePatientSelect.appendChild(option3);
    const option4 = option.cloneNode(true);
    prescriptionPatientSelect.appendChild(option4);
  });
}

async function loadVisits() {
  const rows = await window.api.listVisits({ actor: currentUser || null });
  visitsTableBody.innerHTML = '';
  rows.forEach((row) => {
    const doctorName = row.doctor_code
      ? `${row.doctor_first_name || ''} ${row.doctor_last_name || ''}`.trim()
      : '';
    const tokenDisplay = row.token_number 
      ? String(row.token_number).padStart(3, '0')
      : '-';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.visit_number || ''}</td>
      <td>${row.case_id || ''}</td>
      <td>${row.visit_date}</td>
      <td>${tokenDisplay}</td>
      <td>${row.patient_code} - ${row.first_name} ${row.last_name}</td>
      <td>${doctorName}</td>
      <td>${row.chief_complaint || ''}</td>
      <td>${row.diagnosis || ''}</td>
      <td>${row.treatment_plan || ''}</td>
    `;
    visitsTableBody.appendChild(tr);
  });
  if (statVisits) statVisits.textContent = `${rows.length} records`;
}

async function loadVisitOptions() {
  const rows = await window.api.listVisitsBasic({ actor: currentUser || null });
  treatmentVisitSelect.innerHTML = '';
  prescriptionVisitSelect.innerHTML = '';
  summaryVisitSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select visit';
  treatmentVisitSelect.appendChild(placeholder);
  prescriptionVisitSelect.appendChild(placeholder.cloneNode(true));
  summaryVisitSelect.appendChild(placeholder.cloneNode(true));

  rows.forEach((row) => {
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = `${row.visit_date} - ${row.patient_code} ${row.first_name} ${row.last_name}`;
    treatmentVisitSelect.appendChild(option);
    const option2 = option.cloneNode(true);
    prescriptionVisitSelect.appendChild(option2);
    const option3 = option.cloneNode(true);
    summaryVisitSelect.appendChild(option3);
  });
}

async function loadTreatments() {
  const rows = await window.api.listTreatments({ actor: currentUser || null });
  treatmentsTableBody.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.procedure_name}</td>
      <td>${row.tooth || ''}</td>
      <td>${row.cost || ''}</td>
      <td>${row.visit_date}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
    `;
    treatmentsTableBody.appendChild(tr);
  });
  if (statTreatments) statTreatments.textContent = `${rows.length} records`;
}

async function loadAppointments(dateFilter = null) {
  const filters = { actor: currentUser || null };
  if (dateFilter) {
    filters.date = dateFilter;
  }
  const rows = await window.api.listAppointments(filters);
  appointmentsTableBody.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    const currentStatus = row.status || '';
    const doctorName = row.doctor_code
      ? `${row.doctor_code} ${row.doctor_first_name || ''} ${row.doctor_last_name || ''}`.trim()
      : '';
    const patientName = `${row.first_name} ${row.last_name}`.trim();
    const tokenDisplay = row.token_number ? String(row.token_number).padStart(3, '0') : '-';
    tr.innerHTML = `
      <td>${tokenDisplay}</td>
      <td>${row.appointment_date}</td>
      <td>${row.appointment_time || ''}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
      <td>${doctorName}</td>
      <td>${row.reason || ''}</td>
      <td>${currentStatus}</td>
      <td>
        <select data-appointment-id="${row.id}">
          <option value="">Select</option>
          <option ${currentStatus === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
          <option ${currentStatus === 'Completed' ? 'selected' : ''}>Completed</option>
          <option ${currentStatus === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
          <option ${currentStatus === 'No Show' ? 'selected' : ''}>No Show</option>
        </select>
      </td>
      <td>
        <button type="button"
          data-action="reminder"
          data-appointment-id="${row.id}"
          data-patient-name="${patientName}"
          data-appointment-date="${row.appointment_date}"
          data-appointment-time="${row.appointment_time || ''}"
          data-doctor-name="${doctorName}"
          data-phone="${row.phone || ''}">
          Send
        </button>
      </td>
    `;
    appointmentsTableBody.appendChild(tr);
  });
  if (statAppointments) statAppointments.textContent = `${rows.length} records`;
}

async function loadDoctors() {
  try {
    const rows = await window.api.listDoctors({ actor: currentUser || null });
    doctorsTableBody.innerHTML = '';
    rows.forEach((row) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${row.doctor_code}</td>
        <td>${row.first_name} ${row.last_name}</td>
        <td>${row.specialization || ''}</td>
        <td>${row.phone || ''}</td>
        <td>${row.email || ''}</td>
      `;
      doctorsTableBody.appendChild(tr);
    });
    if (statDoctors) statDoctors.textContent = `${rows.length} records`;
  } catch (err) {
    doctorsTableBody.innerHTML = '<tr><td colspan="5">Unable to load doctors.</td></tr>';
    if (statDoctors) statDoctors.textContent = '0 records';
  }
}

async function loadDoctorOptions() {
  try {
    const rows = await window.api.listDoctorsBasic({ actor: currentUser || null });
    visitDoctorSelect.innerHTML = '';
    appointmentDoctorSelect.innerHTML = '';
    if (rows.length === 0) {
      // No doctors available: show "No doctors" instead of placeholder
      visitDoctorSelect.innerHTML = '<option value=\"\">No doctors</option>';
      appointmentDoctorSelect.innerHTML = '<option value=\"\">No doctors</option>';
    } else {
      // Doctors available: add placeholder and options
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = 'Select doctor';
      visitDoctorSelect.appendChild(placeholder);
      appointmentDoctorSelect.appendChild(placeholder.cloneNode(true));
      rows.forEach((row) => {
        const label = `${row.doctor_code} - ${row.first_name} ${row.last_name}${row.specialization ? ' (' + row.specialization + ')' : ''}`;
        const option = document.createElement('option');
        option.value = row.id;
        option.textContent = label;
        visitDoctorSelect.appendChild(option);
        const option2 = option.cloneNode(true);
        appointmentDoctorSelect.appendChild(option2);
      });
    }
  } catch (err) {
    // Error case: remains unchanged
    visitDoctorSelect.innerHTML = '<option value=\"\">No doctors</option>';
    appointmentDoctorSelect.innerHTML = '<option value=\"\">No doctors</option>';
  }
}

async function loadInvoices() {
  const rows = await window.api.listInvoices({ actor: currentUser || null });
  invoicesTableBody.innerHTML = '';
  invoicePrintSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select invoice';
  invoicePrintSelect.appendChild(placeholder);
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.invoice_date}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
      <td>${row.status || ''}</td>
      <td>${row.subtotal || ''}</td>
      <td>${row.discount || ''}</td>
      <td>${row.tax || ''}</td>
      <td>${row.total || ''}</td>
    `;
    invoicesTableBody.appendChild(tr);
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = `${row.invoice_date} - ${row.patient_code} ${row.first_name} ${row.last_name}`;
    invoicePrintSelect.appendChild(option);
  });
  if (statInvoices) statInvoices.textContent = `${rows.length} invoices`;
}

async function loadInvoiceOptions() {
  const rows = await window.api.listInvoices({ actor: currentUser || null });
  invoiceItemInvoiceSelect.innerHTML = '';
  paymentInvoiceSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select invoice';
  invoiceItemInvoiceSelect.appendChild(placeholder);
  paymentInvoiceSelect.appendChild(placeholder.cloneNode(true));

  rows.forEach((row) => {
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = `${row.invoice_date} - ${row.patient_code} ${row.first_name} ${row.last_name}`;
    invoiceItemInvoiceSelect.appendChild(option);
    const option2 = option.cloneNode(true);
    paymentInvoiceSelect.appendChild(option2);
  });
}

async function loadInvoiceItems() {
  const rows = await window.api.listInvoiceItems({ actor: currentUser || null });
  invoiceItemsTableBody.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.description}</td>
      <td>${row.quantity}</td>
      <td>${row.unit_price}</td>
      <td>${row.amount}</td>
      <td>${row.invoice_date}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
    `;
    invoiceItemsTableBody.appendChild(tr);
  });
}

async function loadPayments() {
  const rows = await window.api.listPayments({ actor: currentUser || null });
  paymentsTableBody.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.payment_date}</td>
      <td>${row.method || ''}</td>
      <td>${row.amount}</td>
      <td>${row.invoice_date}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
    `;
    paymentsTableBody.appendChild(tr);
  });
}

async function loadPrescriptions() {
  const rows = await window.api.listPrescriptions({ actor: currentUser || null });
  prescriptionsTableBody.innerHTML = '';
  prescriptionPrintSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select prescription';
  prescriptionPrintSelect.appendChild(placeholder);
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.prescribed_date}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
      <td>${row.visit_date || ''}</td>
      <td>${row.notes || ''}</td>
    `;
    prescriptionsTableBody.appendChild(tr);
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = `${row.prescribed_date} - ${row.patient_code} ${row.first_name} ${row.last_name}`;
    prescriptionPrintSelect.appendChild(option);
  });
  if (statPrescriptions) statPrescriptions.textContent = `${rows.length} records`;
}

async function loadPrescriptionOptions() {
  const rows = await window.api.listPrescriptions({ actor: currentUser || null });
  prescriptionItemPrescriptionSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select prescription';
  prescriptionItemPrescriptionSelect.appendChild(placeholder);

  rows.forEach((row) => {
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = `${row.prescribed_date} - ${row.patient_code} ${row.first_name} ${row.last_name}`;
    prescriptionItemPrescriptionSelect.appendChild(option);
  });
}

async function loadPrescriptionItems() {
  const rows = await window.api.listPrescriptionItems({ actor: currentUser || null });
  prescriptionItemsTableBody.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.medicine_name}</td>
      <td>${row.dosage || ''}</td>
      <td>${row.frequency || ''}</td>
      <td>${row.duration || ''}</td>
      <td>${row.prescribed_date}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
    `;
    prescriptionItemsTableBody.appendChild(tr);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(form).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addPatient(data);

  if (result.ok) {
    form.reset();
    statusEl.textContent = `Saved. Patient Code: ${result.patient_code || ''}`;
    if (patientSearchInput) patientSearchInput.value = '';
    tableBody.innerHTML = '';
    if (patientSearchStatus) patientSearchStatus.textContent = '';
    await loadPatientOptions();
  } else {
    statusEl.textContent = 'Failed to save.';
  }
});

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginStatus.textContent = 'Signing in...';
  const data = Object.fromEntries(new FormData(loginForm).entries());
  const result = await window.api.login(data);
  if (result.ok) {
    currentUser = result.user;
    loginStatus.textContent = '';
    showApp();
    setAdminVisibility(currentUser.role === 'admin');
    applyPrivileges(currentUser);
    await loadUsers();
    await loadClinicSettings();
    await loadAllData();
    await loadWhatsAppDebug();
  } else {
    loginStatus.textContent = 'Invalid username or password.';
  }
});

logoutBtn.addEventListener('click', () => {
  if (isPatientFormEditing) {
    const confirmed = window.confirm('You have unsaved changes. Do you want to save them before logging out?\n\nClick "OK" to discard changes and logout.\nClick "Cancel" to stay on this page.');
    if (!confirmed) {
      return;
    }
  }
  isPatientFormEditing = false;
  if (currentUser) {
    window.api.logout(currentUser);
  }
  currentUser = null;
  showLogin();
});

changePasswordBtn.addEventListener('click', () => {
  changePasswordCard.classList.toggle('hidden');
});

changePasswordForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser) return;
  changePasswordStatus.textContent = 'Updating...';
  const data = Object.fromEntries(new FormData(changePasswordForm).entries());
  if (data.new_password !== data.confirm_password) {
    changePasswordStatus.textContent = 'Passwords do not match.';
    return;
  }
  const result = await window.api.changePassword(
    currentUser.id,
    data.new_password,
    currentUser.username
  );
  changePasswordStatus.textContent = result.ok ? 'Password updated.' : 'Failed to update.';
  if (result.ok) changePasswordForm.reset();
});
userForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  userStatus.textContent = 'Saving...';
  const formData = new FormData(userForm);
  const data = Object.fromEntries(formData.entries());
  let privileges = formData.getAll('privileges').map((p) => p.trim()).filter(Boolean);
  
  if (data.role === 'admin') {
    privileges = { full_access: true };
  }
  
  const payload = {
    username: data.username,
    password: data.password,
    role: data.role,
    active: data.active === '1',
    privileges,
    actor_id: currentUser ? currentUser.id : null,
    actor_username: currentUser ? currentUser.username : null,
    actor: currentUser || null
  };
  const result = await window.api.addUser(payload);
  if (result.ok) {
    userForm.reset();
    document.querySelectorAll('#userForm input[name="privileges"]').forEach(cb => cb.checked = false);
    userStatus.textContent = 'User created.';
    await loadUsers();
  } else {
    userStatus.textContent = result.error || 'Failed to create user.';
  }
});

if (userForm) {
  userForm.querySelector('select[name="role"]').addEventListener('change', function() {
    const privCheckboxes = userForm.querySelectorAll('input[name="privileges"]');
    if (this.value === 'admin') {
      privCheckboxes.forEach(cb => {
        cb.checked = true;
        cb.disabled = true;
      });
    } else {
      privCheckboxes.forEach(cb => cb.disabled = false);
    }
  });
}

usersTable.addEventListener('click', async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;
  const action = target.getAttribute('data-action');
  const id = Number(target.getAttribute('data-id'));
  if (!action || !id) return;

if (action === 'edit') {
    const username = target.getAttribute('data-username');
    const active = target.getAttribute('data-active') === '1';
    const role = target.getAttribute('data-role') || 'staff';
    const privilegesRaw = target.getAttribute('data-privileges') || '';
    let privileges = [];
    let isFullAccess = false;
    try {
      const parsed = privilegesRaw ? JSON.parse(privilegesRaw) : null;
      if (parsed && parsed.full_access === true) {
        isFullAccess = true;
      } else if (Array.isArray(parsed)) {
        privileges = parsed;
      }
    } catch {
      privileges = [];
    }
    
    document.getElementById('editUserId').value = id;
    document.getElementById('editUsername').value = username;
    document.getElementById('editUserRole').value = role;
    document.getElementById('editUserActive').value = active ? '1' : '0';
    
    const privCheckboxes = document.querySelectorAll('#editPrivilegesContainer input[name="privileges"]');
    privCheckboxes.forEach(cb => {
      if (isFullAccess || role === 'admin') {
        cb.checked = true;
      } else {
        cb.checked = privileges.includes(cb.value);
      }
    });
    
    if (role === 'admin') {
      privCheckboxes.forEach(cb => cb.disabled = true);
    } else {
      privCheckboxes.forEach(cb => cb.disabled = false);
    }
    
editUserModal.classList.remove('hidden');
    return;
  }

  if (action === 'reset') {
    const newPassword = window.prompt('Enter new password');
    if (!newPassword) return;
    await window.api.resetUserPassword(id, newPassword, { actor: currentUser || null });
    await loadUsers();
    return;
  }
  if (action === 'toggle') {
    const active = target.getAttribute('data-active') === '1';
    const role = target.getAttribute('data-role') || 'staff';
    const privilegesRaw = target.getAttribute('data-privileges') || '';
    let privileges = null;
    try {
      privileges = privilegesRaw ? JSON.parse(privilegesRaw) : null;
    } catch {
      privileges = null;
    }
    await window.api.updateUser(id, {
      role,
      active: !active,
      privileges,
      actor_id: currentUser ? currentUser.id : null,
      actor_username: currentUser ? currentUser.username : null,
      actor: currentUser || null
    });
    await loadUsers();
    return;
  }
  if (action === 'delete') {
    const ok = window.confirm('Delete this user?');
    if (!ok) return;
    await window.api.deleteUser(id, { actor: currentUser || null });
    await loadUsers();
  }
});

if (editUserForm) {
  document.getElementById('editUserRole').addEventListener('change', function() {
    const privCheckboxes = document.querySelectorAll('#editPrivilegesContainer input[name="privileges"]');
    if (this.value === 'admin') {
      privCheckboxes.forEach(cb => {
        cb.checked = true;
        cb.disabled = true;
      });
    } else {
      privCheckboxes.forEach(cb => cb.disabled = false);
    }
  });
  
  editUserForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    editUserStatus.textContent = 'Saving...';
    
    const userId = Number(document.getElementById('editUserId').value);
    const role = document.getElementById('editUserRole').value;
    const active = document.getElementById('editUserActive').value === '1';
    
    let privileges;
    if (role === 'admin') {
      privileges = { full_access: true };
    } else {
      const privCheckboxes = document.querySelectorAll('#editPrivilegesContainer input[name="privileges"]:checked');
      privileges = Array.from(privCheckboxes).map(cb => cb.value);
    }
    
    const result = await window.api.updateUser(userId, {
      role,
      active,
      privileges,
      actor_id: currentUser ? currentUser.id : null,
      actor_username: currentUser ? currentUser.username : null,
      actor: currentUser || null
    });
    
    if (result && result.ok !== false) {
      editUserStatus.textContent = 'User updated!';
      editUserModal.classList.add('hidden');
      await loadUsers();
    } else {
      editUserStatus.textContent = result?.error || 'Failed to update user';
    }
  });
}

if (document.getElementById('closeEditUserModal')) {
  document.getElementById('closeEditUserModal').addEventListener('click', () => {
    editUserModal.classList.add('hidden');
  });
}

if (auditForm) {
  auditForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    auditStatus.textContent = 'Loading...';
    const data = Object.fromEntries(new FormData(auditForm).entries());
    data.actor = currentUser;
    const rows = await window.api.listAuditLogs(data);
    auditTable.innerHTML = '';
    rows.forEach((row) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${row.created_at}</td>
        <td>${row.username || ''}</td>
        <td>${row.action}</td>
        <td>${row.details || ''}</td>
      `;
      auditTable.appendChild(tr);
    });
    auditStatus.textContent = `${rows.length} logs`;
  });
}

if (whatsappTestForm) {
  whatsappTestForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    whatsappTestStatus.textContent = 'Sending...';
    const data = Object.fromEntries(new FormData(whatsappTestForm).entries());
    data.actor_id = currentUser ? currentUser.id : null;
    data.actor_username = currentUser ? currentUser.username : null;
    const result = await window.api.testWhatsApp(data);
    if (result.ok) {
      whatsappTestStatus.textContent = `Sent (${result.status})`;
    } else {
      whatsappTestStatus.textContent = result.error || `Failed (${result.status || ''})`;
    }
  });
}

if (clinicForm) {
  clinicForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    clinicStatus.textContent = 'Saving...';
    const data = Object.fromEntries(new FormData(clinicForm).entries());
    data.actor = currentUser;
    const result = await window.api.updateClinicSettings(data);
    clinicStatus.textContent = result.ok ? 'Saved.' : (result.error || 'Failed.');
  });
}

async function loadWhatsAppDebug() {
  if (!whatsappDebug) return;
  const status = await window.api.debugWhatsApp();
  whatsappDebug.textContent = `Token loaded: ${status.tokenLoaded ? 'Yes' : 'No'} | Phone ID loaded: ${status.phoneNumberIdLoaded ? 'Yes' : 'No'} | Template: ${status.templateName || 'n/a'} (${status.templateLang || 'n/a'})`;
}

doctorForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  doctorStatusEl.textContent = 'Saving...';
  const data = Object.fromEntries(new FormData(doctorForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addDoctor(data);
  if (result.ok) {
    doctorForm.reset();
    doctorStatusEl.textContent = `Saved. Doctor Code: ${result.doctor_code || ''}`;
    await loadDoctors();
    await loadDoctorOptions();
  } else {
    doctorStatusEl.textContent = 'Failed to save.';
  }
});

tableBody.addEventListener('click', async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;
  const action = target.getAttribute('data-action');
  const id = target.getAttribute('data-id');
  if (!action || !id) return;

  const patient = await window.api.getPatient(Number(id));
  if (!patient) return;
  fillPatientDetailForm(patient);
  if (patientDetailsSection) {
    patientDetailsSection.classList.remove('hidden');
  }
  if (action === 'view') {
    setPatientDetailReadonly(true);
    isPatientFormEditing = false;
  } else {
    setPatientDetailReadonly(false);
    isPatientFormEditing = true;
  }
});

function fillPatientDetailForm(patient) {
  patientDetailForm.id.value = patient.id;
  patientDetailForm.patient_code.value = patient.patient_code || '';
  patientDetailForm.first_name.value = patient.first_name || '';
  patientDetailForm.last_name.value = patient.last_name || '';
  patientDetailForm.gender.value = patient.gender || '';
  patientDetailForm.date_of_birth.value = patient.date_of_birth || '';
  patientDetailForm.phone.value = patient.phone || '';
  patientDetailForm.email.value = patient.email || '';
  patientDetailForm.address.value = patient.address || '';
  patientDetailForm.emergency_contact_name.value = patient.emergency_contact_name || '';
  patientDetailForm.emergency_contact_phone.value = patient.emergency_contact_phone || '';
  patientDetailForm.allergies.value = patient.allergies || '';
  patientDetailForm.systematic_illness.value = patient.systematic_illness || '';
  patientDetailForm.drug_history.value = patient.drug_history || '';
  patientDetailForm.pregnancy_lactation.value = patient.pregnancy_lactation || '';
  patientDetailForm.family_history.value = patient.family_history || '';
  patientDetailForm.habits.value = patient.habits || '';
  patientDetailForm.medical_history_others.value = patient.medical_history_others || '';
  patientDetailForm.notes.value = patient.notes || '';
  patientDetailStatus.textContent = '';
}

function setPatientDetailReadonly(isReadonly) {
  const fields = [
    'first_name', 'last_name', 'gender', 'date_of_birth', 'phone', 'email',
    'address', 'emergency_contact_name', 'emergency_contact_phone',
    'allergies', 'systematic_illness', 'drug_history', 'pregnancy_lactation',
    'family_history', 'habits', 'medical_history_others', 'notes'
  ];
  fields.forEach((name) => {
    const el = patientDetailForm[name];
    if (!el) return;
    el.readOnly = isReadonly;
    if (el.tagName === 'SELECT') {
      el.disabled = isReadonly;
    }
  });
}

patientDetailForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = Number(patientDetailForm.id.value);
  if (!id) return;
  patientDetailStatus.textContent = 'Updating...';
  const data = Object.fromEntries(new FormData(patientDetailForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.updatePatient(id, data);
  if (result.ok) {
    isPatientFormEditing = false;
    patientDetailStatus.textContent = 'Updated.';
    const searchQuery = patientSearchInput ? patientSearchInput.value.trim() : '';
    if (searchQuery) {
      await searchPatients(searchQuery);
    }
    await loadPatientOptions();
  } else {
    patientDetailStatus.textContent = 'Failed to update.';
  }
});

deletePatientBtn.addEventListener('click', async () => {
  const id = Number(patientDetailForm.id.value);
  if (!id) return;
  const ok = window.confirm('Delete this patient? This will remove related visits and records.');
  if (!ok) return;
  const result = await window.api.deletePatient(id, { actor: currentUser || null });
  if (result.ok) {
    isPatientFormEditing = false;
    patientDetailForm.reset();
    patientDetailStatus.textContent = 'Deleted.';
    const searchQuery = patientSearchInput ? patientSearchInput.value.trim() : '';
    if (searchQuery) {
      await searchPatients(searchQuery);
    }
    await loadPatientOptions();
  }
});

if (patientSearchBtn) {
  patientSearchBtn.addEventListener('click', async () => {
    const query = patientSearchInput.value.trim();
    await searchPatients(query);
  });
}

if (patientSearchInput) {
  patientSearchInput.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const query = patientSearchInput.value.trim();
      await searchPatients(query);
    }
  });
}

visitPhoneSearchBtn.addEventListener('click', async () => {
  const query = visitPhoneSearchInput.value.trim();
  if (!query) {
    await loadPatientOptions();
    visitPhoneSearchStatus.textContent = 'Showing all patients.';
    return;
  }

  const matches = await window.api.findPatientsByPhoneOrName(query, { actor: currentUser || null });
  visitPatientSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select patient';
  visitPatientSelect.appendChild(placeholder);

  matches.forEach((row) => {
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = `${row.patient_code} - ${row.first_name} ${row.last_name} (${row.phone || ''})`;
    visitPatientSelect.appendChild(option);
  });

  if (matches.length === 0) {
    const isPhoneNumber = /^[\d\s\-\+\(\)]+$/.test(query);
    visitPhoneSearchStatus.textContent = isPhoneNumber 
        ? 'No patient found for this mobile number.' 
        : 'No patient found with this name.';
  } else if (matches.length === 1) {
    visitPatientSelect.value = String(matches[0].id);
    const visitDate = visitDateInput.value;
    if (visitDate) {
      await checkPatientAppointment(matches[0].id, visitDate);
    } else {
      visitPhoneSearchStatus.textContent = 'Patient selected. Select Visit Date to check for appointment.';
    }
  } else {
    visitPhoneSearchStatus.textContent = `${matches.length} patients found. Select one.`;
    visitPatientSelect.size = Math.min(matches.length + 1, 10);
    visitPatientSelect.focus();
  }

  visitPatientSelect.addEventListener('blur', () => {
    visitPatientSelect.size = 1;
  });
});

visitPatientSelect.addEventListener('change', async () => {
  const patientId = visitPatientSelect.value;
  const visitDate = visitDateInput.value;
  if (patientId && visitDate) {
    await checkPatientAppointment(patientId, visitDate);
  } else if (patientId) {
    appointmentInfoDiv.classList.add('hidden');
    visitAppointmentIdInput.value = '';
    visitIsWalkInInput.value = '1';
    visitTokenNumberInput.value = '';
    visitTokenNumberInput.placeholder = 'Auto (Walk-in)';
    visitDoctorSelect.disabled = false;
    visitPhoneSearchStatus.textContent = 'Patient selected. Select Visit Date to check for appointment.';
  }
  if (patientId) {
    await loadCaseOptionsForPatient(patientId);
  } else {
    const visitCaseSelect = document.getElementById('visitCase');
    if (visitCaseSelect) {
      visitCaseSelect.innerHTML = '<option value="">New Case</option>';
    }
  }
});

async function loadCaseOptionsForPatient(patientId) {
  const visitCaseSelect = document.getElementById('visitCase');
  if (!visitCaseSelect) return;
  
  const visits = await window.api.getVisitsByPatient(patientId, { actor: currentUser || null });
  const uniqueCases = new Map();
  
  visits.forEach(v => {
    if (v.case_id) {
      uniqueCases.set(v.case_id, v.case_id);
    }
  });
  
  visitCaseSelect.innerHTML = '<option value="">New Case</option>';
  uniqueCases.forEach((caseId) => {
    const option = document.createElement('option');
    option.value = caseId;
    option.textContent = caseId;
    visitCaseSelect.appendChild(option);
  });
}

visitDateInput.addEventListener('change', async () => {
  const patientId = visitPatientSelect.value;
  const visitDate = visitDateInput.value;
  if (patientId && visitDate) {
    await checkPatientAppointment(patientId, visitDate);
  }
});

async function checkPatientAppointment(patientId, visitDate) {
  const dateToCheck = visitDate || new Date().toISOString().split('T')[0];
  const appointment = await window.api.getPatientTodayAppointment(
    patientId, 
    dateToCheck, 
    { actor: currentUser || null }
  );
  
  if (appointment && appointment.id) {
    appointmentInfoDiv.classList.remove('hidden');
    appointmentTokenSpan.textContent = String(appointment.token_number).padStart(3, '0');
    appointmentDoctorNameSpan.textContent = `${appointment.doctor_first_name || ''} ${appointment.doctor_last_name || ''}`.trim();
    visitAppointmentIdInput.value = appointment.id;
    visitTokenNumberInput.value = String(appointment.token_number).padStart(3, '0');
    visitIsWalkInInput.value = '0';
    
    if (appointment.doctor_id) {
      visitDoctorSelect.value = String(appointment.doctor_id);
    }
    visitDoctorSelect.disabled = true;
    visitPhoneSearchStatus.textContent = 'Appointment found! Token and doctor auto-populated.';
  } else {
    appointmentInfoDiv.classList.add('hidden');
    visitAppointmentIdInput.value = '';
    visitIsWalkInInput.value = '1';
    visitTokenNumberInput.value = '';
    visitTokenNumberInput.placeholder = 'Auto (Walk-in)';
    visitDoctorSelect.disabled = false;
    visitPhoneSearchStatus.textContent = 'No appointment found. This will be a walk-in visit.';
  }
}

appointmentsTableBody.addEventListener('change', async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLSelectElement)) return;
  const id = Number(target.getAttribute('data-appointment-id'));
  if (!id) return;
  await window.api.updateAppointmentStatus(id, target.value, { actor: currentUser || null });
  await loadAppointments();
});

appointmentsTableBody.addEventListener('click', async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.getAttribute('data-action') !== 'reminder') return;
  if (!currentUser) return;
  appointmentReminderStatus.textContent = 'Sending reminder...';
  const payload = {
    actor: currentUser,
    patient_name: target.getAttribute('data-patient-name') || '',
    appointment_date: target.getAttribute('data-appointment-date') || '',
    appointment_time: target.getAttribute('data-appointment-time') || '',
    doctor_name: target.getAttribute('data-doctor-name') || '',
    phone: target.getAttribute('data-phone') || ''
  };
  const result = await window.api.sendAppointmentReminder(payload);
  appointmentReminderStatus.textContent = result.ok
    ? 'Reminder sent.'
    : (result.error || `Failed (${result.status || ''})`);
});

if (appointmentFilterBtn) {
  appointmentFilterBtn.addEventListener('click', async () => {
    const dateValue = appointmentFilterDate.value;
    await loadAppointments(dateValue || null);
  });
}

if (appointmentClearFilterBtn) {
  appointmentClearFilterBtn.addEventListener('click', async () => {
    appointmentFilterDate.value = '';
    await loadAppointments(null);
  });
}

printInvoiceBtn.addEventListener('click', async () => {
  const id = Number(invoicePrintSelect.value);
  if (!id) {
    invoicePrintStatus.textContent = 'Select an invoice first.';
    return;
  }
  invoicePrintStatus.textContent = 'Printing...';
  const result = await window.api.printInvoice(id);
  invoicePrintStatus.textContent = result.ok ? 'Print opened.' : (result.error || 'Print failed.');
});

saveInvoicePdfBtn.addEventListener('click', async () => {
  const id = Number(invoicePrintSelect.value);
  if (!id) {
    invoicePrintStatus.textContent = 'Select an invoice first.';
    return;
  }
  invoicePrintStatus.textContent = 'Saving PDF...';
  const result = await window.api.saveInvoicePdf(id);
  invoicePrintStatus.textContent = result.ok ? 'PDF saved.' : (result.error || 'Save failed.');
});

printPrescriptionBtn.addEventListener('click', async () => {
  const id = Number(prescriptionPrintSelect.value);
  if (!id) {
    prescriptionPrintStatus.textContent = 'Select a prescription first.';
    return;
  }
  prescriptionPrintStatus.textContent = 'Printing...';
  const result = await window.api.printPrescription(id);
  prescriptionPrintStatus.textContent = result.ok ? 'Print opened.' : (result.error || 'Print failed.');
});

savePrescriptionPdfBtn.addEventListener('click', async () => {
  const id = Number(prescriptionPrintSelect.value);
  if (!id) {
    prescriptionPrintStatus.textContent = 'Select a prescription first.';
    return;
  }
  prescriptionPrintStatus.textContent = 'Saving PDF...';
  const result = await window.api.savePrescriptionPdf(id);
  prescriptionPrintStatus.textContent = result.ok ? 'PDF saved.' : (result.error || 'Save failed.');
});

patientReportForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  patientReportStatus.textContent = 'Generating...';
  const data = Object.fromEntries(new FormData(patientReportForm).entries());
  data.actor = currentUser || null;
  const rows = await window.api.reportPatients(data);
  patientReportTable.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.patient_code}</td>
      <td>${row.first_name} ${row.last_name}</td>
      <td>${row.gender || ''}</td>
      <td>${row.date_of_birth || ''}</td>
      <td>${row.phone || ''}</td>
      <td>${row.email || ''}</td>
      <td>${row.created_at || ''}</td>
    `;
    patientReportTable.appendChild(tr);
  });
  patientReportStatus.textContent = `${rows.length} records`;
});

appointmentReportForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  appointmentReportStatus.textContent = 'Generating...';
  const data = Object.fromEntries(new FormData(appointmentReportForm).entries());
  data.actor = currentUser || null;
  const rows = await window.api.reportAppointments(data);
  appointmentReportTable.innerHTML = '';
  rows.forEach((row) => {
    const doctorName = row.doctor_code
      ? `${row.doctor_code} ${row.doctor_first_name || ''} ${row.doctor_last_name || ''}`.trim()
      : '';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.appointment_date}</td>
      <td>${row.appointment_time || ''}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
      <td>${doctorName}</td>
      <td>${row.reason || ''}</td>
      <td>${row.status || ''}</td>
    `;
    appointmentReportTable.appendChild(tr);
  });
  appointmentReportStatus.textContent = `${rows.length} records`;
});
visitForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  visitStatusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(visitForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  
  data.appointment_id = data.appointment_id ? Number(data.appointment_id) : null;
  data.is_walk_in = data.is_walk_in === '1' ? 1 : 0;
  data.token_number = visitTokenNumberInput.value;
  
  const result = await window.api.addVisit(data);

if (result.ok) {
    const today = new Date().toISOString().split('T')[0];
    visitForm.reset();
    visitDateInput.value = today;
    appointmentInfoDiv.classList.add('hidden');
    visitTokenNumberInput.value = '';
    visitTokenNumberInput.placeholder = 'Auto-generated';
    visitAppointmentIdInput.value = '';
    visitIsWalkInInput.value = '0';
    visitDoctorSelect.disabled = false;
    visitPhoneSearchStatus.textContent = '';
    const visitCaseSelect = document.getElementById('visitCase');
    if (visitCaseSelect) {
      visitCaseSelect.innerHTML = '<option value="">New Case</option>';
    }
    const message = result.visit_number 
      ? `Visit created! Visit ID: ${result.visit_number}, Case: ${result.case_id || 'New'}, Token: ${String(result.token_number || '').padStart(3, '0')}`
      : 'Visit created successfully!';
    alert(message);
    visitStatusEl.textContent = 'Visit has been created!';
    await loadVisits();
    await loadVisitOptions();
  } else {
    visitStatusEl.textContent = result?.error || 'Failed to save visit.';
  }
});

treatmentForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  treatmentStatusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(treatmentForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addTreatment(data);

  if (result.ok) {
    treatmentForm.reset();
    treatmentStatusEl.textContent = 'Saved.';
    await loadTreatments();
  } else {
    treatmentStatusEl.textContent = 'Failed to save.';
  }
});

prescriptionPatientSelect.addEventListener('change', async () => {
  const patientId = prescriptionPatientSelect.value;
  prescriptionVisitSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select visit';
  prescriptionVisitSelect.appendChild(placeholder);

  if (!patientId) {
    await loadVisitOptions();
    return;
  }

  const rows = await window.api.getVisitsByPatientId(Number(patientId), { actor: currentUser || null });
  rows.forEach((row) => {
    const option = document.createElement('option');
    option.value = row.id;
    option.textContent = `${row.visit_date} - ${row.patient_code} ${row.first_name} ${row.last_name}`;
    prescriptionVisitSelect.appendChild(option);
  });
});

appointmentForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  appointmentStatusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(appointmentForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addAppointment(data);

  if (result.ok) {
    appointmentForm.reset();
    const tokenMsg = result.token_number 
      ? `Appointment has been created! Token: ${String(result.token_number).padStart(3, '0')}`
      : 'Appointment has been created!';
    appointmentStatusEl.textContent = tokenMsg;
    alert(tokenMsg);
    await loadAppointments();
  } else {
    appointmentStatusEl.textContent = 'Failed to save.';
  }
});

invoiceForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  invoiceStatusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(invoiceForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addInvoice(data);

  if (result.ok) {
    invoiceForm.reset();
    invoiceStatusEl.textContent = 'Saved.';
    await loadInvoices();
    await loadInvoiceOptions();
  } else {
    invoiceStatusEl.textContent = 'Failed to save.';
  }
});

invoiceItemForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  invoiceItemStatusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(invoiceItemForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addInvoiceItem(data);

  if (result.ok) {
    invoiceItemForm.reset();
    invoiceItemStatusEl.textContent = 'Saved.';
    await loadInvoiceItems();
  } else {
    invoiceItemStatusEl.textContent = 'Failed to save.';
  }
});

paymentForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  paymentStatusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(paymentForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addPayment(data);

  if (result.ok) {
    paymentForm.reset();
    paymentStatusEl.textContent = 'Saved.';
    await loadPayments();
  } else {
    paymentStatusEl.textContent = 'Failed to save.';
  }
});

prescriptionForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  prescriptionStatusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(prescriptionForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addPrescription(data);

  if (result.ok) {
    prescriptionForm.reset();
    prescriptionStatusEl.textContent = 'Saved.';
    await loadPrescriptions();
    await loadPrescriptionOptions();
  } else {
    prescriptionStatusEl.textContent = 'Failed to save.';
  }
});

prescriptionItemForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  prescriptionItemStatusEl.textContent = 'Saving...';

  const data = Object.fromEntries(new FormData(prescriptionItemForm).entries());
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;
  const result = await window.api.addPrescriptionItem(data);

  if (result.ok) {
    prescriptionItemForm.reset();
    prescriptionItemStatusEl.textContent = 'Saved.';
    await loadPrescriptionItems();
  } else {
    prescriptionItemStatusEl.textContent = 'Failed to save.';
  }
});

if (summaryForm && summaryPatientSelect && summaryCaseSelect && summaryVisitSelect && summaryTypeSelect) {
  const caseSelectLabel = document.getElementById('caseSelectLabel');
  const visitSelectLabel = document.getElementById('visitSelectLabel');

  if (summaryPatientSelect) {
    summaryPatientSelect.addEventListener('change', async () => {
      const patientId = summaryPatientSelect.value;
      if (!patientId) {
        summaryCaseSelect.innerHTML = '<option value="">Select patient first</option>';
        summaryVisitSelect.innerHTML = '<option value="">Select patient first</option>';
        summaryCaseSelect.disabled = true;
        summaryVisitSelect.disabled = true;
        return;
      }

      const visits = await window.api.getVisitsByPatient(patientId, { actor: currentUser || null });
      
      const uniqueCases = new Map();
      visits.forEach(v => {
        if (v.case_id) {
          uniqueCases.set(v.case_id, v.case_id);
        }
      });

      summaryCaseSelect.innerHTML = '<option value="">Select case</option>';
      uniqueCases.forEach((caseId) => {
        const option = document.createElement('option');
        option.value = caseId;
        option.textContent = caseId;
        summaryCaseSelect.appendChild(option);
      });
      summaryCaseSelect.disabled = false;

      summaryVisitSelect.innerHTML = '<option value="">Select visit</option>';
      visits.forEach(v => {
        const option = document.createElement('option');
        option.value = v.id;
        option.textContent = `${v.visit_date} - ${v.visit_number || v.id}`;
        summaryVisitSelect.appendChild(option);
      });
      summaryVisitSelect.disabled = false;
    });
  }

  if (summaryTypeSelect) {
    summaryTypeSelect.addEventListener('change', () => {
      const type = summaryTypeSelect.value;
      if (type === 'case') {
        caseSelectLabel.classList.remove('hidden');
        visitSelectLabel.classList.add('hidden');
        summaryCaseSelect.disabled = false;
        summaryVisitSelect.disabled = true;
        summaryVisitSelect.required = false;
        summaryCaseSelect.required = true;
      } else {
        caseSelectLabel.classList.add('hidden');
        visitSelectLabel.classList.remove('hidden');
        summaryCaseSelect.disabled = true;
        summaryVisitSelect.disabled = false;
        summaryVisitSelect.required = true;
        summaryCaseSelect.required = false;
      }
    });
  }

  summaryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const type = summaryTypeSelect ? summaryTypeSelect.value : 'case';
    const patientId = summaryPatientSelect ? summaryPatientSelect.value : '';
    
    if (!patientId) {
      summaryStatus.textContent = 'Please select a patient.';
      return;
    }
    
    if (type === 'case') {
      const caseId = summaryCaseSelect.value;
      if (!caseId) {
        summaryStatus.textContent = 'Please select a case.';
        return;
      }
      summaryStatus.textContent = 'Generating case summary PDF...';
      const result = await window.api.generateCaseSummaryPdf(caseId, { actor: currentUser || null });
      summaryStatus.textContent = result.ok ? 'PDF saved.' : (result.error || 'Failed to generate PDF.');
    } else {
      const visitId = Number(summaryVisitSelect.value);
      if (!visitId) {
        summaryStatus.textContent = 'Please select a visit.';
        return;
      }
      summaryStatus.textContent = 'Generating PDF...';
      const result = await window.api.generateVisitSummaryPdf(visitId, { actor: currentUser || null });
      summaryStatus.textContent = result.ok ? 'PDF saved.' : (result.error || 'Failed to generate PDF.');
    }
  });
}

showLogin();

function checkUnsavedChangesAndNavigate(targetHash) {
  if (isPatientFormEditing) {
    pendingNavigation = targetHash;
    const confirmed = window.confirm('You have unsaved changes. Do you want to save them before leaving?\n\nClick "OK" to discard changes and continue.\nClick "Cancel" to stay on this page.');
    if (confirmed) {
      isPatientFormEditing = false;
      resetPatientDetailForm();
      if (pendingNavigation) {
        location.hash = pendingNavigation;
        pendingNavigation = null;
      }
    } else {
      pendingNavigation = null;
      return false;
    }
  }
  return true;
}

function handleNavigation() {
  const hash = location.hash.slice(1) || 'home';
  const allSections = document.querySelectorAll('[data-section]');
  const navItems = document.querySelectorAll('#appSidebar .nav-item');
  
  // Always show sidebar and nav items
  document.getElementById('appSidebar').classList.remove('hidden');
  
  allSections.forEach(section => {
    if (section.id === 'patient-details') {
      section.classList.add('hidden');
    } else if (section.id === hash || section.getAttribute('data-section') === hash) {
      section.classList.remove('hidden');
    } else {
      section.classList.add('hidden');
    }
  });
  
  navItems.forEach(item => {
    const section = item.getAttribute('data-section');
    if (section === hash) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
  
  // Show all nav items (don't hide based on section)
  navItems.forEach(item => {
    item.classList.remove('hidden');
  });
  
  if (hash === 'patients') {
    document.querySelectorAll('[data-section="patients"]:not(#patient-details)').forEach(el => el.classList.remove('hidden'));
  }
  if (hash === 'visits') {
    document.querySelectorAll('[data-section="visits"]').forEach(el => el.classList.remove('hidden'));
    const today = new Date().toISOString().split('T')[0];
    if (visitDateInput) {
      visitDateInput.value = today;
    }
  }
  if (hash === 'treatments') {
    document.querySelectorAll('[data-section="treatments"]').forEach(el => el.classList.remove('hidden'));
  }
  if (hash === 'appointments') {
    document.querySelectorAll('[data-section="appointments"]').forEach(el => el.classList.remove('hidden'));
    const today = new Date().toISOString().split('T')[0];
    if (appointmentDateInput) {
      appointmentDateInput.min = today;
    }
  }
  if (hash === 'doctors') {
    document.querySelectorAll('[data-section="doctors"]').forEach(el => el.classList.remove('hidden'));
  }
  if (hash === 'billing') {
    document.querySelectorAll('[data-section="billing"]').forEach(el => el.classList.remove('hidden'));
  }
  if (hash === 'prescriptions') {
    document.querySelectorAll('[data-section="prescriptions"]').forEach(el => el.classList.remove('hidden'));
  }
  if (hash === 'reports') {
    document.querySelectorAll('[data-section="reports"]').forEach(el => el.classList.remove('hidden'));
  }
}

window.addEventListener('hashchange', handleNavigation);

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const section = item.getAttribute('data-section');
    if (checkUnsavedChangesAndNavigate(section)) {
      location.hash = section;
    }
  });
});

document.querySelectorAll('.home-card').forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    const href = card.getAttribute('href');
    if (href) {
      const section = href.slice(1);
      if (checkUnsavedChangesAndNavigate(section)) {
        location.hash = section;
      }
    }
  });
});

async function loadAllData() {
  const today = new Date().toISOString().split('T')[0];
  if (visitDateInput) {
    visitDateInput.value = today;
  }
  if (canAccessSection('patients')) {
    await loadPatients();
    await loadPatientOptions();
  }
  if (canAccessSection('visits')) {
    await loadVisits();
    await loadVisitOptions();
  }
if (canAccessSection('treatments')) {
    await loadTreatments();
  }
  if (canAccessSection('appointments')) {
    await loadAppointments();
  }
  if (canAccessSection('billing')) {
    await loadInvoices();
    await loadInvoiceOptions();
    await loadInvoiceItems();
    await loadPayments();
  }
  if (canAccessSection('prescriptions')) {
    await loadPrescriptions();
    await loadPrescriptionOptions();
    await loadPrescriptionItems();
  }
  if (canAccessSection('visits') || canAccessSection('appointments') || canAccessSection('doctors')) {
    await loadDoctorOptions();
    await loadDoctors();
  }
  await loadCaseOptionsForSummary();
}

async function loadCaseOptionsForSummary() {
  const summaryPatientSelect = document.getElementById('summaryPatient');
  const summaryCaseSelect = document.getElementById('summaryCase');
  if (!summaryPatientSelect || !summaryCaseSelect) return;
  
  if (!currentUser) return;
  
  const patients = await window.api.listPatientsBasic({ actor: currentUser });
  summaryPatientSelect.innerHTML = '<option value="">Select patient</option>';
  patients.forEach(p => {
    const option = document.createElement('option');
    option.value = p.id;
    option.textContent = `${p.patient_code} - ${p.first_name} ${p.last_name}`;
    summaryPatientSelect.appendChild(option);
  });
  
  summaryCaseSelect.innerHTML = '<option value="">Select patient first</option>';
  summaryCaseSelect.disabled = true;
}


