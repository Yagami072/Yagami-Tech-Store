import https from 'https';

function fetchIssuuEmbed(username, docName) {
  return new Promise((resolve) => {
    https.get(`https://e.issuu.com/embed.html?d=${docName}&u=${username}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve(data);
      });
    });
  });
}

async function main() {
  const html = await fetchIssuuEmbed('vianney56', 'vianney_26_27');
  const match = html.match(/"documentId":"([^"]+)"/);
  console.log("documentId:", match ? match[1] : "Not found");
  
  // Try to find any other ID like objectId or something
  const configMatch = html.match(/window\.issuuConfig\s*=\s*(\{.*?\});/);
  if (configMatch) {
    console.log("Config:", configMatch[1].substring(0, 500));
  } else {
    // just dump some of it
    console.log(html.substring(0, 1000));
  }
}
main();
