import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Linking } from 'react-native';

export default function ContactProfile({ route }) {
  const { contact } = route.params;

  const makeCall = () => {
    Linking.openURL(`tel:${contact.phone}`);
  };

  const sendSMS = () => {
    Linking.openURL(`sms:${contact.sms}`);
  };

  return (
    <View style={styles.container}>
      <Image source={contact.avatar} style={styles.avatar} />
      <Text style={styles.name}>{contact.name}</Text>
      <Text style={styles.role}>{contact.role}</Text>
      <Text style={styles.email}>{contact.name.toLowerCase().replace(/ /g, '')}@email.com</Text>

      <View style={styles.buttons}>
        <TouchableOpacity onPress={makeCall}>
          <Image source={require('../assets/Icons/Telefone.png')} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={sendSMS}>
          <Image source={require('../assets/Icons/Sms.png')} style={styles.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 30,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  role: {
    fontSize: 18,
    color: '#777',
  },
  email: {
    fontSize: 16,
    color: '#555',
    marginBottom: 25,
  },
  buttons: {
    flexDirection: 'row',
  },
  icon: {
    width: 30,
    height: 30,
    marginHorizontal: 15,
  },
});
