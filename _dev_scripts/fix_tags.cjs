const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace('      </nav>      </nav>', '      </nav>');

fs.writeFileSync('src/App.tsx', content);
