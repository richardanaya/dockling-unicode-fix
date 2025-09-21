#!/usr/bin/env node
const fs = require('fs');

if (process.argv.length < 3) {
  console.error('Usage: fixuni <input.md> [output.md]');
  process.exit(1);
}

const inputFile = process.argv[2];
const outputFile = process.argv[3] || 'fixed_' + inputFile;

// Mapping of common problematic glyphs (from legacy fonts, PUA blocks, ligatures, etc.)
const charMap = {
  "": "a", "": "b", "": "c", "": "d", "": "e",
  "": "f", "": "g", "": "h", "": "i", "": "j",
  "": "k", "": "l", "": "m", "": "n", "": "o",
  "": "p", "": "q", "": "r", "": "s", "": "t",
  "": "u", "": "v", "": "w", "": "x", "": "y",
  "": "z",
  " ": "0",
  " ": "1",
  " ": "2",
  " ": "3",
  " ": "3",
  " ": "4",
  " ": "5",
  " ": "6",
  " ": "7",
  " ": "8",
  " ": "9",
};

function normalizeWeirdChars(text) {
  return text
    .split('')
    .map(ch => charMap[ch] || ch)
    .join('');
}

fs.readFile(inputFile, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err.message);
    process.exit(1);
  }

  // Fix escaped /uniXXXX sequences
  let fixed = data.replace(/\/uni([0-9A-Fa-f]{4})/g, (_, hex) =>
    String.fromCharCode(parseInt(hex, 16))
  );

  // Normalize mapped chars
  fixed = normalizeWeirdChars(fixed);

  // Apply standard Unicode normalization
  fixed = fixed.normalize('NFKC');

  fs.writeFile(outputFile, fixed, 'utf8', err => {
    if (err) {
      console.error('Error writing file:', err.message);
      process.exit(1);
    }
    console.log(`Fixed file saved to ${outputFile}`);
  });
});
