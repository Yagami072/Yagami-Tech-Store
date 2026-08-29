const fs = require('fs');

let code = fs.readFileSync('src/components/MobileBottomNav.tsx', 'utf-8');

code = code.replace(
  'export function MobileBottomNav({',
  'import React from \'react\';\n\nexport const MobileBottomNav = React.memo(function MobileBottomNav({'
);

code = code.replace(
  '    </div>\n  );\n}',
  '    </div>\n  );\n});'
);

fs.writeFileSync('src/components/MobileBottomNav.tsx', code);
console.log("PATCHED MobileBottomNav memo");
