const nodeFetch = require('node-fetch');

async function run() {
  const url = "http://localhost:3000/api/proxy-pdf?url=https%3A%2F%2Fvianney-file-downloader-982590850674.us-central1.run.app%3FfileName%3Dvhmx_25.pdf";
  try {
    const response = await nodeFetch(url, { headers: { 'Range': 'bytes=0-65535' }});
    console.log("Status:", response.status);
    if(response.status === 500) {
      const text = await response.text();
      console.log("Body:", text);
    }
  } catch(e) {
    console.log("Error:", e);
  }
}
run();
