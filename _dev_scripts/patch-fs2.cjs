const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(/fs\.appendFileSync/g, "require('fs').appendFileSync");
fs.writeFileSync('server.ts', code);
