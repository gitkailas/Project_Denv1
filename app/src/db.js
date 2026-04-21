const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const crypto = require('crypto');

const bundledDataDir = path.join(__dirname, '..', 'data');
const legacyBundledDbPath = path.join(bundledDataDir, 'dental.db');
const schemaPath = path.join(bundledDataDir, 'schema.sql');

function resolveRuntimeDataDir() {
  if (process.env.DENTAL_PMS_DATA_DIR) {
    return path.resolve(process.env.DENTAL_PMS_DATA_DIR);
  }

  try {
    const { app } = require('electron');
    if (app && typeof app.getPath === 'function') {
      return path.join(app.getPath('userData'), 'data');
    }
  } catch (_err) {
  }

  return bundledDataDir;
}

const dataDir = resolveRuntimeDataDir();
const dbPath = path.join(dataDir, 'dental.db');
const backupsDir = path.join(dataDir, 'backups');

let db;
const MASTER_USERNAME = 'master';
const MASTER_PASSWORD = 'master123';
const MASTER_ROLE = 'super_admin';

function getDb() {
  if (!db) {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    if (!fs.existsSync(dbPath) && fs.existsSync(legacyBundledDbPath)) {
      fs.copyFileSync(legacyBundledDbPath, dbPath);
    }

    db = new sqlite3.Database(dbPath);
  }
  return db;
}

function getBackupDirectory() {
  if (!fs.existsSync(backupsDir)) {
    fs.mkdirSync(backupsDir, { recursive: true });
  }
  return backupsDir;
}

function formatBackupTimestamp() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  const sec = String(now.getSeconds()).padStart(2, '0');
  return `${yyyy}${mm}${dd}-${hh}${min}${sec}`;
}

function closeDatabaseConnection() {
  return new Promise((resolve, reject) => {
    if (!db) return resolve();
    db.close((err) => {
      if (err) return reject(err);
      db = null;
      resolve();
    });
  });
}

function createDatabaseBackup() {
  const database = getDb();
  const backupDirectory = getBackupDirectory();
  const fileName = `backup-${formatBackupTimestamp()}.db`;
  const backupPath = path.join(backupDirectory, fileName);

  return new Promise((resolve, reject) => {
    database.exec('PRAGMA wal_checkpoint(FULL);', (err) => {
      if (err) return reject(err);
      fs.copyFile(dbPath, backupPath, (copyErr) => {
        if (copyErr) return reject(copyErr);
        resolve({ fileName, backupPath });
      });
    });
  });
}

function listDatabaseTables() {
  const database = getDb();
  const sql = `
    SELECT name
    FROM sqlite_master
    WHERE type = 'table' AND name NOT LIKE 'sqlite_%'
    ORDER BY name ASC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve((rows || []).map((row) => row.name));
    });
  });
}

function executeMasterSql(sqlText) {
  const database = getDb();
  const statement = String(sqlText || '').trim();

  if (!statement) {
    return Promise.reject(new Error('SQL statement is required.'));
  }

  const isReadQuery = /^\s*(SELECT|PRAGMA|WITH|EXPLAIN)\b/i.test(statement);

  if (isReadQuery) {
    return new Promise((resolve, reject) => {
      database.all(statement, (err, rows) => {
        if (err) return reject(err);
        resolve({ mode: 'query', rows: rows || [], rowCount: (rows || []).length });
      });
    });
  }

  return new Promise((resolve, reject) => {
    database.run(statement, function onRun(err) {
      if (err) return reject(err);
      resolve({
        mode: 'command',
        changes: this.changes || 0,
        lastInsertRowid: this.lastID || null
      });
    });
  });
}

async function restoreDatabaseFromBackup(sourcePath) {
  const backupDirectory = getBackupDirectory();
  const restoreSourcePath = path.resolve(sourcePath || '');

  if (!restoreSourcePath || !fs.existsSync(restoreSourcePath)) {
    throw new Error('Backup file not found.');
  }

  const preRestoreFileName = `pre-restore-${formatBackupTimestamp()}.db`;
  const preRestorePath = path.join(backupDirectory, preRestoreFileName);

  if (fs.existsSync(dbPath)) {
    fs.copyFileSync(dbPath, preRestorePath);
  }

  await closeDatabaseConnection();
  fs.copyFileSync(restoreSourcePath, dbPath);
  getDb();

  return {
    restoredFrom: restoreSourcePath,
    preRestoreBackupPath: preRestorePath
  };
}

function initDb() {
  const database = getDb();
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  return new Promise((resolve, reject) => {
    database.exec(schemaSql, (err) => {
      if (err) return reject(err);
      ensureVisitColumns(database)
        .then(() => ensureDoctorColumns(database))
        .then(() => ensurePatientMedicalHistoryColumns(database))
        .then(() => ensureClinicSettingsColumns(database))
        .then(() => ensureMasterUser(database))
        .then(() => ensureAdminUser(database))
        .then(() => ensureClinicSettings(database))
        .then(resolve)
        .catch(reject);
    });
  });
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  const [salt, hash] = storedHash.split(':');
  if (!salt || !hash) return false;
  const compare = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(compare, 'hex'));
}

function ensureAdminUser(database) {
  return new Promise((resolve, reject) => {
    const upgradeSql = `UPDATE users SET privileges = ? WHERE role = 'admin' AND (privileges IS NULL OR privileges != ?)`;
    const fullAccessPrivileges = JSON.stringify({ full_access: true });
    database.run(upgradeSql, [fullAccessPrivileges, fullAccessPrivileges], (err) => {
      if (err) return reject(err);
      const sql = `SELECT COUNT(*) AS count FROM users WHERE role = 'admin'`;
      database.get(sql, (err2, row) => {
        if (err2) return reject(err2);
        if (row && row.count > 0) return resolve();
        const adminHash = hashPassword('admin');
        const insertSql = `
          INSERT INTO users (username, password_hash, role, privileges, active)
          VALUES (?, ?, 'admin', ?, 1)
        `;
        const privileges = JSON.stringify({ full_access: true });
        database.run(insertSql, ['admin', adminHash, privileges], (err3) => {
          if (err3) return reject(err3);
          resolve();
        });
      });
    });
  });
}

function ensureMasterUser(database) {
  return new Promise((resolve, reject) => {
    const sql = `SELECT id FROM users WHERE username = ? LIMIT 1`;
    database.get(sql, [MASTER_USERNAME], (err, row) => {
      if (err) return reject(err);
      const masterHash = hashPassword(MASTER_PASSWORD);
      const privileges = JSON.stringify({ full_access: true });

      if (row && row.id) {
        const updateSql = `
          UPDATE users
          SET password_hash = ?, role = ?, privileges = ?, active = 1
          WHERE id = ?
        `;
        database.run(updateSql, [masterHash, MASTER_ROLE, privileges, row.id], (updateErr) => {
          if (updateErr) return reject(updateErr);
          resolve();
        });
        return;
      }

      const insertSql = `
        INSERT INTO users (username, password_hash, role, privileges, active)
        VALUES (?, ?, ?, ?, 1)
      `;
      database.run(insertSql, [MASTER_USERNAME, masterHash, MASTER_ROLE, privileges], (insertErr) => {
        if (insertErr) return reject(insertErr);
        resolve();
      });
    });
  });
}

function isProtectedUserRecord(userRecord) {
  if (!userRecord) return false;
  return userRecord.username === MASTER_USERNAME || userRecord.role === MASTER_ROLE;
}

function ensureClinicSettings(database) {
  const sql = `SELECT id FROM clinic_settings WHERE id = 1`;
  return new Promise((resolve, reject) => {
    database.get(sql, (err, row) => {
      if (err) return reject(err);
      if (row) return resolve();
      const insertSql = `
        INSERT INTO clinic_settings (
          id, clinic_name, clinic_phone, clinic_address,
          clinic_email, clinic_website, clinic_city, clinic_state,
          clinic_pincode, clinic_working_hours, clinic_registration_no
        )
        VALUES (1, 'Dental Hospital', '', '', '', '', '', '', '', '', '')
      `;
      database.run(insertSql, (err2) => {
        if (err2) return reject(err2);
        resolve();
      });
    });
  });
}

function listUsers() {
  const database = getDb();
  const sql = `
    SELECT id, username, role, privileges, active, created_at
    FROM users
    ORDER BY created_at DESC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function createUser(user) {
  if (String(user.username || '').trim().toLowerCase() === MASTER_USERNAME) {
    return Promise.reject(new Error('Reserved username.'));
  }
  if (user.role === MASTER_ROLE) {
    return Promise.reject(new Error('Invalid role.'));
  }
  const database = getDb();
  const sql = `
    INSERT INTO users (username, password_hash, role, privileges, active)
    VALUES (?, ?, ?, ?, ?)
  `;
  const passwordHash = hashPassword(user.password);
  const privileges = user.privileges ? JSON.stringify(user.privileges) : null;
  const values = [
    user.username,
    passwordHash,
    user.role || 'staff',
    privileges,
    user.active ? 1 : 0
  ];
  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID });
    });
  });
}

function updateUser(id, user) {
  const database = getDb();
  return new Promise((resolve, reject) => {
    database.get(`SELECT id, username, role FROM users WHERE id = ? LIMIT 1`, [id], (getErr, existing) => {
      if (getErr) return reject(getErr);
      if (!existing) return resolve({ changes: 0 });
      if (isProtectedUserRecord(existing)) return reject(new Error('This account is protected.'));
      if (user.role === MASTER_ROLE) return reject(new Error('Invalid role.'));

      const sql = `
        UPDATE users
        SET role = ?, privileges = ?, active = ?
        WHERE id = ?
      `;
      const privileges = user.privileges ? JSON.stringify(user.privileges) : null;
      const values = [
        user.role || 'staff',
        privileges,
        user.active ? 1 : 0,
        id
      ];

      database.run(sql, values, function onRun(err) {
        if (err) return reject(err);
        resolve({ changes: this.changes });
      });
    });
  });
}

function resetUserPassword(id, newPassword) {
  const database = getDb();
  return new Promise((resolve, reject) => {
    database.get(`SELECT id, username, role FROM users WHERE id = ? LIMIT 1`, [id], (getErr, existing) => {
      if (getErr) return reject(getErr);
      if (!existing) return resolve({ changes: 0 });
      if (isProtectedUserRecord(existing)) return reject(new Error('This account is protected.'));

      const sql = `
        UPDATE users
        SET password_hash = ?
        WHERE id = ?
      `;
      const hash = hashPassword(newPassword);
      database.run(sql, [hash, id], function onRun(err) {
        if (err) return reject(err);
        resolve({ changes: this.changes });
      });
    });
  });
}

function deleteUser(id) {
  const database = getDb();
  return new Promise((resolve, reject) => {
    database.get(`SELECT id, username, role FROM users WHERE id = ? LIMIT 1`, [id], (getErr, existing) => {
      if (getErr) return reject(getErr);
      if (!existing) return resolve({ changes: 0 });
      if (isProtectedUserRecord(existing)) return reject(new Error('This account is protected.'));

      const sql = `DELETE FROM users WHERE id = ?`;
      database.run(sql, [id], function onRun(err) {
        if (err) return reject(err);
        resolve({ changes: this.changes });
      });
    });
  });
}

function authenticateUser(username, password) {
  const database = getDb();
  const sql = `
    SELECT id, username, password_hash, role, privileges, active
    FROM users
    WHERE username = ?
    LIMIT 1
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [username], (err, row) => {
      if (err) return reject(err);
      if (!row || row.active !== 1) return resolve(null);
      const ok = verifyPassword(password, row.password_hash);
      if (!ok) return resolve(null);
      const user = {
        id: row.id,
        username: row.username,
        role: row.role,
        privileges: row.privileges ? JSON.parse(row.privileges) : null
      };
      resolve(user);
    });
  });
}

function addAuditLog(entry) {
  const database = getDb();
  const sql = `
    INSERT INTO audit_logs (user_id, username, action, details)
    VALUES (?, ?, ?, ?)
  `;
  const values = [
    entry.user_id || null,
    entry.username || null,
    entry.action,
    entry.details || null
  ];
  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID });
    });
  });
}

function listAuditLogs(filters) {
  const database = getDb();
  const sql = `
    SELECT id, user_id, username, action, details, created_at
    FROM audit_logs
    WHERE (date(created_at) >= date(?) OR ? IS NULL)
      AND (date(created_at) <= date(?) OR ? IS NULL)
    ORDER BY created_at DESC
  `;
  const from = filters.date_from || null;
  const to = filters.date_to || null;
  return new Promise((resolve, reject) => {
    database.all(sql, [from, from, to, to], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getClinicSettings() {
  const database = getDb();
  const sql = `SELECT * FROM clinic_settings WHERE id = 1`;
  return new Promise((resolve, reject) => {
    database.get(sql, (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function updateClinicSettings(payload) {
  const database = getDb();
  const sql = `
    UPDATE clinic_settings
    SET clinic_name = ?, clinic_phone = ?, clinic_address = ?,
        clinic_email = ?, clinic_website = ?, clinic_city = ?, clinic_state = ?,
        clinic_pincode = ?, clinic_working_hours = ?, clinic_registration_no = ?
    WHERE id = 1
  `;
  const values = [
    payload.clinic_name,
    payload.clinic_phone || '',
    payload.clinic_address || '',
    payload.clinic_email || '',
    payload.clinic_website || '',
    payload.clinic_city || '',
    payload.clinic_state || '',
    payload.clinic_pincode || '',
    payload.clinic_working_hours || '',
    payload.clinic_registration_no || ''
  ];
  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ changes: this.changes });
    });
  });
}

function ensureClinicSettingsColumns(database) {
  return new Promise((resolve, reject) => {
    database.all(`SELECT name FROM pragma_table_info('clinic_settings')`, (err, rows) => {
      if (err) return reject(err);
      const clinicCols = rows.map((r) => r.name);
      const tasks = [];

      if (!clinicCols.includes('clinic_email')) {
        tasks.push(runSql(database, 'ALTER TABLE clinic_settings ADD COLUMN clinic_email TEXT'));
      }
      if (!clinicCols.includes('clinic_website')) {
        tasks.push(runSql(database, 'ALTER TABLE clinic_settings ADD COLUMN clinic_website TEXT'));
      }
      if (!clinicCols.includes('clinic_city')) {
        tasks.push(runSql(database, 'ALTER TABLE clinic_settings ADD COLUMN clinic_city TEXT'));
      }
      if (!clinicCols.includes('clinic_state')) {
        tasks.push(runSql(database, 'ALTER TABLE clinic_settings ADD COLUMN clinic_state TEXT'));
      }
      if (!clinicCols.includes('clinic_pincode')) {
        tasks.push(runSql(database, 'ALTER TABLE clinic_settings ADD COLUMN clinic_pincode TEXT'));
      }
      if (!clinicCols.includes('clinic_working_hours')) {
        tasks.push(runSql(database, 'ALTER TABLE clinic_settings ADD COLUMN clinic_working_hours TEXT'));
      }
      if (!clinicCols.includes('clinic_registration_no')) {
        tasks.push(runSql(database, 'ALTER TABLE clinic_settings ADD COLUMN clinic_registration_no TEXT'));
      }

      Promise.all(tasks).then(resolve).catch(reject);
    });
  });
}

function ensureDoctorColumns(database) {
  return new Promise((resolve, reject) => {
    const tasks = [];
    database.all(`SELECT name FROM pragma_table_info('visits')`, (err, rows) => {
      if (err) return reject(err);
      const visitCols = rows.map((r) => r.name);
      if (!visitCols.includes('doctor_id')) {
        tasks.push(runSql(database, 'ALTER TABLE visits ADD COLUMN doctor_id INTEGER'));
      }
      database.all(`SELECT name FROM pragma_table_info('appointments')`, (err2, rows2) => {
        if (err2) return reject(err2);
        const apptCols = rows2.map((r) => r.name);
        if (!apptCols.includes('doctor_id')) {
          tasks.push(runSql(database, 'ALTER TABLE appointments ADD COLUMN doctor_id INTEGER'));
        }
        if (!apptCols.includes('token_number')) {
          tasks.push(runSql(database, 'ALTER TABLE appointments ADD COLUMN token_number INTEGER'));
        }
        Promise.all(tasks).then(resolve).catch(reject);
      });
    });
  });
}

function ensureVisitColumns(database) {
  return new Promise((resolve, reject) => {
    database.all(`SELECT name FROM pragma_table_info('visits')`, (err, rows) => {
      if (err) return reject(err);
      const visitCols = rows.map((r) => r.name);
      const tasks = [];
      if (!visitCols.includes('visit_number')) {
        tasks.push(runSql(database, 'ALTER TABLE visits ADD COLUMN visit_number TEXT'));
      }
      if (!visitCols.includes('appointment_id')) {
        tasks.push(runSql(database, 'ALTER TABLE visits ADD COLUMN appointment_id INTEGER'));
      }
      if (!visitCols.includes('token_number')) {
        tasks.push(runSql(database, 'ALTER TABLE visits ADD COLUMN token_number INTEGER'));
      }
      if (!visitCols.includes('is_walk_in')) {
        tasks.push(runSql(database, 'ALTER TABLE visits ADD COLUMN is_walk_in INTEGER DEFAULT 0'));
      }
      if (!visitCols.includes('case_id')) {
        tasks.push(runSql(database, 'ALTER TABLE visits ADD COLUMN case_id TEXT'));
      }
      Promise.all(tasks).then(resolve).catch(reject);
    });
  });
}

function ensurePatientMedicalHistoryColumns(database) {
  return new Promise((resolve, reject) => {
    database.all(`SELECT name FROM pragma_table_info('patients')`, (err, rows) => {
      if (err) return reject(err);
      const patientCols = rows.map((r) => r.name);
      const tasks = [];
      if (!patientCols.includes('systematic_illness')) {
        tasks.push(runSql(database, 'ALTER TABLE patients ADD COLUMN systematic_illness TEXT'));
      }
      if (!patientCols.includes('drug_history')) {
        tasks.push(runSql(database, 'ALTER TABLE patients ADD COLUMN drug_history TEXT'));
      }
      if (!patientCols.includes('pregnancy_lactation')) {
        tasks.push(runSql(database, 'ALTER TABLE patients ADD COLUMN pregnancy_lactation TEXT'));
      }
      if (!patientCols.includes('family_history')) {
        tasks.push(runSql(database, 'ALTER TABLE patients ADD COLUMN family_history TEXT'));
      }
      if (!patientCols.includes('habits')) {
        tasks.push(runSql(database, 'ALTER TABLE patients ADD COLUMN habits TEXT'));
      }
      if (!patientCols.includes('medical_history_others')) {
        tasks.push(runSql(database, 'ALTER TABLE patients ADD COLUMN medical_history_others TEXT'));
      }
      Promise.all(tasks).then(resolve).catch(reject);
    });
  });
}

function runSql(database, sql) {
  return new Promise((resolve, reject) => {
    database.run(sql, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
}

function getNextDoctorCode() {
  const database = getDb();
  const sql = `
    SELECT MAX(CAST(SUBSTR(doctor_code, 4) AS INTEGER)) AS max_code
    FROM doctors
  `;

  return new Promise((resolve, reject) => {
    database.get(sql, (err, row) => {
      if (err) return reject(err);
      const nextNumber = row && row.max_code ? Number(row.max_code) + 1 : 1;
      const padded = String(nextNumber).padStart(4, '0');
      resolve(`DR-${padded}`);
    });
  });
}

async function insertDoctor(doctor) {
  const database = getDb();
  const doctorCode = await getNextDoctorCode();
  const sql = `
    INSERT INTO doctors (
      doctor_code, first_name, last_name, specialization, phone, email, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [
    doctorCode,
    doctor.first_name,
    doctor.last_name,
    doctor.specialization || null,
    doctor.phone || null,
    doctor.email || null,
    doctor.notes || null
  ];
  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, doctor_code: doctorCode });
    });
  });
}

function listDoctors() {
  const database = getDb();
  const sql = `
    SELECT id, doctor_code, first_name, last_name, specialization, phone, email, created_at
    FROM doctors
    ORDER BY created_at DESC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function listDoctorsBasic() {
  const database = getDb();
  const sql = `
    SELECT id, doctor_code, first_name, last_name, specialization
    FROM doctors
    ORDER BY LOWER(first_name), LOWER(last_name)
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getDoctorById(id) {
  const database = getDb();
  const sql = `
    SELECT id, doctor_code, first_name, last_name, specialization
    FROM doctors
    WHERE id = ?
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [id], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function getNextPatientCode() {
  const database = getDb();
  const sql = `
    SELECT MAX(CAST(SUBSTR(patient_code, 4) AS INTEGER)) AS max_code
    FROM patients
  `;

  return new Promise((resolve, reject) => {
    database.get(sql, (err, row) => {
      if (err) return reject(err);
      const nextNumber = row && row.max_code ? Number(row.max_code) + 1 : 1;
      const padded = String(nextNumber).padStart(4, '0');
      resolve(`PT-${padded}`);
    });
  });
}

function checkPhoneExists(phone) {
  if (!phone) return Promise.resolve(false);
  const database = getDb();
  const sql = `SELECT id FROM patients WHERE phone = ?`;
  return new Promise((resolve, reject) => {
    database.get(sql, [phone], (err, row) => {
      if (err) return reject(err);
      resolve(!!row);
    });
  });
}

async function insertPatient(patient) {
  const database = getDb();
  
  if (patient.phone) {
    const phoneExists = await checkPhoneExists(patient.phone);
    if (phoneExists) {
      throw new Error('Phone number already exists');
    }
  }
  
  const patientCode = await getNextPatientCode();

  const sql = `
    INSERT INTO patients (
      patient_code, first_name, last_name, gender, date_of_birth,
      phone, email, address, emergency_contact_name, emergency_contact_phone,
      allergies, systematic_illness, drug_history, pregnancy_lactation,
      family_history, habits, medical_history_others, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    patientCode,
    patient.first_name,
    patient.last_name,
    patient.gender || null,
    patient.date_of_birth || null,
    patient.phone || null,
    patient.email || null,
    patient.address || null,
    patient.emergency_contact_name || null,
    patient.emergency_contact_phone || null,
    patient.allergies || null,
    patient.systematic_illness || null,
    patient.drug_history || null,
    patient.pregnancy_lactation || null,
    patient.family_history || null,
    patient.habits || null,
    patient.medical_history_others || null,
    patient.notes || null
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, patient_code: patientCode });
    });
  });
}

function listPatients() {
  const database = getDb();
  const sql = `
    SELECT id, patient_code, first_name, last_name, gender, date_of_birth,
           phone, email, created_at
    FROM patients
    ORDER BY created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getPatientById(id) {
  const database = getDb();
  const sql = `
    SELECT *
    FROM patients
    WHERE id = ?
  `;

  return new Promise((resolve, reject) => {
    database.get(sql, [id], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function updatePatient(id, patient) {
  const database = getDb();
  const sql = `
    UPDATE patients
    SET first_name = ?, last_name = ?, gender = ?, date_of_birth = ?,
        phone = ?, email = ?, address = ?, emergency_contact_name = ?,
        emergency_contact_phone = ?, allergies = ?, systematic_illness = ?,
        drug_history = ?, pregnancy_lactation = ?, family_history = ?,
        habits = ?, medical_history_others = ?, notes = ?
    WHERE id = ?
  `;

  const values = [
    patient.first_name,
    patient.last_name,
    patient.gender || null,
    patient.date_of_birth || null,
    patient.phone || null,
    patient.email || null,
    patient.address || null,
    patient.emergency_contact_name || null,
    patient.emergency_contact_phone || null,
    patient.allergies || null,
    patient.systematic_illness || null,
    patient.drug_history || null,
    patient.pregnancy_lactation || null,
    patient.family_history || null,
    patient.habits || null,
    patient.medical_history_others || null,
    patient.notes || null,
    id
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ changes: this.changes });
    });
  });
}

function deletePatient(id) {
  const database = getDb();
  const sql = `DELETE FROM patients WHERE id = ?`;
  return new Promise((resolve, reject) => {
    database.run(sql, [id], function onRun(err) {
      if (err) return reject(err);
      resolve({ changes: this.changes });
    });
  });
}

function listPatientsBasic() {
  const database = getDb();
  const sql = `
    SELECT id, patient_code, first_name, last_name
    FROM patients
    ORDER BY LOWER(first_name), LOWER(last_name)
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function findPatientsByPhoneOrName(query) {
  const database = getDb();
  const sql = `
    SELECT id, patient_code, first_name, last_name, gender, date_of_birth, phone
    FROM patients
    WHERE phone = ?
       OR phone LIKE ?
       OR first_name LIKE ?
       OR last_name LIKE ?
       OR (first_name || ' ' || last_name) LIKE ?
       OR patient_code LIKE ?
       OR patient_code = ?
    ORDER BY last_name, first_name
  `;

  const likeValue = `%${query}%`;
  return new Promise((resolve, reject) => {
    database.all(
      sql,
      [query, likeValue, likeValue, likeValue, likeValue, likeValue, query],
      (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
      }
    );
  });
}

function getNextVisitNumber() {
  const database = getDb();
  const sql = `
    SELECT MAX(CAST(SUBSTR(visit_number, 4) AS INTEGER)) AS max_visit
    FROM visits
    WHERE visit_number LIKE 'VN-%'
  `;

  return new Promise((resolve, reject) => {
    database.get(sql, (err, row) => {
      if (err) return reject(err);
      const nextNumber = row && row.max_visit ? Number(row.max_visit) + 1 : 1;
      const padded = String(nextNumber).padStart(4, '0');
      resolve(`VN-${padded}`);
    });
  });
}

function getNextWalkInToken(visitDate) {
  const database = getDb();
  const sql = `
    SELECT MAX(token_number) as max_token
    FROM visits
    WHERE is_walk_in = 1 AND date(visit_date) = date(?)
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [visitDate], (err, row) => {
      if (err) return reject(err);
      const nextToken = row && row.max_token ? row.max_token + 1 : 1;
      resolve(nextToken);
    });
  });
}

async function insertVisit(visit) {
  const database = getDb();
  const visitNumber = await getNextVisitNumber();
  
  let tokenNumber = visit.token_number ? parseInt(visit.token_number) : null;
  if (!tokenNumber && visit.is_walk_in === 1) {
    tokenNumber = await getNextWalkInToken(visit.visit_date);
  }

  const caseId = String(visit.case_id || '').trim();
  if (!caseId) {
    throw new Error('Case number is required');
  }

  const caseOwner = await getCaseOwner(caseId);
  if (caseOwner && Number(caseOwner.patient_id) !== Number(visit.patient_id)) {
    throw new Error('Case number already belongs to another patient');
  }

  const caseClinicalData = await getLatestCaseClinicalData(caseId);
  const chiefComplaint = visit.chief_complaint || (caseClinicalData ? caseClinicalData.chief_complaint : null);
  const diagnosis = visit.diagnosis || (caseClinicalData ? caseClinicalData.diagnosis : null);
  const treatmentPlan = visit.treatment_plan || (caseClinicalData ? caseClinicalData.treatment_plan : null);

  const sql = `
    INSERT INTO visits (
      patient_id, case_id, doctor_id, visit_date, chief_complaint, diagnosis,
      treatment_plan, notes, visit_number, appointment_id, token_number, is_walk_in
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    visit.patient_id,
    caseId,
    visit.doctor_id || null,
    visit.visit_date,
    chiefComplaint || null,
    diagnosis || null,
    treatmentPlan || null,
    visit.notes || null,
    visitNumber,
    visit.appointment_id || null,
    tokenNumber,
    visit.is_walk_in || 0
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, visit_number: visitNumber, token_number: tokenNumber, case_id: caseId });
    });
  });
}

function updateVisit(id, visit) {
  const database = getDb();
  const allowed = ['visit_date', 'chief_complaint', 'diagnosis', 'treatment_plan', 'notes', 'doctor_id'];
  const setClauses = allowed.filter((k) => k in visit).map((k) => `${k} = ?`);
  const values = allowed.filter((k) => k in visit).map((k) => visit[k] ?? null);
  if (setClauses.length === 0) return Promise.resolve({ changes: 0 });
  const sql = `UPDATE visits SET ${setClauses.join(', ')} WHERE id = ?`;
  values.push(id);
  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ changes: this.changes });
    });
  });
}

function deleteVisit(id) {
  const database = getDb();
  return new Promise((resolve, reject) => {
    database.run('DELETE FROM visits WHERE id = ?', [id], function onRun(err) {
      if (err) return reject(err);
      resolve({ changes: this.changes });
    });
  });
}

function generateCaseId() {
  const database = getDb();
  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const prefix = `${year}${month}${day}`;
  const sql = `
    SELECT MAX(CAST(SUBSTR(case_id, 9, 4) AS INTEGER)) AS max_case
    FROM visits
    WHERE case_id LIKE ? AND LENGTH(case_id) = 12
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [`${prefix}%`], (err, row) => {
      if (err) return reject(err);
      const nextNumber = row && row.max_case ? Number(row.max_case) + 1 : 1;
      const padded = String(nextNumber).padStart(4, '0');
      resolve(`${prefix}${padded}`);
    });
  });
}

function getCaseOwner(caseId) {
  const database = getDb();
  const sql = `
    SELECT patient_id
    FROM visits
    WHERE case_id = ?
    ORDER BY created_at ASC
    LIMIT 1
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [caseId], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function getLatestCaseClinicalData(caseId) {
  const database = getDb();
  const sql = `
    SELECT chief_complaint, diagnosis, treatment_plan
    FROM visits
    WHERE case_id = ?
    ORDER BY visit_date DESC, created_at DESC
    LIMIT 1
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [caseId], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function listVisits() {
  const database = getDb();
  const sql = `
    SELECT v.id, v.visit_date, v.chief_complaint, v.diagnosis, v.case_id,
           v.treatment_plan, v.notes, v.created_at, v.visit_number,
           v.token_number, v.is_walk_in, v.appointment_id,
           p.id AS patient_id, p.patient_code, p.first_name, p.last_name,
           d.doctor_code, d.first_name AS doctor_first_name, d.last_name AS doctor_last_name
    FROM visits v
    JOIN patients p ON p.id = v.patient_id
    LEFT JOIN doctors d ON d.id = v.doctor_id
    ORDER BY v.visit_date DESC, v.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function listVisitsBasic() {
  const database = getDb();
  const sql = `
    SELECT v.id, v.patient_id, v.visit_date, v.case_id,
           p.patient_code, p.first_name, p.last_name,
           d.doctor_code, d.first_name AS doctor_first_name, d.last_name AS doctor_last_name
    FROM visits v
    JOIN patients p ON p.id = v.patient_id
    LEFT JOIN doctors d ON d.id = v.doctor_id
    ORDER BY v.visit_date DESC, v.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getVisitsByCaseId(caseId) {
  const database = getDb();
  const sql = `
    SELECT v.id, v.visit_date, v.chief_complaint, v.diagnosis, v.case_id,
           v.treatment_plan, v.notes, v.created_at, v.visit_number,
           v.token_number, v.is_walk_in,
           p.id AS patient_id, p.patient_code, p.first_name, p.last_name, p.phone, p.date_of_birth, p.gender,
           p.address, p.systematic_illness, p.drug_history, p.pregnancy_lactation,
           p.family_history, p.habits, p.medical_history_others,
           d.doctor_code, d.first_name AS doctor_first_name, d.last_name AS doctor_last_name
    FROM visits v
    JOIN patients p ON p.id = v.patient_id
    LEFT JOIN doctors d ON d.id = v.doctor_id
    WHERE v.case_id = ?
    ORDER BY v.visit_date ASC, v.created_at ASC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, [caseId], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getTreatmentsByCaseId(caseId) {
  const database = getDb();
  const sql = `
    SELECT t.id, t.procedure_name, t.tooth, t.cost, t.notes, t.created_at,
           v.visit_date, v.visit_number, v.case_id,
           p.patient_code, p.first_name, p.last_name
    FROM treatments t
    JOIN visits v ON v.id = t.visit_id
    JOIN patients p ON p.id = v.patient_id
    WHERE v.case_id = ?
    ORDER BY v.visit_date ASC, t.id ASC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, [caseId], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getVisitsByPatientId(patientId) {
  const database = getDb();
  const sql = `
    SELECT v.id, v.visit_date, v.case_id,
           p.patient_code, p.first_name, p.last_name,
           d.doctor_code, d.first_name AS doctor_first_name, d.last_name AS doctor_last_name
    FROM visits v
    JOIN patients p ON p.id = v.patient_id
    LEFT JOIN doctors d ON d.id = v.doctor_id
    WHERE v.patient_id = ?
    ORDER BY v.visit_date DESC, v.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, [patientId], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getPatientTodayAppointment(patientId, date) {
  const database = getDb();
  const sql = `
    SELECT a.id, a.token_number, a.doctor_id, a.appointment_time, a.reason,
           d.doctor_code, d.first_name AS doctor_first_name, d.last_name AS doctor_last_name
    FROM appointments a
    LEFT JOIN doctors d ON d.id = a.doctor_id
    WHERE a.patient_id = ?
      AND date(a.appointment_date) = date(?)
      AND (a.status = 'Scheduled' OR a.status IS NULL OR a.status = '')
    ORDER BY a.token_number ASC
    LIMIT 1
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [patientId, date], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

async function insertTreatment(treatment) {
  const database = getDb();

  if (!treatment.visit_id) {
    throw new Error('Visit is required for treatment');
  }

  if (treatment.case_id) {
    const visitCase = await getVisitCaseDetails(treatment.visit_id);
    if (!visitCase) {
      throw new Error('Selected visit not found');
    }
    if (visitCase.case_id && String(visitCase.case_id) !== String(treatment.case_id)) {
      throw new Error('Selected visit does not belong to the selected case');
    }
  }

  const sql = `
    INSERT INTO treatments (
      visit_id, procedure_name, tooth, cost, notes
    ) VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    treatment.visit_id,
    treatment.procedure_name,
    treatment.tooth || null,
    treatment.cost || null,
    treatment.notes || null
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID });
    });
  });
}

async function updateTreatment(id, treatment) {
  const database = getDb();

  if (!treatment.visit_id) {
    throw new Error('Visit is required for treatment');
  }

  if (treatment.case_id) {
    const visitCase = await getVisitCaseDetails(treatment.visit_id);
    if (!visitCase) {
      throw new Error('Selected visit not found');
    }
    if (visitCase.case_id && String(visitCase.case_id) !== String(treatment.case_id)) {
      throw new Error('Selected visit does not belong to the selected case');
    }
  }

  const sql = `
    UPDATE treatments
    SET visit_id = ?, procedure_name = ?, tooth = ?, cost = ?, notes = ?
    WHERE id = ?
  `;
  return new Promise((resolve, reject) => {
    database.run(
      sql,
      [
        treatment.visit_id,
        treatment.procedure_name,
        treatment.tooth || null,
        treatment.cost || null,
        treatment.notes || null,
        id
      ],
      function onRun(err) {
        if (err) return reject(err);
        resolve({ changes: this.changes });
      }
    );
  });
}

function getVisitCaseDetails(visitId) {
  const database = getDb();
  const sql = `SELECT id, case_id, patient_id FROM visits WHERE id = ? LIMIT 1`;
  return new Promise((resolve, reject) => {
    database.get(sql, [visitId], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function listTreatments() {
  const database = getDb();
  const sql = `
    SELECT t.id, t.procedure_name, t.tooth, t.cost, t.notes, t.created_at,
           t.visit_id, v.patient_id, v.case_id, v.visit_date,
           p.patient_code, p.first_name, p.last_name
    FROM treatments t
    JOIN visits v ON v.id = t.visit_id
    JOIN patients p ON p.id = v.patient_id
    ORDER BY t.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getNextTokenNumber(doctorId, appointmentDate) {
  const database = getDb();
  const sql = `
    SELECT MAX(token_number) as max_token
    FROM appointments
    WHERE doctor_id = ? AND date(appointment_date) = date(?)
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [doctorId, appointmentDate], (err, row) => {
      if (err) return reject(err);
      const nextToken = row && row.max_token ? row.max_token + 1 : 1;
      resolve(nextToken);
    });
  });
}

async function insertAppointment(appointment) {
  const database = getDb();
  const sql = `
    INSERT INTO appointments (
      patient_id, doctor_id, appointment_date, appointment_time, token_number,
      reason, status, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  let tokenNumber = null;
  if (appointment.doctor_id && appointment.appointment_date) {
    tokenNumber = await getNextTokenNumber(appointment.doctor_id, appointment.appointment_date);
  }

  const values = [
    appointment.patient_id,
    appointment.doctor_id || null,
    appointment.appointment_date,
    appointment.appointment_time || null,
    tokenNumber,
    appointment.reason || null,
    appointment.status || null,
    appointment.notes || null
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, token_number: tokenNumber });
    });
  });
}

function listAppointments(filters) {
  const database = getDb();
  const filterDate = filters && filters.date ? filters.date : null;
  let sql = `
    SELECT a.id, a.appointment_date, a.appointment_time, a.token_number,
           a.reason, a.status, a.notes, a.created_at,
           p.patient_code, p.first_name, p.last_name, p.phone,
           d.doctor_code, d.first_name AS doctor_first_name, d.last_name AS doctor_last_name
    FROM appointments a
    JOIN patients p ON p.id = a.patient_id
    LEFT JOIN doctors d ON d.id = a.doctor_id
  `;
  const params = [];
  
  if (filterDate) {
    sql += ` WHERE date(a.appointment_date) = date(?)`;
    params.push(filterDate);
  }
  
  sql += ` ORDER BY a.appointment_date ASC, a.appointment_time ASC, a.created_at ASC`;

  return new Promise((resolve, reject) => {
    database.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getPatientContactById(id) {
  const database = getDb();
  const sql = `
    SELECT id, patient_code, first_name, last_name, phone
    FROM patients
    WHERE id = ?
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [id], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function reportPatients(filters) {
  const database = getDb();
  const sql = `
    SELECT id, patient_code, first_name, last_name, gender, date_of_birth,
           phone, email, created_at
    FROM patients
    WHERE (date(created_at) >= date(?) OR ? IS NULL)
      AND (date(created_at) <= date(?) OR ? IS NULL)
      AND (
        ? IS NULL OR ? = '' OR
        phone LIKE ? OR
        first_name LIKE ? OR
        last_name LIKE ? OR
        (first_name || ' ' || last_name) LIKE ?
      )
    ORDER BY created_at DESC
  `;

  const from = filters.date_from || null;
  const to = filters.date_to || null;
  const q = filters.query || '';
  const like = `%${q}%`;

  return new Promise((resolve, reject) => {
    database.all(sql, [from, from, to, to, q, q, like, like, like, like], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function reportAppointments(filters) {
  const database = getDb();
  const sql = `
    SELECT a.id, a.appointment_date, a.appointment_time,
           a.reason, a.status, a.notes, a.created_at,
           p.patient_code, p.first_name, p.last_name,
           d.doctor_code, d.first_name AS doctor_first_name, d.last_name AS doctor_last_name
    FROM appointments a
    JOIN patients p ON p.id = a.patient_id
    LEFT JOIN doctors d ON d.id = a.doctor_id
    WHERE (date(a.appointment_date) >= date(?) OR ? IS NULL)
      AND (date(a.appointment_date) <= date(?) OR ? IS NULL)
      AND (? IS NULL OR ? = '' OR a.status = ?)
    ORDER BY a.appointment_date DESC, a.appointment_time DESC
  `;

  const from = filters.date_from || null;
  const to = filters.date_to || null;
  const status = filters.status || '';

  return new Promise((resolve, reject) => {
    database.all(sql, [from, from, to, to, status, status, status], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function updateAppointmentStatus(id, status) {
  const database = getDb();
  const sql = `
    UPDATE appointments
    SET status = ?
    WHERE id = ?
  `;

  return new Promise((resolve, reject) => {
    database.run(sql, [status || null, id], function onRun(err) {
      if (err) return reject(err);
      resolve({ changes: this.changes });
    });
  });
}

function getInvoiceById(id) {
  const database = getDb();
  const sql = `
    SELECT i.*, p.patient_code, p.first_name, p.last_name, p.phone
    FROM invoices i
    JOIN patients p ON p.id = i.patient_id
    WHERE i.id = ?
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [id], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function listInvoiceItemsByInvoiceId(invoiceId) {
  const database = getDb();
  const sql = `
    SELECT *
    FROM invoice_items
    WHERE invoice_id = ?
    ORDER BY id ASC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, [invoiceId], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function listPaymentsByInvoiceId(invoiceId) {
  const database = getDb();
  const sql = `
    SELECT *
    FROM payments
    WHERE invoice_id = ?
    ORDER BY payment_date DESC, id DESC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, [invoiceId], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function insertInvoice(invoice) {
  const database = getDb();
  const sql = `
    INSERT INTO invoices (
      patient_id, invoice_date, status, subtotal, discount, tax, total, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    invoice.patient_id,
    invoice.invoice_date,
    invoice.status || null,
    invoice.subtotal || null,
    invoice.discount || null,
    invoice.tax || null,
    invoice.total || null,
    invoice.notes || null
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID });
    });
  });
}

function listInvoices() {
  const database = getDb();
  const sql = `
    SELECT i.id, i.invoice_date, i.status, i.subtotal, i.discount,
           i.tax, i.total, i.created_at,
           p.patient_code, p.first_name, p.last_name
    FROM invoices i
    JOIN patients p ON p.id = i.patient_id
    ORDER BY i.invoice_date DESC, i.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function insertInvoiceItem(item) {
  const database = getDb();
  const sql = `
    INSERT INTO invoice_items (
      invoice_id, description, quantity, unit_price, amount
    ) VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    item.invoice_id,
    item.description,
    item.quantity || 1,
    item.unit_price || 0,
    item.amount || 0
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID });
    });
  });
}

function listInvoiceItems() {
  const database = getDb();
  const sql = `
    SELECT ii.id, ii.description, ii.quantity, ii.unit_price, ii.amount,
           i.invoice_date,
           p.patient_code, p.first_name, p.last_name
    FROM invoice_items ii
    JOIN invoices i ON i.id = ii.invoice_id
    JOIN patients p ON p.id = i.patient_id
    ORDER BY ii.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function insertPayment(payment) {
  const database = getDb();
  const sql = `
    INSERT INTO payments (
      invoice_id, payment_date, method, amount, reference, notes
    ) VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    payment.invoice_id,
    payment.payment_date,
    payment.method || null,
    payment.amount || 0,
    payment.reference || null,
    payment.notes || null
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID });
    });
  });
}

function listPayments() {
  const database = getDb();
  const sql = `
    SELECT pay.id, pay.payment_date, pay.method, pay.amount,
           pay.reference, pay.notes, pay.created_at,
           i.invoice_date,
           p.patient_code, p.first_name, p.last_name
    FROM payments pay
    JOIN invoices i ON i.id = pay.invoice_id
    JOIN patients p ON p.id = i.patient_id
    ORDER BY pay.payment_date DESC, pay.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function insertPrescription(prescription) {
  const database = getDb();
  const sql = `
    INSERT INTO prescriptions (
      patient_id, visit_id, prescribed_date, notes
    ) VALUES (?, ?, ?, ?)
  `;

  const values = [
    prescription.patient_id,
    prescription.visit_id || null,
    prescription.prescribed_date,
    prescription.notes || null
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID });
    });
  });
}

function listPrescriptions() {
  const database = getDb();
  const sql = `
    SELECT pr.id, pr.prescribed_date, pr.notes, pr.created_at,
           v.visit_date,
           p.patient_code, p.first_name, p.last_name
    FROM prescriptions pr
    JOIN patients p ON p.id = pr.patient_id
    LEFT JOIN visits v ON v.id = pr.visit_id
    ORDER BY pr.prescribed_date DESC, pr.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getPrescriptionById(id) {
  const database = getDb();
  const sql = `
    SELECT pr.*, p.patient_code, p.first_name, p.last_name, p.phone
    FROM prescriptions pr
    JOIN patients p ON p.id = pr.patient_id
    WHERE pr.id = ?
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [id], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function listPrescriptionItemsByPrescriptionId(prescriptionId) {
  const database = getDb();
  const sql = `
    SELECT *
    FROM prescription_items
    WHERE prescription_id = ?
    ORDER BY id ASC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, [prescriptionId], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function insertPrescriptionItem(item) {
  const database = getDb();
  const sql = `
    INSERT INTO prescription_items (
      prescription_id, medicine_name, dosage, frequency, duration, instructions
    ) VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    item.prescription_id,
    item.medicine_name,
    item.dosage || null,
    item.frequency || null,
    item.duration || null,
    item.instructions || null
  ];

  return new Promise((resolve, reject) => {
    database.run(sql, values, function onRun(err) {
      if (err) return reject(err);
      resolve({ id: this.lastID });
    });
  });
}

function listPrescriptionItems() {
  const database = getDb();
  const sql = `
    SELECT pi.id, pi.medicine_name, pi.dosage, pi.frequency, pi.duration,
           pi.instructions, pr.prescribed_date,
           p.patient_code, p.first_name, p.last_name
    FROM prescription_items pi
    JOIN prescriptions pr ON pr.id = pi.prescription_id
    JOIN patients p ON p.id = pr.patient_id
    ORDER BY pi.created_at DESC
  `;

  return new Promise((resolve, reject) => {
    database.all(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

function getVisitDetailsForSummary(visitId) {
  const database = getDb();
  const sql = `
    SELECT v.id, v.visit_date, v.chief_complaint, v.diagnosis, v.treatment_plan, v.notes, v.case_id,
           p.patient_code, p.first_name, p.last_name, p.gender, p.date_of_birth,
           p.address, p.systematic_illness, p.drug_history, p.pregnancy_lactation,
           p.family_history, p.habits, p.medical_history_others,
           d.first_name AS doctor_first_name, d.last_name AS doctor_last_name
    FROM visits v
    JOIN patients p ON p.id = v.patient_id
    LEFT JOIN doctors d ON d.id = v.doctor_id
    WHERE v.id = ?
  `;
  return new Promise((resolve, reject) => {
    database.get(sql, [visitId], (err, row) => {
      if (err) return reject(err);
      resolve(row || null);
    });
  });
}

function getTreatmentsByVisitId(visitId) {
  const database = getDb();
  const sql = `
    SELECT procedure_name, tooth, cost, notes
    FROM treatments
    WHERE visit_id = ?
    ORDER BY id ASC
  `;
  return new Promise((resolve, reject) => {
    database.all(sql, [visitId], (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

module.exports = {
  initDb,
  insertPatient,
  listPatients,
  listPatientsBasic,
  findPatientsByPhoneOrName,
  insertDoctor,
  listDoctors,
  listDoctorsBasic,
  getDoctorById,
  listUsers,
  createUser,
  updateUser,
  resetUserPassword,
  deleteUser,
  authenticateUser,
  addAuditLog,
  listAuditLogs,
  getClinicSettings,
  updateClinicSettings,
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
};
