const CLASS_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$/;

export default {
  extends: ['stylelint-config-standard'],
  rules: {
    // Styling hooks are classes; IDs are for JavaScript lookups only (ADR 0002).
    'selector-max-id': 0,
    'selector-class-pattern': [CLASS_NAME, { message: 'Use component, component__element or a --modifier.' }],
    'selector-max-compound-selectors': 2,
    // Colours come from the tokens, so no literal in a component can drift from them.
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla'],
  },
  overrides: [
    {
      files: ['src/ui/tokens.css'],
      rules: { 'color-no-hex': null, 'color-named': null, 'function-disallowed-list': null },
    },
  ],
};
