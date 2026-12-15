import js from '@eslint/js';
import tseslint from 'typescript-eslint';

const EXPORT = 'ExportNamedDeclaration, ExportDefaultDeclaration, ExportAllDeclaration';
const ONE_EXPORT = 'Each file has exactly one export.';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', '.yarn'] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    rules: {
      'max-lines': ['error', { max: 300, skipBlankLines: false, skipComments: false }],
      'no-restricted-syntax': [
        'error',
        { selector: `Program > :matches(${EXPORT}) ~ :matches(${EXPORT})`, message: ONE_EXPORT },
        { selector: 'ExportNamedDeclaration > ExportSpecifier ~ ExportSpecifier', message: ONE_EXPORT },
        {
          selector: 'ExportNamedDeclaration > VariableDeclaration > VariableDeclarator ~ VariableDeclarator',
          message: ONE_EXPORT,
        },
      ],
    },
  },
  {
    // Config files may need default exports alongside tooling conventions.
    files: ['*.config.js', '*.config.ts'],
    rules: { 'no-restricted-syntax': 'off' },
  },
);
