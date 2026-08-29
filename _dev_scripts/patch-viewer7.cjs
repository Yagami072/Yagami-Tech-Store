let fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');

// First, restore pdfData to be an object state instead of string
code = code.replace(/const \[pdfData, setPdfData\] = useState<string \| null>\(null\);/, "const [pdfData, setPdfData] = useState<{url: string, length?: number} | string | null>(null);");

code = code.replace(/if \(!catalog\.downloadUrl\) \{[\s\S]*?setPdfData\(proxyUrl\);\n/g, `
    const loadPdfBlob = async () => {
      try {
        if (!catalog.downloadUrl) {
          setError("URL de descarga no disponible");
          setLoading(false);
          return;
        }
        const b64 = btoa(catalog.downloadUrl);
        const proxyUrl = \`/api/proxy-pdf?q=\${b64}\`;
        
        const res = await fetch(proxyUrl, { method: 'HEAD' });
        const len = res.headers.get('content-length');
        if (len) {
          setPdfData({ url: proxyUrl, length: parseInt(len, 10) });
        } else {
          setPdfData({ url: proxyUrl });
        }
      } catch (e) {
        console.error(e);
        setError("Error de red.");
        setLoading(false);
      }
    };
    loadPdfBlob();
`);

code = code.replace(/<Document\n\s*file=\{useMemo\(\(\) => \(\{ url: pdfData \}\), \[pdfData\]\)\}/, `
            <Document
              file={pdfData}
`);

fs.writeFileSync('src/components/NativePdfViewer.tsx', code);
