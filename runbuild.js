const { execSync } = require('child_process');
const path = require('path');

const projectDir = 'D:\\커서프로젝트\\classhelp\\스마트-클래스-자리-배치기';

try {
  console.log('Building...');
  execSync('node node_modules\\vite\\bin\\vite.js build', {
    cwd: projectDir,
    stdio: 'inherit',
    env: { ...process.env }
  });
  console.log('Build complete!');
} catch (e) {
  console.error('Build failed:', e.message);
}
