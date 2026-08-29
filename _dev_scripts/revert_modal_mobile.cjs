const fs = require('fs');
let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

// Revert Modal body
code = code.replace(
  'className="flex flex-col md:flex-row flex-grow overflow-y-auto md:overflow-hidden min-h-0"',
  'className="flex flex-col md:flex-row flex-grow overflow-y-auto md:overflow-hidden md:min-h-0"'
);

// Revert Right column: put back md:overflow-hidden and change min-h-0 to md:min-h-0
code = code.replace(
  'className="w-full md:w-1/2 flex flex-col relative bg-white dark:bg-[#0a0a0a] md:h-full min-h-0"',
  'className="w-full md:w-1/2 flex flex-col relative bg-white dark:bg-[#0a0a0a] md:overflow-hidden md:h-full md:min-h-0"'
);

fs.writeFileSync('src/components/ProductModal.tsx', code);
console.log("REVERTED mobile layout for ProductModal");
