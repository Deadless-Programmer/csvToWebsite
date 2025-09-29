const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

const csv = fs.readFileSync('websites.csv', 'utf8');
const records = parse(csv, {
  columns: true,
  skip_empty_lines: true
});

// Hero section variants
const variants = ['Quick','Fast','Speedy'];

const template = fs.readFileSync(path.join('template','index.html'), 'utf8');

// build 
if (!fs.existsSync('build')) fs.mkdirSync('build');

records.forEach((row, idx) => {
  const domain = row.domain.trim();
  const phone = row.phone.trim();
  const address = row.address.replace(/\r?\n/g, ', ').trim();
  const title = row.title.trim();
  const description = row.description.trim();

  // Hero placeholder replace
  const variant = variants[idx % variants.length];
  let output = template.replace(/\[\[.*?\]\]/, variant);

  // Contact replace
  output = output.replace(/\{\{\s*phone\s*\}\}/g, phone)
                 .replace(/\{\{\s*address\s*\}\}/g, address)
                 .replace(/\{\{\s*title\s*\}\}/g, title)
                 .replace(/\{\{\s*description\s*\}\}/g, description);

  // Create domain directory
  const domainDir = path.join('build', domain);
  if (!fs.existsSync(domainDir)) fs.mkdirSync(domainDir);

  // index.html 
  fs.writeFileSync(path.join(domainDir, 'index.html'), output, 'utf8');
  console.log(`✅ Generated ${domain}/index.html`);
});
