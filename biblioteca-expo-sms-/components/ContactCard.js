import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList, Linking } from 'react-native';

const contacts = [
  {
    id: '1',
    name: 'Dave John',
    role: 'Diretor',
    phone: '11999990001',
    sms: '11999990001',
    avatar: require('../assets/Profiles/dave_john.png'),
  },
  {
    id: '2',
    name: 'Kassie E. Holmes',
    role: 'Recursos Humanos',
    phone: '11999990002',
    sms: '11999990002',
    avatar: require('../assets/Profiles/kassie_holmes.png'),
  },
  {
    id: '3',
    name: 'Roger V. Scott',
    role: 'Vendas',
    phone: '11999990003',
    sms: '11999990003',
    avatar: require('../assets/Profiles/roger_scott.png'),
  },
];

export default function ContactList({ navigation }) {
  const makeCall = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const sendSMS = (phone) => {
    Linking.openURL(`sms:${phone}`);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Perfil', { contact: item })}
    >
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.role}>{item.role}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => makeCall(item.phone)}>
          <Image source={require('../assets/Icons/Telefone.png')} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => sendSMS(item.sms)}>
          <Image source={require('../assets/Icons/Sms.png')} style={styles.icon} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Contatos</Text>
      <FlatList data={contacts} renderItem={renderItem} keyExtractor={(item) => item.id} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  role: {
    color: '#555',
  },
  actions: {
    flexDirection: 'row',
  },
  icon: {
    width: 24,
    height: 24,
    marginHorizontal: 5,
  },
});
