import fs from 'fs';
let code = fs.readFileSync('src/components/DigitalCatalogs.tsx', 'utf8');

const startIdx = code.indexOf('{cat.embedUrl ? (');
const endIdx = code.indexOf(') : (', startIdx);

if (startIdx > -1 && endIdx > -1) {
  const newHtml = `{cat.embedUrl ? (
                    <div className="w-full flex flex-col mt-4 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700">
                      <div className="bg-zinc-50 dark:bg-zinc-800/50 p-3 sm:p-4 border-b border-zinc-200 dark:border-zinc-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start sm:items-center gap-2 text-zinc-600 dark:text-zinc-300">
                           <AlertCircle className="w-5 h-5 shrink-0 text-indigo-500" />
                           <span className="text-sm">¿El catálogo se muestra en blanco? Tu navegador podría estar bloqueándolo. Ábrelo directo aquí:</span>
                        </div>
                        <a 
                           href={cat.embedUrl} 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           className="shrink-0 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors text-center shadow-sm"
                        >
                           Abrir Catálogo Completo
                        </a>
                      </div>
                      <div className="w-full bg-zinc-100 dark:bg-zinc-900 relative" style={{ height: '75vh', minHeight: '600px' }}>
                        <iframe 
                           src={cat.embedUrl} 
                           className="absolute inset-0 w-full h-full border-0 bg-white" 
                           allowFullScreen 
                           title={cat.title}
                        ></iframe>
                      </div>
                    </div>
                  `;
  code = code.substring(0, startIdx) + newHtml + code.substring(endIdx);
  fs.writeFileSync('src/components/DigitalCatalogs.tsx', code);
} else {
  console.log("NOT FOUND");
}
