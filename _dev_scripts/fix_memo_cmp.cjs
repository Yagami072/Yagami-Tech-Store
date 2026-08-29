const fs = require('fs');
let code = fs.readFileSync('src/components/ProductGrid.tsx', 'utf-8');

code = code.replace(
  '    </>\n  );\n});',
  `    </>\n  );\n}, (prevProps, nextProps) => {
  return (
    prevProps.paginatedProducts === nextProps.paginatedProducts &&
    prevProps.addedAnimationId === nextProps.addedAnimationId &&
    prevProps.selectedCategory === nextProps.selectedCategory &&
    prevProps.selectedMarca === nextProps.selectedMarca &&
    prevProps.searchQuery === nextProps.searchQuery &&
    prevProps.currentPage === nextProps.currentPage &&
    prevProps.mobileCols === nextProps.mobileCols &&
    prevProps.totalPages === nextProps.totalPages &&
    prevProps.loading === nextProps.loading
  );
});`
);

fs.writeFileSync('src/components/ProductGrid.tsx', code);
console.log("PATCHED ProductGrid memo comparison");
