const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'browser.json'), 'utf8'));
const targets = Object.entries(config.targets || {});
assert.ok(targets.length > 0, 'browser.json must define at least one target');

const releaseBody = config.release && config.release.body;
assert.equal(typeof releaseBody, 'string', 'release.body is required');

const envPrefixes = new Set();
const archivePrefixes = new Set();

for (const [id, target] of targets) {
  const arch = id.endsWith('_arm64') ? 'arm64' : 'x64';
  assert.equal(target.architecture, arch, `${id}: architecture must match the target name`);

  assert.ok(target.env_prefix, `${id}: env_prefix is required`);
  assert.ok(!envPrefixes.has(target.env_prefix), `${id}: env_prefix must be unique`);
  envPrefixes.add(target.env_prefix);

  assert.ok(target.provider && typeof target.provider.type === 'string', `${id}: provider.type is required`);
  assert.ok(target.provider.asset_pattern || target.provider.url, `${id}: provider needs an asset_pattern or a url`);

  assert.ok(target.archive_name.includes('{version}'), `${id}: archive_name needs {version}`);
  assert.ok(target.archive_name.includes('{date}'), `${id}: archive_name needs {date}`);
  const archivePrefix = target.archive_name.split('{version}')[0];
  assert.ok(!archivePrefixes.has(archivePrefix), `${id}: archive_name prefix must be unique`);
  archivePrefixes.add(archivePrefix);

  assert.equal(target.release.asset_match_mode, 'regex', `${id}: asset_match_mode must be regex`);
  assert.doesNotThrow(() => new RegExp(target.release.asset_match), `${id}: asset_match must compile`);
  assert.doesNotThrow(() => new RegExp(target.release.version_pattern), `${id}: version_pattern must compile`);

  for (const placeholder of ['version', 'archive', 'size', 'sha256']) {
    assert.ok(releaseBody.includes(`{${id}_${placeholder}}`), `${id}: release.body is missing {${id}_${placeholder}}`);
  }
}

assert.equal(config.release.tag_target, targets[0][0], 'release.tag_target must be the first target');
console.log(`browser.json ok: ${targets.length} target(s) — ${targets.map(([id]) => id).join(', ')}`);
