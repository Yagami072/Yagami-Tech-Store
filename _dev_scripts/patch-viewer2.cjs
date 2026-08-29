let fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');

code = code.replace(/const loadPdfBlob = async \(\) => \{[\s\S]*?loadPdfBlob\(\);/g, `
    const loadPdfBlob = async () => {
      if (!catalog.downloadUrl) {
        setError("URL de descarga no disponible");
        setLoading(false);
        return;
      }
      const b64 = btoa(catalog.downloadUrl);
      const proxyUrl = \`/api/proxy-pdf?q=\${b64}\`;
      setPdfData(proxyUrl);
    };
    loadPdfBlob();
`);
fs.writeFileSync('src/components/NativePdfViewer.tsx', code);
