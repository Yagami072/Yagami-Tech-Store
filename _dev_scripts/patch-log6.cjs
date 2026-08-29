let fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');
code = code.replace(/app\.post\("\/api\/log", \(req, res\) => \{[\s\S]*?\}\);/, `app.post("/api/log", (req, res) => { res.json({ok: true}); });`);
fs.writeFileSync('server.ts', code);
