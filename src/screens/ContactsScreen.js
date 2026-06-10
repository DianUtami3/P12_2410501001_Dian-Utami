import { useState } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import * as Contacts from 'expo-contacts';

import { colors, shadow } from '../theme/colors';

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status !== 'granted') return;

    const { data } = await Contacts.getContactsAsync({
      fields: [
        Contacts.Fields.Name,
        Contacts.Fields.PhoneNumbers,
        Contacts.Fields.Emails,
        Contacts.Fields.Image,
      ],
    });

    setContacts(data);
  };

  return (
    <View style={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.icon}>👤</Text>
        <Text style={styles.title}>Contacts</Text>
        <Text style={styles.desc}>
          Ambil daftar kontak dari perangkat setelah izin diberikan.
        </Text>

        <TouchableOpacity style={styles.primaryButton} onPress={loadContacts}>
          <Text style={styles.primaryText}>Muat Kontak</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={contacts}
        keyExtractor={(item, index) => item.id || String(index)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Belum ada kontak dimuat</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.contactCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.name ? item.name.charAt(0).toUpperCase() : '?'}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.contactName}>
                {item.name || 'Tanpa Nama'}
              </Text>
              <Text style={styles.contactNumber}>
                {item.phoneNumbers?.[0]?.number || 'Nomor tidak tersedia'}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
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
  primaryButton: {
    marginTop: 16,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 24,
  },
  primaryText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  list: {
    paddingTop: 14,
    paddingBottom: 30,
    gap: 10,
  },
  contactCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.pinkSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.pink,
    fontWeight: 'bold',
    fontSize: 20,
  },
  contactName: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
  contactNumber: {
    color: colors.muted,
    marginTop: 3,
  },
  emptyCard: {
    backgroundColor: colors.white,
    padding: 22,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyText: {
    color: colors.muted,
    fontWeight: '600',
  },
});