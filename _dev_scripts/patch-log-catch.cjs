const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(/catch\(e\)\{\}/g, "catch(e){ console.error('fs write err', e); }");
fs.writeFileSync('server.ts', code);
