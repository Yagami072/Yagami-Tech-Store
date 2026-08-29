let fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');
code = code.replace(/const cl = response\.headers\.get\('content-length'\);\n      if \(cl\) headersToPass\.push\('content-length'\);/, `
      const cl = response.headers.get('content-length');
      if (cl && (response.status === 206 || parseInt(cl, 10) < 30000000)) { 
         headersToPass.push('content-length');
      }
`);
fs.writeFileSync('server.ts', code);
