const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./app/data/dental.db');

db.all("SELECT * FROM doctors", [], (err, rows) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log('Number of doctors:', rows.length);
    if (rows.length > 0) {
      console.log('Doctors:');
      rows.forEach(row => console.log(row));
    }
  }
  db.close();
});