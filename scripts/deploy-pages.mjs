import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

const remoteUrl = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: root, encoding: 'utf8' }).trim();
const authorName = execFileSync('git', ['config', 'user.name'], { cwd: root, encoding: 'utf8' }).trim() || 'tkakrnl5000';
const authorEmail = execFileSync('git', ['config', 'user.email'], { cwd: root, encoding: 'utf8' }).trim() || 'tkakrnl5000@users.noreply.github.com';

const stageDir = fs.mkdtempSync(path.join(os.tmpdir(), 'isu-gh-pages-'));
try {
  fs.cpSync(distDir, stageDir, { recursive: true });
  fs.writeFileSync(path.join(stageDir, '.nojekyll'), '');

  const runGit = (args) => execFileSync('git', args, { cwd: stageDir, stdio: 'inherit' });
  runGit(['init', '-b', 'gh-pages']);
  runGit(['config', 'user.name', authorName]);
  runGit(['config', 'user.email', authorEmail]);
  runGit(['add', '-A']);
  runGit(['commit', '-m', 'deploy: publish static bundle to GitHub Pages']);
  runGit(['remote', 'add', 'origin', remoteUrl]);
  runGit(['push', '--force', 'origin', 'gh-pages']);
} finally {
  fs.rmSync(stageDir, { recursive: true, force: true });
}
