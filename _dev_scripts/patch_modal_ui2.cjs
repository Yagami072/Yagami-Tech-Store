const fs = require('fs');
let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

const target = `<div key={i} className={\`p-4 rounded-xl border flex flex-col gap-2 transition-colors \${loc.isQueretaro ? 'bg-indigo-50/50 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-800/50' : 'bg-zinc-50 dark:bg-zinc-900/50 border-zinc-100 dark:border-zinc-800'}\`}>`;

const replacement = `<div key={i} className={\`p-4 rounded-xl border flex flex-col gap-2 transition-colors \${loc.isQueretaro ? 'bg-indigo-50/50 dark:bg-zinc-900 border-indigo-100 dark:border-indigo-500/30' : 'bg-zinc-50 dark:bg-zinc-900/50 border-zinc-100 dark:border-zinc-800'}\`}>
                          <div className="flex items-start gap-4">
                             <h5 className={\`font-bold text-sm uppercase tracking-wider \${loc.isQueretaro ? 'text-indigo-900 dark:text-white' : 'text-zinc-900 dark:text-white'}\`}>{loc.name}</h5>
                             {loc.isQueretaro && <span className="text-[10px] uppercase font-bold tracking-wider bg-indigo-100 dark:bg-indigo-600/30 text-indigo-700 dark:text-indigo-400 px-2.5 py-0.5 rounded-full shrink-0">QRO</span>}
                          </div>
                          
                          {loc.pickupTime && (
                             <div className="flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 w-fit px-3 py-1 rounded-full mt-1 mb-1">
                               <Check className="w-4 h-4" /> {loc.pickupTime}
                             </div>
                          )}
                          
                          {loc.address && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-1 flex items-start gap-1.5">
                              <Store className="w-4 h-4 shrink-0 mt-0.5" />
                              <span className="uppercase">{loc.address}</span>
                            </p>
                          )}
                        </div>`;

const endTarget = `                        </div>`;
const startIndex = code.indexOf(target);
const endIndex = code.indexOf(endTarget, startIndex) + endTarget.length;

if (startIndex !== -1 && endIndex !== -1) {
  code = code.substring(0, startIndex) + replacement + code.substring(endIndex);
  fs.writeFileSync('src/components/ProductModal.tsx', code);
  console.log("Patched modal UI 2");
} else {
  console.log("Not found");
}
