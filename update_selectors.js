const fs = require('fs');
const path = require('path');

// Define the correct selectors
const INPUT_SELECTOR = "page.getByPlaceholder('Input Your Singlish Text Here.')";
const OUTPUT_SELECTOR = "page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50')";

// Files to update
const testFiles = [
  './tests/positive_functional_tests.spec.ts',
  './tests/negative_functional_tests.spec.ts',
  './tests/ui_tests.spec.ts'
];

console.log('🔧 Updating test files with correct selectors...\n');

testFiles.forEach(filePath => {
  try {
    // Read the file
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Count replacements
    const inputMatches = (content.match(/page\.locator\('selector-for-input'\)/g) || []).length;
    const outputMatches = (content.match(/page\.locator\('selector-for-output'\)/g) || []).length;
    
    // Replace the placeholder selectors
    content = content.replace(
      /page\.locator\('selector-for-input'\)/g,
      INPUT_SELECTOR
    );
    
    content = content.replace(
      /page\.locator\('selector-for-output'\)/g,
      OUTPUT_SELECTOR
    );
    
    // Write back to file
    fs.writeFileSync(filePath, content, 'utf8');
    
    console.log(`✅ ${path.basename(filePath)}`);
    console.log(`   - Updated ${inputMatches} input selectors`);
    console.log(`   - Updated ${outputMatches} output selectors\n`);
    
  } catch (error) {
    console.error(`❌ Error updating ${filePath}:`, error.message);
  }
});

console.log('✨ All files updated successfully!');
console.log('\n📝 Next steps:');
console.log('   1. Run: npm test');
console.log('   2. Or run one test: npx playwright test --headed --grep "Pos_Fun_001"');
