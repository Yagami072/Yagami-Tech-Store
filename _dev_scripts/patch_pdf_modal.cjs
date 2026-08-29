const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
const search = `                      <select
                        value={printCategory}
                        onChange={(e) => setPrintCategory(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat === "TODOS" ? "Todas las categorías" : cat}</option>
                        ))}
                      </select>
                      <button`;
const replacement = `                      <select
                        value={printCategory}
                        onChange={(e) => setPrintCategory(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {printCategories.map(cat => (
                          <option key={cat} value={cat}>{cat === "TODOS" ? "Todas las categorías" : cat}</option>
                        ))}
                      </select>
                      <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 mt-2 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={printIncludePrices} 
                          onChange={(e) => setPrintIncludePrices(e.target.checked)} 
                          className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500 bg-white dark:bg-zinc-700 dark:border-zinc-600"
                        />
                        Incluir precios en el catálogo
                      </label>
                      <button`;
code = code.replace(search, replacement);
fs.writeFileSync('src/App.tsx', code);
