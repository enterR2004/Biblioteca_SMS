import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import ContactList from './components/ContactCard';
import ContactProfile from './components/ContactProfile';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Lista">
        <Stack.Screen name="Lista" component={ContactList} />
        <Stack.Screen name="Perfil" component={ContactProfile} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
