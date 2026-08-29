const nodeFetch = require('node-fetch');

async function run() {
  const url = "https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf";
  const response = await nodeFetch(url, {
    method: 'OPTIONS',
    headers: {
      'Origin': 'http://localhost:3000',
      'Access-Control-Request-Method': 'GET',
      'Access-Control-Request-Headers': 'range'
    },
    redirect: 'follow'
  });
  console.log("Status:", response.status);
  console.log("Headers:", response.headers.raw());
}
run();
