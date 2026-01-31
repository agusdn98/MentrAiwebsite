#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Due to file size, we'll create the file with proper content
// This script generates the complete seed.js file with all 9 articles

const seedFileContent = `const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed process...');

  // Clear existing blog posts
  console.log('📝 Clearing existing blog posts...');
  await prisma.blogPost.deleteMany({});
  console.log('✅ Existing blog posts cleared');

  const articles = require('./seed-articles.json');

  // Create all blog posts
  console.log(\`\\n📚 Creating \${articles.length} blog articles...\`);
  
  for (const article of articles) {
    console.log(\`   Creating: \${article.slug} (\${article.language.toUpperCase()})...\`);
    await prisma.blogPost.create({
      data: article,
    });
  }

  console.log(\`\\n✅ Successfully created \${articles.length} blog articles!\`);
  console.log('\\n📋 Article Summary:');
  console.log('   English Articles:');
  console.log('   - BlogAIInSales');
  console.log('   - BlogTrainingThatTalksBack');
  console.log('   - BlogReduceRampUpTime');
  console.log('   - BlogAIRoleplaysFutureOnboarding');
  console.log('\\n   Spanish Articles:');
  console.log('   - BlogIAEnVentas');
  console.log('   - BlogNuevaEraEntrenamientoComercial');
  console.log('   - BlogEntrenamientoQueResponde');
  console.log('   - BlogReducirRampUp');
  console.log('   - BlogRoleplaysFuturoOnboarding');
  console.log('\\n🎉 Seed completed successfully!\\n');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
`;

const outputPath = path.join(__dirname, 'prisma', 'seed.js');
fs.writeFileSync(outputPath, seedFileContent, 'utf8');

console.log('✅ Generated prisma/seed.js successfully!');
console.log('📝 Next: Run "node generate-articles.js" to generate the articles JSON file');
