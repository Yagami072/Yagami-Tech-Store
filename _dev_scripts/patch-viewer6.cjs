let fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');

if (!code.includes('useMemo')) {
  code = code.replace(/import \{ useState, useEffect, useRef \} from 'react';/, "import { useState, useEffect, useRef, useMemo } from 'react';");
}

code = code.replace(/<Document\n\s*file=\{pdfData\}/, `
            <Document
              file={useMemo(() => ({ url: pdfData }), [pdfData])}
`);

fs.writeFileSync('src/components/NativePdfViewer.tsx', code);
