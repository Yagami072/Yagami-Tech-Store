const fs = require('fs');

const files = [
  'src/App.tsx',
  'src/components/QuoteDrawer.tsx',
  'src/components/TiltCard.tsx',
  'src/components/ImageWithSkeleton.tsx',
  'src/components/ZoomableImage.tsx',
  'src/components/FlyingCartItem.tsx'
];

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf-8');
  
  // Replace anything that has transition- with hw-accelerate if not already there
  // Actually, let's just target the known slow animations:
  
  // 1. App.tsx
  // Modals
  content = content.replace(/will-change-\[transform,opacity\]/g, 'will-change-[transform,opacity] hw-accelerate');
  content = content.replace(/will-change-transform/g, 'will-change-transform hw-accelerate');
  
  // Cards
  content = content.replace(/transition-all duration-500 border/g, 'transition-all duration-500 border hw-accelerate');
  
  // Nav
  content = content.replace(/backdrop-blur-xl border-b/g, 'backdrop-blur-xl border-b hw-accelerate');
  
  // Drawer
  content = content.replace(/animate-in slide-in-from-right/g, 'animate-in slide-in-from-right hw-accelerate');
  
  fs.writeFileSync(file, content);
});
console.log("Applied hw-accelerate");
