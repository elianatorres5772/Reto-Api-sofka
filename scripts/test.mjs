import { spawnSync } from 'node:child_process';

const run = (script) =>
  spawnSync('pnpm', ['run', script], { stdio: 'inherit', shell: true }).status ?? 1;

const testsExitCode = run('test:execute');
const reportExitCode = run('test:report');

process.exit(testsExitCode || reportExitCode);
