const fs = require('fs');
const path = require('path');

const cssPath = path.join('c:', 'Users', 'Parth', 'Documents', 'Portfolio', 'src', 'index.css');
let content = fs.readFileSync(cssPath, 'utf8');

content = content.replace(/rgba\(5,\s*5,\s*5,/g, 'rgba(var(--color-background-rgb),');
content = content.replace(/rgba\(255,\s*255,\s*255,/g, 'rgba(var(--color-white-rgb),');
content = content.replace(/rgba\(220,\s*20,\s*60,/g, 'rgba(var(--color-accent-rgb),');
content = content.replace(/rgba\(0,\s*0,\s*0,/g, 'rgba(var(--color-black-rgb),');
content = content.replace(/#000/g, 'rgb(var(--color-black-rgb))');

fs.writeFileSync(cssPath, content, 'utf8');
console.log('Successfully updated index.css');
