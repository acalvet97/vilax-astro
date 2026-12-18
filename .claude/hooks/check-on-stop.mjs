#!/usr/bin/env node
/**
 * Stop hook: when Claude finishes a turn and the code changed (src/, astro.config.mjs), runs
 * `astro check` and the mock build (link checker included), the same checks as CI.
 *
 * - Runs only when the uncommitted code differs from the last run (content fingerprint), so a turn that
 *   only talks or edits docs costs nothing.
 * - A failure is sent back to Claude (exit 2) so it fixes it before handing over. If the same failure
 *   comes back after Claude already tried (stop_hook_active), it lets Claude stop and shows the failure
 *   to the developer instead of looping.
 * - Anything unexpected (no git, no node_modules) exits 0: the hook never blocks work.
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const WATCHED = ['src', 'astro.config.mjs'];
const stateDir = join(projectDir, 'node_modules', '.cache', 'vilax-hooks');
const stateFile = join(stateDir, 'check-on-stop.json');
const isWindows = process.platform === 'win32';

async function readStdin() {
  let data = '';
  for await (const chunk of process.stdin) data += chunk;
  return data;
}

function run(cmd, args, env = {}) {
  return spawnSync(cmd, args, {
    cwd: projectDir,
    env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0', ...env },
    encoding: 'utf-8',
    shell: isWindows,
    maxBuffer: 64 * 1024 * 1024,
  });
}

/** Hash of the uncommitted changes in the watched paths (tracked diff + untracked files' contents). */
function fingerprint() {
  const diff = run('git', ['diff', 'HEAD', '--', ...WATCHED]);
  const untracked = run('git', ['ls-files', '--others', '--exclude-standard', '--', ...WATCHED]);
  if (diff.status !== 0 || untracked.status !== 0) return null;
  const files = untracked.stdout.split('\n').filter(Boolean).sort();
  if (!diff.stdout && files.length === 0) return 'clean';
  const hash = createHash('sha256').update(diff.stdout);
  for (const file of files) {
    hash.update(file);
    const path = join(projectDir, file);
    if (existsSync(path)) hash.update(readFileSync(path));
  }
  return hash.digest('hex');
}

function readState() {
  try {
    return JSON.parse(readFileSync(stateFile, 'utf-8'));
  } catch {
    return {};
  }
}

function saveState(state) {
  mkdirSync(stateDir, { recursive: true });
  writeFileSync(stateFile, JSON.stringify(state));
}

// astro check colors its diagnostics even with NO_COLOR: strip ANSI codes before sending them to Claude.
const tail = (text, lines = 60) =>
  text.replace(/\x1b\[[0-9;]*m/g, '').trim().split('\n').slice(-lines).join('\n');

try {
  const input = JSON.parse((await readStdin()) || '{}');
  if (!existsSync(join(projectDir, 'node_modules'))) process.exit(0);

  const print = fingerprint();
  if (!print || print === 'clean') process.exit(0);

  const state = readState();
  if (state.fingerprint === print && state.ok) process.exit(0);
  if (state.fingerprint === print && !state.ok && input.stop_hook_active) {
    // Claude already got this failure and couldn't fix it: hand over instead of looping.
    process.stdout.write(
      JSON.stringify({ systemMessage: `Validation still failing (${state.step}). Run it yourself to see the output.` }),
    );
    process.exit(0);
  }

  const steps = [
    ['WP_USE_MOCKS=true npx astro check', ['astro', 'check']],
    ['WP_USE_MOCKS=true npx astro build', ['astro', 'build']],
  ];
  for (const [label, args] of steps) {
    const result = run('npx', args, { WP_USE_MOCKS: 'true' });
    if (result.status !== 0) {
      saveState({ fingerprint: print, ok: false, step: label });
      process.stderr.write(
        `Validation failed: \`${label}\` (run by the Stop hook because src/ changed). ` +
          `Fix it before handing over:\n${tail(`${result.stdout}\n${result.stderr}`)}\n`,
      );
      process.exit(2);
    }
  }
  saveState({ fingerprint: print, ok: true });
  process.exit(0);
} catch (error) {
  process.stderr.write(`check-on-stop hook skipped: ${error instanceof Error ? error.message : error}\n`);
  process.exit(0);
}
