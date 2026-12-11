import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const processes = [
  { name: 'Registration API', args: ['--watch', 'server/index.js'] },
  { name: 'Frontend', args: ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1'] },
].map(({ name, args }) => ({ name, child: spawn(process.execPath, args, { cwd: root, stdio: 'inherit' }) }));

let stopping = false;
function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  for (const { child } of processes) if (child.exitCode === null && child.signalCode === null) child.kill();
  process.exitCode = exitCode;
}
for (const { name, child } of processes) {
  child.on('error', error => { console.error(`${name} failed to start: ${error.message}`); stop(1); });
  child.on('exit', (code, signal) => {
    if (!stopping) {
      console.error(`${name} stopped (${signal || `exit ${code}`}); stopping the development servers.`);
      stop(code || 1);
    }
  });
}
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => stop(0));
