import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { saveData, loadData, deleteData } from '../utils/fileSystem';
import { openLink, getInitialLink } from '../utils/sharing';

import { colors, shadow } from '../theme/colors';

export default function FileScreen() {
  const [hasil, setHasil] = useState('Belum ada data');

  const simpan = async () => {
    await saveData({
      nama: 'NamaApp',
      materi: 'File System, Sharing & Deep Linking',
      waktu: new Date().toISOString(),
    });

    setHasil('Data berhasil disimpan');
  };

  const baca = async () => {
    const data = await loadData();

    if (!data) {
      setHasil('File belum ada');
      return;
    }

    setHasil(JSON.stringify(data, null, 2));
  };

  const hapus = async () => {
    await deleteData();
    setHasil('Data berhasil dihapus');
  };

  const bukaLink = async () => {
    await openLink('https://docs.expo.dev/');
  };

  const bacaDeepLink = async () => {
    const url = await getInitialLink();
    setHasil(url || 'Tidak ada initial deep link');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.icon}>📁</Text>
        <Text style={styles.title}>File System</Text>
        <Text style={styles.desc}>
          Simpan, baca, hapus data JSON, dan coba fitur deep linking.
        </Text>
      </View>

      <View style={styles.buttonGrid}>
        <ActionButton title="Simpan Data JSON" onPress={simpan} />
        <ActionButton title="Baca Data JSON" onPress={baca} />
        <ActionButton title="Hapus Data JSON" onPress={hapus} danger />
        <ActionButton title="Buka Link Expo" onPress={bukaLink} />
        <ActionButton title="Baca Initial Deep Link" onPress={bacaDeepLink} />
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Hasil</Text>
        <Text style={styles.resultText}>{hasil}</Text>
      </View>
    </ScrollView>
  );
}

function ActionButton({ title, onPress, danger }) {
  return (
    <TouchableOpacity
      style={[styles.actionButton, danger && styles.dangerButton]}
      onPress={onPress}
    >
      <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
    padding: 16,
    gap: 14,
  },
  heroCard: {
    backgroundColor: colors.white,
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  icon: {
    fontSize: 52,
  },
  title: {
    marginTop: 10,
    fontSize: 25,
    fontWeight: 'bold',
    color: colors.text,
  },
  desc: {
    marginTop: 8,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonGrid: {
    gap: 10,
  },
  actionButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    ...shadow,
  },
  dangerButton: {
    backgroundColor: colors.danger,
  },
  actionText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  resultTitle: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  resultText: {
    backgroundColor: colors.purpleSoft,
    color: colors.primaryDark,
    padding: 14,
    borderRadius: 14,
    lineHeight: 20,
  },
});