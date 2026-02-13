# Release Notes

## v0.1.0 - 2026-02-03

### Added
- Patient management (create and list patient records)
- Visit history (link visits to patients)
- Treatments and procedures (linked to visits)
- Appointments (scheduled visits linked to patients)
- Billing and payments (invoices, invoice items, payments)
- Prescriptions (prescriptions and prescription items)

### Notes
- Local SQLite database stored at `app/data/dental.db`
- Schema defined in `app/data/schema.sql`
- Restart the app after schema changes
