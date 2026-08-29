const ts = require('typescript');
const fs = require('fs');

const code = fs.readFileSync('src/App.tsx', 'utf8');
const sourceFile = ts.createSourceFile('App.tsx', code, ts.ScriptTarget.Latest, true);

function findHandleDownload(node) {
  if (node.kind === ts.SyntaxKind.VariableDeclaration && node.name.text === 'handleDownloadPDF') {
       return node;
  }
  return ts.forEachChild(node, findHandleDownload);
}

const node = findHandleDownload(sourceFile);
const tryStmt = node.initializer.body.statements[4];
console.log("Try block has catch?", !!tryStmt.catchClause);
if (tryStmt.catchClause) {
  console.log("Catch block lines:", code.substring(0, tryStmt.catchClause.pos).split('\n').length, "-", code.substring(0, tryStmt.catchClause.end).split('\n').length);
}
console.log("Try block has finally?", !!tryStmt.finallyBlock);

// Dump all statements inside the try block
console.log("Try block statements:");
tryStmt.tryBlock.statements.forEach((stmt, i) => {
   console.log(`  Stmt ${i}: ${ts.SyntaxKind[stmt.kind]} lines ${code.substring(0, stmt.pos).split('\n').length} - ${code.substring(0, stmt.end).split('\n').length}`);
});
