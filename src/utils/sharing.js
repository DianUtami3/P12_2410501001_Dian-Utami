import * as Sharing from 'expo-sharing';
import { Linking } from 'react-native';

export async function shareFile(uri, mimeType) {
  const bisa = await Sharing.isAvailableAsync();

  if (!bisa) {
    console.warn('Sharing tidak tersedia di perangkat ini');
    return;
  }

  await Sharing.shareAsync(uri, {
    mimeType: mimeType || 'image/jpeg',
    dialogTitle: 'Bagikan via...',
  });
}

export async function openLink(url) {
  const bisa = await Linking.canOpenURL(url);

  if (bisa) await Linking.openURL(url);
}

export async function getInitialLink() {
  const url = await Linking.getInitialURL();

  return url;
}