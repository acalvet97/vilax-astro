#!/usr/bin/env node
/**
 * PostToolUse hook (Edit|Write): runs the token lint (ESLint, eslint.config.mjs) on the file Claude just
 * edited, if it is a lintable file in src/. Errors are sent back to Claude (exit 2) so it fixes them in the
 * same turn. Anything unexpected (no input, ESLint not installed) exits 0: the hook never blocks work.
 */
import { relative, resolve, sep } from 'node:path';

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const LINTABLE = /\.(astro|ts|tsx|js|mjs)$/;

async function readStdin() {
  let data = '';
  for await (const chunk of process.stdin) data += chunk;
  return data;
}

try {
  const input = JSON.parse(await readStdin());
  const filePath = input?.tool_input?.file_path;
  if (!filePath) process.exit(0);

  const rel = relative(projectDir, resolve(projectDir, filePath));
  if (!rel.startsWith(`src${sep}`) || !LINTABLE.test(rel)) process.exit(0);

  const { ESLint } = await import('eslint');
  const eslint = new ESLint({ cwd: projectDir });
  const results = await eslint.lintFiles([rel]);
  const errors = results.reduce((n, r) => n + r.errorCount, 0);
  if (errors === 0) process.exit(0);

  const formatter = await eslint.loadFormatter('stylish');
  process.stderr.write(
    `Token lint (npm run lint) found ${errors} error(s) in ${rel.replaceAll(sep, '/')}. ` +
      `Use design tokens and t-* text styles (docs/conventions.md):\n${await formatter.format(results)}`,
  );
  process.exit(2);
} catch (error) {
  process.stderr.write(`lint-edited hook skipped: ${error instanceof Error ? error.message : error}\n`);
  process.exit(0);
}
