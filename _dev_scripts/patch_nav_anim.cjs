const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldLogic = `  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowScrollTop((prev) => {
      if (latest > 400 && !prev) return true;
      if (latest <= 400 && prev) return false;
      return prev;
    });

    const diff = latest - lastScrollYRef.current;
    const absDiff = Math.abs(diff);

    if (absDiff > 10) {
      // Prevent collapse at the very bottom to avoid infinite height-bounce loops
      const isNearBottom = typeof window !== 'undefined' && (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200);

      if (diff > 0 && latest > 150 && !isNearBottom) { 
        scrollDirectionRef.current = 'down'; 
        setIsNavCollapsed(true);
        if (!autoHideTimeoutRef.current) {
           controls.start({ y: 100, opacity: 0 });
        }
      } else if (diff < 0) { 
        scrollDirectionRef.current = 'up'; 
        setIsNavCollapsed(false);
        controls.start({ y: 0, opacity: 1 });
      }
      lastScrollYRef.current = latest;
    }
  });`;

const newLogic = `  const ignoreScrollRef = useRef(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowScrollTop((prev) => {
      if (latest > 400 && !prev) return true;
      if (latest <= 400 && prev) return false;
      return prev;
    });

    if (ignoreScrollRef.current) {
      lastScrollYRef.current = latest;
      return;
    }

    const diff = latest - lastScrollYRef.current;
    const absDiff = Math.abs(diff);

    if (absDiff > 10) {
      const isNearBottom = typeof window !== 'undefined' && (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200);

      if (diff > 0 && latest > 150 && !isNearBottom) { 
        if (!isNavCollapsed) {
          scrollDirectionRef.current = 'down'; 
          setIsNavCollapsed(true);
          ignoreScrollRef.current = true;
          setTimeout(() => { ignoreScrollRef.current = false; lastScrollYRef.current = window.scrollY; }, 400);
          if (!autoHideTimeoutRef.current) {
             controls.start({ y: 100, opacity: 0 });
          }
        }
      } else if (diff < 0) { 
        if (isNavCollapsed) {
          scrollDirectionRef.current = 'up'; 
          setIsNavCollapsed(false);
          ignoreScrollRef.current = true;
          setTimeout(() => { ignoreScrollRef.current = false; lastScrollYRef.current = window.scrollY; }, 400);
          controls.start({ y: 0, opacity: 1 });
        }
      }
      lastScrollYRef.current = latest;
    }
  });`;

code = code.replace(oldLogic, newLogic);
fs.writeFileSync('src/App.tsx', code);
