const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`                  } catch(e) {
                      console.error("Error loading second image", e);
                  }
                     
                  const descBoxWidth`,
`                  } catch(e) {
                      console.error("Error loading second image", e);
                  }
                  }
                     
                  const descBoxWidth`);
                  
fs.writeFileSync('src/App.tsx', code);
