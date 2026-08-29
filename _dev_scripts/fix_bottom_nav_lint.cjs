const fs = require('fs');

// Fix MobileBottomNav.tsx
let navCode = fs.readFileSync('src/components/MobileBottomNav.tsx', 'utf-8');
navCode = navCode.replace(`import React from 'react';\n`, ``);
navCode = navCode.replace(
  `setActiveAppTab: (tab: string) => void;`,
  `setActiveAppTab: (tab: "search" | "home" | "quote" | "profile") => void;`
);
fs.writeFileSync('src/components/MobileBottomNav.tsx', navCode);

// Fix App.tsx
let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
appCode = appCode.replace(`Home, User`, ``);
appCode = appCode.replace(`, , `, `, `); // Cleanup just in case
appCode = appCode.replace(`ArrowUp, }`, `ArrowUp }`);
fs.writeFileSync('src/App.tsx', appCode);

console.log("FIXED LINT");
