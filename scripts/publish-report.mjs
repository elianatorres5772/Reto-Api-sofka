
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BRANCH = 'gh-pages';
const report = path.resolve('target', 'site', 'serenity');

if (!fs.existsSync(path.join(report, 'index.html'))) {
  console.error('No hay reporte en target/site/serenity. Ejecuta primero: pnpm test');
  process.exit(1);
}

const git = (args, cwd) => execFileSync('git', args, { cwd, stdio: 'inherit' });
const branchExistsOnRemote =
  execFileSync('git', ['ls-remote', '--heads', 'origin', BRANCH]).toString().trim() !== '';

const worktree = fs.mkdtempSync(path.join(os.tmpdir(), 'gh-pages-'));

try {
  if (branchExistsOnRemote) {
    git(['fetch', 'origin', BRANCH]);
    git(['worktree', 'add', '-B', BRANCH, worktree, `origin/${BRANCH}`]);
  } else {
    git(['worktree', 'add', '--orphan', '-B', BRANCH, worktree]);
  }

  for (const entry of fs.readdirSync(worktree)) {
    if (entry !== '.git') {
      fs.rmSync(path.join(worktree, entry), { recursive: true, force: true });
    }
  }
  fs.cpSync(report, worktree, { recursive: true });
  fs.writeFileSync(path.join(worktree, '.nojekyll'), '');

  git(['add', '-A'], worktree);
  git(
    ['commit', '-q', '-m', `Reporte Serenity BDD ${new Date().toISOString().slice(0, 10)}`],
    worktree,
  );
  git(['push', 'origin', BRANCH], worktree);
} finally {
  git(['worktree', 'remove', '--force', worktree]);
}
