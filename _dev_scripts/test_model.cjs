fetch('http://localhost:3000/api/semantic-search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ domain: 'vianney.com.mx', prompt: 'cobijas para el frio' })
}).then(res => res.json()).then(console.log).catch(console.error);
