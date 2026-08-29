let fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');
code = code.replace(/setPdfData\(\{ url: proxyUrl, length: parseInt\(match\[1\], 10\) \}\);/g, 'setPdfData(proxyUrl);');
code = code.replace(/setPdfData\(\{ url: proxyUrl, length: parseInt\(len, 10\) \}\);/g, 'setPdfData(proxyUrl);');
fs.writeFileSync('src/components/NativePdfViewer.tsx', code);
