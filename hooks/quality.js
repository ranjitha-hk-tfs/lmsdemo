import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const npm = process.env.npm_execpath;
if (!npm) {
  console.error('Run this hook with npm run quality so npm can locate its executable.');
  process.exit(1);
}
const stages = [
  ['Lint and refresh report', ['run', 'lint']],
  ['Run application tests', ['--ignore-scripts', 'test']],
  ['Build production assets', ['--ignore-scripts', 'run', 'build']],
];
for (const [name, args] of stages) {
  console.log(`\n[Quality lifecycle] ${name}`);
  const result = spawnSync(process.execPath, [npm, ...args], { cwd: root, stdio: 'inherit', env: process.env });
  if (result.error || result.status !== 0) {
    console.error(`[Quality lifecycle] ${name} failed${result.error ? `: ${result.error.message}` : '.'}`);
    process.exit(result.status || 1);
  }
}
console.log('\n[Quality lifecycle] Automated checks passed. Review behavior, security, performance and refactoring needs before release.');
