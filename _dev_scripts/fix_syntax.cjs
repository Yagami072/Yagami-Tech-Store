const fs = require('fs');
let server = fs.readFileSync('server.ts', 'utf-8');
const target = `      if ((result.result as any).structuredContent) mcpData = (result.result as any).structuredContent;
      else if ((result.result as any).content && (result.result as any).content[0]) mcpData = (result.result as any).content[0].structuredContent;
      
 = result.result;`;

const replacement = `
      if ((result.result as any).structuredContent) mcpData = (result.result as any).structuredContent;
      else if ((result.result as any).content && (result.result as any).content[0]) mcpData = (result.result as any).content[0].structuredContent;
      else mcpData = result.result;
`;
server = server.replace(target, replacement);

fs.writeFileSync('server.ts', server);
