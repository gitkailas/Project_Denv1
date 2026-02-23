const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputPath = path.join(__dirname, '..', 'app', 'assets', 'HEADER_LOGO.png');
const outputPath = path.join(__dirname, '..', 'app', 'assets', 'HEADER_LOGO.png');

console.log('Processing logo to remove black background...');

sharp(inputPath)
  .removeAlpha() // Remove any existing alpha channel
  .ensureAlpha() // Add alpha channel
  .raw()
  .toBuffer({ resolveWithObject: true })
  .then(({ data, info }) => {
    // Process each pixel
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // If pixel is close to black (threshold for dark backgrounds)
      // Make it transparent
      if (r < 30 && g < 30 && b < 30) {
        data[i + 3] = 0; // Set alpha to 0 (transparent)
      }
    }
    
    // Create new image with transparent background
    return sharp(data, {
      raw: {
        width: info.width,
        height: info.height,
        channels: 4
      }
    })
    .png()
    .toFile(outputPath);
  })
  .then(() => {
    console.log('✓ Logo background removed successfully!');
    console.log('✓ Saved to:', outputPath);
  })
  .catch(err => {
    console.error('Error processing image:', err);
    process.exit(1);
  });
