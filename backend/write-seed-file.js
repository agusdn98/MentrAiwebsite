const fs = require('fs');

const content = require('./seed-content.js');

fs.writeFileSync('./prisma/seed.js', content, 'utf8');
console.log('✅ seed.js file created successfully!');
