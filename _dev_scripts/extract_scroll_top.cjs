const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const scrollStartMarker = `{/* Scroll to Top Button */}`;
const scrollEndMarker = `{/* General Support WhatsApp Button */}`;

const startIndex = appCode.indexOf(scrollStartMarker);
const endIndex = appCode.indexOf(scrollEndMarker);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const scrollContent = appCode.substring(startIndex + scrollStartMarker.length, endIndex);

const componentCode = `import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopProps {
  showScrollTop: boolean;
}

export function ScrollToTop({ showScrollTop }: ScrollToTopProps) {
  return (
    <AnimatePresence>
      ${scrollContent.replace(/^[\s\S]*?<AnimatePresence>/, "").replace(/<\/AnimatePresence>[\s\S]*$/, "")}
    </AnimatePresence>
  );
}
`;

fs.writeFileSync('src/components/ScrollToTop.tsx', componentCode);

const propsString = `<ScrollToTop showScrollTop={showScrollTop} />\n\n      `;

const newAppCode = appCode.substring(0, startIndex) + propsString + appCode.substring(endIndex);
fs.writeFileSync('src/App.tsx', newAppCode);

let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
if (!finalAppCode.includes("import { ScrollToTop }")) {
  const importStatement = `import { ScrollToTop } from "./components/ScrollToTop";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}
// Clean up ArrowUp import
finalAppCode = finalAppCode.replace(/ArrowUp, /, "");
fs.writeFileSync('src/App.tsx', finalAppCode);

console.log("EXTRACTED");
