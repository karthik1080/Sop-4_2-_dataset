const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');

function loadSource(name, dependencies) {
  const source = fs.readFileSync(path.join(__dirname, `../src/${name}.ts`), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const result = { exports: {} };
  new Function('module', 'exports', 'require', compiled)(
    result, result.exports, (id) => {
      if (!(id in dependencies)) throw new Error(`Unexpected import: ${id}`);
      return dependencies[id];
    },
  );
  return result.exports;
}

const folders = loadSource('folders', {});
const domain = loadSource('domain', {});
const folder = 'content://com.android.externalstorage.documents/tree/primary%3ADownload%2Fsop';

function harness({ failView = false, selected = folder, granted = true } = {}) {
  const calls = { views: [], picks: [], states: [], createdFiles: [], subfolders: [] };
  let state = { singleCount: 2, multiCount: 1, directoryUri: folder };
  const storage = loadSource('storage', {
    '@react-native-async-storage/async-storage': {
      default: {
        getItem: async () => JSON.stringify(state),
        setItem: async (_, contents) => {
          state = JSON.parse(contents);
          calls.states.push(state);
        },
      },
    },
    'react-native': { Platform: { OS: 'android' } },
    'expo-intent-launcher': {
      startActivityAsync: async (action, params) => {
        calls.views.push({ action, params });
        if (failView) throw new Error('No directory viewer');
      },
    },
    'expo-file-system': {
      documentDirectory: 'file:///app/',
      makeDirectoryAsync: async () => {},
      getInfoAsync: async () => ({ exists: true }),
      readDirectoryAsync: async () => [],
      readAsStringAsync: async () => '',
      writeAsStringAsync: async () => {},
      StorageAccessFramework: {
        getUriForDirectoryInRoot: () => 'content://downloads',
        requestDirectoryPermissionsAsync: async (initialUri) => {
          calls.picks.push(initialUri);
          return { granted, directoryUri: selected };
        },
        readDirectoryAsync: async () => [],
        makeDirectoryAsync: async (_, name) => { calls.subfolders.push(name); },
        createFileAsync: async (parent, name) => {
          calls.createdFiles.push({ parent, name });
          return `${parent}/document/${name}`;
        },
      },
    },
    './folders': folders,
    './domain': domain,
  });
  return { storage, calls };
}

test('Open folder uses the directory document URI and Android directory MIME type', async () => {
  const { storage, calls } = harness();
  await storage.openExportFolder();
  assert.deepEqual(calls.views, [{
    action: 'android.intent.action.VIEW',
    params: { data: folders.folderDocumentUri(folder), flags: 1, type: 'vnd.android.document/directory' },
  }]);
  assert.equal(calls.picks.length, 0);
});

test('unsupported file managers fall back to SAF without changing the save folder', async () => {
  const { storage, calls } = harness({ failView: true, selected: `${folder}-different` });
  await storage.openExportFolder();
  assert.deepEqual(calls.picks, [folders.folderDocumentUri(folder)]);
  assert.ok(calls.states.every((state) => state.directoryUri === folder));
});

test('connecting a custom folder writes CSV files directly there without adding a subfolder', async () => {
  const { storage, calls } = harness();
  const state = await storage.chooseExportFolder();
  assert.equal(state.directoryUri, folder);
  assert.equal(state.singleCount, 2);
  assert.equal(state.multiCount, 1);
  assert.deepEqual(calls.subfolders, []);
  assert.equal(calls.createdFiles.length, 2);
  assert.ok(calls.createdFiles.every((file) => file.parent === folder));
});

test('canceling a folder selection leaves the existing connection unchanged', async () => {
  const { storage, calls } = harness({ granted: false });
  assert.equal(await storage.chooseExportFolder(), null);
  assert.deepEqual(calls.states, []);
  assert.deepEqual(calls.createdFiles, []);
});
