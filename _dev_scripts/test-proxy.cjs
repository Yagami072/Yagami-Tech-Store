const http = require('http');

http.get('http://localhost:3000/api/proxy-pdf?url=https%3A%2F%2Fvianney-file-downloader-982590850674.us-central1.run.app%3FfileName%3Dvhmx_25.pdf', (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  console.log(`HEADERS: ${JSON.stringify(res.headers)}`);
  res.on('data', () => {});
  res.on('end', () => console.log('No more data in response.'));
}).on('error', (e) => {
  console.error(`Got error: ${e.message}`);
});
