const ts = require('typescript');
const fs = require('fs');

const code = fs.readFileSync('src/App.tsx', 'utf8');
const sourceFile = ts.createSourceFile('App.tsx', code, ts.ScriptTarget.Latest, true);

function findGeneratePDF(node) {
  if (node.kind === ts.SyntaxKind.VariableDeclaration) {
     if (node.name.text === 'handleDownloadPDF') {
       return node;
     }
  }
  return ts.forEachChild(node, findGeneratePDF);
}

const node = findGeneratePDF(sourceFile);
if (node) {
  console.log("Found handleDownloadPDF");
  const init = node.initializer;
  if (init && init.body) {
     init.body.statements.forEach((stmt, i) => {
       console.log(`Stmt ${i}: ${ts.SyntaxKind[stmt.kind]} lines ${code.substring(0, stmt.pos).split('\n').length} - ${code.substring(0, stmt.end).split('\n').length}`);
     });
  } else {
     console.log("No body");
  }
}
