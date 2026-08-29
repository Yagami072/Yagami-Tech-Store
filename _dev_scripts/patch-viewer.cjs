let fs = require('fs');
let code = fs.readFileSync('src/components/NativePdfViewer.tsx', 'utf8');

code = code.replace(/setDownloadProgress\(Math\.round\(\(loaded \/ total\) \* 100\)\);/, `setDownloadProgress(Math.round((loaded / total) * 100));`);
code = code.replace(/\} else \{/, `} else { setDownloadProgress(Math.min(99, Math.round(loaded / 1000000))); }`);

// Oh wait, my replace is sloppy. Let's do it cleaner.
