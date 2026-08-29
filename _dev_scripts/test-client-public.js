fetch('https://ais-dev-6xa36vah6i4o3jq77tsmch-237034068613.us-west1.run.app/api/proxy-pdf?q=aHR0cHM6Ly92aWFubmV5LWZpbGUtZG93bmxvYWRlci05ODI1OTA4NTA2NzQudXMtY2VudHJhbDEucnVuLmFwcD9maWxlTmFtZT12aG14XzI1LnBkZg==')
  .then(res => {
    console.log("Status:", res.status);
    return res.text();
  })
  .then(text => console.log("Text:", text.substring(0, 100)))
  .catch(err => console.log("Err:", err));
