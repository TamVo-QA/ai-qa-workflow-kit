#!/usr/bin/env node
/**
 * validate_postman_scripts.js
 * Enforces Request Naming & 3-Case Multi-line Script Format before Postman Cloud sync.
 * Usage: node validate_postman_scripts.js <collection.json> [module_prefix ...]
 */
const fs = require('fs');

const [collectionPath, ...prefixes] = process.argv.slice(2);
if (!collectionPath) {
  console.error('Usage: node validate_postman_scripts.js <collection.json> ["Module 04:" ...]');
  process.exit(1);
}

const col = JSON.parse(fs.readFileSync(collectionPath, 'utf8'));
const root = (col.item || []).find(x => x.name === 'Functional API Collection') || col;
const targets = prefixes.length
  ? root.item.filter(m => prefixes.some(p => m.name.startsWith(p)))
  : root.item;

const errors = [];
let checked = 0;

function walk(items, trail) {
  for (const node of items || []) {
    if (Array.isArray(node.item)) {
      walk(node.item, `${trail} > ${node.name}`);
      continue;
    }
    const req = node;
    checked++;
    const label = `${trail} > ${req.name}`;
    if (/\[(GET|POST|PUT|PATCH|DELETE|MANUAL)\]/i.test(req.name)) {
      errors.push(`[NAMING] Forbidden tag in name: ${label}`);
    }
    if (/\s\/[a-z0-9_\-{}\/]+/i.test(req.name)) {
      errors.push(`[NAMING] Raw URL path in name: ${label}`);
    }
    const ev = (req.event || []).find(e => e.listen === 'test');
    const lines = ev && ev.script && Array.isArray(ev.script.exec) ? ev.script.exec : [];
    const code = lines.join('\n');
    try {
      new Function('pm', code);
    } catch (e) {
      errors.push(`[SYNTAX] ${e.message} in ${label}`);
    }
    if (!code.includes('// Case 1') || !code.includes('// Case 2') || !code.includes('// Case 3')) {
      errors.push(`[FORMAT] Missing Case 1/2/3 headers in ${label}`);
    }
    if (code.includes('.forEach(k =>') || code.includes('pm.test(') && lines.some(l => /pm\.test\([^)]+\)\s*\{.+\}\);/.test(l))) {
      errors.push(`[FORMAT] One-liner pm.test or .forEach schema loop in ${label}`);
    }
  }
}

for (const mod of targets) {
  walk(mod.item, mod.name);
}

if (errors.length) {
  console.error(`FAILED (${errors.length} issues across ${checked} requests):\n` + errors.join('\n'));
  process.exit(1);
}
console.log(`PASS: ${checked} requests validated cleanly (naming + 3-case format + JS syntax).`);

