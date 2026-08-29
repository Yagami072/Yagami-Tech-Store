import { AlertCircle, RefreshCw } from 'lucide-react';

interface LoadingStateProps {
  loading: boolean;
  error: string | null;
  mobileCols: 1 | 2;
}

export function LoadingState({ loading, error, mobileCols }: LoadingStateProps) {
  if (loading) {
    return (
      <div className={`grid gap-3 sm:gap-6 ${
        mobileCols === 1 
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
          : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
      }`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-white dark:bg-zinc-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-zinc-100 dark:border-zinc-700 flex flex-col animate-pulse">
            <div className="bg-zinc-200 dark:bg-zinc-700 aspect-[4/3] w-full"></div>
            <div className="p-3 sm:p-5 flex flex-col flex-grow">
              <div className="h-2.5 sm:h-3 bg-zinc-200 dark:bg-zinc-700 rounded-full w-1/3 mb-2"></div>
              <div className="h-4 sm:h-5 bg-zinc-200 dark:bg-zinc-700 rounded-md w-3/4 mb-1"></div>
              <div className="h-4 sm:h-5 bg-zinc-200 dark:bg-zinc-700 rounded-md w-1/2 mb-4"></div>
                
              <div className="mt-auto pt-2 space-y-3">
                <div className="h-4 sm:h-5 bg-zinc-100 dark:bg-zinc-700/50 rounded-md w-1/3"></div>
                <div className="flex justify-between items-center pt-2 border-t border-zinc-50 dark:border-zinc-700">
                  <div className="h-6 sm:h-8 bg-zinc-200 dark:bg-zinc-700 rounded-md w-1/3"></div>
                  <div className="h-6 sm:h-8 bg-zinc-200 dark:bg-zinc-700 rounded-xl w-16 sm:w-24"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/30 p-6 rounded-2xl flex items-center justify-center gap-4 text-red-700 dark:text-red-400 max-w-2xl mx-auto border border-red-100 dark:border-red-800/30">
        <AlertCircle className="w-8 h-8 shrink-0" />
        <div>
          <p className="font-medium text-base">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 text-xs font-semibold text-red-800 dark:text-red-300 underline flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Reintentar
          </button>
        </div>
      </div>
    );
  }

  return null;
}
