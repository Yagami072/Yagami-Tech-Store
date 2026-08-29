const fs = require('fs');
let code = fs.readFileSync('src/components/HeroBanner.tsx', 'utf-8');

// Change heights from 450/550 to something a bit more compact but still heroic
code = code.replace(
  'className="mb-6 sm:mb-8 relative overflow-hidden bg-[#0a0a0a] text-white sm:rounded-2xl shadow-xl min-h-[450px] sm:min-h-[550px]"',
  'className="mb-6 sm:mb-8 relative overflow-hidden bg-[#0a0a0a] text-white sm:rounded-2xl shadow-xl min-h-[400px] sm:min-h-[480px]"'
);

fs.writeFileSync('src/components/HeroBanner.tsx', code);
console.log("PATCHED HeroBanner height");
