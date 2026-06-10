import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Vibration } from 'react-native';
import { Accelerometer, Gyroscope } from 'expo-sensors';

import { colors, shadow } from '../theme/colors';

export default function SensorScreen() {
  const [accel, setAccel] = useState({ x: 0, y: 0, z: 0 });
  const [gyro, setGyro] = useState({ x: 0, y: 0, z: 0 });
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);
    Gyroscope.setUpdateInterval(100);

    const accelSub = Accelerometer.addListener((data) => {
      setAccel(data);

      const magnitude = Math.abs(data.x) + Math.abs(data.y) + Math.abs(data.z);
      const isShaking = magnitude > 2.5;

      setShaking(isShaking);

      if (isShaking) Vibration.vibrate(100);
    });

    const gyroSub = Gyroscope.addListener(setGyro);

    return () => {
      accelSub.remove();
      gyroSub.remove();
    };
  }, []);

  const tiltX = ((Math.atan2(accel.y, accel.z) * 180) / Math.PI).toFixed(1);
  const tiltY = ((Math.atan2(accel.x, accel.z) * 180) / Math.PI).toFixed(1);

  return (
    <View style={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.icon}>📱</Text>
        <Text style={styles.title}>Sensor Data</Text>
        <Text style={styles.desc}>
          Gerakkan HP untuk melihat perubahan accelerometer dan gyroscope.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Accelerometer</Text>

        <DataRow label="X" value={accel.x.toFixed(3)} />
        <DataRow label="Y" value={accel.y.toFixed(3)} />
        <DataRow label="Z" value={accel.z.toFixed(3)} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Gyroscope</Text>

        <DataRow label="X" value={gyro.x.toFixed(3)} />
        <DataRow label="Y" value={gyro.y.toFixed(3)} />
        <DataRow label="Z" value={gyro.z.toFixed(3)} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tilt</Text>

        <DataRow label="Tilt X" value={`${tiltX}°`} />
        <DataRow label="Tilt Y" value={`${tiltY}°`} />
      </View>

      <View
        style={[
          styles.statusCard,
          { backgroundColor: shaking ? colors.pinkSoft : colors.purpleSoft },
        ]}
      >
        <Text
          style={[
            styles.statusText,
            { color: shaking ? colors.danger : colors.primaryDark },
          ]}
        >
          {shaking ? 'SHAKE DETECTED!' : 'NORMAL'}
        </Text>
      </View>
    </View>
  );
}

function DataRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    gap: 12,
  },
  heroCard: {
    backgroundColor: colors.white,
    padding: 22,
    borderRadius: 26,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  icon: {
    fontSize: 48,
  },
  title: {
    marginTop: 8,
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  desc: {
    marginTop: 8,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 21,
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
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  rowLabel: {
    color: colors.muted,
    fontWeight: '600',
  },
  rowValue: {
    color: colors.primaryDark,
    fontWeight: 'bold',
  },
  statusCard: {
    borderRadius: 22,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});