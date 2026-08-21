const fs = require('fs');
const path = require('path');
const dir = 'd:/5 websites 2/realestate 2/pages';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
    const p = path.join(dir, f);
    let content = fs.readFileSync(p, 'utf8');
    
    // Replace hardcoded backgrounds with spaces
    content = content.replace(/background:\s*#fff;/gi, 'background:var(--bg-white);');
    content = content.replace(/background-color:\s*#fff;/gi, 'background:var(--bg-white);');
    content = content.replace(/background:\s*#ffffff;/gi, 'background:var(--bg-white);');
    content = content.replace(/background:\s*#f4f7f4;/gi, 'background:var(--bg-section2);');
    content = content.replace(/background:\s*#f8f9f6;/gi, 'background:var(--bg-light);');
    content = content.replace(/background:\s*#f0f4f0;/gi, 'background:var(--bg-soft);');
    
    // Some inline text colors might have spaces
    content = content.replace(/color:\s*#1a1a1a;/gi, 'color:var(--text-dark);');
    content = content.replace(/color:\s*#444;/gi, 'color:var(--text-medium);');
    content = content.replace(/color:\s*#444444;/gi, 'color:var(--text-medium);');
    content = content.replace(/color:\s*#777;/gi, 'color:var(--text-light);');
    content = content.replace(/color:\s*#777777;/gi, 'color:var(--text-light);');
    
    fs.writeFileSync(p, content);
    console.log('Fixed spaced hardcoded colors in ' + f);
});
