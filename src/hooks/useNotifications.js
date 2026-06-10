import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';

export function useNotifications() {
  const notifListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    notifListener.current = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('Notif diterima:', notification.request.content.title);
      }
    );

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const data = response.notification.request.content.data;
        console.log('Notif ditekan:', data);
      });

    return () => {
      notifListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);
}