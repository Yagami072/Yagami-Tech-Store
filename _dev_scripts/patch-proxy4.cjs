let fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');
code = code.replace(/console.log\('Fetching', targetUrl, 'with options:', JSON.stringify\(fetchOptions\)\);/, `
      console.log('--- PROXY REQ ---');
      console.log('req.headers.range:', req.headers['range']);
      console.log('fetchOptions before:', fetchOptions);
`);
fs.writeFileSync('server.ts', code);
