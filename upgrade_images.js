const fs = require('fs');
const path = require('path');
const dir = 'd:/5 websites 2/realestate 2/pages';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
    const p = path.join(dir, f);
    let content = fs.readFileSync(p, 'utf8');
    
    // Replace all unsplash query parameters with high quality versions
    content = content.replace(/\?w=\d+&q=\d+/g, '?w=1920&q=100');
    
    // Replace local placeholder images
    content = content.replace(/\.\.\/assets\/images\/property-villa\.jpg/g, 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=100');
    content = content.replace(/\.\.\/assets\/images\/property-apartment\.jpg/g, 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=100');
    
    fs.writeFileSync(p, content);
    console.log('Upgraded images in ' + f);
});
