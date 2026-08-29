#!/bin/bash
sed -i '/interface PickupLocation/d' src/App.tsx
sed -i '/name: string;/d' src/App.tsx
sed -i '/address: string;/d' src/App.tsx
sed -i '/available: boolean;/d' src/App.tsx
sed -i '/pickupAvailability/d' src/App.tsx
sed -i '/setPickupAvailability/d' src/App.tsx
sed -i '/setCurrentImageIndex/d' src/App.tsx
sed -i '/setActiveModalTab/d' src/App.tsx
sed -i '/renderMarkdown/d' src/App.tsx
