const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const regex = /if \(latest > lastScrollYRef\.current && latest > 100\) {\s*scrollDirectionRef\.current = 'down';\s*if \(\!autoHideTimeoutRef\.current\) {/g;

content = content.replace(regex, "if (latest > lastScrollYRef.current && latest > 100) { scrollDirectionRef.current = 'down'; setIsNavCollapsed(true); if (!autoHideTimeoutRef.current) {");

const regex2 = /} else if \(latest < lastScrollYRef\.current\) {\s*scrollDirectionRef\.current = 'up';\s*controls\.start/g;

content = content.replace(regex2, "} else if (latest < lastScrollYRef.current) { scrollDirectionRef.current = 'up'; setIsNavCollapsed(false); controls.start");

fs.writeFileSync('src/App.tsx', content);
