const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(`AlertCircle, `, ``);
appCode = appCode.replace(`RefreshCw, `, ``);
fs.writeFileSync('src/App.tsx', appCode);

let loadCode = fs.readFileSync('src/components/LoadingState.tsx', 'utf-8');
loadCode = loadCode.replace(`import React from 'react';\n`, ``);
fs.writeFileSync('src/components/LoadingState.tsx', loadCode);

console.log("FIXED LINT");
