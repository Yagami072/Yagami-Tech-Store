const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
// Fix missing icons
appCode = appCode.replace(`import { FileText, Check, MessageCircle, ArrowUp, ShoppingBag, X, Search, ChevronLeft } from "lucide-react";`, `import { FileText, Check, MessageCircle, ArrowUp, ShoppingBag, X, Search, ChevronLeft } from "lucide-react";`);

// It seems there are other lines importing from lucide-react in App.tsx
// Let's replace all lucide imports with one
const imports = [
  "FileText", "Check", "MessageCircle", "ArrowUp", "ShoppingBag", "X", "Search", "ChevronLeft", "AlertCircle", "RefreshCw"
];
appCode = appCode.replace(/import \{[^}]+\} from "lucide-react";/g, `import { ${imports.join(", ")} } from "lucide-react";`);

fs.writeFileSync('src/App.tsx', appCode);
console.log("FIXED LINT");
