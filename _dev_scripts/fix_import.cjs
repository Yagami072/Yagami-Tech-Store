const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  `const QuoteDrawer = lazy(() => import("./components/QuoteDrawer").then(m => ({ default: m.QuoteDrawer })));`,
  `import { QuoteDrawer } from "./components/QuoteDrawer";`
);

code = code.replace(
  `<Suspense fallback={null}><QuoteDrawer /></Suspense>`,
  `<QuoteDrawer />`
);

fs.writeFileSync('src/App.tsx', code);
console.log("FIXED IMPORT");
