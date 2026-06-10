import * as Calendar from 'expo-calendar';
import * as MediaLibrary from 'expo-media-library';

export async function buatEvent(judul, mulai, selesai, lokasi) {
  await Calendar.requestCalendarPermissionsAsync();

  const cals = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);

  const calId = cals.find((c) => c.allowsModifications)?.id;

  if (!calId) return null;

  const eventId = await Calendar.createEventAsync(calId, {
    title: judul,
    startDate: mulai,
    endDate: selesai,
    location: lokasi,
    notes: 'Dibuat dari App Mobile',
    alarms: [{ relativeOffset: -30 }],
  });

  return eventId;
}

export async function simpanKeGaleri(photoUri) {
  const { status } = await MediaLibrary.requestPermissionsAsync();

  if (status !== 'granted') return;

  const asset = await MediaLibrary.createAssetAsync(photoUri);

  let album = await MediaLibrary.getAlbumAsync('NamaApp');

  if (album) {
    await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
  } else {
    await MediaLibrary.createAlbumAsync('NamaApp', asset, false);
  }

  return asset;
}