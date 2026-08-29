const nodeFetch = require('node-fetch');

async function run() {
  const url = "https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf";
  const response = await nodeFetch(url, {
    method: 'HEAD',
    redirect: 'follow'
  });
  console.log("HEAD Status:", response.status);

  const responseGet = await nodeFetch(url, {
    method: 'GET',
    headers: { 'Range': 'bytes=0-100' },
    redirect: 'follow'
  });
  console.log("GET Status:", responseGet.status);
}
run();
