let fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(/const response = await nodeFetch\(targetUrl, fetchOptions\);/, `
      console.log('Fetching', targetUrl, 'with options:', JSON.stringify(fetchOptions));
      const response = await nodeFetch(targetUrl, fetchOptions);
      console.log('Upstream returned status:', response.status);
      console.log('Upstream headers:', response.headers.raw());
`);
fs.writeFileSync('server.ts', code);
