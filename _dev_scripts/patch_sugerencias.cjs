const fs = require('fs');

let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

// 1. Remove the "Relacionados" tab button
code = code.replace(
  `               {suggestedProducts.length > 0 && (
                 <button className={\`px-4 py-3 text-sm font-medium whitespace-nowrap snap-start border-b-2 transition-colors \${activeModalTab === 'sugerencias' ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white' : 'border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}\`} onClick={() => setActiveModalTab('sugerencias')}>Relacionados</button>
               )}`,
  ``
);

// 2. Change activeModalTab state generic type
code = code.replace(
  `const [activeModalTab, setActiveModalTab] = useState<'general' | 'info' | 'tiendas' | 'sugerencias'>('general');`,
  `const [activeModalTab, setActiveModalTab] = useState<'general' | 'info' | 'tiendas'>('general');`
);

// 3. Move the Sugerencias content
// First extract it
const sugerenciasStart = `{/* Contenido Sugerencias */}`;
const sugerenciasEndMarker = `                  </div>
                </div>
              )}
            </div>

            {/* Fab Menus */}`;

const startIndex = code.indexOf(sugerenciasStart);
let endIndex = code.indexOf(sugerenciasEndMarker, startIndex);
if (endIndex !== -1) {
  endIndex += `                  </div>\n                </div>\n              )}\n`.length;
  
  const sugerenciasBlock = code.substring(startIndex, endIndex);
  code = code.substring(0, startIndex) + code.substring(endIndex); // Remove it
  
  // Now modify the block to show in 'general' instead of 'sugerencias', and style it nicely
  const modifiedSugerenciasBlock = sugerenciasBlock.replace(
    `<div className={activeModalTab === 'sugerencias' ? 'block' : 'hidden'}>`,
    `<div className="mt-8 border-t border-zinc-100 dark:border-zinc-800 pt-6">
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-4 px-1">Productos Relacionados</h4>`
  );
  
  // Insert it at the end of the 'general' tab
  const generalTabEnd = `</p>\n                  </div>\n                )}\n              </div>`;
  const insertIndex = code.indexOf(generalTabEnd) + generalTabEnd.length - `\n              </div>`.length;
  
  code = code.substring(0, insertIndex) + `\n\n              ` + modifiedSugerenciasBlock + code.substring(insertIndex);
  
  fs.writeFileSync('src/components/ProductModal.tsx', code);
  console.log("Sugerencias patched successfully!");
} else {
  console.error("Could not find sugerencias block limits");
}

