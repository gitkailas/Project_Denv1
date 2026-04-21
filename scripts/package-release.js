const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const releaseNotes = path.join(projectRoot, 'RELEASE_NOTES.md');

if (!fs.existsSync(distDir)) {
  console.error('dist folder not found. Run the build first.');
  process.exit(1);
}

if (!fs.existsSync(releaseNotes)) {
  console.error('RELEASE_NOTES.md not found.');
  process.exit(1);
}

// Find all built files (executables, installers, dmg, etc)
const distFiles = fs.readdirSync(distDir);
const buildableFiles = distFiles.filter((file) => {
  const lower = file.toLowerCase();
  return (
    lower.endsWith('.exe') ||
    lower.endsWith('.msi') ||
    lower.endsWith('.dmg') ||
    lower.endsWith('.zip') ||
    lower.endsWith('.AppImage')
  );
});

if (buildableFiles.length === 0) {
  console.error('No executable/installer files found in dist.');
  process.exit(1);
}

// Create release packages for each built file
buildableFiles.forEach((buildFile) => {
  const baseName = path.parse(buildFile).name;
  const platform = getPlatformFromFile(buildFile);
  const zipName = `${baseName}-${platform}-release.zip`;
  const zipPath = path.join(distDir, zipName);

  const output = fs.createWriteStream(zipPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  output.on('close', () => {
    console.log(
      `✓ Created ${zipName} (${(archive.pointer() / 1024 / 1024).toFixed(2)} MB)`
    );
  });

  archive.on('error', (err) => {
    throw err;
  });

  archive.pipe(output);
  archive.file(path.join(distDir, buildFile), { name: buildFile });
  archive.file(releaseNotes, { name: 'RELEASE_NOTES.md' });
  archive.finalize();
});

function getPlatformFromFile(filename) {
  const lower = filename.toLowerCase();
  if (lower.includes('setup') || lower.endsWith('.exe') || lower.endsWith('.msi')) {
    return 'windows';
  } else if (lower.endsWith('.dmg') || lower.includes('mac')) {
    return 'mac';
  } else if (lower.endsWith('.appimage')) {
    return 'linux';
  }
  return 'unknown';
}

console.log('\n📦 Release packages created in dist/ folder\n');
