import fs from 'fs';
let content = fs.readFileSync('src/components/MobileBottomNav.tsx', 'utf-8');
content = content.replace(
  "import { Home, Search, FileText, User } from 'lucide-react';",
  "import { Home, Search, FileText, User, BookOpen } from 'lucide-react';"
);
content = content.replace(
  "setActiveAppTab: (tab: \"search\" | \"home\" | \"quote\" | \"profile\") => void;",
  "setActiveAppTab: (tab: \"search\" | \"home\" | \"quote\" | \"profile\" | \"catalogs\") => void;"
);

// We need to add it before the Profile button
const insertPoint = `        <button
          onClick={() => {
            setActiveAppTab('profile');
            setShowAdminLogin(true);
          }}`;

const newButton = `        <button
          onClick={() => {
            setActiveAppTab('catalogs');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={\`flex flex-col items-center justify-center w-12 h-10 transition-colors \${activeAppTab === 'catalogs' ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400'}\`}
        >
          <BookOpen className="w-5 h-5" strokeWidth={activeAppTab === 'catalogs' ? 2.5 : 2} />
        </button>
        
        <button
          onClick={() => {
            setActiveAppTab('profile');
            setShowAdminLogin(true);
          }}`;

content = content.replace(insertPoint, newButton);
fs.writeFileSync('src/components/MobileBottomNav.tsx', content);
