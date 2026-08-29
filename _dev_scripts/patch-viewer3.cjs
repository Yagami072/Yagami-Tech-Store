let fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');

code = code.replace(/const loadPdfBlob = async \(\) => \{[\s\S]*?loadPdfBlob\(\);/g, `
    const loadPdfBlob = async () => {
      try {
        if (!catalog.downloadUrl) {
          setError("URL de descarga no disponible");
          setLoading(false);
          return;
        }
        const b64 = btoa(catalog.downloadUrl);
        const proxyUrl = \`/api/proxy-pdf?q=\${b64}\`;
        
        // Get length with a HEAD request
        const res = await fetch(proxyUrl, { method: 'HEAD' });
        const len = res.headers.get('content-length');
        if (len) {
          setPdfData({ url: proxyUrl, length: parseInt(len, 10) });
        } else {
          setPdfData(proxyUrl);
        }
      } catch (e) {
        console.error(e);
        setError("Error de red.");
        setLoading(false);
      }
    };
    loadPdfBlob();
`);
fs.writeFileSync('src/components/NativePdfViewer.tsx', code);
