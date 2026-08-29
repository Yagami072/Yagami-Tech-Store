const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(/AnimatePresence, /, "");
appCode = appCode.replace(/, AnimatePresence/, "");
fs.writeFileSync('src/App.tsx', appCode);
console.log("FIXED LINT");
