const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
// Fix missing ShoppingBag in Mobile Search Modal
appCode = appCode.replace(`import { FileText, Check, MessageCircle, ArrowUp } from "lucide-react";`, `import { FileText, Check, MessageCircle, ArrowUp, ShoppingBag, X, Search, ChevronLeft } from "lucide-react";`);
appCode = appCode.replace(`RefreshCw, `, ``);
appCode = appCode.replace(`X, ChevronLeft,`, ``);
appCode = appCode.replace(`Search, `, ``);
fs.writeFileSync('src/App.tsx', appCode);
console.log("FIXED LINT");
