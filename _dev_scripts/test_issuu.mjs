const res = await fetch('https://e.issuu.com/embed.html?d=vianney_26_27&u=vianney56');
const text = await res.text();
console.log(text.substring(0, 500));
const match = text.match(/documentId":"([^"]+)"/);
if(match) console.log("Doc ID:", match[1]);
