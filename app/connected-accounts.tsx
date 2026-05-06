import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Stack } from 'expo-router';
import { supabase } from '@/lib/supabase';

export default function ConnectedAccountsScreen() {
  const colorScheme = useColorScheme();
  const [account, setAccount] = useState<{ email: string; connected: boolean } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // For now, we assume if the user exists, they have a connected Google account.
        // In a real app, you would fetch the connection status from your database.
        setAccount({ email: user.email || 'No email found', connected: true });
      } else {
        setAccount(null);
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const handleDisconnect = async () => {
    Alert.alert(
      'Disconnect Account',
      'Are you sure you want to disconnect your Google account?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Disconnect', style: 'destructive', onPress: async () => {
          const { data: { session } } = await supabase.auth.getSession();
          if (session) {
            try {
              const response = await fetch(`${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/revoke-google-token`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${session.access_token}`,
                },
              });

              const result = await response.json();

              if (response.ok) {
                Alert.alert('Success', 'Your Google account has been disconnected.');
                setAccount(null);
              } else {
                Alert.alert('Error', result.error || 'Could not disconnect your account.');
              }
            } catch (error) {
              Alert.alert('Error', 'An unexpected error occurred.');
            }
          }
        }},
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
      <Stack.Screen options={{ title: 'Connected Accounts' }} />
      <Text style={[styles.title, { color: Colors[colorScheme ?? 'light'].text }]}>Connected Accounts</Text>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? 'light'].text }]}>Google Calendar</Text>
        {loading ? (
          <Text>Loading...</Text>
        ) : account ? (
          <View style={styles.accountItem}>
            <Text style={[styles.accountText, { color: Colors[colorScheme ?? 'light'].text }]}>
              {account.email} (Connected)
            </Text>
            <TouchableOpacity style={styles.disconnectButton} onPress={handleDisconnect}>
              <Text style={styles.disconnectButtonText}>Disconnect</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Text style={{ color: Colors[colorScheme ?? 'light'].text }}>No accounts connected.</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  accountItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  accountText: {
    fontSize: 16,
  },
  disconnectButton: {
    backgroundColor: Colors.light.error,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  disconnectButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});