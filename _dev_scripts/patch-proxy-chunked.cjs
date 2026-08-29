let fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(/const headersToPass = \[\s*'content-type',\s*'content-length',\s*'content-range',\s*'accept-ranges',\s*'etag',\s*'last-modified',\s*'content-encoding'\s*\];/g, `
      let headersToPass = [
        'content-type',
        'content-range',
        'accept-ranges',
        'etag',
        'last-modified',
        'content-encoding'
      ];
      // Only pass content-length if it's a partial response or smaller than 32MB
      const cl = response.headers.get('content-length');
      if (cl && (response.status === 206 || parseInt(cl, 10) < 30000000)) {
         headersToPass.push('content-length');
      }
`);
fs.writeFileSync('server.ts', code);
