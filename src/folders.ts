/** A SAF grant may be a tree URI or a document URI inside that tree. */
export function folderDocumentUri(directoryUri: string): string {
  const match = /^(content:\/\/[^/]+)\/tree\/([^/?#]+)(?:\/document\/([^/?#]+))?/.exec(directoryUri);
  if (!match) return directoryUri;
  const [, provider, treeId, documentId = treeId] = match;
  return `${provider}/tree/${treeId}/document/${documentId}`;
}

export function exportFolderName(directoryUri: string | null): string {
  if (!directoryUri) return 'Selected folder';
  // External storage document IDs contain the volume and actual path. Other
  // providers can use opaque IDs, so do not present those IDs as folder names.
  if (!directoryUri.startsWith('content://com.android.externalstorage.documents/')) {
    return 'Selected folder';
  }
  const documentUri = folderDocumentUri(directoryUri);
  const encodedId = /\/document\/([^/?#]+)/.exec(documentUri)?.[1];
  if (!encodedId) return 'Selected folder';
  try {
    const documentId = decodeURIComponent(encodedId);
    const path = documentId.slice(documentId.indexOf(':') + 1);
    return path.split('/').filter(Boolean).pop() ?? 'Internal storage';
  } catch {
    return 'Selected folder';
  }
}
