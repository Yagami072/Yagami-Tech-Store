const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');
const start = code.indexOf('app.all("/api/proxy-pdf", async (req, res) => {');
let end = code.indexOf('});', start);
// Find the exact matching }); for app.all
// It's the one that matches the closing of the app.all route.
// Just doing indexOf + 3 is fine here because the next '});' is the route closer.
const endOfRoute = code.indexOf('});', end + 1); // wait, inside the route we might have other `});`? 
// No, the route catch block has } }); at the end.
