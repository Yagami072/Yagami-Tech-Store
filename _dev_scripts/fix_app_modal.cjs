const fs = require('fs');
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  'import { ProductDetailsModal } from "./components/ProductDetailsModal";',
  'import { ProductDetailsModal } from "./components/ProductDetailsModal";\nimport { SemanticSearchModal } from "./components/SemanticSearchModal";'
);

const target = `    </div>
  );
}`;

const modal = `
      <SemanticSearchModal 
        isOpen={isSemanticSearchOpen}
        onClose={() => setIsSemanticSearchOpen(false)}
        onSelectProduct={(p) => {
          setIsSemanticSearchOpen(false);
          const adaptedProduct = {
            id: p.ID_Producto || p.id || Math.random().toString(),
            title: p.Modelo || p.title,
            price: p.Precio_MXN?.toString() || p.price?.amount?.toString() || "0",
            sku: p.SKU || p.sku,
            images: [p.Imagen_URL || (p.media && p.media[0]?.url) || ""],
            url: p.URL_Producto || p.url,
            categoria: p.Tipo || p.product_type,
            marca: p.marca || "",
            etiquetas: [],
            variantes: []
          };
          setSelectedProduct(adaptedProduct as any);
        }}
        domain="catalogo-vianney.myshopify.com"
      />
    </div>
  );
}`;

if (!app.includes('<SemanticSearchModal')) {
  app = app.replace(target, modal);
}

fs.writeFileSync('src/App.tsx', app);
