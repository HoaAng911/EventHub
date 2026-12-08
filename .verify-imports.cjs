const fs = require('fs');
const path = require('path');

const root = process.cwd();

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (/\.(js|jsx|ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

function resolveTarget(fromFile, spec) {
  if (!spec.startsWith('.')) return null; // bare specifier, skip (node_modules)
  const target = path.resolve(path.dirname(fromFile), spec);
  const candidates = [
    target,
    target + '.js', target + '.jsx', target + '.ts', target + '.tsx',
    path.join(target, 'index.js'), path.join(target, 'index.jsx'),
    path.join(target, 'index.ts'), path.join(target, 'index.tsx'),
  ];
  return candidates.some((c) => {
    try { return fs.statSync(c).isFile(); } catch { return false; }
  });
}

let problems = 0;
const files = walk(path.join(root, 'src'));
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const re = /(?:from\s*|require\s*\()['"](\.\.?\/[^'"]+)['"]/g;
  let m;
  while ((m = re.exec(src))) {
    if (!resolveTarget(file, m[1])) {
      problems++;
      console.log('MISSING: ' + path.relative(root, file) + ' -> ' + m[1]);
    }
  }
}

console.log(problems === 0 ? 'ALL_RELATIVE_IMPORTS_RESOLVE_OK' : 'PROBLEMS: ' + problems);
process.exit(problems === 0 ? 0 : 1);
