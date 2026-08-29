const fs = require('fs');
let code = fs.readFileSync('src/index.css', 'utf-8');

const targetCSS = `@layer utilities {
  .hw-accelerate {
    will-change: transform, opacity;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    -webkit-perspective: 1000;
    perspective: 1000;
    transform: translateZ(0);
    -webkit-transform: translateZ(0);
  }
}`;

code = code.replace(targetCSS, `@layer utilities {
  /* .hw-accelerate removed due to mobile GPU thrashing */
  .hw-accelerate {}
}`);

fs.writeFileSync('src/index.css', code);
console.log("Patched index.css");
