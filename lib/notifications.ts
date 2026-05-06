import { ExpoPushMessage } from 'expo-server-sdk';

export async function sendPushNotification(token: string, title: string, body: string) {
  const message: ExpoPushMessage = {
    to: token,
    sound: 'default',
    title,
    body,
    data: { someData: 'goes here' },
  };

  await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Accept-encoding': 'gzip, deflate',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(message),
  });
}
