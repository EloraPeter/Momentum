const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const rules = fs.readFileSync(path.join(root, 'firestore.rules'), 'utf8');

assert.match(html, /name="viewport"/i, 'mobile viewport should be configured');
assert.match(html, /src="(?:\.\/|\.\.\/)?config\.js"/, 'Firebase config script should load');
assert.match(html, /src="script\.js"/, 'the app script should load');
assert.match(script, /localStorage\.setItem\('skills'/, 'skills must persist locally');
assert.match(script, /Your local progress is safe/, 'offline-only users need a clear account setup message');
assert.match(script, /mergeSnapshots\(remote\.data, localSnapshot\.data\)/, 'first sync should preserve both local and cloud items');
assert.match(rules, /request\.auth\.uid == userId/, 'Firestore access must be scoped to the signed-in user');

for (const appPath of ['', 'momentum']) {
    const cssPath = path.join(root, appPath, 'style.css');
    const css = fs.readFileSync(cssPath, 'utf8');
    assert.match(css, /@media \(max-width: 640px\)/, `${appPath || 'root'} app should have phone layout rules`);
    assert.match(css, /prefers-reduced-motion/, `${appPath || 'root'} app should respect reduced motion`);
}

console.log('Momentum static app checks passed.');
