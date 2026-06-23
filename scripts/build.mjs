#!/usr/bin/env node
// Packages every plugin under `plugins/<id>/` into `dist/<id>-<version>.zip`
// and refreshes the `downloadUrl` of each entry in `catalog.json`.
//
// The zip layout matches what the OpenCMS installer expects: the plugin's
// `manifest.json` sits at the root of a single top-level folder named after the
// plugin id, e.g. `seo/manifest.json`.
//
// Usage: node scripts/build.mjs
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pluginsDir = join(root, 'plugins');
const distDir = join(root, 'dist');

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

const catalogPath = join(root, 'catalog.json');
const catalog = JSON.parse(readFileSync(catalogPath, 'utf-8'));
const byId = new Map(catalog.plugins.map((p) => [p.id, p]));

const ids = readdirSync(pluginsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

for (const id of ids) {
  const manifestPath = join(pluginsDir, id, 'manifest.json');
  if (!existsSync(manifestPath)) continue;

  const manifest = JSON.parse(readFileSync(manifestPath, 'utf-8'));
  const fileName = `${id}-${manifest.version}.zip`;
  const zipPath = join(distDir, fileName);

  // `zip` is invoked from inside `plugins/` so the archive keeps the
  // `<id>/manifest.json` prefix the installer accepts.
  execFileSync('zip', ['-r', '-q', join(distDir, fileName), id], {
    cwd: pluginsDir,
  });

  const entry = byId.get(id) ?? { id };
  entry.id = id;
  entry.name = manifest.name;
  entry.description = manifest.description;
  entry.version = manifest.version;
  entry.icon = manifest.icon;
  // Relative to catalog.json so OpenCMS resolves it against whatever location
  // the catalog was loaded from (any branch, or a local file: checkout).
  entry.downloadUrl = `dist/${fileName}`;
  byId.set(id, entry);

  console.log(`packaged ${id} → dist/${fileName}`);
}

catalog.plugins = [...byId.values()];
writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`updated ${catalogPath}`);
