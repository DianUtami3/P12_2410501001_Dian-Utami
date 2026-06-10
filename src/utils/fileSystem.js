import * as FileSystem from 'expo-file-system';

const DATA_URI = FileSystem.documentDirectory + 'app-data.json';

export async function saveData(data) {
  await FileSystem.writeAsStringAsync(
    DATA_URI,
    JSON.stringify(data),
    { encoding: FileSystem.EncodingType.UTF8 }
  );
}

export async function loadData() {
  const info = await FileSystem.getInfoAsync(DATA_URI);

  if (!info.exists) return null;

  const content = await FileSystem.readAsStringAsync(DATA_URI);

  return JSON.parse(content);
}

export async function downloadAndCache(url) {
  const filename = url.split('/').pop();
  const dest = FileSystem.cacheDirectory + filename;

  const info = await FileSystem.getInfoAsync(dest);

  if (info.exists) return dest;

  const { uri } = await FileSystem.downloadAsync(url, dest);

  return uri;
}

export async function deleteData() {
  await FileSystem.deleteAsync(DATA_URI, { idempotent: true });
}