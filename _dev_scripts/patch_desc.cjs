const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf-8');

const startIndex = content.indexOf('let plainTextDesc = htmlDesc');
const endIndex = content.indexOf('const maxLines = Math.floor((descBoxHeight - 110 - titleOffset) / 18);');

if (startIndex === -1 || endIndex === -1) {
    console.error("Bounds not found");
    process.exit(1);
}

const replacement = `let plainTextDesc = htmlDesc
                  .replace(/<br\\s*\\/?>/gi, '\\n')
                  .replace(/<\\/p>/gi, '\\n\\n')
                  .replace(/<\\/li>/gi, '\\n')
                  .replace(/<li>/gi, '   \\'   ')
                  .replace(/<[^>]*>?/gm, '')
                  .trim()
                  .replace(/\\n{3,}/g, '\\n\\n');
                  
              plainTextDesc = plainTextDesc
                  .replace(/&nbsp;/g, ' ')
                  .replace(/&amp;/g, '&')
                  .replace(/&lt;/g, '<')
                  .replace(/&gt;/g, '>')
                  .replace(/&quot;/g, '"')
                  .replace(/&#39;/g, "'")
                  .replace(/&ntilde;/g, 'ñ')
                  .replace(/&Ntilde;/g, 'Ñ')
                  .replace(/&aacute;/g, 'á')
                  .replace(/&eacute;/g, 'é')                  
                  .replace(/&iacute;/g, 'í')
                  .replace(/&oacute;/g, 'ó')
                  .replace(/&uacute;/g, 'ú')
                  .replace(/&Aacute;/g, 'Á')
                  .replace(/&Eacute;/g, 'É')
                  .replace(/&Iacute;/g, 'Í')
                  .replace(/&Oacute;/g, 'Ó')
                  .replace(/&Uacute;/g, 'Ú')
                  .replace(/&middot;/g, '·');

              if (plainTextDesc) {
                  pdf.addPage();
                  pdf.setFillColor(243, 244, 246);
                  pdf.rect(0, 0, pageWidth, pageHeight, 'F');
                  
                  try {
                      const imgToUse = product.images.length > 1 ? product.images[1] : product.images[0];
                      const imgUrl2 = getOptimizedImageUrl(imgToUse, 1200);
                      const img2 = await loadImage(imgUrl2);
                      const imgRatio2 = img2.width / img2.height;
                      const pageRatio2 = pageWidth / pageHeight;
                      let drawWidth2, drawHeight2, x2, y2;
                      
                      if (imgRatio2 > pageRatio2) {
                          drawHeight2 = pageHeight;
                          drawWidth2 = drawHeight2 * imgRatio2;
                          x2 = (pageWidth - drawWidth2) / 2;
                          y2 = 0;
                      } else {
                          drawWidth2 = pageWidth;
                          drawHeight2 = drawWidth2 / imgRatio2;
                          x2 = 0;
                          y2 = (pageHeight - drawHeight2) / 2;
                      }
                      
                      const maxDim = 800;
                      let targetWidth2 = img2.width;
                      let targetHeight2 = img2.height;
                      if (targetWidth2 > maxDim || targetHeight2 > maxDim) {
                          if (targetWidth2 > targetHeight2) {
                              targetHeight2 = Math.round((maxDim / targetWidth2) * targetHeight2);
                              targetWidth2 = maxDim;
                          } else {
                              targetWidth2 = Math.round((maxDim / targetHeight2) * targetWidth2);
                              targetHeight2 = maxDim;
                          }
                      }
                      const canvas2 = document.createElement('canvas');
                      canvas2.width = targetWidth2;
                      canvas2.height = targetHeight2;
                      const ctx2 = canvas2.getContext('2d');
                      if (ctx2) {
                          ctx2.fillStyle = "#FFFFFF";
                          ctx2.fillRect(0,0,canvas2.width, canvas2.height);
                          ctx2.drawImage(img2, 0, 0, targetWidth2, targetHeight2);
                          const dataUrl2 = canvas2.toDataURL('image/jpeg', 0.65);
                          pdf.addImage(dataUrl2, 'JPEG', x2, y2, drawWidth2, drawHeight2);
                      }
                  } catch(e) {
                      console.error("Error loading second image", e);
                  }
                  
                  const descBoxWidth = pageWidth - 60;
                  const descBoxX = 30;
                  const descBoxY = 60;
                  
                  // Calculate heights based on content
                  pdf.setFontSize(16);
                  pdf.setFont("helvetica", "bold");
                  const splitTitle2 = pdf.splitTextToSize(product.title, descBoxWidth - 80);
                  const titleOffset = splitTitle2.length * 22 + 15;
                  
                  pdf.setFontSize(13);
                  pdf.setFont("helvetica", "normal");
                  const splitDesc = pdf.splitTextToSize(plainTextDesc, descBoxWidth - 80);
                  
                  // 19pt per line height for desc
                  const contentHeight = 110 + titleOffset + (splitDesc.length * 19);
                  const paddingBottom = 45;
                  let descBoxHeight = contentHeight + paddingBottom;
                  
                  const maxBoxHeight = pageHeight - 120;
                  if (descBoxHeight > maxBoxHeight) {
                      descBoxHeight = maxBoxHeight;
                  }
                  
                  setPdfOpacity(pdf, 0.75); 
                  pdf.setFillColor(15, 15, 15);
                  pdf.roundedRect(descBoxX, descBoxY, descBoxWidth, descBoxHeight, 16, 16, 'F');
                  
                  setPdfOpacity(pdf, 0.5);
                  pdf.setDrawColor(255, 255, 255);
                  pdf.setLineWidth(1.5);
                  pdf.roundedRect(descBoxX, descBoxY, descBoxWidth, descBoxHeight, 16, 16, 'D');
                  
                  setPdfOpacity(pdf, 1.0);
                  
                  pdf.setTextColor(255, 255, 255);
                  pdf.setFontSize(24);
                  pdf.setFont("helvetica", "bold");
                  pdf.text("Descripción", descBoxX + 40, descBoxY + 50);
                  
                  pdf.setFillColor(212, 175, 55);
                  pdf.roundedRect(descBoxX + 40, descBoxY + 65, 85, 4, 2, 2, 'F');
                  
                  pdf.setFontSize(16);
                  pdf.setFont("helvetica", "bold");
                  pdf.setTextColor(255, 255, 255);
                  
                  pdf.text(splitTitle2, descBoxX + 40, descBoxY + 105);
                  
                  pdf.setFontSize(13);
                  pdf.setFont("helvetica", "normal");
                  pdf.setTextColor(235, 235, 235);
                  
                  `;

const newLines = content.substring(0, startIndex) + replacement + content.substring(endIndex);

fs.writeFileSync('src/App.tsx', newLines, 'utf-8');
console.log("Patched desc text perfectly");
