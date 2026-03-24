const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'src/App.js');
let content = fs.readFileSync(file, 'utf-8');

// Fix the indentation in the useEffect hook
content = content.replace(
  /(\n  }, \[\]\;\n\n  useEffect\(\(\) => \{\n)  fetch\("/gi,
  '$1    fetch("'
);

// Fix subsequent fetch chain indentation
content = content.replace(
  /(\n    fetch\("\/api\/cars"\)\n)    \.then/gi,
  '$1      .then'
);

fs.writeFileSync(file, content, 'utf-8');
console.log('Fixed indentation in useEffect hook');
