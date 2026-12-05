import js from '@eslint/js'

export default [
  js.configs.recommended,
  {
    files: ['site/**/*.js'],
    languageOptions: { globals: { document: 'readonly', window: 'readonly' } },
  },
  { ignores: ['node_modules/', '.lighthouseci/'] },
]
