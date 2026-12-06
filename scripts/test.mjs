// Runs the scenarios and always generates the Serenity BDD report afterwards,
// then exits with the scenarios' exit code so a failing suite still fails the build.
// Replaces npm-failsafe, which always spawns npm on Windows and is blocked by devEngines (pnpm only).
import { spawnSync } from 'node:child_process';

const run = (script) =>
  spawnSync('pnpm', ['run', script], { stdio: 'inherit', shell: true }).status ?? 1;

const testsExitCode = run('test:execute');
const reportExitCode = run('test:report');

process.exit(testsExitCode || reportExitCode);
