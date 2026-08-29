const fs = require('fs');

// 1. TiltCard
let tilt = fs.readFileSync('src/components/TiltCard.tsx', 'utf-8');
tilt = tilt.replace('className={className}', 'className={`${className || ""} will-change-transform`}');
fs.writeFileSync('src/components/TiltCard.tsx', tilt);

// 2. FlyingCartItem
let flying = fs.readFileSync('src/components/FlyingCartItem.tsx', 'utf-8');
flying = flying.replace('className="fixed z-[9999]', 'className="fixed z-[9999] will-change-[transform,opacity]');
fs.writeFileSync('src/components/FlyingCartItem.tsx', flying);

// 3. QuoteDrawer
let drawer = fs.readFileSync('src/components/QuoteDrawer.tsx', 'utf-8');
drawer = drawer.replace('animate-in slide-in-from-right duration-300', 'animate-in slide-in-from-right duration-300 will-change-transform');
fs.writeFileSync('src/components/QuoteDrawer.tsx', drawer);

// 4. App.tsx (Modal and floating buttons)
let app = fs.readFileSync('src/App.tsx', 'utf-8');
// Modal container
app = app.replace('className="bg-white dark:bg-zinc-800 w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl relative my-auto max-h-[92vh]"', 'className="bg-white dark:bg-zinc-800 w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl relative my-auto max-h-[92vh] will-change-[transform,opacity]"');
// Floating Buttons
// ArrowUp
app = app.replace('p-2.5 rounded-full shadow-sm transition-colors flex', 'p-2.5 rounded-full shadow-sm transition-colors flex will-change-[transform,opacity]');
// WhatsApp
app = app.replace('p-3.5 rounded-full shadow-lg hover:shadow-xl transition-all group flex', 'p-3.5 rounded-full shadow-lg hover:shadow-xl transition-all group flex will-change-[transform,opacity]');
// Quote Button (if there's one with transform)
app = app.replace('transition-colors border border-indigo-500"', 'transition-colors border border-indigo-500 will-change-transform"');

fs.writeFileSync('src/App.tsx', app);
console.log("HW acceleration applied");
