# 🚀 Production Build Quick Reference

## One-Line Builds

### For macOS (where you are now):
```bash
npm run build:mac
```
Creates: DMG installer + ZIP archive in `dist/`

### For Windows (when on Windows machine):
```bash
npm run build:win
```
Creates: NSIS installer + Portable EXE in `dist/`

### For Both Platforms (requires both OS or CI/CD):
```bash
npm run build:all
```

---

## Using Helper Scripts

### On macOS/Linux:
```bash
./build.sh
```
Interactive menu-driven builder

### On Windows:
```bash
build.bat
```
Interactive menu-driven builder (double-click or CMD)

---

## Build Results

### macOS Outputs (`dist/`):
- `Dental Hospital PMS-0.1.0.dmg` - Drag-and-drop installer (recommended)
- `Dental Hospital PMS-0.1.0.zip` - Standalone package

### Windows Outputs (`dist/`):
- `Dental Hospital PMS Setup 0.1.0.exe` - Full installer with wizard
- `Dental Hospital PMS 0.1.0.exe` - Portable (no installation needed)

---

## Create Release Packages

Wrap built executables with documentation:

```bash
npm run release:mac      # Creates: Dental Hospital PMS-mac-release.zip
npm run release:win      # Creates: Dental Hospital PMS Setup-windows-release.zip
npm run release:all      # Creates: All release zips
```

Each contains:
- Installer/executable
- RELEASE_NOTES.md

---

## Installation Instructions for Users

### macOS Users:
1. Download `.dmg`
2. Open → Drag app to Applications
3. Run from Applications

### Windows Users:
1. Download `.exe` installer
2. Run → Follow wizard
3. Or run portable EXE directly (no setup needed)

---

## What's Inside the Build?

```
Dental Hospital PMS.app (macOS) or Dental Hospital PMS.exe (Windows)
├── Electron Framework
├── Node.js Runtime
├── SQLite3 Database
├── Patient/Visit/Treatment Data
└── All UI Components & Features
```

---

## Pre-Build Checklist

- [ ] All code changes committed to git
- [ ] Version updated in `package.json` if needed
- [ ] `npm install` run successfully
- [ ] No uncommitted changes: `git status`
- [ ] `npm start` runs without errors
- [ ] Master login works (`master/master123`)

---

## Post-Build Steps

1. **Test on target machine** - Install and verify functionality
2. **Test user creation** - Add new staff/admin users
3. **Test data backup** - Use Master → SQL Viewer
4. **Test SQL queries** - Run sample SELECT queries
5. **Create backups** - Use Master → Backup & Recovery
6. **Verify backups** - Test restore functionality

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Command not found: npm" | Install Node.js from nodejs.org |
| "Build failed" | Run `npm install` then try again |
| ".dmg won't open" | Check macOS Gatekeeper: System Preferences → Security |
| "Virus warning on Windows" | This is normal for unsigned apps; see code-signing guide |

---

## File Locations

- Source Code: `app/src/`
- Database: `app/data/dental.db`
- Backups: `app/data/backups/`
- Builds: `dist/`
- Configuration: `package.json`
- Build Guide: `BUILD_INSTRUCTIONS.md`

---

## Version Management

Current version: `0.1.0`

To bump version:
1. Edit `package.json` → `"version": "0.2.0"`
2. Create git tag: `git tag v0.2.0`
3. Build outputs will show new version

---

## For CI/CD Pipeline

Example GitHub Actions build:
```yaml
- uses: actions/setup-node@v3
  with:
    node-version: '18'
- run: npm install
- run: npm run build:all
- uses: actions/upload-artifact@v3
  with:
    path: dist/
```

---

## Next Steps

1. **On macOS NOW:**
   ```bash
   npm run build:mac
   # Get DMG file from dist/
   ```

2. **On Windows (when available):**
   ```bash
   npm run build:win
   # Get EXE file from dist/
   ```

3. **Create releases:**
   ```bash
   npm run release:mac
   npm run release:win
   ```

4. **Share built files** - Upload `dist/*.exe`, `dist/*.dmg`, or release zips to your distribution platform

---

## Support Documents

- 📖 [Full Build Instructions](BUILD_INSTRUCTIONS.md)
- 📝 [Release Notes](RELEASE_NOTES.md)
- 💾 [Database Schema](app/data/schema.sql)

---

**Ready to ship! 🎉**
