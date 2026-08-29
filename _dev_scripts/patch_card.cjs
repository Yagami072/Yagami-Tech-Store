const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace overflow-hidden in TiltCard className
code = code.replace(
  'className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border hw-accelerate border-white/40 dark:border-white/10 flex flex-col cursor-pointer group bg-white md:bg-white/70 dark:bg-zinc-900 md:bg-[#0a0a0a]/50 md:backdrop-blur-xl"',
  'className="relative rounded-2xl sm:rounded-3xl overflow-visible shadow-sm hover:shadow-2xl transition-all duration-500 border hw-accelerate border-white/40 dark:border-white/10 flex flex-col cursor-pointer group bg-white md:bg-white/70 dark:bg-zinc-900 md:bg-[#0a0a0a]/50 md:backdrop-blur-xl"'
);

// Add rounded-t-2xl to image container
code = code.replace(
  '<div className="aspect-[4/3] bg-zinc-100/50 dark:bg-zinc-800/50 relative overflow-hidden">',
  '<div className="aspect-[4/3] bg-zinc-100/50 dark:bg-zinc-800/50 relative overflow-hidden rounded-t-2xl sm:rounded-t-3xl">'
);

// Add rounded-b-2xl to info container
code = code.replace(
  '<div className="p-4 sm:p-5 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-white/90 to-white/70 dark:from-[#0a0a0a]/90 dark:to-[#0a0a0a]/70">',
  '<div className="p-4 sm:p-5 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-white/90 to-white/70 dark:from-[#0a0a0a]/90 dark:to-[#0a0a0a]/70 rounded-b-2xl sm:rounded-b-3xl">'
);

fs.writeFileSync('src/App.tsx', code);
