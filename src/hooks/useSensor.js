import { useEffect, useState } from 'react';
import { Accelerometer } from 'expo-sensors';

export function useSensor() {
  const [accel, setAccel] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);

    const sub = Accelerometer.addListener(setAccel);

    return () => {
      sub.remove();
    };
  }, []);

  return { accel };
}