import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import { useLocation } from '../hooks/useLocation';

import { colors, shadow } from '../theme/colors';

export default function MapScreen() {
  const { loc, error } = useLocation();

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.icon}>📍</Text>
        <Text style={styles.title}>Lokasi Ditolak</Text>
        <Text style={styles.desc}>{error}</Text>
      </View>
    );
  }

  if (!loc) {
    return (
      <View style={styles.center}>
        <Text style={styles.icon}>🗺️</Text>
        <Text style={styles.title}>Mengambil lokasi...</Text>
        <Text style={styles.desc}>
          Pastikan GPS aktif dan izin lokasi sudah diberikan.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>Lokasi Saat Ini</Text>
        <Text style={styles.coordinate}>
          Latitude: {loc.latitude.toFixed(6)}
        </Text>
        <Text style={styles.coordinate}>
          Longitude: {loc.longitude.toFixed(6)}
        </Text>
      </View>

      <View style={styles.mapCard}>
        <MapView
          style={styles.map}
          showsUserLocation={true}
          region={{
            latitude: loc.latitude,
            longitude: loc.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={loc}
            title="Posisi Saya"
            description="Lokasi saat ini"
          />

          <Circle
            center={loc}
            radius={200}
            fillColor="rgba(236,72,153,0.14)"
            strokeColor="#EC4899"
            strokeWidth={2}
          />
        </MapView>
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
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  cardTitle: {
    fontSize: 18,
    color: colors.text,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  coordinate: {
    color: colors.muted,
    marginTop: 2,
  },
  mapCard: {
    flex: 1,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: colors.white,
    ...shadow,
  },
  map: {
    flex: 1,
  },
  center: {
    flex: 1,
    padding: 24,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 54,
  },
  title: {
    marginTop: 12,
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
  },
  desc: {
    marginTop: 8,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22,
  },
});