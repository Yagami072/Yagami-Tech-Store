let fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');

code = code.replace(/<Document\n\s*file=\{useMemo\([\s\S]*?\)\}/, `
            <Document
              file={useMemo(() => pdfData, [
                typeof pdfData === 'object' && pdfData !== null ? (pdfData as any).url : pdfData,
                typeof pdfData === 'object' && pdfData !== null ? (pdfData as any).length : undefined
              ])}
`);

fs.writeFileSync('src/components/NativePdfViewer.tsx', code);
