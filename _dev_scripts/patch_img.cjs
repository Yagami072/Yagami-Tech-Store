const fs = require('fs');
let content = fs.readFileSync('src/components/ImageWithSkeleton.tsx', 'utf-8');
content = content.replace('transition-opacity duration-500', 'transition-opacity duration-200');
fs.writeFileSync('src/components/ImageWithSkeleton.tsx', content);
console.log("ImageWithSkeleton PATCHED");
