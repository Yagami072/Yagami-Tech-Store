const url = 'https://colchasconcord.com.mx/pages/catalogos-virtuales';
fetch(url).then(r => r.text()).then(t => console.log(t.substring(0, 100))).catch(e => console.error(e));
