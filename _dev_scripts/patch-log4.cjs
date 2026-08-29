const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(/try \{ require\('fs'\)\.appendFileSync[\s\S]*?\} catch\(e\)\{[\s\S]*?\}/g, "");
fs.writeFileSync('server.ts', code);
