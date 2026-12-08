import { assert } from 'chai';
import * as vscode from 'vscode';
import { URI } from 'vscode-uri';

describe('Smoke test suite', function () {
  this.timeout(35_000);

  // Allow the language server time to start and publish diagnostics on slower runners.
  async function waitForDiagnostics(uri: URI): Promise<vscode.Diagnostic[]> {
    const deadline = Date.now() + 30_000;
    let diagnostics = vscode.languages.getDiagnostics(uri);
    while (diagnostics.length === 0 && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      diagnostics = vscode.languages.getDiagnostics(uri);
    }
    return diagnostics;
  }

  const SCHEMA_INSTANCE_NAME = 'references-schema.yaml';
  const THROUGH_SETTINGS_NAME = 'references-schema-settings.yaml';

  let schemaInstanceUri: URI;
  let throughSettingsUri: URI;

  before(async function () {
    if (vscode.workspace.workspaceFolders === undefined) {
      assert.fail('No workspace folder');
    }
    const workspaceUri = vscode.workspace.workspaceFolders[0].uri;
    schemaInstanceUri = workspaceUri.with({
      path: workspaceUri.path + (workspaceUri.path.endsWith('/') ? '' : '/') + SCHEMA_INSTANCE_NAME,
    });
    throughSettingsUri = workspaceUri.with({
      path: workspaceUri.path + (workspaceUri.path.endsWith('/') ? '' : '/') + THROUGH_SETTINGS_NAME,
    });
  });

  it('has right diagnostics when schema is referenced through a comment', async function () {
    const textDocument = await vscode.workspace.openTextDocument(schemaInstanceUri);
    await vscode.window.showTextDocument(textDocument);
    const diagnostics = await waitForDiagnostics(schemaInstanceUri);

    assert.strictEqual(diagnostics.length, 1);
    assert.strictEqual(diagnostics[0].message, 'Value is below the minimum of 0.');
  });

  it('has right diagnostics when schema is referenced through settings', async function () {
    const textDocument = await vscode.workspace.openTextDocument(throughSettingsUri);
    await vscode.window.showTextDocument(textDocument);
    const diagnostics = await waitForDiagnostics(throughSettingsUri);

    assert.strictEqual(diagnostics.length, 1);
    assert.strictEqual(diagnostics[0].message, 'Value is below the minimum of 0.');
  });
});
