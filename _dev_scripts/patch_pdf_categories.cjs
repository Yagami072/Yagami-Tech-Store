const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
const search = `  // Extract marcas dynamically`;
const replacement = `  // Computations for PDF Categories
  const printCategories = useMemo(() => {
    const catsMap: Record<string, number> = {};
    products.forEach((p) => {
      const matchBrand = printBrand === "TODAS" || (p.marca && p.marca.toUpperCase() === printBrand);
      if (matchBrand && p.categoria) {
        const cat = p.categoria.trim().toUpperCase();
        catsMap[cat] = (catsMap[cat] || 0) + 1;
      }
    });
    const sortedCats = Object.keys(catsMap).sort((a, b) => catsMap[b] - catsMap[a]);
    return ["TODOS", ...sortedCats];
  }, [products, printBrand]);

  // Handle auto-resetting category when brand changes
  useEffect(() => {
    if (!printCategories.includes(printCategory)) {
      setPrintCategory("TODOS");
    }
  }, [printCategories, printCategory]);

  // Extract marcas dynamically`;
code = code.replace(search, replacement);
fs.writeFileSync('src/App.tsx', code);
