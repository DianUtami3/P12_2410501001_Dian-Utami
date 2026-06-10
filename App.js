import React, { useState } from 'react';
import {
  View,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import * as Notifications from 'expo-notifications';

import CameraScreen from './src/screens/CameraScreen';
import MapScreen from './src/screens/MapScreen';
import SensorScreen from './src/screens/SensorScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import FileScreen from './src/screens/FileScreen';
import ContactsScreen from './src/screens/ContactsScreen';

import { colors, shadow } from './src/theme/colors';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export default function App() {
  const [screen, setScreen] = useState('Home');

  const renderScreen = () => {
    if (screen === 'Camera') return <CameraScreen />;
    if (screen === 'Map') return <MapScreen />;
    if (screen === 'Sensor') return <SensorScreen />;
    if (screen === 'Notification') return <NotificationScreen />;
    if (screen === 'File') return <FileScreen />;
    if (screen === 'Contacts') return <ContactsScreen />;

    return (
      <ScrollView contentContainerStyle={styles.home}>
        <View style={styles.hero}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>N</Text>
          </View>

          <Text style={styles.title}>NamaApp</Text>
          <Text style={styles.subtitle}>
            Pemrograman Mobile Lanjut - Device API
          </Text>
          <Text style={styles.description}>
            Eksplorasi kamera, lokasi, sensor, notifikasi, file system, kontak,
            dan media library dengan tampilan modern.
          </Text>
        </View>

        <View style={styles.menuGrid}>
          <MenuCard
            emoji="📷"
            title="Camera API"
            desc="Ambil foto dan resize gambar"
            onPress={() => setScreen('Camera')}
          />

          <MenuCard
            emoji="🗺️"
            title="Location & Maps"
            desc="Tampilkan posisi GPS"
            onPress={() => setScreen('Map')}
          />

          <MenuCard
            emoji="📱"
            title="Sensors"
            desc="Accelerometer dan Gyroscope"
            onPress={() => setScreen('Sensor')}
          />

          <MenuCard
            emoji="🔔"
            title="Notifications"
            desc="Local dan push notification"
            onPress={() => setScreen('Notification')}
          />

          <MenuCard
            emoji="📁"
            title="File System"
            desc="Simpan dan baca JSON"
            onPress={() => setScreen('File')}
          />

          <MenuCard
            emoji="👤"
            title="Contacts"
            desc="Akses kontak perangkat"
            onPress={() => setScreen('Contacts')}
          />
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={styles.app}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />

      {screen !== 'Home' && (
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setScreen('Home')}
          >
            <Text style={styles.backText}>← Kembali</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>{screen}</Text>
          <View style={{ width: 78 }} />
        </View>
      )}

      <View style={{ flex: 1 }}>{renderScreen()}</View>
    </View>
  );
}

function MenuCard({ emoji, title, desc, onPress }) {
  return (
    <TouchableOpacity style={styles.menuCard} onPress={onPress}>
      <View style={styles.iconCircle}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>

      <Text style={styles.menuTitle}>{title}</Text>
      <Text style={styles.menuDesc}>{desc}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 42,
    paddingBottom: 14,
    paddingHorizontal: 18,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  backText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  home: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 35,
  },
  hero: {
    backgroundColor: colors.white,
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  logoCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: colors.purpleSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.pinkSoft,
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.primary,
  },
  title: {
    marginTop: 14,
    fontSize: 34,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 15,
    color: colors.pink,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    marginTop: 12,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22,
  },
  menuGrid: {
    marginTop: 22,
    gap: 14,
  },
  menuCard: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.pinkSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emoji: {
    fontSize: 24,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  menuDesc: {
    marginTop: 4,
    color: colors.muted,
  },
});