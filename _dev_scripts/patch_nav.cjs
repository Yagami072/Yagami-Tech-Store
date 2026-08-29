const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(/setIsNavCollapsed\(prev => prev \? prev : true\);/g, '');
code = code.replace(/setIsNavCollapsed\(prev => !prev \? prev : false\);/g, '');

const oldClass = 'className={`grid transition-all duration-300 ease-in-out  ${isNavCollapsed ? \\'grid-rows-[0fr] opacity-0\\' : \\'grid-rows-[1fr] opacity-100\\'}`}';
const newClass = 'className="grid transition-all duration-300 ease-in-out grid-rows-[1fr] opacity-100"';

code = code.replace(oldClass, newClass);

fs.writeFileSync('src/App.tsx', code);
