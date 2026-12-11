import { ESLint } from 'eslint';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

try {
  const eslint = new ESLint();
  const results = await eslint.lintFiles(['**/*.{js,mjs,jsx}']);
  const errors = results.reduce((count, result) => count + result.errorCount, 0);
  const warnings = results.reduce((count, result) => count + result.warningCount, 0);
  const rows = results.flatMap((result) => result.messages.map((message) => {
    const location = `${path.relative(process.cwd(), result.filePath)}:${message.line ?? 0}:${message.column ?? 0}`;
    return `<tr><td>${escapeHtml(location)}</td><td>${message.severity === 2 ? 'Error' : 'Warning'}</td><td>${escapeHtml(message.ruleId ?? 'Parsing')}</td><td>${escapeHtml(message.message)}</td></tr>`;
  })).join('\n');
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Code quality report</title><link rel="stylesheet" href="node_modules/bootstrap/dist/css/bootstrap.min.css"></head>
<body><main class="container py-4"><h1>Code quality report</h1>
<p>Generated: ${escapeHtml(new Date().toISOString())}</p>
<p>ESLint checked ${results.length} JavaScript and JSX files: <strong>${errors} errors, ${warnings} warnings</strong>.</p>
<p>Scope excludes dependencies, generated build output, temporary files, and the separate code-reviewer directory.</p>
${rows ? `<div class="table-responsive"><table class="table table-striped"><thead><tr><th scope="col">Location</th><th scope="col">Severity</th><th scope="col">Rule</th><th scope="col">Message</th></tr></thead><tbody>${rows}</tbody></table></div>` : '<p>No lint issues found.</p>'}
</main></body></html>`;
  await writeFile('codeQuality.html', html, 'utf8');
  console.log(`Code quality: ${results.length} files, ${errors} errors, ${warnings} warnings. Report: codeQuality.html`);
  if (errors > 0) process.exitCode = 1;
} catch (error) {
  console.error('Code quality check failed:', error);
  process.exitCode = 1;
}
