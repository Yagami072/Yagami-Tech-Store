import fs from 'fs';
let code = fs.readFileSync('src/components/DigitalCatalogs.tsx', 'utf8');

const oldIframeHtml = `<div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-xl overflow-hidden mt-4 shadow-inner relative" style={{ height: '75vh', minHeight: '600px' }}>
                      <iframe 
                         src={cat.embedUrl} 
                         className="w-full h-full border-0" 
                         allowFullScreen 
                         title={cat.title}
                      ></iframe>
                      <a href={cat.embedUrl} target="_blank" rel="noopener noreferrer" className="absolute top-4 right-4 bg-zinc-900/80 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer hover:bg-zinc-800 transition-colors">
                        Abrir en pantalla completa
                      </a>
                    </div>`;

const newIframeHtml = `<div className="w-full flex flex-col mt-4 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700">
                      <div className="bg-zinc-50 dark:bg-zinc-800/50 p-3 sm:p-4 border-b border-zinc-200 dark:border-zinc-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start sm:items-center gap-2 text-zinc-600 dark:text-zinc-300">
                           <AlertCircle className="w-5 h-5 shrink-0 text-indigo-500" />
                           <span className="text-sm">Si tienes problemas para visualizar el catálogo en tu dispositivo, ábrelo en una nueva pestaña.</span>
                        </div>
                        <a 
                           href={cat.embedUrl} 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           className="shrink-0 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors text-center shadow-sm"
                        >
                           Abrir Catálogo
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
                    </div>`;

code = code.replace(oldIframeHtml, newIframeHtml);
fs.writeFileSync('src/components/DigitalCatalogs.tsx', code);
