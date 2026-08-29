import fetch from 'node-fetch';
const targetUrl = 'https://vianney-file-downloader-982590850674.us-central1.run.app?fileName=vhmx_25.pdf';
const res = await fetch(targetUrl, { headers: { 'range': 'bytes=0-1048575' }});
console.log(res.status, res.headers.get('content-range'), res.headers.get('content-length'));
