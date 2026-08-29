const nodeFetch = require('node-fetch');
async function run() {
  const targetUrl = "https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf";
  const fetchOptions = {
      method: 'GET',
      headers: {
        'accept': '*/*',
        'accept-encoding': 'gzip, deflate, br',
        'accept-language': 'es-419,es;q=0.9,en;q=0.8'
      },
      redirect: 'follow',
      compress: false,
      timeout: 0 
  };
  try {
      const response = await nodeFetch(targetUrl, fetchOptions);
      console.log("Status:", response.status);
      response.body.on('error', (err) => {
        console.log("STREAM ERROR EVENT FIRED:", err);
      });
      // DO NOT CONSUME BODY
      setTimeout(() => {
        console.log("Timeout reached, exiting");
      }, 3000);
  } catch(e) {
      console.log("Error:", e);
  }
}
run();
