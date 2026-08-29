const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(/AlertCircle, /, "");
appCode = appCode.replace(/RefreshCw, /, "");
fs.writeFileSync('src/App.tsx', appCode);

let searchCode = fs.readFileSync('src/components/MobileSearchModal.tsx', 'utf-8');
searchCode = searchCode.replace(`import React from 'react';\n`, ``);
fs.writeFileSync('src/components/MobileSearchModal.tsx', searchCode);

console.log("FIXED LINT");
