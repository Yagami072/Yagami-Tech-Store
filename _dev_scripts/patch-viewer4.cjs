let fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');

code = code.replace(/const len = res\.headers\.get\('content-length'\);\n        if \(len\) \{\n          setPdfData\(\{ url: proxyUrl, length: parseInt\(len, 10\) \}\);\n        \} else \{\n          setPdfData\(proxyUrl\);\n        \}/, `
        const contentRange = res.headers.get('content-range');
        if (contentRange) {
          const match = contentRange.match(/\\/(\\d+)$/);
          if (match && match[1]) {
            setPdfData({ url: proxyUrl, length: parseInt(match[1], 10) });
            return;
          }
        }
        const len = res.headers.get('content-length');
        if (len) {
          setPdfData({ url: proxyUrl, length: parseInt(len, 10) });
        } else {
          setPdfData(proxyUrl);
        }
`);
fs.writeFileSync('src/components/NativePdfViewer.tsx', code);
