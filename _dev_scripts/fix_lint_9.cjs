const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(/ArrowUp, /, "");
appCode = appCode.replace(/ArrowUp /, "");
appCode = appCode.replace(/, ArrowUp/, "");
fs.writeFileSync('src/App.tsx', appCode);

let supportCode = fs.readFileSync('src/components/SupportWhatsAppButton.tsx', 'utf-8');
supportCode = supportCode.replace(/AnimationControls/, "any"); // Easy fix for framer motion types
fs.writeFileSync('src/components/SupportWhatsAppButton.tsx', supportCode);

console.log("FIXED LINT");
