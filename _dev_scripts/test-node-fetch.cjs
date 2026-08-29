const nodeFetch = require('node-fetch');
async function run() {
  const targetUrl = "https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf";
  const fetchOptions = {
      method: 'GET',
      headers: {},
      redirect: 'follow',
      compress: false,
      timeout: 0 
  };
  try {
      const response = await nodeFetch(targetUrl, fetchOptions);
      console.log("Status:", response.status);
      console.log("Headers:", response.headers.raw());
  } catch(e) {
      console.log("Error:", e);
  }
}
run();
