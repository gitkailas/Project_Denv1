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

const exeFile = fs
  .readdirSync(distDir)
  .find((file) => file.toLowerCase().endsWith('.exe'));

if (!exeFile) {
  console.error('No .exe file found in dist.');
  process.exit(1);
}

if (!fs.existsSync(releaseNotes)) {
  console.error('RELEASE_NOTES.md not found.');
  process.exit(1);
}

const baseName = path.parse(exeFile).name;
const zipName = `${baseName}-release.zip`;
const zipPath = path.join(distDir, zipName);

const output = fs.createWriteStream(zipPath);
const archive = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => {
  console.log(`Created ${zipName} (${archive.pointer()} bytes)`);
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);
archive.file(path.join(distDir, exeFile), { name: exeFile });
archive.file(releaseNotes, { name: 'RELEASE_NOTES.md' });
archive.finalize();
