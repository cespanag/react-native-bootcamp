const { spawnSync } = require('node:child_process');
const { existsSync } = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const env = { ...process.env };

if (process.platform === 'darwin') {
  const studioJdk = '/Applications/Android Studio.app/Contents/jbr/Contents/Home';
  const defaultSdk = path.join(os.homedir(), 'Library', 'Android', 'sdk');

  if (!env.JAVA_HOME && existsSync(path.join(studioJdk, 'bin', 'java'))) {
    env.JAVA_HOME = studioJdk;
  }

  if (!env.ANDROID_HOME && existsSync(defaultSdk)) {
    env.ANDROID_HOME = defaultSdk;
  }

  if (env.ANDROID_HOME) {
    env.PATH = [
      path.join(env.ANDROID_HOME, 'platform-tools'),
      path.join(env.ANDROID_HOME, 'emulator'),
      env.PATH,
    ].join(path.delimiter);
  }
}

const cli = path.join(
  __dirname,
  '..',
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'react-native.cmd' : 'react-native',
);
const result = spawnSync(cli, ['run-android', ...process.argv.slice(2)], {
  env,
  stdio: 'inherit',
});

if (result.error) {
  console.error(result.error.message);
}

process.exit(result.status ?? 1);
