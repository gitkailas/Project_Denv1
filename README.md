# Dental Hospital Patient Management (Desktop)

This is a minimal Electron + SQLite desktop app scaffold focused on **patient details**.

## What’s included
- Electron desktop app shell
- SQLite schema for patient details
- Minimal UI to add and list patients

## Run locally
1. Install dependencies:
   - `npm install`
2. Start the app:
   - `npm run dev`

## Windows build (installer)
1. Install dependencies:
   - `npm install`
2. Build Windows installer:
   - `npm run build`
3. Output:
   - Installer is generated in `dist/`

## Windows release zip (installer + release notes)
1. Install dependencies:
   - `npm install`
2. Build release zip:
   - `npm run release:win`
3. Output:
   - `dist/<InstallerName>-release.zip`
   - Includes `.exe` + `RELEASE_NOTES.md`

## Notes
- SQLite DB file is stored at `app/data/dental.db`.
- Schema lives in `app/data/schema.sql`.

## WhatsApp Cloud API (auto-send on appointment create)
1. Create a `.env` file in the project root with:
   - `WHATSAPP_TOKEN=...`
   - `WHATSAPP_PHONE_NUMBER_ID=...`
   - `WHATSAPP_TEMPLATE_APPOINTMENT_CONFIRMED=appointment_confirmed`
   - `WHATSAPP_TEMPLATE_APPOINTMENT_REMINDER=appointment_reminder`
   - `WHATSAPP_TEMPLATE_FEEDBACK_Q1=feedback_q1`
   - `WHATSAPP_TEMPLATE_FEEDBACK_Q2=feedback_q2`
   - `WHATSAPP_TEMPLATE_FEEDBACK_Q3=feedback_q3`
   - `WHATSAPP_TEMPLATE_LANG=en_US`
2. Patient phone numbers should include country code (e.g., `9198xxxxxx`).
3. On appointment creation, a WhatsApp template message is sent automatically.

## Next additions (suggested)
- Visit history, treatments, billing, appointments
- Search, filters, export, user roles
