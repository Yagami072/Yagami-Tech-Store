const fs = require('fs');
let code = fs.readFileSync('src/components/HeroBanner.tsx', 'utf-8');

code = code.replace(/key=\\{\\\`cat-\\\$\\{currentIndex\\}\\\`\\}/g, 'key={`cat-${currentIndex}`}');
code = code.replace(/key=\\{\\\`title-\\\$\\{currentIndex\\}\\\`\\}/g, 'key={`title-${currentIndex}`}');
code = code.replace(/key=\\{\\\`desc-\\\$\\{currentIndex\\}\\\`\\}/g, 'key={`desc-${currentIndex}`}');
code = code.replace(/className=\\{\\\`h-1\\.5 transition-all duration-300 \\\$\\{idx === currentIndex \\? "w-8 bg-white" : "w-4 bg-white\\/30 hover:bg-white\\/50"\\}\\\`\\}/g, 'className={`h-1.5 transition-all duration-300 ${idx === currentIndex ? "w-8 bg-white" : "w-4 bg-white/30 hover:bg-white/50"}`}');
code = code.replace(/aria-label=\\{\\\`Go to slide \\\$\\{idx \\+ 1\\}\\\`\\}/g, 'aria-label={`Go to slide ${idx + 1}`}');

fs.writeFileSync('src/components/HeroBanner.tsx', code);
