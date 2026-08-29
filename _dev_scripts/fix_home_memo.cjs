const fs = require('fs');

function memoizeComponent(filePath, funcName) {
  let code = fs.readFileSync(filePath, 'utf-8');
  if (!code.includes('React.memo')) {
    code = code.replace(
      `export function ${funcName}({`,
      `import React from 'react';\n\nexport const ${funcName} = React.memo(function ${funcName}({`
    );
    code = code.replace(
      '    </div>\n  );\n}',
      '    </div>\n  );\n});'
    );
    // some might not end with </div>\n  );\n}
    fs.writeFileSync(filePath, code);
  }
}

memoizeComponent('src/components/HeroBanner.tsx', 'HeroBanner');
memoizeComponent('src/components/HomeCategoryGrid.tsx', 'HomeCategoryGrid');
memoizeComponent('src/components/BrandCategoryGroup.tsx', 'BrandCategoryGroup');

console.log("PATCHED Home components memo");
