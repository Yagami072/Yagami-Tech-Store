const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(/import { FileText, Check, MessageCircle, ArrowUp } from "lucide-react";/, 'import { FileText, Check, MessageCircle } from "lucide-react";');
fs.writeFileSync('src/App.tsx', appCode);
console.log("FIXED LINT");
