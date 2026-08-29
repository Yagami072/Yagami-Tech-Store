const fs = require('fs');
let topNav = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');

const target = '{onOpenSemanticSearch && (';
const replacement = '{(onOpenSemanticSearch && (selectedMarca === "TODAS" || selectedMarca.toUpperCase() === "VIANNEY")) && (';

topNav = topNav.replace(target, replacement);
topNav = topNav.replace(target, replacement);

fs.writeFileSync('src/components/TopNavigation.tsx', topNav);
