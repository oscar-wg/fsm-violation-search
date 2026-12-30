module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true
  },
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module'
  },
  extends: [
    'plugin:vue/essential',
    'eslint:recommended'
  ],
  plugins: [
    'vue'
  ],
  rules: {
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'no-console': 'off',
    'vue/multi-word-component-names': 'off'
  },
  overrides: [
    {
      files: ['APIServer.js', 'server/**/*.js', 'test/**/*.js', 'vite.config.js', '.eslintrc.js'],
      parserOptions: {
        sourceType: 'script'
      }
    }
  ]
}
