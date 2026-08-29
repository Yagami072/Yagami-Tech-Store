import { Home, Search, FileText, User, BookOpen } from 'lucide-react';

interface MobileBottomNavProps {
  isVisible: boolean;
  activeAppTab: string;
  setActiveAppTab: (tab: "search" | "home" | "quote" | "profile" | "catalogs") => void;
  setIsQuoteOpen: (isOpen: boolean) => void;
  setShowAdminLogin: (show: boolean) => void;
  quoteTotalCount: number;
}

import React from 'react';

export const MobileBottomNav = React.memo(function MobileBottomNav({
  isVisible,
  activeAppTab,
  setActiveAppTab,
  setIsQuoteOpen,
  setShowAdminLogin,
  quoteTotalCount
}: MobileBottomNavProps) {
  if (!isVisible) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[70] bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 pb-2 sm:pb-4">
      <div className="flex items-center justify-around px-2 py-2">
        <button
          onClick={() => {
            setActiveAppTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center w-12 h-10 transition-colors ${activeAppTab === 'home' ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400'}`}
        >
          <Home className="w-5 h-5" strokeWidth={activeAppTab === 'home' ? 2.5 : 2} />
        </button>
          
        <button
          onClick={() => {
            setActiveAppTab('search');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => {
              document.getElementById('mobile-search-modal-input')?.focus();
            }, 100);
          }}
          className={`flex flex-col items-center justify-center w-12 h-10 transition-colors ${activeAppTab === 'search' ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400'}`}
        >
          <Search className="w-5 h-5" strokeWidth={activeAppTab === 'search' ? 2.5 : 2} />
        </button>
          
        <button
          onClick={() => {
            setActiveAppTab('quote');
            setIsQuoteOpen(true);
          }}
          className={`flex flex-col items-center justify-center w-12 h-10 relative transition-colors ${activeAppTab === 'quote' ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400'}`}
        >
          <div className="relative">
            <FileText className="w-5 h-5" strokeWidth={activeAppTab === 'quote' ? 2.5 : 2} />
            {quoteTotalCount > 0 && (
              <span className="absolute -top-2 -right-2.5 bg-indigo-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white dark:border-[#0a0a0a]">
                {quoteTotalCount}
              </span>
            )}
          </div>
        </button>

        <button
          onClick={() => {
            setActiveAppTab('catalogs');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center w-12 h-10 transition-colors ${activeAppTab === 'catalogs' ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400'}`}
        >
          <BookOpen className="w-5 h-5" strokeWidth={activeAppTab === 'catalogs' ? 2.5 : 2} />
        </button>
        
        <button
          onClick={() => {
            setActiveAppTab('profile');
            setShowAdminLogin(true);
          }}
          className={`flex flex-col items-center justify-center w-12 h-10 transition-colors ${activeAppTab === 'profile' ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400'}`}
        >
          <User className="w-5 h-5" strokeWidth={activeAppTab === 'profile' ? 2.5 : 2} />
        </button>
      </div>
    </div>
  );
});
