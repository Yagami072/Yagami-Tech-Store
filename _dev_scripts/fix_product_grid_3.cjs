const fs = require('fs');

let code = fs.readFileSync('src/components/ProductGrid.tsx', 'utf-8');

// Fix the Syntax Errors
code = code.replace(`            </motion.div>\n          )}`, `            </motion.div>`);
code = code.replace(
`              </div>
            </div>
    </>`,
`              </div>
            </div>
          )}
    </>`);

// Also add missing props
code = code.replace(`  shareProductWhatsApp: (product: Product, variant?: ProductVariant, e?: React.MouseEvent) => void;\n}`, 
  `  shareProductWhatsApp: (product: Product, variant?: ProductVariant, e?: React.MouseEvent) => void;
  loading: boolean;
  filteredProducts: Product[];
  itemsPerPage: number;
}`);

code = code.replace(`  shareProductWhatsApp\n}: ProductGridProps) {`,
  `  shareProductWhatsApp,
  loading,
  filteredProducts,
  itemsPerPage
}: ProductGridProps) {`);

fs.writeFileSync('src/components/ProductGrid.tsx', code);

// Fix App.tsx missing props
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(`              shareProductWhatsApp={shareProductWhatsApp}\n            />`,
`              shareProductWhatsApp={shareProductWhatsApp}
              loading={loading}
              filteredProducts={filteredProducts}
              itemsPerPage={itemsPerPage}
            />`);
fs.writeFileSync('src/App.tsx', appCode);

console.log("FIXED");
