const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  '  }, [searchQuery, selectedCategory, selectedMarca, itemsPerPage]);',
  '  }, [debouncedSearchQuery, selectedCategory, selectedMarca, itemsPerPage]);'
);

fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED Reset pagination useEffect");
