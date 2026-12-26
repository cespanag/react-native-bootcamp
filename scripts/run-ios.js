const { spawnSync } = require('node:child_process');
const { existsSync } = require('node:fs');
const path = require('node:path');

const env = { ...process.env };
const xcodeDeveloperDir = '/Applications/Xcode_27.0.app/Contents/Developer';

if (process.platform === 'darwin' && !env.DEVELOPER_DIR && existsSync(xcodeDeveloperDir)) {
  env.DEVELOPER_DIR = xcodeDeveloperDir;
}

const cli = path.join(__dirname, '..', 'node_modules', '.bin', 'react-native');
const result = spawnSync(cli, ['run-ios', ...process.argv.slice(2)], {
  env,
  stdio: 'inherit',
});

if (result.error) {
  console.error(result.error.message);
}

process.exit(result.status ?? 1);
