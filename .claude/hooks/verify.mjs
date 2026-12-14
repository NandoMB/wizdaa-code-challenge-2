// Stop hook: type-check and run unit tests when src/ or test/ changed; block on failure.
import { execSync } from 'node:child_process';

const input = JSON.parse(await new Promise((resolve) => {
  let data = '';
  process.stdin.on('data', (chunk) => (data += chunk));
  process.stdin.on('end', () => resolve(data || '{}'));
}));

if (input.stop_hook_active) process.exit(0);

const cwd = input.cwd || process.cwd();
const run = (cmd) => execSync(cmd, { cwd, stdio: 'pipe', encoding: 'utf8' });

let changed = '';
try {
  changed = run('git status --porcelain -- src test').trim();
} catch {
  process.exit(0);
}
if (!changed) process.exit(0);

const checks = [
  ['Type check', 'npx tsc --noEmit -p tsconfig.json'],
  ['Unit tests', 'npx vitest run --reporter=dot'],
];

for (const [name, cmd] of checks) {
  try {
    run(cmd);
  } catch (error) {
    const output = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim().split('\n').slice(-40).join('\n');
    console.log(JSON.stringify({
      decision: 'block',
      reason: `${name} failed (\`${cmd}\`). Fix it before finishing:\n${output}`,
    }));
    process.exit(0);
  }
}
process.exit(0);
