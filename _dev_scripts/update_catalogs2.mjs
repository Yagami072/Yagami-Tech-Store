import fs from 'fs';

let code = fs.readFileSync('src/components/DigitalCatalogs.tsx', 'utf8');

// We need to add downloadUrl to the catalogs
const newCatalogs = `const BRANDS_CATALOGS: Record<string, any[]> = {
  "Vianney": [
    {
      id: 'vianney-hogar',
      title: 'Catálogo Vianney',
      description: 'Ropa de cama y decoración para el hogar.',
      downloadUrl: 'https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_28ddbc5a-b1fa-464d-9e87-d8c6e1a73ef2.jpg?v=1786638779",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_2.jpg?v=1786639085",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_4.jpg?v=1786639501",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_7.jpg?v=1786639793",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89872_5.jpg?v=1786639641"
      ],
      color: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800'
    },
    {
      id: 'vianney-invierno',
      title: 'Catálogo Invierno',
      description: 'Cobertores, frazadas y especiales de temporada.',
      downloadUrl: 'https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/90139.jpg?v=1785968784",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/90139_2.jpg?v=1785968935",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/90139_6.jpg?v=1785969237",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89647_2f98c763-a57f-4081-9f99-a4ef3cf0f6ac.jpg?v=1785966299",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89647_2_322cbaf4-e784-4c50-bc3c-99a9c82a2423.jpg?v=1785966624"
      ],
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800'
    },
    {
      id: 'vianney-chavos',
      title: 'Catálogo Chavos',
      description: 'Estilos únicos para jóvenes y adolescentes.',
      downloadUrl: 'https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=VBMX_25-26.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62667.jpg?v=1786638515",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62667_2.jpg?v=1786638862",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62667_3.jpg?v=1786639165",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62667_4.jpg?v=1786639367"
      ],
      color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400 border-violet-200 dark:border-violet-800'
    },
    {
      id: 'vianney-bebe',
      title: 'Catálogo Bebé',
      description: 'Ternura y confort para los más pequeños.',
      downloadUrl: 'https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62677.jpg?v=1786638532",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62677_3.jpg?v=1786639174",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62677_4.jpg?v=1786639378",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/88783.jpg?v=1754321480"
      ],
      color: 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 border-teal-200 dark:border-teal-800'
    },
    {
      id: 'vianney-biasi',
      title: 'Catálogo Biasi',
      description: 'La línea más exclusiva y elegante de Vianney.',
      downloadUrl: 'https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=biasi-2026-mx.pdf',
      pages: [
        "https://images.unsplash.com/photo-1522771730849-fe202b0c3d9a?auto=format&fit=crop&q=80&w=800&h=1200"
      ],
      color: 'bg-zinc-50 dark:bg-zinc-900/20 text-zinc-700 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
    }
  ],
  "Concord": [
    {
      id: 'concord-home',
      title: 'Catálogo Colchas Concord',
      description: 'Explora la última colección de blancos, edredones y más.',
      downloadUrl: 'https://www.colchasconcord.com.mx/descargas/catalogo.pdf',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62666.jpg?v=1786638513",
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/62666_2.jpg?v=1786638860"
      ],
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800'
    }
  ],
  "Intima": [
    {
      id: 'intima-hogar',
      title: 'Catálogo Intima Hogar',
      description: 'Descubre la mejor calidad y diseño en blancos para el hogar.',
      downloadUrl: '#',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89842_0f7889b5-1db8-4db4-9814-4cb35a6247ed.jpg?v=1759528358"
      ],
      color: 'bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400 border-pink-200 dark:border-pink-800'
    }
  ],
  "Esquimal": [
    {
      id: 'esquimal',
      title: 'Catálogo Esquimal',
      description: 'Innovación, calidez y diseño en ropa de cama.',
      downloadUrl: '#',
      pages: [
        "https://cdn.shopify.com/s/files/1/0596/9559/5675/files/89842__3.jpg?v=1785951016"
      ],
      color: 'bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-800'
    }
  ]
};`;

code = code.replace(/const BRANDS_CATALOGS: Record<string, any\[\]> = \{[\s\S]*?\};\n/, newCatalogs + '\n');
fs.writeFileSync('src/components/DigitalCatalogs.tsx', code);
