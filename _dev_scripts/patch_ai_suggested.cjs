const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldAiPrice = `{item.product.variantes && item.product.variantes.length > 0 && <span className="text-[8px] text-zinc-400 dark:text-zinc-500 uppercase">Desde</span>}
                                    \${Number(item.product.price || 0).toFixed(2)}`;

const newAiPrice = `{item.product.variantes && item.product.variantes.length > 1 && <span className="text-[8px] text-zinc-400 dark:text-zinc-500 uppercase">Desde</span>}
                                    \${Number(item.product.variantes && item.product.variantes.length === 1 ? item.product.variantes[0].precio_actual : (item.product.price || 0)).toFixed(2)}`;

code = code.replace(oldAiPrice, newAiPrice);

const oldSuggestedPrice = `{product.variantes && product.variantes.length > 0 && <span className="text-[8px] text-zinc-400 dark:text-zinc-500 uppercase">Desde</span>}
                                    \${Number(product.price || 0).toFixed(2)}`;

const newSuggestedPrice = `{product.variantes && product.variantes.length > 1 && <span className="text-[8px] text-zinc-400 dark:text-zinc-500 uppercase">Desde</span>}
                                    \${Number(product.variantes && product.variantes.length === 1 ? product.variantes[0].precio_actual : (product.price || 0)).toFixed(2)}`;

code = code.replace(oldSuggestedPrice, newSuggestedPrice);

fs.writeFileSync('src/App.tsx', code);
