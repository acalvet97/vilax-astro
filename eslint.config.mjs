// Token lint (docs/conventions.md → Styling): only design-token classes and Figma text styles.
// - better-tailwindcss/no-unknown-classes: classes Tailwind doesn't generate. The default palette, spacing and type
//   scale are reset, so `text-gray-500` or `p-4` are unknown.
// - better-tailwindcss/no-restricted-classes: arbitrary colors (`text-[#7a7a7a]`, `bg-[rgb(…)]`).
// - no-restricted-syntax: hex colors in any string in components, templates, pages and content.
// Colors live in src/styles/tokens.css (not linted).
import eslintPluginAstro from 'eslint-plugin-astro';
import betterTailwindcss from 'eslint-plugin-better-tailwindcss';
import { getDefaultSelectors } from 'eslint-plugin-better-tailwindcss/api/defaults';
import tseslint from 'typescript-eslint';

const HEX = '#[0-9a-fA-F]{3,8}\\b';
const hexMessage = 'Hex color in code: use a color token (src/styles/tokens.css).';

// Where the project keeps class strings besides `class` / `class:list` attributes.
const classSelectors = [
  ...getDefaultSelectors(),
  {
    kind: 'variable',
    name: '^\\w*(Class|Classes|ClassName)$',
    match: [{ type: 'strings' }],
  },
  {
    kind: 'variable',
    name: '^(looks|tones|sizes|variants|surfaces)$',
    match: [{ type: 'objectValues' }],
  },
];

export default [
  { ignores: ['dist/', '.astro/', '.vercel/', 'node_modules/', 'wordpress/'] },
  ...eslintPluginAstro.configs['flat/base'],
  {
    files: ['**/*.ts'],
    languageOptions: { parser: tseslint.parser },
  },
  {
    files: ['src/**/*.{astro,ts}'],
    plugins: { 'better-tailwindcss': betterTailwindcss },
    settings: {
      'better-tailwindcss': {
        entryPoint: 'src/styles/global.css',
        selectors: classSelectors,
      },
    },
    rules: {
      // `prose`: class of Prose.astro's own scoped <style>, not a Tailwind utility.
      'better-tailwindcss/no-unknown-classes': ['error', { ignore: ['^prose$'] }],
      'better-tailwindcss/no-conflicting-classes': 'error',
      'better-tailwindcss/no-restricted-classes': [
        'error',
        {
          restrict: [
            {
              pattern: '^.*\\[(#|rgb|rgba|hsl|hsla|oklch|color-mix)[^\\]]*\\]$',
              message: 'Arbitrary color: use a color token (src/styles/tokens.css).',
            },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        { selector: `Literal[value=/${HEX}/]`, message: hexMessage },
        { selector: `TemplateElement[value.raw=/${HEX}/]`, message: hexMessage },
      ],
    },
  },
];
