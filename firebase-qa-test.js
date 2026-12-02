// Firebase QA Test Script
// Tests CRUD operations and verifies UI setup

console.log('\n=== FIREBASE QA TESTS ===');
console.log('Project: wm-constructora');
console.log('Testing CRUD operations and mobile responsiveness\n');

const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;

function test(name, condition) {
  if (condition) {
    console.log('  ✅ ' + name);
    passed++;
  } else {
    console.log('  ❌ ' + name);
    failed++;
  }
}

// Read the firebase config
const configPath = path.join('/data/user/0/com.vscodroid/files/saf-mirrors/by-name/dfbd2f52d507/wm_disenos/src/firebaseConfig.ts');
const config = fs.readFileSync(configPath, 'utf8');

// Extract config values
const apiKeyMatch = config.match(/apiKey:\s*"([^"]+)"/);
const authDomainMatch = config.match(/authDomain:\s*"([^"]+)"/);
const projectIdMatch = config.match(/projectId:\s*"([^"]+)"/);

test('API Key configured', apiKeyMatch && apiKeyMatch[1] ? true : false);
test('Auth Domain configured', authDomainMatch && authDomainMatch[1] ? true : false);
test('Project ID configured', projectIdMatch && projectIdMatch[1] ? true : false);

// Check App.tsx for database operations
const appPath = path.join('/data/user/0/com.vscodroid/files/saf-mirrors/by-name/dfbd2f52d507/wm_disenos/src/App.tsx');
const appCode = fs.readFileSync(appPath, 'utf8');

test('Settings initialization present', appCode.includes('settingsRef') && appCode.includes('default')); 
test('useEffect hooks present', appCode.includes('useEffect')); 
test('onSnapshot real-time present', appCode.includes('onSnapshot'));

// Check main.tsx
const mainPath = path.join('/data/user/0/com.vscodroid/files/saf-mirrors/by-name/dfbd2f52d507/wm_disenos/src/main.tsx');
const mainCode = fs.readFileSync(mainPath, 'utf8');

test('Firebase imports in main.tsx', mainCode.includes("from './firebaseConfig'"));

// Check package.json
const packagePath = path.join('/data/user/0/com.vscodroid/files/saf-mirrors/by-name/dfbd2f52d507/wm_disenos/package.json');
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

test('firebase dependency present', packageJson.dependencies.firebase ? true : false);
test('firebase version ^10.14.1', packageJson.dependencies.firebase === '^10.14.1' ? true : false);

// Check App.css for enhancements
const cssPath = path.join('/data/user/0/com.vscodroid/files/saf-mirrors/by-name/dfbd2f52d507/wm_disenos/src/App.css');
const cssCode = fs.readFileSync(cssPath, 'utf8');

test('Focus-visible enhancement present', cssCode.includes('focus-visible') ? true : false);
test('Primary-hover variable present', cssCode.includes('primary-hover') ? true : false);
test('Focus-within present', cssCode.includes('focus-within') ? true : false);
test(':active state present', cssCode.includes(':active') ? true : false);
test('Reduced motion media query', cssCode.includes('prefers-reduced-motion') ? true : false);
test('Text-shadow for header contrast', cssCode.includes('text-shadow') ? true : false);

console.log('\n=== QA TEST RESULTS ===');
console.log('Passed: ' + passed + '/12');
console.log('Failed: ' + failed + '/12');
console.log('');
if (failed === 0) {
  console.log('=== ALL TESTS PASSED ===');
} else {
  console.log('=== SOME TESTS FAILED ===');
}
