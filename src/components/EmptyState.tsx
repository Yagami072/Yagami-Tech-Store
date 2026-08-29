import { ShoppingBag } from 'lucide-react';

interface EmptyStateProps {
  searchQuery: string;
  selectedCategory: string;
  selectedMarca: string;
  onClearFilters: () => void;
}

export function EmptyState({ searchQuery, selectedCategory, selectedMarca, onClearFilters }: EmptyStateProps) {
  return (
    <div className="text-center py-16 bg-white dark:bg-zinc-800 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-700 px-4">
              <ShoppingBag className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200 mb-1">Sin resultados</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-md mx-auto mb-4">
                {searchQuery
                  ? `No se encontraron productos que coincidan con "${searchQuery}".`
                  : "No hay productos disponibles en esta categoría."}
              </p>
              {(searchQuery || selectedCategory !== "TODOS" || selectedMarca !== "TODAS") && (
                <button
                  onClick={onClearFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-4 py-2 rounded-xl transition-colors"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
  );
}
