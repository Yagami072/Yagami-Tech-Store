const fs = require('fs');

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');

const loadingStartMarker = `{/* Loading State */}`;
const loadingEndMarker = `          ) : filteredProducts.length === 0 ? (`;

const startIndex = appCode.indexOf(loadingStartMarker);
const endIndex = appCode.indexOf(loadingEndMarker);

if (startIndex === -1 || endIndex === -1) {
  console.log("NOT FOUND");
  process.exit(1);
}

const loadingContent = appCode.substring(startIndex, endIndex);

const componentCode = `import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface LoadingStateProps {
  loading: boolean;
  error: string | null;
  mobileCols: 1 | 2;
}

export function LoadingState({ loading, error, mobileCols }: LoadingStateProps) {
  if (loading) {
    return (
      <div className={\`grid gap-3 sm:gap-6 \${
        mobileCols === 1 
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
          : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
      }\`}>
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
`;

fs.writeFileSync('src/components/LoadingState.tsx', componentCode);

// We need to replace the logic in App.tsx
// It's a ternary: {loading ? (...) : error ? (...) : filteredProducts.length === 0 ? (...) : ...}
// We can change it to:
// {loading || error ? <LoadingState loading={loading} error={error} mobileCols={mobileCols} /> : filteredProducts.length === 0 ? (...) : ...}

const newAppCode = appCode.substring(0, startIndex) + 
  `{loading || error ? (
            <LoadingState loading={loading} error={error} mobileCols={mobileCols} />
          ) : filteredProducts.length === 0 ? (` + 
  appCode.substring(endIndex + loadingEndMarker.length);

fs.writeFileSync('src/App.tsx', newAppCode);

let finalAppCode = fs.readFileSync('src/App.tsx', 'utf-8');
if (!finalAppCode.includes("import { LoadingState }")) {
  const importStatement = `import { LoadingState } from "./components/LoadingState";\n`;
  const lastImportIndex = finalAppCode.lastIndexOf("import ");
  const endOfLastImport = finalAppCode.indexOf("\n", lastImportIndex) + 1;
  finalAppCode = finalAppCode.substring(0, endOfLastImport) + importStatement + finalAppCode.substring(endOfLastImport);
  fs.writeFileSync('src/App.tsx', finalAppCode);
}

console.log("EXTRACTED");
