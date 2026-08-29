const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const startMarker = `{/* General Support WhatsApp Button */}`;
const endMarker = `{/* Admin Login Modal */}`;

const startIndex = appCode.indexOf(startMarker);
const endIndex = appCode.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const content = appCode.substring(startIndex + startMarker.length, endIndex);

const componentCode = `import { motion, AnimationControls } from 'motion/react';
import { MessageCircle } from 'lucide-react';

interface SupportWhatsAppButtonProps {
  controls: AnimationControls;
}

export function SupportWhatsAppButton({ controls }: SupportWhatsAppButtonProps) {
  return (
    ${content.trim()}
  );
}
`;

fs.writeFileSync('src/components/SupportWhatsAppButton.tsx', componentCode);

const propsString = `<SupportWhatsAppButton controls={controls} />\n\n      `;

const newAppCode = appCode.substring(0, startIndex) + propsString + appCode.substring(endIndex);
fs.writeFileSync('src/App.tsx', newAppCode);

let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
if (!finalAppCode.includes("import { SupportWhatsAppButton }")) {
  const importStatement = `import { SupportWhatsAppButton } from "./components/SupportWhatsAppButton";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}
// Clean up ArrowUp import
finalAppCode = finalAppCode.replace(/MessageCircle, /, "");
finalAppCode = finalAppCode.replace(/import \{ FileText, Check \} from "lucide-react";/, 'import { FileText, Check } from "lucide-react";'); // Just clean it up
fs.writeFileSync('src/App.tsx', finalAppCode);

console.log("EXTRACTED");
