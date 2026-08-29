const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = `  const generateQuotePDF = async () => {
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
      const price = \`\${(item.price * item.quantity).toFixed(2)}\`;
      doc.text(title, 14, y);
      doc.text(price, 170, y, { align: 'right' });
      y += 10;
    });
    
    y += 10;
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text('Total:', 14, y);
    doc.text(\`\${quoteTotalAmount.toFixed(2)} MXN\`, 170, y, { align: 'right' });
    
    doc.save('Cotizacion.pdf');
  };`;

const replacement = `  const generateQuotePDF = async () => {
    // Generate an elegant PDF quote
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
    
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let y = 60;
    
    // Header Background
    doc.setFillColor(249, 250, 251); 
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    
    doc.setFillColor(24, 24, 27); // Zinc 900
    doc.rect(0, 0, pageWidth, 120, 'F');
    
    // Gold Accent
    doc.setFillColor(212, 175, 55); 
    doc.rect(0, 120, pageWidth, 4, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.setFont("helvetica", "bold");
    doc.text('COTIZACIÓN', 40, 70);
    
    const today = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(\`FECHA: \${today.toUpperCase()}\`, 40, 95);
    
    y = 160;
    
    // Table Header
    doc.setFillColor(243, 244, 246);
    doc.rect(40, y, pageWidth - 80, 30, 'F');
    
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text('CANT', 50, y + 20);
    doc.text('PRODUCTO', 100, y + 20);
    doc.text('PRECIO', pageWidth - 140, y + 20);
    doc.text('SUBTOTAL', pageWidth - 50, y + 20, { align: 'right' });
    
    y += 50;
    
    doc.setTextColor(51, 65, 85);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    
    quoteItems.forEach(item => {
      if (y > pageHeight - 100) {
        doc.addPage();
        doc.setFillColor(249, 250, 251); 
        doc.rect(0, 0, pageWidth, pageHeight, 'F');
        y = 60;
      }
      
      const title = \`\${item.title}\`;
      const variantText = item.variantTitle ? \`Talla/Variante: \${item.variantTitle}\` : '';
      
      doc.setFont("helvetica", "bold");
      doc.text(\`\${item.quantity}\`, 55, y);
      
      doc.setFont("helvetica", "bold");
      doc.text(title, 100, y);
      
      if (variantText) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(9);
          doc.setTextColor(148, 163, 184);
          doc.text(variantText, 100, y + 14);
          doc.setFontSize(11);
          doc.setTextColor(51, 65, 85);
      }
      
      doc.setFont("helvetica", "normal");
      doc.text(\`$\${item.price.toFixed(2)}\`, pageWidth - 140, y);
      
      doc.setFont("helvetica", "bold");
      doc.text(\`$\${(item.price * item.quantity).toFixed(2)}\`, pageWidth - 50, y, { align: 'right' });
      
      y += 30;
      
      // Separator
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(1);
      doc.line(40, y - 10, pageWidth - 40, y - 10);
    });
    
    y += 20;
    
    if (y > pageHeight - 120) {
        doc.addPage();
        doc.setFillColor(249, 250, 251); 
        doc.rect(0, 0, pageWidth, pageHeight, 'F');
        y = 60;
    }
    
    doc.setFillColor(24, 24, 27); // Zinc 900
    doc.roundedRect(pageWidth - 280, y, 240, 50, 8, 8, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text('TOTAL:', pageWidth - 260, y + 30);
    
    doc.setTextColor(212, 175, 55); // Gold
    doc.text(\`$\${quoteTotalAmount.toFixed(2)} MXN\`, pageWidth - 60, y + 30, { align: 'right' });
    
    doc.save('Cotizacion.pdf');
  };`;

if (content.includes(targetStr)) {
  fs.writeFileSync('src/App.tsx', content.replace(targetStr, replacement));
  console.log('Successfully patched quote PDF in src/App.tsx');
} else {
  console.log('Target string for quote PDF not found!');
  // Try to find it loosely
  if (content.includes("const generateQuotePDF = async () => {")) {
      console.log("Function found, maybe spacing is wrong.");
  }
}
