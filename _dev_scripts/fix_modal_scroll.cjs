const fs = require('fs');

let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

// Modal body: add min-h-0 to allow flex children to shrink, remove md:overflow-hidden so it doesn't clip improperly, or just keep it but with min-h-0
code = code.replace(
  'className="flex flex-col md:flex-row flex-grow overflow-y-auto md:overflow-hidden"',
  'className="flex flex-col md:flex-row flex-grow overflow-y-auto md:overflow-hidden min-h-0"'
);

// Right column: remove md:overflow-hidden so the tabs can be sticky if needed, and add min-h-0
code = code.replace(
  'className="w-full md:w-1/2 flex flex-col relative bg-white dark:bg-[#0a0a0a] md:overflow-hidden md:h-full"',
  'className="w-full md:w-1/2 flex flex-col relative bg-white dark:bg-[#0a0a0a] md:h-full min-h-0"'
);

// Reduce price sizes on desktop
code = code.replace(
  'text-3xl sm:text-4xl font-black text-indigo-600',
  'text-3xl sm:text-4xl md:text-3xl font-black text-indigo-600'
);

// Reduce variant button padding and text sizes on desktop
code = code.replace(
  'p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all group',
  'p-3.5 sm:p-4 md:p-3 rounded-xl sm:rounded-2xl md:rounded-xl border-2 transition-all group'
);

code = code.replace(
  'font-bold text-sm sm:text-base ${',
  'font-bold text-sm sm:text-base md:text-sm ${'
);

code = code.replace(
  'font-black text-sm sm:text-base ${',
  'font-black text-sm sm:text-base md:text-sm ${'
);

fs.writeFileSync('src/components/ProductModal.tsx', code);
console.log("PATCHED ProductModal layout and sizes");
