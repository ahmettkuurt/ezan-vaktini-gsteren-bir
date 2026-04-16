import * as Notifications from 'expo-notifications';
import { PrayerTimes } from './prayerService';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermission(): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function schedulePrayerNotifications(timings: PrayerTimes): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
  const prayers: Array<{ key: keyof PrayerTimes; label: string }> = [
    { key: 'Fajr', label: 'İmsak' },
    { key: 'Sunrise', label: 'Güneş' },
    { key: 'Dhuhr', label: 'Öğle' },
    { key: 'Asr', label: 'İkindi' },
    { key: 'Maghrib', label: 'Akşam' },
    { key: 'Isha', label: 'Yatsı' },
  ];
  for (const p of prayers) {
    const timeStr = timings[p.key] as string;
    if (!timeStr) continue;
    const [hours, minutes] = timeStr.split(':').map(Number);
    const trigger = new Date();
    trigger.setHours(hours, minutes, 0, 0);
    if (trigger.getTime() > Date.now()) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: `${p.label} Vakti`,
          body: `${p.label} namazı vakti girdi. ${timeStr}`,
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: trigger,
        },
      });
    }
  }
}

export async function cancelAllNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
