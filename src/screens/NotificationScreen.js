import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import * as Notifications from 'expo-notifications';

import {
  registerForPushNotifications,
  scheduleLocalNotification,
  cancelAllNotifications,
} from '../utils/notifications';

import { colors, shadow } from '../theme/colors';

export default function NotificationScreen() {
  const [token, setToken] = useState(null);

  const notifListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    registerForPushNotifications().then((data) => {
      setToken(data);
    });

    notifListener.current = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('Notif diterima:', notification.request.content.title);
      }
    );

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const data = response.notification.request.content.data;

        if (data?.screen) {
          console.log('Deep link ke screen:', data.screen);
        }
      });

    return () => {
      notifListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.icon}>🔔</Text>
        <Text style={styles.title}>Notifications</Text>
        <Text style={styles.desc}>
          Uji local notification dan lihat token push notification dari device.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Expo Push Token</Text>
        <Text style={styles.token}>
          {token || 'Token belum tersedia. Gunakan HP asli untuk hasil terbaik.'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() =>
          scheduleLocalNotification(
            'Halo dari NamaApp',
            'Ini contoh local notification',
            5
          )
        }
      >
        <Text style={styles.buttonText}>Jadwalkan Notifikasi Lokal</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={cancelAllNotifications}
      >
        <Text style={styles.secondaryText}>Batalkan Semua Notifikasi</Text>
      </TouchableOpacity>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Catatan</Text>
        <Text style={styles.infoText}>
          Push notification lebih akurat dites di device nyata, bukan emulator.
        </Text>
      </View>
    </ScrollView>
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
  card: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
  },
  token: {
    backgroundColor: colors.purpleSoft,
    color: colors.primaryDark,
    padding: 12,
    borderRadius: 14,
    fontSize: 12,
    lineHeight: 18,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 22,
    alignItems: 'center',
    ...shadow,
  },
  buttonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 15,
  },
  secondaryButton: {
    backgroundColor: colors.pinkSoft,
    padding: 16,
    borderRadius: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryText: {
    color: colors.pink,
    fontWeight: 'bold',
    fontSize: 15,
  },
  infoBox: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 20,
    borderLeftWidth: 5,
    borderLeftColor: colors.pink,
  },
  infoTitle: {
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  infoText: {
    color: colors.muted,
    lineHeight: 20,
  },
});