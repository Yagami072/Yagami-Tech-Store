const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace import
code = code.replace(
  'import { QuoteDrawer } from "./components/QuoteDrawer";',
  'import { lazy, Suspense } from "react";\nconst QuoteDrawer = lazy(() => import("./components/QuoteDrawer").then(m => ({ default: m.QuoteDrawer })));'
);

// We need to wrap <QuoteDrawer /> with <Suspense>
const drawerOld = '<QuoteDrawer';
const drawerNew = '<Suspense fallback={null}><QuoteDrawer';
code = code.replace(drawerOld, drawerNew);

const drawerCloseOld = 'totalItemsCount={quoteTotalCount}\n      />';
const drawerCloseNew = 'totalItemsCount={quoteTotalCount}\n      /></Suspense>';
code = code.replace(drawerCloseOld, drawerCloseNew);

// Also add Suspense for ZoomableImage? We can keep it synchronous for now, or make it lazy too.
// Let's do ZoomableImage too
code = code.replace(
  'import { ZoomableImage } from "./components/ZoomableImage";',
  'const ZoomableImage = lazy(() => import("./components/ZoomableImage").then(m => ({ default: m.ZoomableImage })));'
);
code = code.replace(
  '<ZoomableImage',
  '<Suspense fallback={<div className="w-full h-full flex items-center justify-center animate-pulse bg-zinc-100 dark:bg-zinc-800 rounded-2xl" />}><ZoomableImage'
);
code = code.replace(
  'onPrev={prevImage}\n                      />',
  'onPrev={prevImage}\n                      /></Suspense>'
);

// Let's fix the React import if lazy is already imported or not
if (code.includes('import { useEffect, useState, useMemo, useRef, lazy, Suspense }')) {
  // Already there
} else if (code.includes('import { useEffect, useState, useMemo, useRef } from "react";')) {
  // We added lazy above, but wait, `import { lazy, Suspense }` is added as a new line. 
  // It's fine to have two import statements for react, or we can just merge.
}

fs.writeFileSync('src/App.tsx', code);
