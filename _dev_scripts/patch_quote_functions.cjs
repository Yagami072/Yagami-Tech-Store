const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const funcsToAdd = `
  const sendWhatsAppQuote = () => {
    const text = quoteItems.map(i => \`- \${i.quantity}x \${i.title} \${i.variantTitle ? \`(\${i.variantTitle})\` : ''} - \$\${(i.price * i.quantity).toFixed(2)}\`).join('\\n');
    const fullText = \`Hola, me gustaría cotizar los siguientes productos:\\n\\n\${text}\\n\\nTotal: \$\${quoteTotalAmount.toFixed(2)} MXN\`;
    window.open(\`https://wa.me/?text=\${encodeURIComponent(fullText)}\`, '_blank');
  };

  const generateQuotePDF = async () => {
    // Generate a basic PDF list for the quote
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();
    let y = 20;
    
    doc.setFontSize(20);
    doc.text('Cotización de Productos', 14, y);
    y += 15;
    
    doc.setFontSize(12);
    quoteItems.forEach(item => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      const title = \`- \${item.quantity}x \${item.title} \${item.variantTitle ? \`(\${item.variantTitle})\` : ''}\`;
      const price = \`\$\${(item.price * item.quantity).toFixed(2)}\`;
      doc.text(title, 14, y);
      doc.text(price, 170, y, { align: 'right' });
      y += 10;
    });
    
    y += 10;
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text('Total:', 14, y);
    doc.text(\`\$\${quoteTotalAmount.toFixed(2)} MXN\`, 170, y, { align: 'right' });
    
    doc.save('Cotizacion.pdf');
  };
`;

code = code.replace('const clearQuote = () => {', funcsToAdd + '\n  const clearQuote = () => {');

fs.writeFileSync('src/App.tsx', code);
