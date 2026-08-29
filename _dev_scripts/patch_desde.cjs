const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  /{product\.variantes && product\.variantes\.length > 1 && \(\s*<div className="text-\[10px\] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-0\.5">\s*Desde\s*<\/div>\s*\)}/g,
  ''
);

content = content.replace(
  /{item\.product\?\.variantes && item\.product\.variantes\.length > 1 && <span className="text-\[8px\] text-zinc-400 dark:text-zinc-500 uppercase">Desde<\/span>}/g,
  ''
);

content = content.replace(
  /{product\.variantes && product\.variantes\.length > 1 && <span className="text-\[8px\] text-zinc-400 dark:text-zinc-500 uppercase">Desde<\/span>}/g,
  ''
);

fs.writeFileSync('src/App.tsx', content);
console.log('Removed Desde from React UI');
