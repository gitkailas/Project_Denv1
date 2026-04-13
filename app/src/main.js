const path = require('path');
const fs = require('fs');
const https = require('https');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env') });
const { app, BrowserWindow, ipcMain, dialog } = require('electron');

const logFile = path.join(__dirname, '..', 'debug.log');
function logToFile(message) {
  const timestamp = new Date().toISOString();
  fs.appendFileSync(logFile, `[${timestamp}] ${message}\n`);
}

const {
  initDb,
  insertPatient,
  listPatients,
  listPatientsBasic,
  findPatientsByPhoneOrName,
  insertDoctor,
  listDoctors,
  listDoctorsBasic,
  listUsers,
  createUser,
  updateUser,
  resetUserPassword,
  deleteUser,
  authenticateUser,
  addAuditLog,
  listAuditLogs,
  getPatientById,
  updatePatient,
  deletePatient,
  insertVisit,
  listVisits,
  listVisitsBasic,
  getVisitsByPatientId,
  getPatientTodayAppointment,
  insertTreatment,
  listTreatments,
  insertAppointment,
  listAppointments,
  updateAppointmentStatus,
  reportPatients,
  reportAppointments,
  getPatientContactById,
  getClinicSettings,
  updateClinicSettings,
  getDoctorById,
  insertInvoice,
  listInvoices,
  getInvoiceById,
  insertInvoiceItem,
  listInvoiceItems,
  listInvoiceItemsByInvoiceId,
  insertPayment,
  listPayments,
  listPaymentsByInvoiceId,
  insertPrescription,
  listPrescriptions,
  getPrescriptionById,
  insertPrescriptionItem,
  listPrescriptionItems,
  listPrescriptionItemsByPrescriptionId,
  getVisitDetailsForSummary,
  getTreatmentsByVisitId
} = require('./db');

let mainWindow;

function hasPrivilege(user, required) {
  if (!user) return false;
  if (user.role === 'admin') return true;
  const privileges = Array.isArray(user.privileges) ? user.privileges : [];
  return privileges.includes(required);
}

function ensurePrivilege(user, required) {
  if (!hasPrivilege(user, required)) {
    throw new Error('Access denied');
  }
}

async function createWindow() {
  await initDb();

  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  await mainWindow.loadFile(path.join(__dirname, 'index.html'));
}

function normalizePhoneNumber(phone) {
  if (!phone) return '';
  const digits = phone.replace(/[^\d]/g, '');
  if (!digits) return '';
  return digits;
}

function sendWhatsAppTemplate({ to, templateName, templateLang, phoneNumberId, token, parameters }) {
  return new Promise((resolve, reject) => {
    const payload = {
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name: templateName,
        language: { code: templateLang }
      }
    };

    if (Array.isArray(parameters) && parameters.length > 0) {
      payload.template.components = [
        {
          type: 'body',
          parameters: parameters.map((value) => ({ type: 'text', text: String(value) }))
        }
      ];
    }

    const data = JSON.stringify(payload);

    const options = {
      hostname: 'graph.facebook.com',
      path: `/v22.0/${phoneNumberId}/messages`,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ ok: true, status: res.statusCode, body });
        } else {
          resolve({ ok: false, status: res.statusCode, body });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });
    req.write(data);
    req.end();
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.handle('patients:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'patients');
  return listPatients();
});

ipcMain.handle('patients:list-basic', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'patients');
  return listPatientsBasic();
});

ipcMain.handle('patients:find-by-phone', async (_event, query, payload) => {
  ensurePrivilege(payload && payload.actor, 'patients');
  return findPatientsByPhoneOrName(query || '');
});

ipcMain.handle('patients:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'patients');
    const result = await insertPatient(payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'patient_create',
      details: `Created patient ${result.id}`
    });
    return { ok: true, id: result.id, patient_code: result.patient_code };
  } catch (err) {
    dialog.showErrorBox('Add Patient Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('doctors:list', async (_event, payload) => {
  if (payload && payload.actor) {
    const actor = payload.actor;
    if (!(hasPrivilege(actor, 'doctors') || hasPrivilege(actor, 'visits') || hasPrivilege(actor, 'appointments'))) {
      throw new Error('Access denied');
    }
  }
  return listDoctors();
});

ipcMain.handle('doctors:list-basic', async (_event, payload) => {
  if (payload && payload.actor) {
    const actor = payload.actor;
    if (!(hasPrivilege(actor, 'doctors') || hasPrivilege(actor, 'visits') || hasPrivilege(actor, 'appointments'))) {
      throw new Error('Access denied');
    }
  }
  return listDoctorsBasic();
});

ipcMain.handle('doctors:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'doctors');
    const result = await insertDoctor(payload);
    await addAuditLog({
      user_id: payload.actor ? payload.actor.id : null,
      username: payload.actor ? payload.actor.username : null,
      action: 'doctor_create',
      details: `Created doctor ${result.id}`
    });
    return { ok: true, id: result.id, doctor_code: result.doctor_code };
  } catch (err) {
    dialog.showErrorBox('Add Doctor Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('patients:get', async (_event, id) => {
  return getPatientById(id);
});

ipcMain.handle('patients:update', async (_event, id, payload) => {
  try {
    ensurePrivilege(payload.actor, 'patients');
    const result = await updatePatient(id, payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'patient_update',
      details: `Updated patient ${id}`
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Update Patient Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('patients:delete', async (_event, id, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'patients');
    const result = await deletePatient(id);
    await addAuditLog({
      user_id: payload && payload.actor ? payload.actor.id : null,
      username: payload && payload.actor ? payload.actor.username : null,
      action: 'patient_delete',
      details: `Deleted patient ${id}`
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Delete Patient Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('auth:login', async (_event, payload) => {
  const user = await authenticateUser(payload.username, payload.password);
  if (!user) return { ok: false };
  await addAuditLog({
    user_id: user.id,
    username: user.username,
    action: 'login',
    details: 'User login'
  });
  return { ok: true, user };
});

ipcMain.handle('auth:logout', async (_event, user) => {
  if (user && user.id) {
    await addAuditLog({
      user_id: user.id,
      username: user.username,
      action: 'logout',
      details: 'User logout'
    });
  }
  return { ok: true };
});

ipcMain.handle('auth:change-password', async (_event, userId, newPassword, username) => {
  try {
    const result = await resetUserPassword(userId, newPassword);
    await addAuditLog({
      user_id: userId,
      username,
      action: 'change_password',
      details: 'Password changed'
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Change Password Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('users:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'admin');
  return listUsers();
});

ipcMain.handle('users:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'admin');
    const result = await createUser(payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'user_create',
      details: `Created user ${payload.username}`
    });
    return { ok: true, id: result.id };
  } catch (err) {
    dialog.showErrorBox('Add User Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('users:update', async (_event, id, payload) => {
  try {
    ensurePrivilege(payload.actor, 'admin');
    const result = await updateUser(id, payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'user_update',
      details: `Updated user ${id}`
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Update User Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('users:reset-password', async (_event, id, newPassword, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'admin');
    const result = await resetUserPassword(id, newPassword);
    await addAuditLog({
      user_id: payload && payload.actor ? payload.actor.id : null,
      username: payload && payload.actor ? payload.actor.username : null,
      action: 'user_reset_password',
      details: `Reset password for user ${id}`
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Reset Password Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('users:delete', async (_event, id, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'admin');
    const result = await deleteUser(id);
    await addAuditLog({
      user_id: payload && payload.actor ? payload.actor.id : null,
      username: payload && payload.actor ? payload.actor.username : null,
      action: 'user_delete',
      details: `Deleted user ${id}`
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Delete User Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('visits:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'visits');
  return listVisits();
});

ipcMain.handle('visits:list-basic', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'visits');
  return listVisitsBasic();
});

ipcMain.handle('visits:by-patient', async (_event, patientId, payload) => {
  ensurePrivilege(payload && payload.actor, 'visits');
  return getVisitsByPatientId(patientId);
});

ipcMain.handle('visits:add', async (_event, payload) => {
  try {
    logToFile('visits:add called with payload: ' + JSON.stringify(payload));
    ensurePrivilege(payload.actor, 'visits');
    const result = await insertVisit(payload);
    logToFile('insertVisit result: ' + JSON.stringify(result));
    logToFile('insertVisit completed, about to add audit log');
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'visit_create',
      details: `Created visit ${result.id}`
    });
    logToFile('Audit log added');

    logToFile('Visit created successfully, returning result');
    return { ok: true, id: result.id, visit_number: result.visit_number, token_number: result.token_number };
  } catch (err) {
    logToFile('visits:add error: ' + err.message);
    dialog.showErrorBox('Add Visit Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('visits:get-patient-appointment', async (_event, patientId, date, payload) => {
  ensurePrivilege(payload && payload.actor, 'visits');
  return getPatientTodayAppointment(patientId, date || new Date().toISOString().split('T')[0]);
});

ipcMain.handle('treatments:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'treatments');
  return listTreatments();
});

ipcMain.handle('treatments:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'treatments');
    const result = await insertTreatment(payload);
    return { ok: true, id: result.id };
  } catch (err) {
    dialog.showErrorBox('Add Treatment Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('appointments:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'appointments');
  return listAppointments(payload);
});

ipcMain.handle('appointments:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'appointments');
    const result = await insertAppointment(payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'appointment_create',
      details: `Created appointment ${result.id}`
    });

    const returnResponse = { ok: true, id: result.id, token_number: result.token_number };

    setImmediate(async () => {
      try {
        const token = process.env.WHATSAPP_TOKEN;
        const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
        const templateName = process.env.WHATSAPP_TEMPLATE_APPOINTMENT_CONFIRMED || 'appointment_confirmed';
        const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || 'en_US';
        const patient = await getPatientContactById(payload.patient_id);
        const doctor = payload.doctor_id ? await getDoctorById(payload.doctor_id) : null;
        const to = normalizePhoneNumber(patient && patient.phone ? patient.phone : '');

        if (token && phoneNumberId && to) {
          const params = [
            `${patient.first_name || ''} ${patient.last_name || ''}`.trim(),
            payload.appointment_date,
            payload.appointment_time || '',
            doctor ? `${doctor.first_name || ''} ${doctor.last_name || ''}`.trim() : ''
          ];
          const waResult = await sendWhatsAppTemplate({
            to,
            templateName,
            templateLang,
            phoneNumberId,
            token,
            parameters: params
          });
          await addAuditLog({
            user_id: payload.actor_id || null,
            username: payload.actor_username || null,
            action: 'whatsapp_response',
            details: `${waResult.status}: ${waResult.body}`
          });
          await addAuditLog({
            user_id: payload.actor_id || null,
            username: payload.actor_username || null,
            action: 'whatsapp_send',
            details: waResult.ok
              ? `WhatsApp sent to ${to} for appointment ${result.id}`
              : `WhatsApp failed (${waResult.status}) for appointment ${result.id}`
          });
        } else {
          await addAuditLog({
            user_id: payload.actor_id || null,
            username: payload.actor_username || null,
            action: 'whatsapp_skip',
            details: `WhatsApp not sent (missing token/phone/number id) for appointment ${result.id}`
          });
        }
      } catch (waErr) {
        console.error('WhatsApp sending error:', waErr.message);
      }
    });

    return returnResponse;
  } catch (err) {
    dialog.showErrorBox('Add Appointment Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('appointments:update-status', async (_event, id, status, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'appointments');
    const result = await updateAppointmentStatus(id, status);
    await addAuditLog({
      user_id: payload && payload.actor ? payload.actor.id : null,
      username: payload && payload.actor ? payload.actor.username : null,
      action: 'appointment_status',
      details: `Updated appointment ${id} to ${status}`
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Update Appointment Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('whatsapp:appointment-reminder', async (_event, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'appointments');
    const token = process.env.WHATSAPP_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const templateName = process.env.WHATSAPP_TEMPLATE_APPOINTMENT_REMINDER || 'appointment_reminder';
    const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || 'en_US';
    const clinic = await getClinicSettings();
    const to = normalizePhoneNumber(payload && payload.phone ? payload.phone : '');

    if (!token || !phoneNumberId || !to) {
      return { ok: false, error: 'Missing token, phone number ID, or recipient' };
    }

    const params = [
      payload.patient_name || '',
      payload.appointment_date || '',
      payload.appointment_time || '',
      payload.doctor_name || '',
      clinic && clinic.clinic_phone ? clinic.clinic_phone : ''
    ];

    const waResult = await sendWhatsAppTemplate({
      to,
      templateName,
      templateLang,
      phoneNumberId,
      token,
      parameters: params
    });

    await addAuditLog({
      user_id: payload.actor ? payload.actor.id : null,
      username: payload.actor ? payload.actor.username : null,
      action: 'whatsapp_reminder',
      details: `${waResult.status}: ${waResult.body}`
    });

    return { ok: waResult.ok, status: waResult.status, body: waResult.body };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('reports:patients', async (_event, filters) => {
  ensurePrivilege(filters.actor, 'reports');
  return reportPatients(filters || {});
});

ipcMain.handle('reports:appointments', async (_event, filters) => {
  ensurePrivilege(filters.actor, 'reports');
  return reportAppointments(filters || {});
});

ipcMain.handle('audit:list', async (_event, filters) => {
  ensurePrivilege(filters.actor, 'admin');
  return listAuditLogs(filters || {});
});

ipcMain.handle('clinic:get', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'admin');
  return getClinicSettings();
});

ipcMain.handle('clinic:update', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'admin');
    const result = await updateClinicSettings(payload);
    await addAuditLog({
      user_id: payload.actor ? payload.actor.id : null,
      username: payload.actor ? payload.actor.username : null,
      action: 'clinic_update',
      details: 'Updated clinic settings'
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Update Clinic Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('invoices:list', async (_event, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'billing');
    return listInvoices();
  } catch (err) {
    dialog.showErrorBox('Access denied', 'You do not have permission to view invoices. Sign in as an admin or a user with billing privileges.');
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('invoices:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'billing');
    const result = await insertInvoice(payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'invoice_create',
      details: `Created invoice ${result.id}`
    });
    return { ok: true, id: result.id };
  } catch (err) {
    dialog.showErrorBox('Add Invoice Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('invoice-items:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'billing');
  return listInvoiceItems();
});

ipcMain.handle('invoice-items:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'billing');
    const result = await insertInvoiceItem(payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'invoice_item_create',
      details: `Created invoice item ${result.id}`
    });
    return { ok: true, id: result.id };
  } catch (err) {
    dialog.showErrorBox('Add Invoice Item Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('payments:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'billing');
  return listPayments();
});

ipcMain.handle('payments:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'billing');
    const result = await insertPayment(payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'payment_create',
      details: `Created payment ${result.id}`
    });
    return { ok: true, id: result.id };
  } catch (err) {
    dialog.showErrorBox('Add Payment Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('prescriptions:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'prescriptions');
  return listPrescriptions();
});

ipcMain.handle('prescriptions:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'prescriptions');
    const result = await insertPrescription(payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'prescription_create',
      details: `Created prescription ${result.id}`
    });
    return { ok: true, id: result.id };
  } catch (err) {
    dialog.showErrorBox('Add Prescription Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('prescription-items:list', async (_event, payload) => {
  ensurePrivilege(payload && payload.actor, 'prescriptions');
  return listPrescriptionItems();
});

ipcMain.handle('prescription-items:add', async (_event, payload) => {
  try {
    ensurePrivilege(payload.actor, 'prescriptions');
    const result = await insertPrescriptionItem(payload);
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'prescription_item_create',
      details: `Created prescription item ${result.id}`
    });
    return { ok: true, id: result.id };
  } catch (err) {
    dialog.showErrorBox('Add Prescription Item Failed', err.message);
    return { ok: false, error: err.message };
  }
});

function renderInvoiceHtml(invoice, items, payments) {
  const logoPath = path.join(__dirname, '..', 'assets', 'LOGO.jpeg');
  const logoSrc = fs.existsSync(logoPath)
    ? `data:image/jpeg;base64,${fs.readFileSync(logoPath).toString('base64')}`
    : '';
  const itemsRows = items.map((it) => `
    <tr>
      <td>${it.description}</td>
      <td>${it.quantity}</td>
      <td>${it.unit_price}</td>
      <td>${it.amount}</td>
    </tr>
  `).join('');
  const paymentRows = payments.map((p) => `
    <tr>
      <td>${p.payment_date}</td>
      <td>${p.method || ''}</td>
      <td>${p.amount}</td>
      <td>${p.reference || ''}</td>
    </tr>
  `).join('');
  return `
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; }
          h1 { margin: 0 0 8px; }
          table { width: 100%; border-collapse: collapse; margin: 12px 0; }
          th, td { border: 1px solid #ddd; padding: 8px; font-size: 12px; }
          .meta { margin: 8px 0 16px; font-size: 12px; }
          .brand { display: flex; align-items: center; gap: 12px; }
          .brand img { height: 40px; }
        </style>
      </head>
      <body>
        <div class="brand">
          ${logoSrc ? `<img src="${logoSrc}" alt="Logo" />` : ''}
          <h1>Invoice</h1>
        </div>
        <div class="meta">
          <div><strong>Invoice Date:</strong> ${invoice.invoice_date}</div>
          <div><strong>Patient:</strong> ${invoice.patient_code} ${invoice.first_name} ${invoice.last_name}</div>
          <div><strong>Phone:</strong> ${invoice.phone || ''}</div>
          <div><strong>Status:</strong> ${invoice.status || ''}</div>
        </div>
        <h3>Items</h3>
        <table>
          <thead><tr><th>Description</th><th>Qty</th><th>Unit</th><th>Amount</th></tr></thead>
          <tbody>${itemsRows || '<tr><td colspan="4">No items</td></tr>'}</tbody>
        </table>
        <div class="meta">
          <div><strong>Subtotal:</strong> ${invoice.subtotal || ''}</div>
          <div><strong>Discount:</strong> ${invoice.discount || ''}</div>
          <div><strong>Tax:</strong> ${invoice.tax || ''}</div>
          <div><strong>Total:</strong> ${invoice.total || ''}</div>
        </div>
        <h3>Payments</h3>
        <table>
          <thead><tr><th>Date</th><th>Method</th><th>Amount</th><th>Ref</th></tr></thead>
          <tbody>${paymentRows || '<tr><td colspan="4">No payments</td></tr>'}</tbody>
        </table>
      </body>
    </html>
  `;
}

function renderPrescriptionHtml(prescription, items) {
  const logoPath = path.join(__dirname, '..', 'assets', 'LOGO.jpeg');
  const logoSrc = fs.existsSync(logoPath)
    ? `data:image/jpeg;base64,${fs.readFileSync(logoPath).toString('base64')}`
    : '';
  const itemsRows = items.map((it) => `
    <tr>
      <td>${it.medicine_name}</td>
      <td>${it.dosage || ''}</td>
      <td>${it.frequency || ''}</td>
      <td>${it.duration || ''}</td>
      <td>${it.instructions || ''}</td>
    </tr>
  `).join('');
  return `
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; }
          h1 { margin: 0 0 8px; }
          table { width: 100%; border-collapse: collapse; margin: 12px 0; }
          th, td { border: 1px solid #ddd; padding: 8px; font-size: 12px; }
          .meta { margin: 8px 0 16px; font-size: 12px; }
          .brand { display: flex; align-items: center; gap: 12px; }
          .brand img { height: 40px; }
        </style>
      </head>
      <body>
        <div class="brand">
          ${logoSrc ? `<img src="${logoSrc}" alt="Logo" />` : ''}
          <h1>Prescription</h1>
        </div>
        <div class="meta">
          <div><strong>Date:</strong> ${prescription.prescribed_date}</div>
          <div><strong>Patient:</strong> ${prescription.patient_code} ${prescription.first_name} ${prescription.last_name}</div>
          <div><strong>Phone:</strong> ${prescription.phone || ''}</div>
        </div>
        <table>
          <thead><tr><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Duration</th><th>Instructions</th></tr></thead>
          <tbody>${itemsRows || '<tr><td colspan="5">No items</td></tr>'}</tbody>
        </table>
        <div class="meta"><strong>Notes:</strong> ${prescription.notes || ''}</div>
      </body>
    </html>
  `;
}

async function printOrSavePdf(html, options) {
  const win = new BrowserWindow({ show: false });
  await win.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);
  if (options.mode === 'print') {
    win.webContents.print({ silent: false }, () => {
      win.close();
    });
    return { ok: true };
  }
  const { filePath } = await dialog.showSaveDialog({
    title: options.title,
    defaultPath: options.defaultPath,
    filters: [{ name: 'PDF', extensions: ['pdf'] }]
  });
  if (!filePath) {
    win.close();
    return { ok: false, error: 'Save cancelled' };
  }
  const pdfData = await win.webContents.printToPDF({});
  fs.writeFileSync(filePath, pdfData);
  win.close();
  return { ok: true, filePath };
}

ipcMain.handle('invoices:print', async (_event, invoiceId) => {
  const invoice = await getInvoiceById(invoiceId);
  if (!invoice) return { ok: false, error: 'Invoice not found' };
  const items = await listInvoiceItemsByInvoiceId(invoiceId);
  const payments = await listPaymentsByInvoiceId(invoiceId);
  const html = renderInvoiceHtml(invoice, items, payments);
  return printOrSavePdf(html, { mode: 'print', title: 'Print Invoice' });
});

ipcMain.handle('invoices:pdf', async (_event, invoiceId) => {
  const invoice = await getInvoiceById(invoiceId);
  if (!invoice) return { ok: false, error: 'Invoice not found' };
  const items = await listInvoiceItemsByInvoiceId(invoiceId);
  const payments = await listPaymentsByInvoiceId(invoiceId);
  const html = renderInvoiceHtml(invoice, items, payments);
  return printOrSavePdf(html, {
    mode: 'pdf',
    title: 'Save Invoice PDF',
    defaultPath: `Invoice_${invoice.patient_code}_${invoice.invoice_date}.pdf`
  });
});

ipcMain.handle('prescriptions:print', async (_event, prescriptionId) => {
  const prescription = await getPrescriptionById(prescriptionId);
  if (!prescription) return { ok: false, error: 'Prescription not found' };
  const items = await listPrescriptionItemsByPrescriptionId(prescriptionId);
  const html = renderPrescriptionHtml(prescription, items);
  return printOrSavePdf(html, { mode: 'print', title: 'Print Prescription' });
});

ipcMain.handle('prescriptions:pdf', async (_event, prescriptionId) => {
  const prescription = await getPrescriptionById(prescriptionId);
  if (!prescription) return { ok: false, error: 'Prescription not found' };
  const items = await listPrescriptionItemsByPrescriptionId(prescriptionId);
  const html = renderPrescriptionHtml(prescription, items);
  return printOrSavePdf(html, {
    mode: 'pdf',
    title: 'Save Prescription PDF',
    defaultPath: `Prescription_${prescription.patient_code}_${prescription.prescribed_date}.pdf`
  });
});

ipcMain.handle('whatsapp:test', async (_event, payload) => {
  try {
    const token = process.env.WHATSAPP_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const templateName = process.env.WHATSAPP_TEMPLATE_NAME || 'hello_world';
    const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || 'en_US';
    const to = normalizePhoneNumber(payload && payload.to ? payload.to : '');
    if (!token || !phoneNumberId || !to) {
      return { ok: false, error: 'Missing token, phone number ID, or recipient' };
    }
    const waResult = await sendWhatsAppTemplate({
      to,
      templateName,
      templateLang,
      phoneNumberId,
      token
    });
    await addAuditLog({
      user_id: payload.actor_id || null,
      username: payload.actor_username || null,
      action: 'whatsapp_test',
      details: `${waResult.status}: ${waResult.body}`
    });
    return { ok: waResult.ok, status: waResult.status, body: waResult.body };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('whatsapp:debug', async () => {
  const token = process.env.WHATSAPP_TOKEN || '';
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || '';
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME || '';
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || '';
  return {
    tokenLoaded: token.trim().length > 0,
    phoneNumberIdLoaded: phoneNumberId.trim().length > 0,
    templateName,
    templateLang
  };
});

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

function renderVisitSummaryHtml(visit, treatments) {
  const logoPath = path.join(__dirname, '..', 'assets', 'LOGO.jpeg');
  const logoSrc = fs.existsSync(logoPath)
    ? `data:image/jpeg;base64,${fs.readFileSync(logoPath).toString('base64')}`
    : '';
  
  const patientName = `${visit.first_name || ''} ${visit.last_name || ''}`.trim();
  const doctorName = visit.doctor_first_name && visit.doctor_last_name
    ? `Dr. ${visit.doctor_first_name} ${visit.doctor_last_name}`.trim()
    : 'N/A';
  const patientAge = calculateAge(visit.date_of_birth);
  const patientSex = visit.gender || 'N/A';
  
  const treatmentsRows = treatments.map((t) => `
    <tr>
      <td>${t.procedure_name || ''}</td>
      <td>${t.tooth || '-'}</td>
      <td>${t.cost || ''}</td>
      <td>${t.notes || ''}</td>
    </tr>
  `).join('');
  
  return `
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; }
          h1 { margin: 0 0 8px; text-transform: uppercase; }
          h2 { margin: 16px 0 8px; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
          table { width: 100%; border-collapse: collapse; margin: 12px 0; }
          th, td { border: 1px solid #ddd; padding: 8px; font-size: 12px; text-align: left; }
          .meta { margin: 8px 0 16px; font-size: 12px; }
          .brand { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
          .brand img { height: 50px; }
          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 16px; }
          .info-item { font-size: 12px; }
          .info-item strong { display: block; color: #666; font-size: 10px; }
        </style>
      </head>
      <body>
        <div class="brand">
          ${logoSrc ? `<img src="${logoSrc}" alt="Logo" />` : ''}
          <h1>Summary</h1>
        </div>
        <div class="info-grid">
          <div class="info-item"><strong>Date</strong>${visit.visit_date || ''}</div>
          <div class="info-item"><strong>Patient Name</strong>${patientName}</div>
          <div class="info-item"><strong>Patient Age</strong>${patientAge}</div>
          <div class="info-item"><strong>Patient Sex</strong>${patientSex}</div>
          <div class="info-item"><strong>Doctor Name</strong>${doctorName}</div>
        </div>
        <h2>Treatment Procedure</h2>
        <table>
          <thead><tr><th>Procedure</th><th>Tooth</th><th>Cost</th><th>Notes</th></tr></thead>
          <tbody>${treatmentsRows || '<tr><td colspan="4">No treatments recorded</td></tr>'}</tbody>
        </table>
        ${visit.diagnosis ? `<div class="meta"><strong>Diagnosis:</strong> ${visit.diagnosis}</div>` : ''}
        ${visit.treatment_plan ? `<div class="meta"><strong>Treatment Plan:</strong> ${visit.treatment_plan}</div>` : ''}
        ${visit.chief_complaint ? `<div class="meta"><strong>Chief Complaint:</strong> ${visit.chief_complaint}</div>` : ''}
      </body>
    </html>
  `;
}

ipcMain.handle('summary:pdf', async (_event, visitId, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'visits');
    
    const visit = await getVisitDetailsForSummary(visitId);
    if (!visit) return { ok: false, error: 'Visit not found' };
    
    const treatments = await getTreatmentsByVisitId(visitId);
    const html = renderVisitSummaryHtml(visit, treatments);
    
    return printOrSavePdf(html, {
      mode: 'pdf',
      title: 'Save Visit Summary PDF',
      defaultPath: `Summary_${visit.patient_code}_${visit.visit_date}.pdf`
    });
  } catch (err) {
    dialog.showErrorBox('Generate Summary Failed', err.message);
    return { ok: false, error: err.message };
  }
});
