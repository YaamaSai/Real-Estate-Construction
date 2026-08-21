const fs = require('fs');
const path = require('path');
const dir = 'd:/5 websites 2/realestate 2/pages';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
    const p = path.join(dir, f);
    let content = fs.readFileSync(p, 'utf8');
    
    // Replace hardcoded backgrounds
    content = content.replace(/background:#fff;/g, 'background:var(--bg-white);');
    content = content.replace(/background:\s*#ffffff;/gi, 'background:var(--bg-white);');
    content = content.replace(/background:#f4f7f4;/g, 'background:var(--bg-section2);');
    content = content.replace(/background:#f8f9f6;/g, 'background:var(--bg-light);');
    content = content.replace(/background:#f0f4f0;/g, 'background:var(--bg-soft);');
    
    // Replace hardcoded text colors
    content = content.replace(/color:#1a1a1a;/gi, 'color:var(--text-dark);');
    content = content.replace(/color:#444;/gi, 'color:var(--text-medium);');
    content = content.replace(/color:#444444;/gi, 'color:var(--text-medium);');
    content = content.replace(/color:#777;/gi, 'color:var(--text-light);');
    content = content.replace(/color:#777777;/gi, 'color:var(--text-light);');
    
    // Border colors
    content = content.replace(/border:1px solid #e8ede8;/gi, 'border:1px solid var(--border-light);');

    fs.writeFileSync(p, content);
    console.log('Fixed hardcoded colors in ' + f);
});
