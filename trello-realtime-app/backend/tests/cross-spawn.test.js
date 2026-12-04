const fs = require('fs');
const path = require('path');

function readCrossSpawnVersion(lockfile) {
  const lock = JSON.parse(fs.readFileSync(lockfile, 'utf8'));
  return lock.packages['node_modules/cross-spawn'].version;
}

function isAtLeast(version, minimum) {
  const [major, minor, patch] = version.split('.').map(Number);
  const [minMajor, minMinor, minPatch] = minimum.split('.').map(Number);
  if (major !== minMajor) return major > minMajor;
  if (minor !== minMinor) return minor > minMinor;
  return patch >= minPatch;
}

describe('cross-spawn dependency update (GHSA-ghv9-86vm-4v8m)', () => {
  test.each([
    ['backend', path.join(__dirname, '..', 'package-lock.json')],
    ['frontend', path.join(__dirname, '..', '..', 'frontend', 'package-lock.json')],
  ])('%s lockfile resolves cross-spawn 7.1.0 or newer', (_name, lockfile) => {
    expect(isAtLeast(readCrossSpawnVersion(lockfile), '7.1.0')).toBe(true);
  });
});
