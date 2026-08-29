const fs = require('fs');
const lines = fs.readFileSync('src/App.tsx', 'utf-8').split('\n');

const startIndex = lines.findIndex(line => line.includes('{/* Variantes */}'));
const endIndex = lines.findIndex((line, idx) => idx > startIndex && line.includes('{/* Descripción / HTML */}'));

if (startIndex !== -1 && endIndex !== -1) {
  const newBlock = `                  {/* Variantes Premium */}
                  {selectedProduct.variantes && selectedProduct.variantes.length > 0 && (
                    <div className="border-t border-zinc-100 dark:border-zinc-700 pt-4">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3 flex items-center gap-2">
                        Selecciona un Tamaño
                        <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
                          {selectedProduct.variantes.length} opciones
                        </span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.variantes.map((v, i) => {
                          const isSelected = selectedVariantIndex === i;
                          return (
                            <button
                              key={i}
                              onClick={() => setSelectedVariantIndex(i)}
                              className={\`px-4 py-2.5 rounded-xl border transition-all text-sm font-medium \${
                                isSelected
                                  ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 shadow-sm ring-1 ring-indigo-600"
                                  : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-600/50 hover:bg-zinc-50 dark:hover:bg-zinc-700/50"
                              }\`}
                            >
                              {v.tamaño}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
`;
  
  lines.splice(startIndex, endIndex - startIndex, newBlock);
  fs.writeFileSync('src/App.tsx', lines.join('\n'));
  console.log('Patched variants successfully');
} else {
  console.log('Failed to find indices');
}
