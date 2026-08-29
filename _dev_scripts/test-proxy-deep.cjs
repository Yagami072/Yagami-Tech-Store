const nodeFetch = require('node-fetch');

async function run() {
  const targetUrl = "https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf";
  try {
    const fetchOptions = {
        method: 'GET',
        headers: { 'range': 'bytes=0-65535' },
        redirect: 'follow',
        compress: false,
        timeout: 30000 
    };
    const response = await nodeFetch(targetUrl, fetchOptions);
    console.log("Status:", response.status);
    console.log("Headers:", response.headers.raw());
    
    // Simulate streaming part of it
    let total = 0;
    for await (const chunk of response.body) {
       total += chunk.length;
       if (total > 1000) break;
    }
    console.log("Streamed ok. Total bytes:", total);
  } catch(e) {
    console.log("Error:", e);
  }
}
run();
