const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(/RefreshCw /, "RefreshCw");
appCode = appCode.replace(/RefreshCw, /, "");
appCode = appCode.replace(/, RefreshCw/, "");
fs.writeFileSync('src/App.tsx', appCode);
console.log("FIXED LINT");
