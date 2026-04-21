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
  getVisitsByCaseId,
  getTreatmentsByCaseId,
  getPatientTodayAppointment,
  generateCaseId,
  updateVisit,
  deleteVisit,
  insertTreatment,
  updateTreatment,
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
  getTreatmentsByVisitId,
  createDatabaseBackup,
  restoreDatabaseFromBackup,
  getBackupDirectory,
  listDatabaseTables,
  executeMasterSql
} = require('./db');

let mainWindow;

function hasPrivilege(user, required) {
  if (!user) return false;
  if (user.role === 'admin' || user.role === 'super_admin') return true;
  if (user.privileges && user.privileges.full_access === true) return true;
  const privileges = Array.isArray(user.privileges) ? user.privileges : [];
  return privileges.includes(required);
}

function ensurePrivilege(user, required) {
  if (!hasPrivilege(user, required)) {
    throw new Error('Access denied');
  }
}

function ensureMasterControl(user) {
  if (!user || user.role !== 'super_admin') {
    throw new Error('Access denied');
  }
}

function ensureBackupAccess(user) {
  if (!user || (user.role !== 'super_admin' && user.role !== 'admin')) {
    throw new Error('Access denied: Backup access requires admin or master role');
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

ipcMain.handle('debug:log-error', (_event, msg) => {
  logToFile('[RENDERER] ' + String(msg));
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

ipcMain.handle('visits:by-case', async (_event, caseId, payload) => {
  ensurePrivilege(payload && payload.actor, 'visits');
  return getVisitsByCaseId(caseId);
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
    return { ok: true, id: result.id, visit_number: result.visit_number, token_number: result.token_number, case_id: result.case_id };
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

ipcMain.handle('visits:update', async (_event, id, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'admin');
    const result = await updateVisit(id, payload);
    await addAuditLog({
      user_id: payload.actor ? payload.actor.id : null,
      username: payload.actor ? payload.actor.username : null,
      action: 'visit_update',
      details: `Updated visit ${id}`
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Update Visit Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('visits:delete', async (_event, id, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'admin');
    const result = await deleteVisit(id);
    await addAuditLog({
      user_id: payload.actor ? payload.actor.id : null,
      username: payload.actor ? payload.actor.username : null,
      action: 'visit_delete',
      details: `Deleted visit ${id}`
    });
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Delete Visit Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('cases:generate-id', async (_event, payload) => {
  const actor = payload && payload.actor;
  if (!(hasPrivilege(actor, 'visits') || hasPrivilege(actor, 'treatments'))) {
    throw new Error('Access denied');
  }
  const caseId = await generateCaseId();
  return { ok: true, case_id: caseId };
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

ipcMain.handle('treatments:update', async (_event, id, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'treatments');
    const result = await updateTreatment(id, payload);
    return { ok: true, changes: result.changes };
  } catch (err) {
    dialog.showErrorBox('Update Treatment Failed', err.message);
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

ipcMain.handle('backup:create', async (_event, payload) => {
  try {
    ensureBackupAccess(payload && payload.actor);
    const backup = await createDatabaseBackup();
    await addAuditLog({
      user_id: payload.actor ? payload.actor.id : null,
      username: payload.actor ? payload.actor.username : null,
      action: 'backup_create',
      details: `Created backup ${backup.fileName}`
    });
    return { ok: true, ...backup };
  } catch (err) {
    dialog.showErrorBox('Create Backup Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('backup:restore', async (_event, payload) => {
  try {
    ensureMasterControl(payload && payload.actor);
    const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
      title: 'Select backup file to restore',
      defaultPath: getBackupDirectory(),
      properties: ['openFile'],
      filters: [{ name: 'SQLite Backup', extensions: ['db'] }]
    });

    if (canceled || !filePaths || filePaths.length === 0) {
      return { ok: false, canceled: true };
    }

    const restored = await restoreDatabaseFromBackup(filePaths[0]);
    await addAuditLog({
      user_id: payload.actor ? payload.actor.id : null,
      username: payload.actor ? payload.actor.username : null,
      action: 'backup_restore',
      details: `Restored backup from ${restored.restoredFrom}`
    });
    return { ok: true, ...restored };
  } catch (err) {
    dialog.showErrorBox('Restore Backup Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('sql:tables', async (_event, payload) => {
  try {
    ensureMasterControl(payload && payload.actor);
    const tables = await listDatabaseTables();
    return { ok: true, tables };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('sql:execute', async (_event, payload) => {
  try {
    ensureMasterControl(payload && payload.actor);
    const sql = payload && payload.sql ? payload.sql : '';
    const result = await executeMasterSql(sql);
    await addAuditLog({
      user_id: payload.actor ? payload.actor.id : null,
      username: payload.actor ? payload.actor.username : null,
      action: 'sql_execute',
      details: String(sql).slice(0, 300)
    });
    return { ok: true, result };
  } catch (err) {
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

function getClinicLocation(clinic) {
  if (!clinic) return '';
  const locationParts = [
    clinic.clinic_address,
    clinic.clinic_city,
    clinic.clinic_state,
    clinic.clinic_pincode
  ].filter(Boolean);
  return locationParts.join(', ');
}

function formatReportGeneratedTime() {
  const now = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(now.getDate()).padStart(2, '0');
  const month = months[now.getMonth()];
  const year = now.getFullYear();
  let hour = now.getHours();
  const minute = String(now.getMinutes()).padStart(2, '0');
  const ampm = hour >= 12 ? 'pm' : 'am';
  hour = hour % 12;
  if (hour === 0) hour = 12;
  const hourStr = String(hour).padStart(2, '0');
  return `${day}-${month}-${year}, ${hourStr}:${minute} ${ampm}`;
}

function renderClinicHeader(clinic, logoSrc) {
  const phone = clinic && clinic.clinic_phone ? clinic.clinic_phone : '';
  const location = getClinicLocation(clinic);
  return `
    <div class="pdf-header-wrap">
      <div class="brand">
        ${logoSrc ? `<img src="${logoSrc}" alt="Logo" />` : ''}
      </div>
      <div class="clinic-contact-row">
        <div class="clinic-contact-item">📞 ${phone || '-'}</div>
        <div class="clinic-contact-item">📍 ${location || '-'}</div>
      </div>
      <div class="pdf-divider"></div>
    </div>
  `;
}

function renderReportHeaderBlock(title) {
  return `
    <div class="report-meta-block">
      <div class="report-title">${title}</div>
    </div>
  `;
}

function renderClinicFooter() {
  const generatedTime = formatReportGeneratedTime();
  return `
    <div class="pdf-footer-divider"></div>
    <div class="pdf-footer">Report Generated Time: ${generatedTime}</div>
  `;
}

function renderWatermark(logoSrc) {
  if (!logoSrc) return '';
  return `
    <div class="pdf-watermark" aria-hidden="true">
      <img src="${logoSrc}" alt="" />
    </div>
  `;
}

function renderInvoiceHtml(invoice, items, payments, clinic) {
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
          .pdf-body-wrap { position: relative; min-height: 420px; }
          .pdf-content { position: relative; z-index: 2; }
          .pdf-watermark { position: absolute; top: 52%; left: 50%; transform: translate(-50%, -50%); z-index: 1; pointer-events: none; }
          .pdf-watermark img { width: 320px; height: auto; opacity: 0.08; }
          .pdf-header-wrap { margin-bottom: 8px; }
          .brand img { height: 72px; width: auto; }
          .clinic-contact-row { display: flex; gap: 28px; align-items: center; font-size: 12px; color: #333; margin: 10px 0 8px; }
          .clinic-contact-item { white-space: nowrap; }
          .pdf-divider { border-top: 2px solid #21466b; margin: 8px 0 12px; }
          .report-meta-block { text-align: center; margin: 0 0 14px; }
          .report-title { font-size: 20px; font-weight: 700; letter-spacing: 0.6px; color: #1f3f63; text-transform: uppercase; }
          .report-time { font-size: 16px; font-weight: 500; color: #414141; margin-top: 6px; }
          .pdf-footer-divider { border-top: 2px solid #21466b; margin: 16px 0 10px; }
          .pdf-footer { font-size: 14px; text-align: center; color: #444; }
        </style>
      </head>
      <body>
        ${renderClinicHeader(clinic, logoSrc)}
        <div class="pdf-body-wrap">
          ${renderWatermark(logoSrc)}
          <div class="pdf-content">
          ${renderReportHeaderBlock('Invoice')}
          <div class="meta">
            <div><strong>Invoice Date:</strong> ${invoice.invoice_date}</div>
            <div><strong>Patient ID:</strong> ${invoice.patient_code || ''}</div>
            <div><strong>Patient Name:</strong> ${invoice.first_name || ''} ${invoice.last_name || ''}</div>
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
          </div>
        </div>
        ${renderClinicFooter()}
      </body>
    </html>
  `;
}

function renderPrescriptionHtml(prescription, items, clinic) {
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
          .pdf-body-wrap { position: relative; min-height: 420px; }
          .pdf-content { position: relative; z-index: 2; }
          .pdf-watermark { position: absolute; top: 52%; left: 50%; transform: translate(-50%, -50%); z-index: 1; pointer-events: none; }
          .pdf-watermark img { width: 320px; height: auto; opacity: 0.08; }
          .pdf-header-wrap { margin-bottom: 8px; }
          .brand img { height: 72px; width: auto; }
          .clinic-contact-row { display: flex; gap: 28px; align-items: center; font-size: 12px; color: #333; margin: 10px 0 8px; }
          .clinic-contact-item { white-space: nowrap; }
          .pdf-divider { border-top: 2px solid #21466b; margin: 8px 0 12px; }
          .report-meta-block { text-align: center; margin: 0 0 14px; }
          .report-title { font-size: 20px; font-weight: 700; letter-spacing: 0.6px; color: #1f3f63; text-transform: uppercase; }
          .report-time { font-size: 16px; font-weight: 500; color: #414141; margin-top: 6px; }
          .pdf-footer-divider { border-top: 2px solid #21466b; margin: 16px 0 10px; }
          .pdf-footer { font-size: 14px; text-align: center; color: #444; }
        </style>
      </head>
      <body>
        ${renderClinicHeader(clinic, logoSrc)}
        <div class="pdf-body-wrap">
          ${renderWatermark(logoSrc)}
          <div class="pdf-content">
          ${renderReportHeaderBlock('Prescription')}
          <div class="meta">
            <div><strong>Date:</strong> ${prescription.prescribed_date}</div>
            <div><strong>Patient ID:</strong> ${prescription.patient_code || ''}</div>
            <div><strong>Patient Name:</strong> ${prescription.first_name || ''} ${prescription.last_name || ''}</div>
            <div><strong>Phone:</strong> ${prescription.phone || ''}</div>
          </div>
          <table>
            <thead><tr><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Duration</th><th>Instructions</th></tr></thead>
            <tbody>${itemsRows || '<tr><td colspan="5">No items</td></tr>'}</tbody>
          </table>
          <div class="meta"><strong>Notes:</strong> ${prescription.notes || ''}</div>
          </div>
        </div>
        ${renderClinicFooter()}
      </body>
    </html>
  `;
}

async function printOrSavePdf(html, options) {
  const win = new BrowserWindow({ show: false });
  const tempHtmlPath = path.join(
    app.getPath('temp'),
    `project-den-pdf-${Date.now()}-${Math.random().toString(16).slice(2)}.html`
  );

  const cleanupTempFile = () => {
    try {
      if (fs.existsSync(tempHtmlPath)) {
        fs.unlinkSync(tempHtmlPath);
      }
    } catch (_err) {
      // ignore temp cleanup errors
    }
  };

  try {
    fs.writeFileSync(tempHtmlPath, html, 'utf8');
    await win.loadFile(tempHtmlPath);

    if (options.mode === 'print') {
      const printResult = await new Promise((resolve) => {
        win.webContents.print({ silent: false }, (success, failureReason) => {
          if (!success) {
            resolve({ ok: false, error: failureReason || 'Print failed' });
            return;
          }
          resolve({ ok: true });
        });
      });
      return printResult;
    }

    const { filePath } = await dialog.showSaveDialog({
      title: options.title,
      defaultPath: options.defaultPath,
      filters: [{ name: 'PDF', extensions: ['pdf'] }]
    });
    if (!filePath) {
      return { ok: false, error: 'Save cancelled' };
    }

    const pdfData = await win.webContents.printToPDF({});
    fs.writeFileSync(filePath, pdfData);
    return { ok: true, filePath };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    if (!win.isDestroyed()) {
      win.close();
    }
    cleanupTempFile();
  }
}

ipcMain.handle('invoices:print', async (_event, invoiceId) => {
  const invoice = await getInvoiceById(invoiceId);
  if (!invoice) return { ok: false, error: 'Invoice not found' };
  const items = await listInvoiceItemsByInvoiceId(invoiceId);
  const payments = await listPaymentsByInvoiceId(invoiceId);
  const clinic = await getClinicSettings();
  const html = renderInvoiceHtml(invoice, items, payments, clinic);
  return printOrSavePdf(html, { mode: 'print', title: 'Print Invoice' });
});

ipcMain.handle('invoices:pdf', async (_event, invoiceId) => {
  const invoice = await getInvoiceById(invoiceId);
  if (!invoice) return { ok: false, error: 'Invoice not found' };
  const items = await listInvoiceItemsByInvoiceId(invoiceId);
  const payments = await listPaymentsByInvoiceId(invoiceId);
  const clinic = await getClinicSettings();
  const html = renderInvoiceHtml(invoice, items, payments, clinic);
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
  const clinic = await getClinicSettings();
  const html = renderPrescriptionHtml(prescription, items, clinic);
  return printOrSavePdf(html, { mode: 'print', title: 'Print Prescription' });
});

ipcMain.handle('prescriptions:pdf', async (_event, prescriptionId) => {
  const prescription = await getPrescriptionById(prescriptionId);
  if (!prescription) return { ok: false, error: 'Prescription not found' };
  const items = await listPrescriptionItemsByPrescriptionId(prescriptionId);
  const clinic = await getClinicSettings();
  const html = renderPrescriptionHtml(prescription, items, clinic);
  return printOrSavePdf(html, {
    mode: 'pdf',
    title: 'Save Prescription PDF',
    defaultPath: `Prescription_${prescription.patient_code}_${prescription.prescribed_date}.pdf`
  });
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

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function composeMedicalHistory(source) {
  const parts = [
    source.systematic_illness,
    source.drug_history,
    source.pregnancy_lactation,
    source.family_history,
    source.habits,
    source.medical_history_others
  ].map((item) => String(item || '').trim()).filter(Boolean);
  return parts.join(' | ');
}

function buildSummaryFromVisit(visit, treatments) {
  const mappedTreatments = (treatments || []).map((row) => ({
    date: row.visit_date || visit.visit_date || '',
    procedure: row.procedure_name || '',
    tooth: row.tooth || '',
    notes: row.notes || '',
    cost: row.cost || ''
  }));

  return {
    summary_type: 'visit',
    patient_name: `${visit.first_name || ''} ${visit.last_name || ''}`.trim(),
    age: calculateAge(visit.date_of_birth),
    sex: visit.gender || '',
    address: visit.address || '',
    case_record_no: visit.case_id || '',
    notes: visit.notes || '',
    doctor_name: visit.doctor_first_name && visit.doctor_last_name
      ? `Dr. ${visit.doctor_first_name} ${visit.doctor_last_name}`.trim()
      : '',
    chief_complaint: visit.chief_complaint || '',
    medical_history: composeMedicalHistory(visit),
    intra_oral_examination: visit.notes || '',
    diagnosis: visit.diagnosis || '',
    treatment_plan: visit.treatment_plan || '',
    visit_date: visit.visit_date || '',
    patient_code: visit.patient_code || '',
    treatments: mappedTreatments
  };
}

function buildSummaryFromCase(visits, treatments) {
  if (!visits || visits.length === 0) {
    return {
      summary_type: 'case',
      patient_name: '',
      age: '',
      sex: '',
      address: '',
      case_record_no: '',
      notes: '',
      doctor_name: '',
      chief_complaint: '',
      medical_history: '',
      intra_oral_examination: '',
      diagnosis: '',
      treatment_plan: '',
      visit_date: '',
      patient_code: '',
      treatments: []
    };
  }

  const latestVisit = visits[visits.length - 1];
  const mappedTreatments = (treatments || []).map((row) => ({
    date: row.visit_date || '',
    procedure: row.procedure_name || '',
    tooth: row.tooth || '',
    notes: row.notes || '',
    cost: row.cost || ''
  }));

  return {
    summary_type: 'case',
    patient_name: `${latestVisit.first_name || ''} ${latestVisit.last_name || ''}`.trim(),
    age: calculateAge(latestVisit.date_of_birth),
    sex: latestVisit.gender || '',
    address: latestVisit.address || '',
    case_record_no: latestVisit.case_id || '',
    notes: latestVisit.notes || '',
    doctor_name: latestVisit.doctor_first_name && latestVisit.doctor_last_name
      ? `Dr. ${latestVisit.doctor_first_name} ${latestVisit.doctor_last_name}`.trim()
      : '',
    chief_complaint: latestVisit.chief_complaint || '',
    medical_history: composeMedicalHistory(latestVisit),
    intra_oral_examination: latestVisit.notes || '',
    diagnosis: latestVisit.diagnosis || '',
    treatment_plan: latestVisit.treatment_plan || '',
    visit_date: latestVisit.visit_date || '',
    patient_code: latestVisit.patient_code || '',
    treatments: mappedTreatments
  };
}

function normalizeSummaryPayload(payload) {
  const source = payload || {};
  const treatments = Array.isArray(source.treatments) ? source.treatments : [];
  return {
    summary_type: source.summary_type === 'case' ? 'case' : 'visit',
    patient_name: String(source.patient_name || '').trim(),
    age: String(source.age || '').trim(),
    sex: String(source.sex || '').trim(),
    address: String(source.address || '').trim(),
    case_record_no: String(source.case_record_no || '').trim(),
    notes: String(source.notes || '').trim(),
    doctor_name: String(source.doctor_name || '').trim(),
    chief_complaint: String(source.chief_complaint || '').trim(),
    medical_history: String(source.medical_history || '').trim(),
    intra_oral_examination: String(source.intra_oral_examination || '').trim(),
    diagnosis: String(source.diagnosis || '').trim(),
    treatment_plan: String(source.treatment_plan || '').trim(),
    visit_date: String(source.visit_date || '').trim(),
    patient_code: String(source.patient_code || '').trim(),
    treatments: treatments.map((row) => ({
      date: String(row.date || '').trim(),
      procedure: String(row.procedure || '').trim(),
      tooth: String(row.tooth || '').trim(),
      notes: String(row.notes || '').trim(),
      cost: String(row.cost || '').trim()
    }))
  };
}

function renderSummaryHtml(summary, clinic) {
  const logoPath = path.join(__dirname, '..', 'assets', 'LOGO.jpeg');
  const logoSrc = fs.existsSync(logoPath)
    ? `data:image/jpeg;base64,${fs.readFileSync(logoPath).toString('base64')}`
    : '';

  const safeSummary = normalizeSummaryPayload(summary);
  const treatmentLines = safeSummary.treatments.map((row) => {
    const pieces = [row.procedure, row.tooth, row.notes]
      .map((p) => String(p || '').trim())
      .filter(Boolean)
      .join(' ');
    return `
      <div class="line treatment-line">
        <span class="date-col">${escapeHtml(row.date)}</span>
        <span>${escapeHtml(pieces)}</span>
      </div>
    `;
  }).join('');

  const totalCost = safeSummary.treatments.reduce((sum, row) => sum + (parseFloat(row.cost) || 0), 0);

  return `
    <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; }
          .pdf-body-wrap { position: relative; min-height: 740px; }
          .pdf-content { position: relative; z-index: 2; }
          .pdf-watermark { position: absolute; top: 52%; left: 50%; transform: translate(-50%, -50%); z-index: 1; pointer-events: none; }
          .pdf-watermark img { width: 320px; height: auto; opacity: 0.08; }
          .pdf-header-wrap { margin-bottom: 8px; }
          .brand img { height: 72px; width: auto; }
          .clinic-contact-row { display: flex; gap: 28px; align-items: center; font-size: 12px; color: #333; margin: 10px 0 8px; }
          .clinic-contact-item { white-space: nowrap; }
          .pdf-divider { border-top: 2px solid #21466b; margin: 8px 0 12px; }
          .pdf-footer-divider { border-top: 2px solid #21466b; margin: 16px 0 10px; }
          .pdf-footer { font-size: 14px; text-align: center; color: #444; }
          .summary-title { text-align: center; font-size: 18px; margin: 8px 0 16px; }
          .top-row { display: flex; justify-content: space-between; gap: 14px; margin-bottom: 6px; }
          .line { margin: 10px 0; font-size: 14px; line-height: 1.35; }
          .spacer { height: 22px; }
          .label { font-weight: 400; }
          .treatment-line { display: flex; gap: 14px; margin-left: 105px; }
          .date-col { width: 100px; display: inline-block; }
          .total { margin-top: 16px; font-size: 14px; }
          .notes-text { white-space: pre-line; }
        </style>
      </head>
      <body>
        ${renderClinicHeader(clinic, logoSrc)}
        <div class="pdf-body-wrap">
          ${renderWatermark(logoSrc)}
          <div class="pdf-content">
            <div class="summary-title">TREATMENT SUMMARY</div>
            <div class="top-row">
              <span><span class="label">Patient name;</span> ${escapeHtml(safeSummary.patient_name)}</span>
              <span><span class="label">Case Record No.</span> ${escapeHtml(safeSummary.case_record_no || 'N/A')}</span>
            </div>
            <div class="line"><span class="label">Age;</span> ${escapeHtml(safeSummary.age)}</div>
            <div class="line"><span class="label">Sex;</span> ${escapeHtml(safeSummary.sex)}</div>
            <div class="line"><span class="label">Address;</span> ${escapeHtml(safeSummary.address)}</div>

            <div class="spacer"></div>

            <div class="line"><span class="label">Patient Chief Complaint :</span> ${escapeHtml(safeSummary.chief_complaint)}</div>
            <div class="line"><span class="label">Medical History:</span> ${escapeHtml(safeSummary.medical_history)}</div>
            <div class="line"><span class="label">Intra Oral Examination;</span> ${escapeHtml(safeSummary.intra_oral_examination)}</div>
            <div class="line"><span class="label">Diagnosis :</span> ${escapeHtml(safeSummary.diagnosis)}</div>
            <div class="line"><span class="label">Treatment Plan:</span> ${escapeHtml(safeSummary.treatment_plan)}</div>
            <div class="line"><span class="label">Treatment Done:</span></div>
            ${treatmentLines || '<div class="line">No treatment rows</div>'}
            <div class="total">Total Treatment charged: ${totalCost ? totalCost.toFixed(2) : '0'}/-</div>
            <div class="line notes-text"><span class="label">Notes:</span> ${escapeHtml(safeSummary.notes)}</div>
            <div class="line"><span class="label">Treatment done by;</span> ${escapeHtml(safeSummary.doctor_name)}</div>
          </div>
        </div>
        ${renderClinicFooter()}
      </body>
    </html>
  `;
}

function renderCaseSummaryHtml(visits, treatments, clinic) {
  return renderSummaryHtml(buildSummaryFromCase(visits, treatments), clinic);
}

function renderVisitSummaryHtml(visit, treatments, clinic) {
  return renderSummaryHtml(buildSummaryFromVisit(visit, treatments), clinic);
}

ipcMain.handle('summary:preview', async (_event, visitId, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'visits');
    const visit = await getVisitDetailsForSummary(visitId);
    if (!visit) return { ok: false, error: 'Visit not found' };
    const treatments = await getTreatmentsByVisitId(visitId);
    return { ok: true, data: buildSummaryFromVisit(visit, treatments) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('summary:preview-by-case', async (_event, caseId, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'visits');
    const visits = await getVisitsByCaseId(caseId);
    if (!visits || visits.length === 0) return { ok: false, error: 'No visits found for this case' };
    const treatments = await getTreatmentsByCaseId(caseId);
    return { ok: true, data: buildSummaryFromCase(visits, treatments) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('summary:pdf-custom', async (_event, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'visits');
    const clinic = await getClinicSettings();
    const summaryData = normalizeSummaryPayload(payload);
    const html = renderSummaryHtml(summaryData, clinic);
    const dateToken = summaryData.visit_date || new Date().toISOString().split('T')[0];
    const caseToken = summaryData.case_record_no || 'summary';
    const patientToken = summaryData.patient_code || summaryData.patient_name.replace(/\s+/g, '_') || 'patient';
    return printOrSavePdf(html, {
      mode: 'pdf',
      title: 'Save Summary PDF',
      defaultPath: `Summary_${patientToken}_${caseToken}_${dateToken}.pdf`
    });
  } catch (err) {
    dialog.showErrorBox('Generate Summary Failed', err.message);
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('summary:pdf', async (_event, visitId, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'visits');
    
    const visit = await getVisitDetailsForSummary(visitId);
    if (!visit) return { ok: false, error: 'Visit not found' };
    
    const treatments = await getTreatmentsByVisitId(visitId);
    const clinic = await getClinicSettings();
    const html = renderVisitSummaryHtml(visit, treatments, clinic);
    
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

ipcMain.handle('summary:pdf-by-case', async (_event, caseId, payload) => {
  try {
    ensurePrivilege(payload && payload.actor, 'visits');
    
    const visits = await getVisitsByCaseId(caseId);
    if (!visits || visits.length === 0) return { ok: false, error: 'No visits found for this case' };
    
    const treatments = await getTreatmentsByCaseId(caseId);
    const clinic = await getClinicSettings();
    const html = renderCaseSummaryHtml(visits, treatments, clinic);
    
    const firstVisit = visits[0];
    return printOrSavePdf(html, {
      mode: 'pdf',
      title: 'Save Case Summary PDF',
      defaultPath: `CaseSummary_${firstVisit.patient_code}_${caseId}.pdf`
    });
  } catch (err) {
    dialog.showErrorBox('Generate Case Summary Failed', err.message);
    return { ok: false, error: err.message };
  }
});
