// Local game library: ROM files stay on this device in the browser's private
// file system. Nothing is uploaded anywhere.
const ROOT = 'retrio-library-v1';

async function root() {
  return navigator.storage.getDirectory().then((dir) => dir.getDirectoryHandle(ROOT, { create: true }));
}

function safeName(name) {
  return name.replace(/[/\\]/g, '_');
}

export async function addGame(file) {
  const dir = await root();
  const stored = safeName(file.name);
  await dir.getFileHandle(stored, { create: true }).then((handle) => handle.createWritable())
    .then((writable) => writable.write(file).then(() => writable.close()));
  return { name: file.name, size: file.size, added: Date.now() };
}

export async function listGames() {
  const dir = await root();
  const games = [];
  for await (const [name, handle] of dir.entries()) {
    if (handle.kind !== 'file') continue;
    const file = await handle.getFile();
    games.push({ name, size: file.size, added: file.lastModified });
  }
  return games.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getGame(name) {
  const dir = await root();
  return dir.getFileHandle(safeName(name), { create: false }).then((handle) => handle.getFile());
}

export async function removeGame(name) {
  const dir = await root();
  await dir.removeEntry(safeName(name));
}
