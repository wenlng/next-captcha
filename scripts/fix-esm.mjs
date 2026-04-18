import { promises as fs } from 'node:fs';
import fsSync from 'node:fs';
import path from 'node:path';

const projectRoot = path.resolve(new URL('..', import.meta.url).pathname);
const distEsmDir = path.join(projectRoot, 'dist-esm');

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

function rewriteSpecifier(specifier, filePath) {
  if (!specifier.startsWith('.')) {
    return specifier;
  }
  if (specifier.endsWith('.js') || specifier.endsWith('.json') || specifier.endsWith('.mjs')) {
    return specifier;
  }

  const resolvedBase = path.resolve(path.dirname(filePath), specifier);
  const candidateFile = `${resolvedBase}.js`;
  const candidateIndex = path.join(resolvedBase, 'index.js');

  try {
    return fsSync.existsSync(candidateFile)
      ? `${specifier}.js`
      : fsSync.existsSync(candidateIndex)
        ? `${specifier}/index.js`
        : `${specifier}.js`;
  } catch {
    return `${specifier}.js`;
  }
}

async function patchFile(filePath) {
  const original = await fs.readFile(filePath, 'utf8');
  const updated = original
    .replace(/from\s+(['"])(\.{1,2}\/[^'"]*)(['"])/g, (_, q1, specifier, q3) => `from ${q1}${rewriteSpecifier(specifier, filePath)}${q3}`)
    .replace(/export\s+\*\s+from\s+(['"])(\.{1,2}\/[^'"]*)(['"])/g, (_, q1, specifier, q3) => `export * from ${q1}${rewriteSpecifier(specifier, filePath)}${q3}`)
    .replace(/export\s+\{([^}]*)\}\s+from\s+(['"])(\.{1,2}\/[^'"]*)(['"])/g, (_, exportsPart, q1, specifier, q3) => `export {${exportsPart}} from ${q1}${rewriteSpecifier(specifier, filePath)}${q3}`)
    .replace(/import\s+\((['"])(\.{1,2}\/[^'"]*)(['"])\)/g, (_, q1, specifier, q3) => `import(${q1}${rewriteSpecifier(specifier, filePath)}${q3})`);

  if (updated !== original) {
    await fs.writeFile(filePath, updated, 'utf8');
  }
}

async function main() {
  const jsFiles = (await walk(distEsmDir)).filter(file => file.endsWith('.js'));
  await Promise.all(jsFiles.map(patchFile));
  await fs.writeFile(
    path.join(distEsmDir, 'package.json'),
    JSON.stringify({ type: 'module' }, null, 2) + '\n',
    'utf8'
  );
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
