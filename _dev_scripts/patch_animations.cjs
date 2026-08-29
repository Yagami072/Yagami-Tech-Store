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
  
  // Replace transition classes to include transform-gpu
  content = content.replace(/transition-all(?! transform-gpu)/g, 'transition-all transform-gpu');
  content = content.replace(/transition-transform(?! transform-gpu)/g, 'transition-transform transform-gpu');
  content = content.replace(/transition-opacity(?! transform-gpu)/g, 'transition-opacity transform-gpu');
  content = content.replace(/transition-colors(?! transform-gpu)/g, 'transition-colors transform-gpu');
  
  // For quote drawer animate-in
  content = content.replace(/animate-in slide-in-from-right(?! transform-gpu)/g, 'animate-in slide-in-from-right transform-gpu will-change-[transform,opacity]');
  
  // FlyingCartItem animate
  content = content.replace(/className="fixed z-\[9999\]/g, 'className="fixed z-[9999] transform-gpu will-change-transform');

  fs.writeFileSync(file, content);
});
console.log("Patched animations");
