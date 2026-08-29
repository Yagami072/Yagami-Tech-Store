let fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');
code = code.replace(/if \\(req\.method === 'GET' && !req\.headers\['range'\]\\) \\{[\\s\\S]*?\\}/g, '');
code = code.replace(/console\\.log\\('--- PROXY REQ ---'\\);[\\s\\S]*?console\\.log\\('fetchOptions before:', fetchOptions\\);/g, '');
fs.writeFileSync('server.ts', code);
