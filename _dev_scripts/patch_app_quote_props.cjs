const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const quotePropsOld = `<QuoteDrawer
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        items={quoteItems}
        onUpdateQuantity={updateQuoteQuantity}
        onRemoveItem={removeQuoteItem}
        onClearQuote={clearQuote}
      />`;

const quotePropsNew = `<QuoteDrawer
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        items={quoteItems}
        onUpdateQuantity={updateQuoteQuantity}
        onRemoveItem={removeQuoteItem}
        onClearQuote={clearQuote}
        onSendWhatsApp={sendWhatsAppQuote}
        onSendPDF={generateQuotePDF}
        totalAmount={quoteTotalAmount}
        totalItemsCount={quoteTotalCount}
      />`;

code = code.replace(quotePropsOld, quotePropsNew);

fs.writeFileSync('src/App.tsx', code);
