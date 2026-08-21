const fs = require('fs');
const path = require('path');
const dir = 'd:/5 websites 2/realestate 2/pages';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
    const p = path.join(dir, f);
    let content = fs.readFileSync(p, 'utf8');
    
    content = content.replace(/<a href="services\.html">Services<\/a>/g, '');
    content = content.replace(/<a href="services\.html" class="service-link">Learn More <i class="fas fa-arrow-right"><\/i><\/a>/g, '<a href="#" class="service-link">Learn More <i class="fas fa-arrow-right"></i></a>');
    content = content.replace(/<a href="services\.html" class="filter-btn btn-sm" id="e404-services">Services<\/a>/g, '');
    
    fs.writeFileSync(p, content);
    console.log('Cleaned references in ' + f);
});
