const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const pageTitle = require('../src/pages/Links/pageTitle.json');

const buildDir = join(__dirname, '../build');
const escapedTitle = pageTitle.replaceAll('&', '&amp;');
const linksHtml = readFileSync(join(buildDir, 'index.html'), 'utf8')
    .replace('</head>', `<title>${escapedTitle}</title></head>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"/g, `$1${escapedTitle}"`);

writeFileSync(join(buildDir, 'links.html'), linksHtml);
