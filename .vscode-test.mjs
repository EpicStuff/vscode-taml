import { defineConfig } from '@vscode/test-cli';

export default defineConfig({
  version: '1.105.1',
  files: 'out/test/**/*.test.js',
  workspaceFolder: '.',
  mocha: {
    ui: 'bdd',
    timeout: 10_000,
  },
});
