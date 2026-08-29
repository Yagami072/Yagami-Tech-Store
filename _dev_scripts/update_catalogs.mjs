import fs from 'fs';

let code = fs.readFileSync('src/components/DigitalCatalogs.tsx', 'utf8');

// Add import
if (!code.includes("import { NativeCatalogViewer }")) {
  code = code.replace("import { motion, AnimatePresence } from 'motion/react';", "import { motion, AnimatePresence } from 'motion/react';\nimport { NativeCatalogViewer } from './NativeCatalogViewer';");
}

// Replace the AnimatePresence block with NativeCatalogViewer
const startIdx = code.indexOf('{/* Modal/Sheet Full Screen Estilo iOS */}');
if (startIdx > -1) {
  const newCode = `      {/* Visor Nativo */}
      <AnimatePresence>
        {selectedCatalog && (
          <NativeCatalogViewer 
            catalog={selectedCatalog} 
            onClose={() => setSelectedCatalog(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}`;
  code = code.substring(0, startIdx) + newCode;
  fs.writeFileSync('src/components/DigitalCatalogs.tsx', code);
}
