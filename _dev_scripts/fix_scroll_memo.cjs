const fs = require('fs');

let code = fs.readFileSync('src/components/ProductGrid.tsx', 'utf-8');

// The issue might be that React renders the new page products before the scroll completes, or that we are calling window.scrollTo inside a React state update but maybe we need to delay it or ensure we scroll the right container.
// If the body is scrolling, window.scrollTo({top: 0}) should work.
// Let's force scroll in a setTimeout to guarantee it happens after the render of the new page.

code = code.replace(
  'setCurrentPage((p) => Math.min(totalPages, p + 1));\n                    window.scrollTo({ top: 0, behavior: "smooth" });',
  'setCurrentPage((p) => Math.min(totalPages, p + 1));\n                    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);'
);

code = code.replace(
  'setCurrentPage((p) => Math.max(1, p - 1));\n                    window.scrollTo({ top: 0, behavior: "smooth" });',
  'setCurrentPage((p) => Math.max(1, p - 1));\n                    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);'
);

fs.writeFileSync('src/components/ProductGrid.tsx', code);
console.log("PATCHED pagination scroll with timeout");
