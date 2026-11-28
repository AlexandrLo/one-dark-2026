'use strict';

const { execFileSync } = require('node:child_process');
const { appendFileSync, readFileSync } = require('node:fs');
const semver = require('semver');

function decideRelease(current, previous, releaseTags) {
  if (semver.valid(current) !== current || semver.valid(previous) !== previous) {
    throw new Error(`Invalid extension version: ${previous} -> ${current}`);
  }

  const versions = releaseTags
    .filter(tag => tag.startsWith('v') && semver.valid(tag.slice(1)) === tag.slice(1))
    .map(tag => tag.slice(1));
  const latest = versions.sort(semver.rcompare)[0];

  if (latest && semver.lt(current, latest)) {
    throw new Error(`Version ${current} is older than released version ${latest}`);
  }
  if (semver.eq(current, previous)) {
    return { release: false, reason: `Version ${current} has not changed` };
  }
  if (semver.lt(current, previous)) {
    throw new Error(`Version decreased from ${previous} to ${current}`);
  }
  if (latest && !semver.gt(current, latest)) {
    throw new Error(`Version ${current} has already been released`);
  }

  return { release: true, version: current, tag: `v${current}` };
}

if (require.main === module) {
  const before = process.env.GITHUB_EVENT_BEFORE;
  const repository = process.env.GITHUB_REPOSITORY;
  if (!before || !repository) {
    throw new Error('GITHUB_EVENT_BEFORE and GITHUB_REPOSITORY are required');
  }

  const current = JSON.parse(readFileSync('package.json', 'utf8')).version;
  const previous = JSON.parse(execFileSync('git', ['show', `${before}:package.json`], { encoding: 'utf8' })).version;
  const tags = execFileSync('gh', [
    'api', '--paginate', `repos/${repository}/releases?per_page=100`,
    '--jq', '.[] | select(.draft == false) | .tag_name',
  ], { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  const decision = decideRelease(current, previous, tags);
  console.log(decision.reason || `Publishing ${decision.tag}`);
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `release=${decision.release}\n`);
    if (decision.release) {
      appendFileSync(process.env.GITHUB_OUTPUT, `version=${decision.version}\ntag=${decision.tag}\n`);
    }
  }
}

module.exports = { decideRelease };
