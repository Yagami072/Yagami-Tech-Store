const fs = require('fs');
const lines = fs.readFileSync('src/App.tsx', 'utf-8').split('\n');
const start = lines.findIndex(l => l.includes('{/* Right Column: Product Details */}'));
const end = lines.findIndex((l, i) => i > start && l.includes('{/* Actions Bar */}'));
fs.writeFileSync('modal_right.txt', lines.slice(start, end).join('\n'));
