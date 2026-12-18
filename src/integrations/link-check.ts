/**
 * Build-time internal link checker.
 *
 * After `astro build`, scans every generated HTML file for site-relative links
 * (href="/…") and fails the build on those that don't resolve to a generated
 * page or file. Catches typos in WordPress menu custom links and broken
 * internal links.
 *
 * Exception: `planned` lists exact paths of pages that are linked but not
 * built yet (src/integrations/planned-pages.ts). Links to them are allowed;
 * a planned path that now exists fails the build, so the list stays current.
 */
import type { AstroIntegration } from 'astro';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export function linkCheck({ planned = [] }: { planned?: readonly string[] } = {}): AstroIntegration {
  return {
    name: 'vilax:link-check',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));

        const exists = (pathname: string) => {
          const clean = decodeURIComponent(pathname);
          return existsSync(join(root, clean)) && (!clean.endsWith('/') || existsSync(join(root, clean, 'index.html')));
        };

        const plannedSet = new Set(planned);
        const broken = new Map<string, Set<string>>();
        const toPlanned = new Set<string>();
        for (const file of files) {
          const html = await readFile(join(root, file), 'utf-8');
          const page = `/${relative(root, join(root, file)).replaceAll('\\', '/').replace(/index\.html$/, '')}`;
          for (const [, href] of html.matchAll(/href="(\/(?!\/)[^"#?]*)/g)) {
            if (exists(href)) continue;
            if (plannedSet.has(href)) {
              toPlanned.add(href);
              continue;
            }
            if (!broken.has(href)) broken.set(href, new Set());
            broken.get(href)!.add(page);
          }
        }

        const built = planned.filter((path) => exists(path));
        const errors: string[] = [];
        if (broken.size > 0) {
          const report = [...broken]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([href, pages]) => `  ${href}  (linked from ${pages.size} page${pages.size > 1 ? 's' : ''}, e.g. ${[...pages][0]})`)
            .join('\n');
          errors.push(
            `${broken.size} broken internal link(s). Fix the link, or add the path to src/integrations/planned-pages.ts if the page is planned:\n${report}`,
          );
        }
        if (built.length > 0) {
          errors.push(
            `${built.length} page(s) listed in src/integrations/planned-pages.ts now exist. Remove them from the list:\n${built.map((p) => `  ${p}`).join('\n')}`,
          );
        }
        if (errors.length > 0) throw new Error(errors.join('\n\n'));

        logger.info(
          `No broken internal links in ${files.length} pages (${toPlanned.size} link(s) to planned pages allowed).`,
        );
      },
    },
  };
}
