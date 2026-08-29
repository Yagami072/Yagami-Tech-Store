const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');
const start = code.indexOf('app.all("/api/proxy-pdf", async (req, res) => {');
const end = code.indexOf('});', start) + 3;
const replacement = `app.all("/api/proxy-pdf", async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Expose-Headers", "Accept-Ranges, Content-Range, Content-Length, Content-Type");

    if (req.method === "OPTIONS") {
      return res.status(200).end();
    }

    const { url } = req.query;
    if (!url || typeof url !== 'string') {
      return res.status(400).send("No URL provided");
    }

    try {
      const nodeFetch = (await import('node-fetch')).default;
      const headers = {};
      const originalRange = req.headers.range;
      if (originalRange) {
        headers['range'] = originalRange;
      }
      
      let fetchMethod = req.method;
      if (fetchMethod === "HEAD") {
        fetchMethod = "GET";
        headers['range'] = 'bytes=0-0';
      }
      
      const response = await nodeFetch(url, { 
        method: fetchMethod,
        headers,
        compress: false
      });
      
      if (!response.ok && response.status !== 206) {
        return res.status(response.status).send(response.statusText);
      }
      
      res.setHeader("Content-Type", "application/pdf");
      if (response.headers.has('accept-ranges')) {
        res.setHeader("Accept-Ranges", response.headers.get('accept-ranges'));
      }
      
      if (req.method === "HEAD") {
        const contentRange = response.headers.get('content-range');
        const match = contentRange ? contentRange.match(/\\/(\\d+)/) : null;
        const totalSize = match ? match[1] : response.headers.get('content-length');
        
        if (originalRange) {
          res.status(206);
          if (totalSize) res.setHeader("Content-Length", totalSize);
        } else {
          res.status(200);
          if (totalSize) res.setHeader("Content-Length", totalSize);
        }
        return res.end();
      } else {
        res.status(response.status);
        if (response.headers.has('content-length')) {
          res.setHeader("Content-Length", response.headers.get('content-length'));
        }
        if (response.headers.has('content-range')) {
          res.setHeader("Content-Range", response.headers.get('content-range'));
        }

        if (response.body) {
          response.body.on('error', (err) => {
            console.error("Stream error from upstream:", err);
          });
          res.on('error', (err) => {
             console.error("Client stream error:", err);
          });
          response.body.pipe(res);
        } else {
          const buffer = await response.buffer();
          res.send(buffer);
        }
      }
    } catch (err) {
      console.error("Proxy PDF error:", err);
      if (!res.headersSent) {
        res.status(500).send(err.message);
      }
    }
  });`;

fs.writeFileSync('server.ts', code.slice(0, start) + replacement + code.slice(end));
