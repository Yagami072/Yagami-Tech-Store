#!/bin/bash
sed -i 's/if (product.images && product.images.length > 0) {/if (product.images \&\& product.images.length > 0) {\ntry {/' src/App.tsx
sed -i 's/const imgToUse = product.images.length > 1 ? product.images\[1\] : product.images\[0\];/const imgToUse = product.images.length > 1 ? product.images[1] : product.images[0];\nif (imgToUse) {\ntry {/' src/App.tsx
