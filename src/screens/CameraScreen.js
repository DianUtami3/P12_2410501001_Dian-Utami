import { useState, useRef } from 'react';
import {
  View,
  Text,
  Button,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImageManipulator from 'expo-image-manipulator';

import { colors, shadow } from '../theme/colors';

export default function CameraScreen() {
  const [perm, requestPerm] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [facing, setFacing] = useState('back');
  const camRef = useRef(null);

  const takePicture = async () => {
    if (!camRef.current) return;

    const pic = await camRef.current.takePictureAsync({ quality: 0.8 });

    const resized = await ImageManipulator.manipulateAsync(
      pic.uri,
      [{ resize: { width: 800 } }],
      { compress: 0.75, format: ImageManipulator.SaveFormat.JPEG }
    );

    setPhoto(resized.uri);
    console.log('Ukuran setelah resize:', resized.uri);
  };

  const toggleCamera = () => {
    setFacing((f) => (f === 'back' ? 'front' : 'back'));
  };

  if (!perm?.granted) {
    return (
      <View style={styles.center}>
        <View style={styles.permissionCard}>
          <Text style={styles.bigIcon}>📷</Text>
          <Text style={styles.title}>Akses Kamera</Text>
          <Text style={styles.desc}>
            Kamera diperlukan untuk mengambil foto langsung dari aplikasi.
          </Text>

          <TouchableOpacity style={styles.primaryButton} onPress={requestPerm}>
            <Text style={styles.primaryText}>Izinkan Kamera</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cameraWrapper}>
        <CameraView ref={camRef} style={styles.camera} facing={facing}>
          <View style={styles.cameraOverlay}>
            <Text style={styles.cameraLabel}>NamaApp Camera</Text>

            <View style={styles.controls}>
              <TouchableOpacity style={styles.smallButton} onPress={toggleCamera}>
                <Text style={styles.smallButtonText}>Balik</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                <View style={styles.captureInner} />
              </TouchableOpacity>
            </View>
          </View>
        </CameraView>
      </View>

      <View style={styles.previewCard}>
        <Text style={styles.previewTitle}>Preview Foto</Text>

        {photo ? (
          <Image source={{ uri: photo }} style={styles.previewImage} />
        ) : (
          <View style={styles.emptyPreview}>
            <Text style={styles.emptyText}>Belum ada foto</Text>
          </View>
        )}

        <Text style={styles.note}>
          Foto akan otomatis di-resize ke lebar maksimal 800px dan dikompres.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    gap: 14,
  },
  cameraWrapper: {
    flex: 1,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: colors.white,
    ...shadow,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 18,
  },
  cameraLabel: {
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.88)',
    color: colors.primaryDark,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    fontWeight: 'bold',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  smallButton: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 22,
  },
  smallButtonText: {
    color: colors.primaryDark,
    fontWeight: 'bold',
  },
  captureButton: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.pink,
  },
  previewCard: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
  },
  previewImage: {
    height: 190,
    borderRadius: 18,
  },
  emptyPreview: {
    height: 150,
    borderRadius: 18,
    backgroundColor: colors.purpleSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyText: {
    color: colors.muted,
    fontWeight: '600',
  },
  note: {
    marginTop: 10,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  center: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  permissionCard: {
    backgroundColor: colors.white,
    borderRadius: 28,
    padding: 26,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  bigIcon: {
    fontSize: 52,
  },
  title: {
    fontSize: 24,
    marginTop: 12,
    fontWeight: 'bold',
    color: colors.text,
  },
  desc: {
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 21,
    marginVertical: 14,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 22,
  },
  primaryText: {
    color: colors.white,
    fontWeight: 'bold',
  },
});