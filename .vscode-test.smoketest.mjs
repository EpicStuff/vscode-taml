import { defineConfig } from '@vscode/test-cli';

export default defineConfig({
  version: '1.105.1',
  files: 'out/smoke-test/**/*.test.js',
  workspaceFolder: './smoke-test/',
  mocha: {
    ui: 'bdd'
  }
});
