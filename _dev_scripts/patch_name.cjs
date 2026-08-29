const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Change Logo text
content = content.replace(
  '<span className="font-serif text-2xl tracking-[0.2em] uppercase text-black dark:text-white leading-none">\n                    Vianney\n                  </span>\n                  <span className="text-[9px] tracking-[0.3em] text-zinc-500 uppercase mt-1">\n                    Catálogo\n                  </span>',
  '<span className="font-serif text-2xl tracking-[0.2em] uppercase text-black dark:text-white leading-none">\n                    YAGAMI\n                  </span>\n                  <span className="text-[9px] tracking-[0.3em] text-zinc-500 uppercase mt-1">\n                    TECH\n                  </span>'
);

// 2. Change whatsapp message
content = content.replace(
  'Hola, me interesa este producto del Catálogo Vianney',
  'Hola, me interesa este producto del Catálogo Yagami Tech'
);

// 3. Change hero banner text
content = content.replace(
  'con Vianney</span>',
  'con YAGAMI TECH</span>'
);

// 4. Change local storage keys (optional, but good for consistency, though we can leave it to avoid losing user's current quote)
// Let's leave localStorage key as vianney_quote_items to not wipe data

fs.writeFileSync('src/App.tsx', content);
console.log("NAME PATCHED");
