const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');

const source = fs.readFileSync(path.join(__dirname, '../src/folders.ts'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const folderModule = { exports: {} };
new Function('module', 'exports', compiled)(folderModule, folderModule.exports);
const { folderDocumentUri, exportFolderName } = folderModule.exports;

const provider = 'content://com.android.externalstorage.documents';

test('a custom-named tree becomes a directory document without changing its path', () => {
  const tree = `${provider}/tree/primary%3ADownload%2Fsop`;
  assert.equal(folderDocumentUri(tree), `${tree}/document/primary%3ADownload%2Fsop`);
  assert.equal(exportFolderName(tree), 'sop');
});

test('an existing document inside a larger tree stays at the child folder', () => {
  const child = `${provider}/tree/primary%3ADownload/document/primary%3ADownload%2Fsop%20project`;
  assert.equal(folderDocumentUri(child), child);
  assert.equal(exportFolderName(child), 'sop project');
});

test('existing fixed-name folder grants retain their original location', () => {
  const child = `${provider}/tree/primary%3ADownload%2Fsop/document/primary%3ADownload%2Fsop%2FSeedClassification`;
  assert.equal(folderDocumentUri(child), child);
  assert.equal(exportFolderName(child), 'SeedClassification');
});

test('opaque provider IDs are not displayed as folder names', () => {
  const uri = 'content://example.documents/tree/12345';
  assert.equal(exportFolderName(uri), 'Selected folder');
  assert.equal(folderDocumentUri(uri), `${uri}/document/12345`);
});

test('missing, malformed and non-tree URIs are handled without crashing', () => {
  assert.equal(exportFolderName(null), 'Selected folder');
  assert.equal(exportFolderName(`${provider}/tree/bad%ZZ`), 'Selected folder');
  const document = `${provider}/document/primary%3ADownload%2Fsop`;
  assert.equal(folderDocumentUri(document), document);
  assert.equal(exportFolderName(document), 'sop');
});
