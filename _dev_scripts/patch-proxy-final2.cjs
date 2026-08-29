let fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');
code = code.replace(/if \(cl && \(response\.status === 206 \|\| parseInt\(cl, 10\) < 30000000\)\) \{/, `
      if (cl && (req.method === 'HEAD' || response.status === 206 || parseInt(cl, 10) < 30000000)) {
`);
fs.writeFileSync('server.ts', code);
