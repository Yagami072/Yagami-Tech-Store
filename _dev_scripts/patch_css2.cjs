const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf-8');
css = css.replace('.hw-accelerate {', `.hw-accelerate {
    will-change: transform, opacity;`);
fs.writeFileSync('src/index.css', css);
