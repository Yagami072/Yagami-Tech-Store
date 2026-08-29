const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const importStatement = `import { MobileBottomNav } from "./components/MobileBottomNav";\n`;

// Add import if not present
if (!code.includes("MobileBottomNav")) {
  const lastImportIndex = code.lastIndexOf("import ");
  const endOfLastImport = code.indexOf("\n", lastImportIndex) + 1;
  code = code.substring(0, endOfLastImport) + importStatement + code.substring(endOfLastImport);
}

// Replace the actual bottom nav code
const startMarker = `{/* Mobile Bottom Navigation Bar */}`;
const endMarker = `      </div>
      )}

    </div>
  );
}`;

const startIndex = code.indexOf(startMarker);
const endIndex = code.indexOf(endMarker, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  const replacement = `{/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        isVisible={!selectedProduct && !isQuoteOpen && !showAdminPanel && !showAdminLogin}
        activeAppTab={activeAppTab}
        setActiveAppTab={setActiveAppTab}
        setIsQuoteOpen={setIsQuoteOpen}
        setShowAdminLogin={setShowAdminLogin}
        quoteTotalCount={quoteTotalCount}
      />

    </div>
  );
}`;
  code = code.substring(0, startIndex) + replacement + code.substring(endIndex + endMarker.length);
  fs.writeFileSync('src/App.tsx', code);
  console.log("SUCCESS");
} else {
  console.error("COULD NOT FIND MARKERS");
}
