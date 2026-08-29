const fs = require('fs');
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const startMarker = `{/* Toast Notification */}`;
const endMarker = `<MobileSearchModal`;

const startIndex = appCode.indexOf(startMarker);
const endIndex = appCode.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const content = appCode.substring(startIndex + startMarker.length, endIndex);

const componentCode = `import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';

interface ToastNotificationProps {
  toastMessage: string | null;
}

export function ToastNotification({ toastMessage }: ToastNotificationProps) {
  return (
    <AnimatePresence>
      ${content.replace(/^[\s\S]*?<AnimatePresence>/, "").replace(/<\/AnimatePresence>[\s\S]*$/, "")}
    </AnimatePresence>
  );
}
`;

fs.writeFileSync('src/components/ToastNotification.tsx', componentCode);

const propsString = `<ToastNotification toastMessage={toastMessage} />\n\n      `;

const newAppCode = appCode.substring(0, startIndex) + propsString + appCode.substring(endIndex);
fs.writeFileSync('src/App.tsx', newAppCode);

let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
if (!finalAppCode.includes("import { ToastNotification }")) {
  const importStatement = `import { ToastNotification } from "./components/ToastNotification";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}
// Clean up Check import
finalAppCode = finalAppCode.replace(/Check, /, "");
finalAppCode = finalAppCode.replace(/, Check/, "");
fs.writeFileSync('src/App.tsx', finalAppCode);

console.log("EXTRACTED");
