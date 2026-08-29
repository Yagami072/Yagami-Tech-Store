const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const startIndex = content.indexOf('let plainTextDesc = htmlDesc');
const endIndex = content.indexOf('if (plainTextDesc) {');

if (startIndex === -1 || endIndex === -1) {
    console.error("Bounds not found");
    process.exit(1);
}

const replacement = `let plainTextDesc = htmlDesc
                  .replace(/<br\\s*\\/?>/gi, '\\n')
                  .replace(/<\\/p>/gi, '\\n\\n')
                  .replace(/<\\/ul>/gi, '\\n\\n')
                  .replace(/<\\/li>/gi, '\\n')
                  .replace(/<li>/gi, '  \\'  ')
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
                  .replace(/&middot;/g, '·')
                  .replace(/\\u00A0/g, ' ') // Fix Non-breaking spaces
                  .replace(/[^\\S\\r\\n]+/g, ' ') // Fix any other weird spaces (keep newlines)
                  .replace(/[\\u2018\\u2019]/g, "'") // Smart quotes
                  .replace(/[\\u201C\\u201D]/g, '"') // Smart double quotes
                  .replace(/[\\u2013\\u2014]/g, '-') // Em/En dashes
                  .replace(/\\u2026/g, '...') // Ellipsis
                  .replace(/[^\\x00-\\xFF]/g, ''); // Strip emojis and unsupported jsPDF chars

              `;

const newLines = content.substring(0, startIndex) + replacement + content.substring(endIndex);

fs.writeFileSync('src/App.tsx', newLines, 'utf-8');
console.log("Patched description text cleaner perfectly");
