const https = require('https');
const fs = require('fs');

const url = 'https://fastly.jsdelivr.net/gh/rsms/inter@3.19.3/docs/font-files/Inter-Bold.woff';
const file = fs.createWriteStream('./public/Inter-Bold.woff');

https.get(url, function(response) {
  response.pipe(file);
  file.on('finish', function() {
    file.close();
    console.log('Download completed.');
  });
}).on('error', function(err) {
  fs.unlink('./public/Inter-Bold.woff', () => {});
  console.error('Error downloading:', err.message);
});
