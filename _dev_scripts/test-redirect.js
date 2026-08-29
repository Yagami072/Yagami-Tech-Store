const fetch = require('node-fetch');
fetch('https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf', {
  headers: { 'Range': 'bytes=0-100' },
  redirect: 'follow'
}).then(async res => {
  console.log(res.status);
  console.log(res.headers.get('content-range'));
});
