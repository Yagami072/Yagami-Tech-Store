const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Import vibrate
if (!code.includes('vibrate')) {
  code = code.replace(
    'import { motion, AnimatePresence } from "motion/react";',
    'import { motion, AnimatePresence } from "motion/react";\nimport { vibrate } from "./utils/haptics";'
  );
}

// Add state for loadedImages
if (!code.includes('loadedImages')) {
  code = code.replace(
    'const [isQuoteOpen, setIsQuoteOpen] = useState(false);',
    'const [isQuoteOpen, setIsQuoteOpen] = useState(false);\n  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});'
  );
}

// Add vibrate to addToQuote
code = code.replace(
  'setAddedAnimationId(product.id);',
  'setAddedAnimationId(product.id);\n      vibrate(50);'
);

// Add shimmer to regular product image
const oldProductImg = `<img 
                        src={getOptimizedImageUrl(product.images[0], 400)} 
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />`;

const newProductImg = `{!loadedImages[product.id] && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite] shimmer-bg" />
                      )}
                      <img 
                        src={getOptimizedImageUrl(product.images[0], 400)} 
                        alt={product.title}
                        onLoad={() => setLoadedImages(prev => ({...prev, [product.id]: true}))}
                        className={\`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 \${loadedImages[product.id] ? 'opacity-100' : 'opacity-0'}\`}
                        referrerPolicy="no-referrer"
                      />`;

code = code.replace(oldProductImg, newProductImg);

// Add shimmer to quick add image
const oldQuickAddImg = `<img src={getOptimizedImageUrl(quickAddProduct.images[0], 100)} alt={quickAddProduct.title} className="w-12 h-12 rounded-xl object-cover shadow-sm" />`;

const newQuickAddImg = `<div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-sm shrink-0">
                      {!loadedImages['quick-'+quickAddProduct.id] && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite] shimmer-bg" />
                      )}
                      <img 
                        src={getOptimizedImageUrl(quickAddProduct.images[0], 100)} 
                        alt={quickAddProduct.title}
                        onLoad={() => setLoadedImages(prev => ({...prev, ['quick-'+quickAddProduct.id]: true}))}
                        className={\`w-full h-full object-cover transition-opacity duration-300 \${loadedImages['quick-'+quickAddProduct.id] ? 'opacity-100' : 'opacity-0'}\`}
                        referrerPolicy="no-referrer"
                      />
                    </div>`;

code = code.replace(oldQuickAddImg, newQuickAddImg);

fs.writeFileSync('src/App.tsx', code);
