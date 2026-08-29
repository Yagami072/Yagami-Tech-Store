let fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(/if \(req\.method === 'HEAD'\) \{[\s\S]*?fetchOptions\.headers\['range'\] = 'bytes=0-0';\n      \}/, `
      if (req.method === 'HEAD') {
        fetchOptions.headers['range'] = 'bytes=0-0';
      }
      if (req.method === 'GET' && !req.headers['range']) {
        // If client didn't ask for a range, force a range to avoid Cloud Run 32MB limit on 200 OK!
        fetchOptions.headers['range'] = 'bytes=0-1048575'; // First 1MB
      }
`);
// Let's also make sure we pass the headers exactly as upstream sent them.
code = code.replace(/const cl = response\.headers\.get\('content-length'\);\n      if \(cl[\s\S]*?\}\n/, `
      const cl = response.headers.get('content-length');
      if (cl) headersToPass.push('content-length');
`);
fs.writeFileSync('server.ts', code);
