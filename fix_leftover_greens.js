const fs = require('fs');
const path = require('path');
const dir = 'd:/5 websites 2/realestate 2/pages';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
    const p = path.join(dir, f);
    let content = fs.readFileSync(p, 'utf8');
    
    // Replace leftover hardcoded green backgrounds
    content = content.replace(/background:\s*#1a3c2e;/gi, 'background:var(--bg-section3);');
    content = content.replace(/background:\s*#0f2419;/gi, 'background:var(--bg-section5);');
    content = content.replace(/background:\s*#1e4535;/gi, 'background:var(--bg-section7);');
    content = content.replace(/background:\s*#2d6a4f;/gi, 'background:var(--primary-light);');
    
    // Replace in avatars just in case
    content = content.replace(/background=1a3c2e/g, 'background=2a241f');
    content = content.replace(/color:\s*#1a3c2e/gi, 'color:var(--text-dark)');

    fs.writeFileSync(p, content);
    console.log('Fixed leftover greens in ' + f);
});
