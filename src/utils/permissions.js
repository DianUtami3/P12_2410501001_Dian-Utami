import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Contacts from 'expo-contacts';
import * as MediaLibrary from 'expo-media-library';
import * as Notifications from 'expo-notifications';

export async function requestCameraPermission() {
  return await ImagePicker.requestCameraPermissionsAsync();
}

export async function requestGalleryPermission() {
  return await ImagePicker.requestMediaLibraryPermissionsAsync();
}

export async function requestLocationPermission() {
  return await Location.requestForegroundPermissionsAsync();
}

export async function requestContactsPermission() {
  return await Contacts.requestPermissionsAsync();
}

export async function requestMediaLibraryPermission() {
  return await MediaLibrary.requestPermissionsAsync();
}

export async function requestNotificationPermission() {
  return await Notifications.requestPermissionsAsync();
}