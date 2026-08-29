const fs = require('fs');
let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

code = code.replace(
  `}

            {/* Fab Menus */}`,
  `}
            </div>

            {/* Fab Menus */}`
);

fs.writeFileSync('src/components/ProductModal.tsx', code);
console.log("BRACES FIXED");
