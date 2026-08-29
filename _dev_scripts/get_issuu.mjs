import https from 'https';

function fetchIssuuDoc(username, docName) {
  return new Promise((resolve) => {
    https.get(`https://issuu.com/${username}/docs/${docName}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/"documentId":"([^"]+)"/);
        if (match) {
          resolve(match[1]);
        } else {
           resolve(null);
        }
      });
    });
  });
}

async function main() {
  console.log("vianney_26_27:", await fetchIssuuDoc('vianney56', 'vianney_26_27'));
  console.log("vianney_invierno_26-27:", await fetchIssuuDoc('vianney56', 'vianney_invierno_26-27'));
}
main();
