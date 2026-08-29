const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// The current shareProductWhatsApp function builds the message text. We just need to add the actual link.
// Since we now have React Router paths like /producto/123, we can generate a full URL for the product.

code = code.replace(
  '    if (product.categoria) {\n      message += `• Categoría: ${product.categoria}\\n`;\n    }',
  '    if (product.categoria) {\n      message += `• Categoría: ${product.categoria}\\n`;\n    }\n    \n    // Add product direct link\n    const productLink = `${window.location.origin}/producto/${encodeURIComponent(product.handle || product.id)}`;\n    message += `\\n🔗 Ver producto: ${productLink}\\n`;'
);

// We also need to add url to navigator.share
code = code.replace(
  'text: message,\n            files: [file]',
  'text: message,\n            url: productLink,\n            files: [file]'
);

fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED shareProductWhatsApp link");
