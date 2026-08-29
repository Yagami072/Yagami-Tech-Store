const ts = require('typescript');
const fs = require('fs');

function check() {
  const code = fs.readFileSync('src/App.tsx', 'utf8');
  const sourceFile = ts.createSourceFile('App.tsx', code, ts.ScriptTarget.Latest, true);
  
  function visit(node, depth) {
    // Only care about GeneratePDF bounds
    if (node.kind === ts.SyntaxKind.VariableDeclaration) {
        if (node.name.text === 'generatePDF') {
            console.log(code.substring(node.pos, node.end).split('\n').map((l, i) => `${i}: ${l}`).join('\n'));
        }
    }
    ts.forEachChild(node, n => visit(n, depth + 1));
  }
  visit(sourceFile, 0);
}
check();
