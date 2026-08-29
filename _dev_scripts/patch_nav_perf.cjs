const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Update state setters in scroll listener
content = content.replace(
  "setIsNavCollapsed(true);",
  "setIsNavCollapsed(prev => prev ? prev : true);"
);
content = content.replace(
  "setIsNavCollapsed(false);",
  "setIsNavCollapsed(prev => !prev ? prev : false);"
);

// Add GPU classes to motion.div
content = content.replace(
  'className="overflow-hidden"',
  'className="overflow-hidden transform-gpu will-change-[height,opacity]" style={{ transform: "translateZ(0)" }}'
);

fs.writeFileSync('src/App.tsx', content);
console.log("PATCHED PERF");
