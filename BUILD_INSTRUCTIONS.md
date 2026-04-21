# Production Build Instructions

This guide explains how to create executable builds for Windows and macOS.

## Quick Start

### For Windows
```bash
npm run build:win
```

### For macOS
```bash
npm run build:mac
```

### For Both (All Platforms)
```bash
npm run build:all
```

## Detailed Build Guide

### Prerequisites
- Node.js 16+ installed
- All dependencies installed: `npm install`
- macOS only: Xcode Command Line Tools (for building on Mac)

### Build Output Directory
All builds are created in the `dist/` folder after running build commands.

---

## Windows Build

### Build Command
```bash
npm run build:win
```

### Output Files
The Windows build creates:
- **Installer (.exe)**: `Dental Hospital PMS Setup 0.1.0.exe` - NSIS installer, recommended for end users
- **Portable (.exe)**: `Dental Hospital PMS 0.1.0.exe` - Standalone executable, no installation needed

### Features
- One-click installation option available
- Ability to change installation directory
- Desktop and Start Menu shortcuts created
- Uninstaller included

### Release Package
To create a release zip:
```bash
npm run release:win
```

Creates: `Dental Hospital PMS Setup-windows-release.zip`

---

## macOS Build

### Build Command
```bash
npm run build:mac
```

### Output Files
The macOS build creates:
- **DMG (Disk Image)**: `Dental Hospital PMS-0.1.0.dmg` - Recommended for distribution
- **ZIP Archive**: `Dental Hospital PMS-0.1.0.zip` - Portable, uncompressed version

### Features
- DMG includes drag-and-drop installation to Applications folder
- Code signature skipped for development/testing (set `sign: false` in build config)
- Categorized as Medical app in macOS app store

### Release Package
To create a release zip:
```bash
npm run release:mac
```

Creates: `Dental Hospital PMS-mac-release.zip`

---

## Cross-Platform Build (All at Once)

### Command
```bash
npm run build:all
```

This builds for both Windows and macOS simultaneously.

### Output Files
- Windows: NSIS installer + Portable executable
- macOS: DMG + ZIP archive
- Release zips for each platform are created

### Release All Platforms
```bash
npm run release:all
```

Creates release packages for all built files.

---

## Distribution & Installation

### For End Users - Windows
1. Download the `.exe` installer
2. Run the installer and follow the setup wizard
3. Or run the portable `.exe` directly (no installation needed)

### For End Users - macOS
1. Download the `.dmg` file
2. Open the DMG file
3. Drag "Dental Hospital PMS" to the Applications folder
4. Run from Applications folder

---

## File Structure in Distribution

When end users install or unzip, they get:
```
Dental Hospital PMS/
  ├── app/
  │   ├── src/
  │   ├── data/
  │   └── assets/
  ├── node_modules/
  ├── package.json
  └── [executable for platform]
```

---

## Troubleshooting

### Windows Build Issues

**Error: "electron-builder not found"**
```bash
npm install
```

**Error: ".dll not found"**
- Install Visual C++ Redistributable on target Windows machine
- Electron includes most required libraries

### macOS Build Issues

**Error: Xcode command line tools missing**
```bash
xcode-select --install
```

**Error: "Cannot find module 'sqlite3'"**
```bash
# Clean rebuild of native modules for macOS
rm -rf node_modules
npm install
npm run build:mac
```

---

## Advanced Configuration

### Code Signing (macOS)
For production releases with code signing:

Edit `package.json` build.mac section:
```json
"mac": {
  "target": ["dmg", "zip"],
  "category": "public.app-category.medical",
  "certificateFile": "path/to/yourdev.p12",
  "certificatePassword": "your-password"
}
```

### Windows Installer Customization
Edit `package.json` nsis section:
```json
"nsis": {
  "oneClick": false,
  "allowToChangeInstallationDirectory": true,
  "createDesktopShortcut": true,
  "createStartMenuShortcut": true
}
```

---

## Version Management

Current version: **0.1.0**

To update version for production release:

Edit `package.json`:
```json
{
  "version": "1.0.0"
}
```

This version will be reflected in:
- Installer names: `Dental Hospital PMS Setup 1.0.0.exe`
- DMG names: `Dental Hospital PMS-1.0.0.dmg`
- Auto-update mechanisms (if enabled)

---

## Docker Build (Optional)

For consistent cross-platform builds in CI/CD, use Docker:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build:all
```

---

## Security Notes

1. **Master Account**: Hardcoded credentials are `master/master123`
   - For production, consider environment variables or secure credential storage
   
2. **Database**: SQLite database file is stored at `app/data/dental.db`
   - Ensure proper file permissions and backup strategies
   
3. **Backups**: Created in `app/data/backups/` folder
   - Ensure backup location has adequate storage

---

## Support

For build issues or questions, check:
- `app/debug.log` - Application debug logs
- `package.json` - Build configuration
- [Electron Builder Docs](https://www.electron.build/)

