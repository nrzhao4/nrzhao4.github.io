/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-css-modules'],
  rules: {
    // CSS Modules class names are read as object properties, so they use camelCase.
    'selector-class-pattern': '^[a-z][a-zA-Z0-9]*$',
    // Colors belong in tokens.css, so a change there reaches the whole site.
    'color-no-hex': true,
  },
  overrides: [{ files: ['app/styles/tokens.css'], rules: { 'color-no-hex': null } }],
};
