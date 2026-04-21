const form = document.getElementById('patientForm');

window.onerror = (msg, src, line, col, err) => {
  const info = `RENDERER ERROR: ${msg} @ ${src}:${line}:${col}`;
  console.error(info, err);
  if (window.api && window.api.logError) window.api.logError(info);
};
window.addEventListener('unhandledrejection', (e) => {
  const info = `UNHANDLED PROMISE: ${e.reason}`;
  console.error(info);
  if (window.api && window.api.logError) window.api.logError(info);
});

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
const masterSections = document.querySelectorAll('.master-only');
const userForm = document.getElementById('userForm');
const userStatus = document.getElementById('userStatus');
const usersTable = document.getElementById('usersTable');
const backupCreateBtn = document.getElementById('backupCreateBtn');
const backupRestoreBtn = document.getElementById('backupRestoreBtn');
const backupRecoveryStatus = document.getElementById('backupRecoveryStatus');
const sqlTableSelect = document.getElementById('sqlTableSelect');
const sqlLoadTablesBtn = document.getElementById('sqlLoadTablesBtn');
const sqlPreviewTableBtn = document.getElementById('sqlPreviewTableBtn');
const sqlEditor = document.getElementById('sqlEditor');
const sqlRunBtn = document.getElementById('sqlRunBtn');
const sqlStatus = document.getElementById('sqlStatus');
const sqlMeta = document.getElementById('sqlMeta');
const sqlResultHead = document.getElementById('sqlResultHead');
const sqlResultBody = document.getElementById('sqlResultBody');
const auditForm = document.getElementById('auditForm');
const auditStatus = document.getElementById('auditStatus');
const auditTable = document.getElementById('auditTable');
const clinicForm = document.getElementById('clinicForm');
const clinicStatus = document.getElementById('clinicStatus');
const changePasswordCard = document.getElementById('changePasswordCard');
const changePasswordForm = document.getElementById('changePasswordForm');
const changePasswordStatus = document.getElementById('changePasswordStatus');
const editUserModal = document.getElementById('editUserModal');
const editUserForm = document.getElementById('editUserForm');
const editUserStatus = document.getElementById('editUserStatus');
const visitForm = document.getElementById('visitForm');
const visitEditIdInput = document.getElementById('visitEditId');
const visitSubmitBtn = document.getElementById('visitSubmitBtn');
const visitCancelEditBtn = document.getElementById('visitCancelEditBtn');
const visitStatusEl = document.getElementById('visitStatus');
const visitPatientSelect = document.getElementById('visitPatient');
const visitsTableBody = document.getElementById('visitsTable');
const visitFilterInput = document.getElementById('visitFilterInput');
const visitFilterBtn = document.getElementById('visitFilterBtn');
const visitClearFilterBtn = document.getElementById('visitClearFilterBtn');
const visitPhoneSearchInput = document.getElementById('visitPhoneSearch');
const visitPhoneSearchBtn = document.getElementById('visitPhoneSearchBtn');
const visitPhoneSearchStatus = document.getElementById('visitPhoneSearchStatus');
const visitDoctorSelect = document.getElementById('visitDoctor');
const visitCaseSelect = document.getElementById('visitCaseSelect');
const visitCaseInput = document.getElementById('visitCaseInput');
const visitGenerateCaseBtn = document.getElementById('visitGenerateCaseBtn');
const visitTokenNumberInput = document.getElementById('visitTokenNumber');
const visitIsWalkInInput = document.getElementById('visitIsWalkIn');
const appointmentInfoDiv = document.getElementById('appointmentInfo');
const appointmentTokenSpan = document.getElementById('appointmentToken');
const appointmentDoctorNameSpan = document.getElementById('appointmentDoctorName');
const visitAppointmentIdInput = document.getElementById('visitAppointmentId');
const visitDateInput = document.getElementById('visitDate');
const treatmentForm = document.getElementById('treatmentForm');
const treatmentStatusEl = document.getElementById('treatmentStatus');
const treatmentIdInput = document.getElementById('treatmentId');
const treatmentSubmitBtn = document.getElementById('treatmentSubmitBtn');
const treatmentCancelEditBtn = document.getElementById('treatmentCancelEditBtn');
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
const summaryGenerateBtn = document.getElementById('summaryGenerateBtn');
const summaryPreviewEditor = document.getElementById('summaryPreviewEditor');
let currentUser = null;
let isPatientFormEditing = false;
function isAdminLike(user) {
  return !!user && (user.role === 'admin' || user.role === 'super_admin');
}

function isMasterUser(user) {
  return !!user && user.role === 'super_admin';
}

function quoteIdentifier(identifier) {
  return `"${String(identifier || '').replace(/"/g, '""')}"`;
}

function clearSqlResult() {
  if (sqlResultHead) sqlResultHead.innerHTML = '';
  if (sqlResultBody) sqlResultBody.innerHTML = '';
  if (sqlMeta) sqlMeta.textContent = '';
}

function renderSqlResult(result) {
  clearSqlResult();
  if (!result) return;

  if (result.mode === 'command') {
    if (sqlMeta) {
      const changeText = `Changes: ${result.changes || 0}`;
      const insertText = result.lastInsertRowid ? `, Last Insert ID: ${result.lastInsertRowid}` : '';
      sqlMeta.textContent = `${changeText}${insertText}`;
    }
    return;
  }

  const rows = Array.isArray(result.rows) ? result.rows : [];
  if (sqlMeta) sqlMeta.textContent = `Rows: ${rows.length}`;
  if (rows.length === 0) return;

  const columns = Object.keys(rows[0] || {});
  const headerRow = document.createElement('tr');
  columns.forEach((column) => {
    const th = document.createElement('th');
    th.textContent = column;
    headerRow.appendChild(th);
  });
  if (sqlResultHead) sqlResultHead.appendChild(headerRow);

  rows.forEach((row) => {
    const tr = document.createElement('tr');
    columns.forEach((column) => {
      const td = document.createElement('td');
      const value = row[column];
      td.textContent = value === null || value === undefined ? '' : String(value);
      tr.appendChild(td);
    });
    if (sqlResultBody) sqlResultBody.appendChild(tr);
  });
}

async function loadSqlTables() {
  if (!isMasterUser(currentUser)) return;
  const result = await window.api.listSqlTables({ actor: currentUser });
  if (!result.ok) {
    if (sqlStatus) sqlStatus.textContent = result.error || 'Failed to load tables.';
    return;
  }

  if (sqlTableSelect) {
    sqlTableSelect.innerHTML = '<option value="">Select table</option>';
    result.tables.forEach((tableName) => {
      const option = document.createElement('option');
      option.value = tableName;
      option.textContent = tableName;
      sqlTableSelect.appendChild(option);
    });
  }

  if (sqlStatus) sqlStatus.textContent = `Loaded ${result.tables.length} tables.`;
}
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
  setTablePage('patients', 1);
  applyTablePagination('patients', tableBody);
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

  const clinicNavLinks = document.querySelectorAll('.nav-item[data-section="clinic"]');
  clinicNavLinks.forEach((el) => {
    if (isAdmin) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
}

function setMasterVisibility(isAdminOrMaster) {
  masterSections.forEach((el) => {
    if (isAdminOrMaster) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
}

function applyPrivileges(user) {
  const allSections = document.querySelectorAll('[data-section]');
  const navLinks = appSidebar.querySelectorAll('.nav-item');
  const fullAccess = isAdminLike(user) || (user.privileges && user.privileges.full_access);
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
  if (isAdminLike(currentUser)) return true;
  const privileges = Array.isArray(currentUser.privileges) ? currentUser.privileges : [];
  if (section === 'doctors') {
    return privileges.includes('doctors') || privileges.includes('visits') || privileges.includes('appointments');
  }
  return privileges.includes(section);
}

const DEFAULT_PAGE_SIZE = 10;
const tablePaginationState = {};

function getPaginationState(tableKey) {
  if (!tablePaginationState[tableKey]) {
    tablePaginationState[tableKey] = { page: 1, pageSize: DEFAULT_PAGE_SIZE };
  }
  return tablePaginationState[tableKey];
}

function setTablePage(tableKey, page) {
  const state = getPaginationState(tableKey);
  state.page = page;
}

function getActiveRows(tableBody) {
  return Array.from(tableBody.querySelectorAll('tr')).filter((tr) => tr.dataset.filteredOut !== '1');
}

function ensurePaginationContainer(tableKey, tableBody) {
  const containerId = `pagination-${tableKey}`;
  let container = document.getElementById(containerId);
  if (container) return container;

  container = document.createElement('div');
  container.id = containerId;
  container.className = 'pagination-row';
  const table = tableBody.closest('table');
  if (table && table.parentNode) {
    table.parentNode.insertBefore(container, table.nextSibling);
  }
  return container;
}

function applyTablePagination(tableKey, tableBody) {
  const state = getPaginationState(tableKey);
  const activeRows = getActiveRows(tableBody);
  const totalRows = activeRows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;
  if (state.page < 1) state.page = 1;

  const startIndex = (state.page - 1) * state.pageSize;
  const endIndex = startIndex + state.pageSize;

  activeRows.forEach((row, index) => {
    row.style.display = index >= startIndex && index < endIndex ? '' : 'none';
  });

  Array.from(tableBody.querySelectorAll('tr')).forEach((row) => {
    if (row.dataset.filteredOut === '1') {
      row.style.display = 'none';
    }
  });

  const container = ensurePaginationContainer(tableKey, tableBody);
  if (!container) return;
  const pageOptions = Array.from({ length: totalPages }, (_, i) => `<option value="${i + 1}" ${i + 1 === state.page ? 'selected' : ''}>${i + 1}</option>`).join('');
  container.innerHTML = `
    <span>Rows:</span>
    <select data-action="size">
      <option value="10" ${state.pageSize === 10 ? 'selected' : ''}>10</option>
      <option value="25" ${state.pageSize === 25 ? 'selected' : ''}>25</option>
      <option value="50" ${state.pageSize === 50 ? 'selected' : ''}>50</option>
    </select>
    <button type="button" data-action="prev" ${state.page <= 1 ? 'disabled' : ''}>Prev</button>
    <span>Page</span>
    <select data-action="page">${pageOptions}</select>
    <span>of ${totalPages}</span>
    <button type="button" data-action="next" ${state.page >= totalPages ? 'disabled' : ''}>Next</button>
    <span>(${totalRows} records)</span>
  `;

  container.querySelector('[data-action="size"]').addEventListener('change', (e) => {
    state.pageSize = Number(e.target.value) || DEFAULT_PAGE_SIZE;
    state.page = 1;
    applyTablePagination(tableKey, tableBody);
  });

  container.querySelector('[data-action="page"]').addEventListener('change', (e) => {
    state.page = Number(e.target.value) || 1;
    applyTablePagination(tableKey, tableBody);
  });

  container.querySelector('[data-action="prev"]').addEventListener('click', () => {
    if (state.page > 1) {
      state.page -= 1;
      applyTablePagination(tableKey, tableBody);
    }
  });

  container.querySelector('[data-action="next"]').addEventListener('click', () => {
    if (state.page < totalPages) {
      state.page += 1;
      applyTablePagination(tableKey, tableBody);
    }
  });
}

async function loadUsers() {
  if (!isAdminLike(currentUser)) return;
  const rows = await window.api.listUsers({ actor: currentUser });
  usersTable.innerHTML = '';
  rows.forEach((row) => {
    const isProtectedUser = row.role === 'super_admin' || row.username === 'master';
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
        ${isProtectedUser
    ? '<span>Protected account</span>'
    : `<button type="button" data-action="edit" data-id="${row.id}" data-username="${row.username}" data-active="${row.active}" data-role="${row.role}" data-privileges="${privilegesAttr}">Edit</button>
        <button type="button" data-action="toggle" data-id="${row.id}" data-active="${row.active}" data-role="${row.role}" data-privileges="${privilegesAttr}">${row.active ? 'Disable' : 'Enable'}</button>
        <button type="button" data-action="reset" data-id="${row.id}">Reset Password</button>
        <button type="button" data-action="delete" data-id="${row.id}">Delete</button>`}
      </td>
    `;
    usersTable.appendChild(tr);
  });
  setTablePage('users', 1);
  applyTablePagination('users', usersTable);
}

async function loadClinicSettings() {
  if (!isAdminLike(currentUser)) return;
  const settings = await window.api.getClinicSettings({ actor: currentUser });
  if (!settings) return;
  clinicForm.clinic_name.value = settings.clinic_name || '';
  clinicForm.clinic_phone.value = settings.clinic_phone || '';
  clinicForm.clinic_address.value = settings.clinic_address || '';
  clinicForm.clinic_email.value = settings.clinic_email || '';
  clinicForm.clinic_website.value = settings.clinic_website || '';
  clinicForm.clinic_city.value = settings.clinic_city || '';
  clinicForm.clinic_state.value = settings.clinic_state || '';
  clinicForm.clinic_pincode.value = settings.clinic_pincode || '';
  clinicForm.clinic_working_hours.value = settings.clinic_working_hours || '';
  clinicForm.clinic_registration_no.value = settings.clinic_registration_no || '';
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
     const visitActions = isAdminLike(currentUser)
      ? `<button type="button" data-action="edit-visit" data-id="${row.id}">Edit</button>
         <button type="button" data-action="delete-visit" data-id="${row.id}">Delete</button>`
      : '';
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
      <td>${visitActions}</td>
    `;
    tr.dataset.id = String(row.id || '');
    tr.dataset.patientId = String(row.patient_id || '');
    tr.dataset.doctorId = String(row.doctor_id || '');
    tr.dataset.caseId = row.case_id || '';
    tr.dataset.visitDate = row.visit_date || '';
    tr.dataset.chiefComplaint = row.chief_complaint || '';
    tr.dataset.diagnosis = row.diagnosis || '';
    tr.dataset.treatmentPlan = row.treatment_plan || '';
    tr.dataset.notes = row.notes || '';
    tr.dataset.appointmentId = String(row.appointment_id || '');
    tr.dataset.tokenNumber = String(row.token_number || '');
    tr.dataset.isWalkIn = String(row.is_walk_in || 0);
    visitsTableBody.appendChild(tr);
  });
  applyVisitFilter();
  setTablePage('visits', 1);
  applyTablePagination('visits', visitsTableBody);
  if (statVisits) statVisits.textContent = `${rows.length} records`;
}

function applyVisitFilter() {
  const query = (visitFilterInput ? visitFilterInput.value : '').trim().toLowerCase();
  Array.from(visitsTableBody.querySelectorAll('tr')).forEach((tr) => {
    if (!query) {
      tr.dataset.filteredOut = '0';
    } else {
      const text = tr.textContent.toLowerCase();
      tr.dataset.filteredOut = text.includes(query) ? '0' : '1';
    }
  });
}

function resetVisitForm() {
  visitForm.reset();
  if (visitEditIdInput) visitEditIdInput.value = '';
  const visitSubmitBtn = document.getElementById('visitSubmitBtn');
  const visitCancelEditBtnEl = document.getElementById('visitCancelEditBtn');
  if (visitSubmitBtn) visitSubmitBtn.textContent = 'Create Visit';
  if (visitCancelEditBtnEl) visitCancelEditBtnEl.classList.add('hidden');
  const today = new Date().toISOString().split('T')[0];
  if (visitDateInput) visitDateInput.value = today;
  if (appointmentInfoDiv) appointmentInfoDiv.classList.add('hidden');
  if (visitTokenNumberInput) { visitTokenNumberInput.value = ''; visitTokenNumberInput.placeholder = 'Auto-generated'; }
  if (visitAppointmentIdInput) visitAppointmentIdInput.value = '';
  if (visitIsWalkInInput) visitIsWalkInInput.value = '0';
  if (visitDoctorSelect) visitDoctorSelect.disabled = false;
  if (visitPhoneSearchStatus) visitPhoneSearchStatus.textContent = '';
  if (visitStatusEl) visitStatusEl.textContent = '';
  if (visitCaseSelect) visitCaseSelect.innerHTML = '<option value="">Select existing case</option>';
  if (visitCaseInput) visitCaseInput.value = '';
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

function normalizeCaseId(value) {
  return String(value || '').trim();
}

async function generateCaseId() {
  const result = await window.api.generateCaseId({ actor: currentUser || null });
  return result && result.ok ? result.case_id : '';
}

function resetTreatmentForm() {
  treatmentForm.reset();
  if (treatmentIdInput) treatmentIdInput.value = '';
  if (treatmentSubmitBtn) treatmentSubmitBtn.textContent = 'Save Treatment';
  if (treatmentCancelEditBtn) treatmentCancelEditBtn.classList.add('hidden');
}

async function loadTreatments() {
  const rows = await window.api.listTreatments({ actor: currentUser || null });
  treatmentsTableBody.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.procedure_name}</td>
      <td>${row.case_id || ''}</td>
      <td>${row.tooth || ''}</td>
      <td>${row.cost || ''}</td>
      <td>${row.visit_date}</td>
      <td>${row.patient_code} ${row.first_name} ${row.last_name}</td>
      <td>
        <button type="button"
          data-action="edit-treatment"
          data-id="${row.id}"
          data-visit-id="${row.visit_id || ''}"
          data-patient-id="${row.patient_id || ''}"
          data-case-id="${row.case_id || ''}"
          data-procedure-name="${row.procedure_name || ''}"
          data-tooth="${row.tooth || ''}"
          data-cost="${row.cost || ''}"
          data-notes="${row.notes || ''}">
          Edit
        </button>
      </td>
    `;
    treatmentsTableBody.appendChild(tr);
  });
  setTablePage('treatments', 1);
  applyTablePagination('treatments', treatmentsTableBody);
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
  setTablePage('appointments', 1);
  applyTablePagination('appointments', appointmentsTableBody);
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
    setTablePage('doctors', 1);
    applyTablePagination('doctors', doctorsTableBody);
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
  setTablePage('invoices', 1);
  applyTablePagination('invoices', invoicesTableBody);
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
  setTablePage('invoice-items', 1);
  applyTablePagination('invoice-items', invoiceItemsTableBody);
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
  setTablePage('payments', 1);
  applyTablePagination('payments', paymentsTableBody);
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
  setTablePage('prescriptions', 1);
  applyTablePagination('prescriptions', prescriptionsTableBody);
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
  setTablePage('prescription-items', 1);
  applyTablePagination('prescription-items', prescriptionItemsTableBody);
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
    setAdminVisibility(isAdminLike(currentUser));
    applyPrivileges(currentUser);
    setMasterVisibility(isAdminLike(currentUser));
    if (isMasterUser(currentUser)) {
      await loadSqlTables();
    }
    await loadUsers();
    await loadClinicSettings();
    await loadAllData();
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
  setMasterVisibility(false);
  clearSqlResult();
  if (sqlStatus) sqlStatus.textContent = '';
  showLogin();
});

if (backupCreateBtn) {
  backupCreateBtn.addEventListener('click', async () => {
    if (!isAdminLike(currentUser)) return;
    backupRecoveryStatus.textContent = 'Creating backup...';
    const result = await window.api.createBackup({ actor: currentUser });
    if (result.ok) {
      backupRecoveryStatus.textContent = `Backup created: ${result.fileName}`;
    } else {
      backupRecoveryStatus.textContent = result.error || 'Failed to create backup.';
    }
  });
}

if (backupRestoreBtn) {
  backupRestoreBtn.addEventListener('click', async () => {
    if (!isMasterUser(currentUser)) return;
    const proceed = window.confirm('Restore from backup? Current data will be replaced.');
    if (!proceed) return;
    backupRecoveryStatus.textContent = 'Restoring backup...';
    const result = await window.api.restoreBackup({ actor: currentUser });
    if (result.canceled) {
      backupRecoveryStatus.textContent = 'Restore canceled.';
      return;
    }
    if (result.ok) {
      backupRecoveryStatus.textContent = 'Backup restored successfully.';
      await loadAllData();
      return;
    }
    backupRecoveryStatus.textContent = result.error || 'Failed to restore backup.';
  });
}

if (sqlLoadTablesBtn) {
  sqlLoadTablesBtn.addEventListener('click', async () => {
    if (!isMasterUser(currentUser)) return;
    if (sqlStatus) sqlStatus.textContent = 'Loading tables...';
    await loadSqlTables();
  });
}

if (sqlPreviewTableBtn) {
  sqlPreviewTableBtn.addEventListener('click', async () => {
    if (!isMasterUser(currentUser)) return;
    const tableName = sqlTableSelect ? sqlTableSelect.value : '';
    if (!tableName) {
      if (sqlStatus) sqlStatus.textContent = 'Select a table first.';
      return;
    }
    if (sqlEditor) {
      sqlEditor.value = `SELECT * FROM ${quoteIdentifier(tableName)} LIMIT 100;`;
    }
    if (sqlStatus) sqlStatus.textContent = `Prepared preview query for ${tableName}.`;
  });
}

if (sqlRunBtn) {
  sqlRunBtn.addEventListener('click', async () => {
    if (!isMasterUser(currentUser)) return;
    const sql = sqlEditor ? sqlEditor.value.trim() : '';
    if (!sql) {
      if (sqlStatus) sqlStatus.textContent = 'Enter SQL statement.';
      return;
    }
    if (sqlStatus) sqlStatus.textContent = 'Running SQL...';
    const response = await window.api.executeSql({ actor: currentUser, sql });
    if (!response.ok) {
      if (sqlStatus) sqlStatus.textContent = response.error || 'SQL execution failed.';
      clearSqlResult();
      return;
    }
    renderSqlResult(response.result);
    if (sqlStatus) sqlStatus.textContent = 'SQL executed successfully.';
    await loadSqlTables();
    await loadAllData();
  });
}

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
  if (String(data.username || '').trim().toLowerCase() === 'master') {
    userStatus.textContent = 'Username "master" is reserved.';
    return;
  }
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
    if (visitCaseSelect) {
      visitCaseSelect.innerHTML = '<option value="">Select existing case</option>';
    }
    if (visitCaseInput) visitCaseInput.value = '';
  }
});

async function loadCaseOptionsForPatient(patientId) {
  if (!visitCaseSelect) return;
  
  const visits = await window.api.getVisitsByPatient(patientId, { actor: currentUser || null });
  const uniqueCases = new Map();
  
  visits.forEach(v => {
    if (v.case_id) {
      uniqueCases.set(v.case_id, v.case_id);
    }
  });
  
  visitCaseSelect.innerHTML = '<option value="">Select existing case</option>';
  uniqueCases.forEach((caseId) => {
    const option = document.createElement('option');
    option.value = caseId;
    option.textContent = caseId;
    visitCaseSelect.appendChild(option);
  });
}

if (visitCaseSelect) {
  visitCaseSelect.addEventListener('change', () => {
    if (visitCaseSelect.value && visitCaseInput) {
      visitCaseInput.value = visitCaseSelect.value;
    }
  });
}

if (visitCaseInput) {
  visitCaseInput.addEventListener('input', () => {
    if (!visitCaseSelect) return;
    const current = normalizeCaseId(visitCaseInput.value);
    if (!current) {
      visitCaseSelect.value = '';
      return;
    }
    const matching = Array.from(visitCaseSelect.options).find((option) => option.value === current);
    visitCaseSelect.value = matching ? current : '';
  });
}

if (visitGenerateCaseBtn) {
  visitGenerateCaseBtn.addEventListener('click', async () => {
    const generatedCaseId = await generateCaseId();
    if (!generatedCaseId) {
      visitStatusEl.textContent = 'Unable to generate case ID.';
      return;
    }
    if (visitCaseInput) visitCaseInput.value = generatedCaseId;
    if (visitCaseSelect) visitCaseSelect.value = '';
    visitStatusEl.textContent = `Generated case ID: ${generatedCaseId}`;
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

if (visitFilterBtn) {
  visitFilterBtn.addEventListener('click', () => {
    applyVisitFilter();
    setTablePage('visits', 1);
    applyTablePagination('visits', visitsTableBody);
  });
}

if (visitFilterInput) {
  visitFilterInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      applyVisitFilter();
      setTablePage('visits', 1);
      applyTablePagination('visits', visitsTableBody);
    }
  });
}

if (visitClearFilterBtn) {
  visitClearFilterBtn.addEventListener('click', () => {
    if (visitFilterInput) visitFilterInput.value = '';
    applyVisitFilter();
    setTablePage('visits', 1);
    applyTablePagination('visits', visitsTableBody);
  });
}

visitsTableBody.addEventListener('click', async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;
  const action = target.getAttribute('data-action');
  if (!action) return;
  const tr = target.closest('tr');
  if (!tr) return;
  const id = Number(target.getAttribute('data-id'));
  if (!id) return;

  if (action === 'delete-visit') {
    if (!isAdminLike(currentUser)) return;
    if (!confirm(`Delete visit #${id}? This will also remove associated treatments.`)) return;
    const result = await window.api.deleteVisit(id, { actor: currentUser });
    if (result.ok) {
      await loadVisits();
      await loadVisitOptions();
    } else {
      alert(result.error || 'Failed to delete visit.');
    }
    return;
  }

  if (action === 'edit-visit') {
    if (!isAdminLike(currentUser)) return;
    if (visitEditIdInput) visitEditIdInput.value = String(id);
    if (visitPatientSelect) visitPatientSelect.value = tr.dataset.patientId || '';
    if (visitPatientSelect) visitPatientSelect.dispatchEvent(new Event('change'));
    if (visitDateInput) visitDateInput.value = tr.dataset.visitDate || '';
    if (visitCaseInput) visitCaseInput.value = tr.dataset.caseId || '';
    if (visitDoctorSelect) visitDoctorSelect.value = tr.dataset.doctorId || '';
    const visitChiefComplaintInput = visitForm.querySelector('[name="chief_complaint"]');
    const visitDiagnosisInput = visitForm.querySelector('[name="diagnosis"]');
    const visitTreatmentPlanInput = visitForm.querySelector('[name="treatment_plan"]');
    const visitNotesInput = visitForm.querySelector('[name="notes"]');
    if (visitChiefComplaintInput) visitChiefComplaintInput.value = tr.dataset.chiefComplaint || '';
    if (visitDiagnosisInput) visitDiagnosisInput.value = tr.dataset.diagnosis || '';
    if (visitTreatmentPlanInput) visitTreatmentPlanInput.value = tr.dataset.treatmentPlan || '';
    if (visitNotesInput) visitNotesInput.value = tr.dataset.notes || '';
    const visitSubmitBtn = document.getElementById('visitSubmitBtn');
    const visitCancelEditBtnEl = document.getElementById('visitCancelEditBtn');
    if (visitSubmitBtn) visitSubmitBtn.textContent = 'Update Visit';
    if (visitCancelEditBtnEl) visitCancelEditBtnEl.classList.remove('hidden');
    if (visitStatusEl) visitStatusEl.textContent = `Editing visit #${id}`;
    const visitsSection = document.getElementById('visits');
    if (visitsSection) visitsSection.scrollIntoView({ behavior: 'smooth' });
    return;
  }
});

if (visitCancelEditBtn) {
  visitCancelEditBtn.addEventListener('click', () => {
    resetVisitForm();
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

  const editId = visitEditIdInput && visitEditIdInput.value ? Number(visitEditIdInput.value) : null;

  if (editId) {
    // Update mode
    const result = await window.api.updateVisit(editId, data);
    if (result.ok) {
      resetVisitForm();
      visitStatusEl.textContent = 'Visit updated.';
      await loadVisits();
      await loadVisitOptions();
    } else {
      visitStatusEl.textContent = result.error || 'Failed to update visit.';
    }
    return;
  }
  
  data.appointment_id = data.appointment_id ? Number(data.appointment_id) : null;
  data.is_walk_in = data.is_walk_in === '1' ? 1 : 0;
  data.token_number = visitTokenNumberInput.value;
  data.case_id = normalizeCaseId(data.case_id);

  if (!data.case_id) {
    visitStatusEl.textContent = 'Case number is required. Select existing, enter manually, or generate one.';
    return;
  }
  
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
    if (visitCaseSelect) {
      visitCaseSelect.innerHTML = '<option value="">Select existing case</option>';
    }
    if (visitCaseInput) visitCaseInput.value = '';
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
  const treatmentId = treatmentIdInput && treatmentIdInput.value ? Number(treatmentIdInput.value) : null;
  data.visit_id = data.visit_id ? Number(data.visit_id) : null;
  data.actor = currentUser || null;
  data.actor_id = currentUser ? currentUser.id : null;
  data.actor_username = currentUser ? currentUser.username : null;

  if (!data.visit_id) {
    treatmentStatusEl.textContent = 'Visit is required to save treatment.';
    return;
  }

  const result = treatmentId
    ? await window.api.updateTreatment(treatmentId, data)
    : await window.api.addTreatment(data);

  if (result.ok) {
    resetTreatmentForm();
    treatmentStatusEl.textContent = treatmentId ? 'Treatment updated.' : 'Saved.';
    await loadTreatments();
  } else {
    treatmentStatusEl.textContent = result?.error || 'Failed to save.';
  }
});

if (treatmentCancelEditBtn) {
  treatmentCancelEditBtn.addEventListener('click', () => {
    resetTreatmentForm();
    treatmentStatusEl.textContent = 'Edit cancelled.';
  });
}

treatmentsTableBody.addEventListener('click', async (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.getAttribute('data-action') !== 'edit-treatment') return;

  const treatmentId = Number(target.getAttribute('data-id'));
  const visitId = target.getAttribute('data-visit-id') || '';
  const procedureName = target.getAttribute('data-procedure-name') || '';
  const tooth = target.getAttribute('data-tooth') || '';
  const cost = target.getAttribute('data-cost') || '';
  const notes = target.getAttribute('data-notes') || '';

  if (!treatmentId) return;

  if (treatmentIdInput) treatmentIdInput.value = String(treatmentId);
  treatmentVisitSelect.value = visitId;
  treatmentForm.procedure_name.value = procedureName;
  treatmentForm.tooth.value = tooth;
  treatmentForm.cost.value = cost;
  treatmentForm.notes.value = notes;

  if (treatmentSubmitBtn) treatmentSubmitBtn.textContent = 'Update Treatment';
  if (treatmentCancelEditBtn) treatmentCancelEditBtn.classList.remove('hidden');
  treatmentStatusEl.textContent = `Editing treatment ${treatmentId}.`;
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

function escapeAttr(value) {
  return String(value || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderSummaryPreviewEditor(data) {
  if (!summaryPreviewEditor) return;
  const treatments = Array.isArray(data.treatments) ? data.treatments : [];
  const rows = treatments.map((row, index) => `
    <tr>
      <td><input type="date" data-row="${index}" data-field="date" value="${escapeAttr(row.date)}" /></td>
      <td><input type="text" data-row="${index}" data-field="procedure" value="${escapeAttr(row.procedure)}" /></td>
      <td><input type="text" data-row="${index}" data-field="tooth" value="${escapeAttr(row.tooth)}" /></td>
      <td><input type="text" data-row="${index}" data-field="notes" value="${escapeAttr(row.notes)}" /></td>
      <td><input type="number" step="0.01" data-row="${index}" data-field="cost" value="${escapeAttr(row.cost)}" /></td>
      <td><button type="button" data-action="delete-summary-row" data-row="${index}">Delete</button></td>
    </tr>
  `).join('');

  summaryPreviewEditor.innerHTML = `
    <h3>Edit Summary Preview</h3>
    <div class="summary-preview-grid">
      <label>Patient Name<input type="text" id="sum_patient_name" value="${escapeAttr(data.patient_name)}" /></label>
      <label>Age<input type="text" id="sum_age" value="${escapeAttr(data.age)}" /></label>
      <label>Sex<input type="text" id="sum_sex" value="${escapeAttr(data.sex)}" /></label>
      <label>Address<input type="text" id="sum_address" value="${escapeAttr(data.address)}" /></label>
      <label>Case Record No.<input type="text" id="sum_case_record_no" value="${escapeAttr(data.case_record_no)}" /></label>
      <label class="full">Notes<textarea id="sum_notes" rows="3">${escapeAttr(data.notes)}</textarea></label>
      <label>Doctor Name<input type="text" id="sum_doctor_name" value="${escapeAttr(data.doctor_name)}" /></label>
      <label class="full">Chief Complaint<input type="text" id="sum_chief_complaint" value="${escapeAttr(data.chief_complaint)}" /></label>
      <label class="full">Medical History<input type="text" id="sum_medical_history" value="${escapeAttr(data.medical_history)}" /></label>
      <label class="full">Intra Oral Examination<input type="text" id="sum_intra_oral_examination" value="${escapeAttr(data.intra_oral_examination)}" /></label>
      <label class="full">Diagnosis<input type="text" id="sum_diagnosis" value="${escapeAttr(data.diagnosis)}" /></label>
      <label class="full">Treatment Plan<input type="text" id="sum_treatment_plan" value="${escapeAttr(data.treatment_plan)}" /></label>
      <div class="full">
        <h4>Treatment Rows</h4>
        <table>
          <thead>
            <tr><th>Date</th><th>Procedure</th><th>Tooth</th><th>Notes</th><th>Cost</th><th>Action</th></tr>
          </thead>
          <tbody id="summaryTreatmentRows">${rows}</tbody>
        </table>
        <button type="button" id="summaryAddRowBtn">+ Add Row</button>
      </div>
    </div>
  `;
  summaryPreviewEditor.classList.remove('hidden');
}

function collectSummaryPreviewEditorData(type) {
  const rows = Array.from((summaryPreviewEditor || document).querySelectorAll('#summaryTreatmentRows tr')).map((row) => ({
    date: (row.querySelector('[data-field="date"]') || {}).value || '',
    procedure: (row.querySelector('[data-field="procedure"]') || {}).value || '',
    tooth: (row.querySelector('[data-field="tooth"]') || {}).value || '',
    notes: (row.querySelector('[data-field="notes"]') || {}).value || '',
    cost: (row.querySelector('[data-field="cost"]') || {}).value || ''
  }));

  return {
    summary_type: type,
    patient_name: (document.getElementById('sum_patient_name') || {}).value || '',
    age: (document.getElementById('sum_age') || {}).value || '',
    sex: (document.getElementById('sum_sex') || {}).value || '',
    address: (document.getElementById('sum_address') || {}).value || '',
    case_record_no: (document.getElementById('sum_case_record_no') || {}).value || '',
    notes: (document.getElementById('sum_notes') || {}).value || '',
    doctor_name: (document.getElementById('sum_doctor_name') || {}).value || '',
    chief_complaint: (document.getElementById('sum_chief_complaint') || {}).value || '',
    medical_history: (document.getElementById('sum_medical_history') || {}).value || '',
    intra_oral_examination: (document.getElementById('sum_intra_oral_examination') || {}).value || '',
    diagnosis: (document.getElementById('sum_diagnosis') || {}).value || '',
    treatment_plan: (document.getElementById('sum_treatment_plan') || {}).value || '',
    visit_date: type === 'visit' ? ((summaryVisitSelect && summaryVisitSelect.selectedOptions[0] && summaryVisitSelect.selectedOptions[0].textContent || '').split(' - ')[0] || '') : '',
    treatments: rows,
    actor: currentUser || null
  };
}

if (summaryForm && summaryPatientSelect && summaryCaseSelect && summaryVisitSelect && summaryTypeSelect) {
  const caseSelectLabel = document.getElementById('caseSelectLabel');
  const visitSelectLabel = document.getElementById('visitSelectLabel');

  if (summaryPreviewEditor) {
    summaryPreviewEditor.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.id === 'summaryAddRowBtn') {
        const tbody = document.getElementById('summaryTreatmentRows');
        if (!tbody) return;
        const index = tbody.querySelectorAll('tr').length;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><input type="date" data-row="${index}" data-field="date" value="" /></td>
          <td><input type="text" data-row="${index}" data-field="procedure" value="" /></td>
          <td><input type="text" data-row="${index}" data-field="tooth" value="" /></td>
          <td><input type="text" data-row="${index}" data-field="notes" value="" /></td>
          <td><input type="number" step="0.01" data-row="${index}" data-field="cost" value="" /></td>
          <td><button type="button" data-action="delete-summary-row" data-row="${index}">Delete</button></td>
        `;
        tbody.appendChild(tr);
      }
      if (target.getAttribute('data-action') === 'delete-summary-row') {
        const row = target.closest('tr');
        if (row) row.remove();
      }
    });
  }

  if (summaryPatientSelect) {
    summaryPatientSelect.addEventListener('change', async () => {
      const patientId = summaryPatientSelect.value;
      if (summaryGenerateBtn) summaryGenerateBtn.disabled = true;
      if (summaryPreviewEditor) {
        summaryPreviewEditor.classList.add('hidden');
        summaryPreviewEditor.innerHTML = '';
      }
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
      if (summaryGenerateBtn) summaryGenerateBtn.disabled = true;
      if (summaryPreviewEditor) {
        summaryPreviewEditor.classList.add('hidden');
        summaryPreviewEditor.innerHTML = '';
      }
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

    summaryStatus.textContent = 'Loading preview...';

    if (type === 'case') {
      const caseId = summaryCaseSelect.value;
      if (!caseId) {
        summaryStatus.textContent = 'Please select a case.';
        return;
      }
      const result = await window.api.getCaseSummaryPreview(caseId, { actor: currentUser || null });
      if (!result.ok) {
        summaryStatus.textContent = result.error || 'Failed to load preview.';
        return;
      }
      renderSummaryPreviewEditor(result.data || {});
    } else {
      const visitId = Number(summaryVisitSelect.value);
      if (!visitId) {
        summaryStatus.textContent = 'Please select a visit.';
        return;
      }
      const result = await window.api.getVisitSummaryPreview(visitId, { actor: currentUser || null });
      if (!result.ok) {
        summaryStatus.textContent = result.error || 'Failed to load preview.';
        return;
      }
      renderSummaryPreviewEditor(result.data || {});
    }

    if (summaryGenerateBtn) summaryGenerateBtn.disabled = false;
    summaryStatus.textContent = 'Preview loaded. Edit as needed, then click Generate PDF.';
  });

  if (summaryGenerateBtn) {
    summaryGenerateBtn.addEventListener('click', async () => {
      const type = summaryTypeSelect ? summaryTypeSelect.value : 'case';
      const payload = collectSummaryPreviewEditorData(type);
      summaryStatus.textContent = 'Generating PDF from preview...';
      const result = await window.api.generateSummaryPdfFromPreview(payload);
      summaryStatus.textContent = result.ok ? 'PDF saved.' : (result.error || 'Failed to generate PDF.');
    });
  }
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

async function safeLoad(name, fn) {
  try {
    await fn();
  } catch (err) {
    const msg = `loadAllData [${name}] failed: ${err && err.message ? err.message : err}`;
    console.error(msg);
    if (window.api && window.api.logError) window.api.logError(msg);
  }
}

async function loadAllData() {
  const today = new Date().toISOString().split('T')[0];
  if (visitDateInput) {
    visitDateInput.value = today;
  }
  if (canAccessSection('patients')) {
    await safeLoad('loadPatients', loadPatients);
    await safeLoad('loadPatientOptions', loadPatientOptions);
  }
  if (canAccessSection('visits')) {
    await safeLoad('loadVisits', loadVisits);
    await safeLoad('loadVisitOptions', loadVisitOptions);
  }
  if (canAccessSection('treatments')) {
    await safeLoad('loadTreatments', loadTreatments);
  }
  if (canAccessSection('appointments')) {
    await safeLoad('loadAppointments', loadAppointments);
  }
  if (canAccessSection('billing')) {
    await safeLoad('loadInvoices', loadInvoices);
    await safeLoad('loadInvoiceOptions', loadInvoiceOptions);
    await safeLoad('loadInvoiceItems', loadInvoiceItems);
    await safeLoad('loadPayments', loadPayments);
  }
  if (canAccessSection('prescriptions')) {
    await safeLoad('loadPrescriptions', loadPrescriptions);
    await safeLoad('loadPrescriptionOptions', loadPrescriptionOptions);
    await safeLoad('loadPrescriptionItems', loadPrescriptionItems);
  }
  if (canAccessSection('visits') || canAccessSection('appointments') || canAccessSection('doctors')) {
    await safeLoad('loadDoctorOptions', loadDoctorOptions);
    await safeLoad('loadDoctors', loadDoctors);
  }
  await safeLoad('loadCaseOptionsForSummary', loadCaseOptionsForSummary);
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


