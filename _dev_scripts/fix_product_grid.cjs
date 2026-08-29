const fs = require('fs');

let code = fs.readFileSync('src/components/ProductGrid.tsx', 'utf-8');

// Remove line 188 (or just replace `</motion.div>\n          )}` with `</motion.div>`)
code = code.replace(`            </motion.div>\n          )}`, `            </motion.div>`);

// Add closing `)}` to pagination at the end
code = code.replace(
`              </div>
            </div>
    </>`,
`              </div>
            </div>
          )}
    </>`);

// One more issue: there was an undefined variable `loading` and `filteredProducts` used in `ProductGrid.tsx`?
// Let's check if they are in the props.
