import { useState, useEffect, useRef } from 'react';
import { Magnetometer } from 'expo-sensors';

export function useQibla(lat: number | null, lon: number | null) {
  const [heading, setHeading] = useState(0);
  const [qiblaAngle, setQiblaAngle] = useState(0);
  const subRef = useRef<any>(null);

  useEffect(() => {
    if (lat !== null && lon !== null) {
      setQiblaAngle(calculateQiblaAngle(lat, lon));
    }
  }, [lat, lon]);

  useEffect(() => {
    Magnetometer.setUpdateInterval(300);
    subRef.current = Magnetometer.addListener((data) => {
      let angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
      if (angle < 0) angle += 360;
      setHeading(angle);
    });
    return () => subRef.current?.remove();
  }, []);

  const rotation = qiblaAngle - heading;
  return { heading, qiblaAngle, rotation };
}

function calculateQiblaAngle(lat: number, lon: number): number {
  const KAABA_LAT = 21.4225;
  const KAABA_LON = 39.8262;
  const φ1 = (lat * Math.PI) / 180;
  const φ2 = (KAABA_LAT * Math.PI) / 180;
  const Δλ = ((KAABA_LON - lon) * Math.PI) / 180;
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  let angle = (Math.atan2(y, x) * 180) / Math.PI;
  return (angle + 360) % 360;
}
