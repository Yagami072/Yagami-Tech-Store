import fs from 'fs';
let code = fs.readFileSync('src/components/DigitalCatalogs.tsx', 'utf-8');
code = code.replace(
  '                        allowFullScreen \n                        title={cat.title}\n                        loading="lazy"\n                      ></iframe>\n                    </div>\n                  ) : (',
  '                        allowFullScreen \n                        title={cat.title}\n                      ></iframe>\n                      <div className="absolute top-4 right-4 bg-zinc-900/80 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer hover:bg-zinc-800 transition-colors" onClick={() => window.open(cat.embedUrl, "_blank")}>\n                        Abrir en pantalla completa\n                      </div>\n                    </div>\n                  ) : ('
);
code = code.replace('className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-xl overflow-hidden mt-4 shadow-inner" style={{ height: \'75vh\', minHeight: \'600px\' }}', 'className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-xl overflow-hidden mt-4 shadow-inner relative" style={{ height: \'75vh\', minHeight: \'600px\' }}');
fs.writeFileSync('src/components/DigitalCatalogs.tsx', code);
