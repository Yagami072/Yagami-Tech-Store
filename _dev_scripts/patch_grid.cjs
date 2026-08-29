const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldGridLoading = '${' + '\n              mobileCols === 1 \n                ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" \n                : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"\n            }';

const newGridLoading = '${' + '\n              mobileCols === 1 \n                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" \n                : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"\n            }';

code = code.replace(oldGridLoading, newGridLoading);


const oldGridMain = '${' + '\n                mobileCols === 1\n                  ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"\n                  : "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"\n              }';

const newGridMain = '${' + '\n                mobileCols === 1\n                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"\n                  : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"\n              }';

code = code.replace(oldGridMain, newGridMain);

fs.writeFileSync('src/App.tsx', code);
