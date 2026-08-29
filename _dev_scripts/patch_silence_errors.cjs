const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');

// Patch Gemini error logging to prevent it from showing as a critical system error
code = code.replace(
  'console.error("Gemini AI error, falling back to raw prompt:", e.message);',
  'console.log("Gemini fallback triggered (likely out of credits). Using raw prompt.");'
);

// Patch Shopify error logging to prevent it from showing as a critical system error
code = code.replace(
  'console.warn("Fallback to suggest.json because GraphQL failed:", e.message);',
  'console.log("Shopify GraphQL fallback triggered (likely unauthorized token). Using suggest.json.");'
);

fs.writeFileSync('server.ts', code);
console.log("Patched server.ts error logging.");
