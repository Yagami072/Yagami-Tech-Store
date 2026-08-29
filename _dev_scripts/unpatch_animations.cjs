const fs = require('fs');

const filesToPatch = [
  'src/App.tsx',
  'src/components/QuoteDrawer.tsx',
  'src/components/TiltCard.tsx',
  'src/components/ImageWithSkeleton.tsx',
  'src/components/ZoomableImage.tsx',
  'src/components/FlyingCartItem.tsx'
];

filesToPatch.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf-8');
  
  content = content.replace(/ transform-gpu/g, '');
  content = content.replace(/ will-change-\[transform,opacity\]/g, '');
  content = content.replace(/ will-change-transform/g, '');

  fs.writeFileSync(file, content);
});
console.log("Unpatched animations");
