const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  'const [printIncludePrices, setPrintIncludePrices] = useState(true);',
  'const [printIncludePrices, setPrintIncludePrices] = useState(true);\n  const [printKeyword, setPrintKeyword] = useState("");'
);

code = code.replace(
  `const handleDownloadPDF = async () => {
    const productsToPrint = products.filter(p => {
      const matchBrand = printBrand === "TODAS" || (p.marca && p.marca.toUpperCase() === printBrand);
      const matchCat = printCategory === "TODOS" || (p.categoria && p.categoria.toUpperCase() === printCategory);
      return matchBrand && matchCat;
    });`,
  `const handleDownloadPDF = async () => {
    const productsToPrint = products.filter(p => {
      const matchBrand = printBrand === "TODAS" || (p.marca && p.marca.toUpperCase() === printBrand);
      const matchCat = printCategory === "TODOS" || (p.categoria && p.categoria.toUpperCase() === printCategory);
      const matchKeyword = !printKeyword || p.title.toLowerCase().includes(printKeyword.toLowerCase()) || (p.etiquetas && p.etiquetas.some(t => t.toLowerCase().includes(printKeyword.toLowerCase())));
      return matchBrand && matchCat && matchKeyword;
    });`
);

code = code.replace(
  `                      <select
                        value={printCategory}
                        onChange={(e) => setPrintCategory(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {printCategories.map(cat => (
                          <option key={cat} value={cat}>{cat === "TODOS" ? "Todas las categorías" : cat}</option>
                        ))}
                      </select>`,
  `                      <select
                        value={printCategory}
                        onChange={(e) => setPrintCategory(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {printCategories.map(cat => (
                          <option key={cat} value={cat}>{cat === "TODOS" ? "Todas las categorías" : cat}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Buscar por palabra clave (ej. Cobertor)"
                        value={printKeyword}
                        onChange={(e) => setPrintKeyword(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      />`
);

fs.writeFileSync('src/App.tsx', code);
