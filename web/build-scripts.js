// web/build-script.js
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'src', 'App.jsx'), 'utf8');

const html = `<!doctype html>
<html>
  <head><meta charset="utf-8"><title>Web</title></head>
  <body>
    <div id="root"></div>
    <script type="text/javascript">
${src}
    </script>
  </body>
</html>
`;
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
console.log('Built web/dist/index.html');
