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
  
  // Replace backdrop-blur with sm:backdrop-blur to disable on small screens
  content = content.replace(/\bbackdrop-blur-/g, 'md:backdrop-blur-');
  
  // Also adjust background colors to be more solid on mobile since we remove blur
  // E.g., bg-white/90 -> bg-white md:bg-white/90
  content = content.replace(/bg-white\/90/g, 'bg-white md:bg-white/90');
  content = content.replace(/bg-\[\#0a0a0a\]\/90/g, 'bg-[#0a0a0a] md:bg-[#0a0a0a]/90');
  
  content = content.replace(/bg-white\/70/g, 'bg-white md:bg-white/70');
  content = content.replace(/bg-\[\#0a0a0a\]\/50/g, 'bg-zinc-900 md:bg-[#0a0a0a]/50');

  content = content.replace(/bg-black\/60/g, 'bg-black/90 md:bg-black/60');
  content = content.replace(/bg-black\/80/g, 'bg-black/95 md:bg-black/80');

  fs.writeFileSync(file, content);
});
console.log("Patched blur");
