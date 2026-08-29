const fs = require('fs');

let supportCode = fs.readFileSync('src/components/SupportWhatsAppButton.tsx', 'utf-8');
supportCode = supportCode.replace(/import \{ motion, any \} from 'motion\/react';/, `import { motion } from 'motion/react';`);
supportCode = supportCode.replace(/controls: AnimationControls;/, `controls: any;`);
fs.writeFileSync('src/components/SupportWhatsAppButton.tsx', supportCode);

console.log("FIXED LINT");
