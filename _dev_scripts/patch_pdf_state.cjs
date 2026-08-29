const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(
  'const [pdfProgress, setPdfProgress] = useState({ current: 0, total: 0 });',
  'const [pdfProgress, setPdfProgress] = useState({ current: 0, total: 0 });\n  const [printIncludePrices, setPrintIncludePrices] = useState(true);'
);
fs.writeFileSync('src/App.tsx', code);
