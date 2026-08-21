const fs = require('fs');
const path = require('path');
const dir = 'd:/5 websites 2/realestate 2/pages';
const indexHtml = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

const navMatch = indexHtml.match(/<!-- ==================== NAVBAR ==================== -->[\s\S]*?<\/nav>/);
if (!navMatch) {
    console.error('Navbar not found in index.html');
    process.exit(1);
}
const navContent = navMatch[0];

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html');
files.forEach(f => {
    const p = path.join(dir, f);
    let content = fs.readFileSync(p, 'utf8');
    
    // Some files might have different comment prefixes or just the nav tag
    content = content.replace(/(?:<!--.*?NAVBAR.*?-->\s*)?<nav id="navbar"[\s\S]*?<\/nav>/, navContent);
    
    // Fix active classes (remove active from all, add to current)
    content = content.replace(/class="nav-link active"/g, 'class="nav-link"');
    if (f === 'about.html') content = content.replace(/href="about\.html" class="nav-link"/, 'href="about.html" class="nav-link active"');
    if (f === 'projects.html') content = content.replace(/href="projects\.html" class="nav-link"/, 'href="projects.html" class="nav-link active"');
    if (f === 'properties.html') content = content.replace(/href="properties\.html" class="nav-link"/, 'href="properties.html" class="nav-link active"');
    if (f === 'services.html') content = content.replace(/href="services\.html" class="nav-link"/, 'href="services.html" class="nav-link active"');
    if (f === 'blog.html') content = content.replace(/href="blog\.html" class="nav-link"/, 'href="blog.html" class="nav-link active"');
    if (f === 'contact.html') content = content.replace(/href="contact\.html" class="nav-link"/, 'href="contact.html" class="nav-link active"');

    fs.writeFileSync(p, content);
    console.log('Updated ' + f);
});
