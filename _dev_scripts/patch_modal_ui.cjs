const fs = require('fs');
let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

const target = `{locations.map((loc, idx) => (
                          <div key={idx} className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-100 dark:border-zinc-700">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium text-zinc-900 dark:text-zinc-100">{loc.name}</span>
                              {loc.isQueretaro && <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full">QRO</span>}
                            </div>
                            <div className="flex items-center text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-1.5">
                              <Check className="w-3.5 h-3.5 mr-1" />
                              {loc.pickupTime}
                            </div>
                            {loc.address && (
                              <div className="flex items-start text-xs text-zinc-500 dark:text-zinc-400">
                                <Store className="w-3.5 h-3.5 mr-1.5 shrink-0 mt-0.5" />
                                <span>{loc.address}</span>
                              </div>
                            )}
                          </div>
                        ))}`;

const replacement = `{locations.map((loc, idx) => (
                          <div key={idx} className="p-4 bg-zinc-900/50 rounded-2xl border border-indigo-500/20 mb-3 last:mb-0">
                            <div className="flex items-center mb-1">
                              <span className="font-bold text-white uppercase tracking-wider text-sm">{loc.name}</span>
                              {loc.isQueretaro && <span className="ml-3 text-[10px] font-bold px-2.5 py-0.5 bg-indigo-600/30 text-indigo-300 rounded-full">QRO</span>}
                            </div>
                            <div className="flex items-center text-sm text-emerald-400 font-medium mt-3 mb-3 bg-emerald-900/30 w-fit px-3 py-1 rounded-full">
                              <Check className="w-4 h-4 mr-1.5" />
                              {loc.pickupTime}
                            </div>
                            {loc.address && (
                              <div className="flex items-start text-xs text-zinc-400">
                                <Store className="w-4 h-4 mr-2 shrink-0 mt-0.5" />
                                <span className="uppercase">{loc.address}</span>
                              </div>
                            )}
                          </div>
                        ))}`;

if(code.includes(target)) {
   code = code.replace(target, replacement);
   fs.writeFileSync('src/components/ProductModal.tsx', code);
   console.log("Patched UI to match screenshot");
} else {
   console.log("Target UI not found");
}
