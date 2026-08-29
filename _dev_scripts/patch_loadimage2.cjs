const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `      const loadImage = (url: string): Promise<HTMLImageElement> => {
          return new Promise((resolve, reject) => {
              const img = new Image();
              img.crossOrigin = 'Anonymous';
              img.onload = () => resolve(img);
              img.onerror = () => reject(new Error("Failed to load image"));
              // Use wsrv.nl as a reliable image proxy with CORS headers
              img.src = \`https://wsrv.nl/?url=\${encodeURIComponent(url)}&output=jpeg&q=80\`;
          });
      };`;

const replacement = `      const loadImage = (url: string): Promise<HTMLImageElement> => {
          return new Promise((resolve, reject) => {
              const img = new Image();
              img.crossOrigin = 'Anonymous';
              img.onload = () => resolve(img);
              img.onerror = () => reject(new Error("Failed to load image"));
              
              if (url.startsWith('/')) {
                  img.src = url;
              } else {
                  let targetUrl = url;
                  if (url.startsWith('//')) {
                      targetUrl = 'https:' + url;
                  }
                  img.src = \`/api/image-proxy?url=\${encodeURIComponent(targetUrl)}\`;
              }
          });
      };`;

if (content.includes(targetStr)) {
  fs.writeFileSync('src/App.tsx', content.replace(targetStr, replacement));
  console.log('Successfully patched loadImage in src/App.tsx');
} else {
  console.log('Target string for loadImage not found!');
}
