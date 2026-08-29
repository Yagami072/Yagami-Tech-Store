const http = require('http');

const url = 'https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf';
const b64 = Buffer.from(url).toString('base64');

http.get(`http://localhost:3000/api/proxy-pdf?q=${encodeURIComponent(b64)}`, (res) => {
  console.log('Status:', res.statusCode);
  let data = '';
  res.on('data', chunk => data += chunk.toString());
  res.on('end', () => console.log('Data:', data.substring(0, 100)));
});
