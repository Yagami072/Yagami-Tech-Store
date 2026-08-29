const ts = require('typescript');
const fs = require('fs');
const code = fs.readFileSync('src/App.tsx', 'utf8');
const sourceFile = ts.createSourceFile(
  'App.tsx',
  code,
  ts.ScriptTarget.Latest,
  true
);

function printErrors(node) {
  if (node.kind === ts.SyntaxKind.JsxElement || node.kind === ts.SyntaxKind.JsxSelfClosingElement || node.kind === ts.SyntaxKind.JsxFragment) {
    // skip
  }
}

// Find TS diagnostics
const program = ts.createProgram(['src/App.tsx'], {});
const diagnostics = ts.getPreEmitDiagnostics(program);

diagnostics.forEach(diag => {
  if (diag.file) {
    const { line, character } = ts.getLineAndCharacterOfPosition(diag.file, diag.start);
    const message = ts.flattenDiagnosticMessageText(diag.messageText, '\n');
    console.log(`${diag.file.fileName} (${line + 1},${character + 1}): ${message}`);
  }
});
