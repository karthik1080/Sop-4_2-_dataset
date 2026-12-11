const expoConfig = require('eslint-config-expo/flat');

module.exports = [
  ...expoConfig,
  { ignores: ['android/**', 'ios/**', 'dist/**', '.expo/**'] },
  {
    files: ['tests/**/*.cjs'],
    languageOptions: { globals: { __dirname: 'readonly' } },
  },
];
