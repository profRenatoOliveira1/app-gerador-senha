import React from 'react';
import { Tabs } from 'expo-router';
import Entypo from '@expo/vector-icons/Entypo';

export default function TabLayout() {

  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Gerar senha",
          headerStyle: {
            backgroundColor: '#392DE9', // cor desejada
          },
          tabBarShowLabel: false,
          tabBarActiveTintColor: "#392DE9", // cor do ícone quando ativo
          tabBarInactiveTintColor: "#b3b3b3", // cor do ícone quando inativo
          headerTintColor: '#fff', // cor do texto no cabeçalho
          tabBarIcon: ({ size, color }) => {
            return <Entypo name="home" size={size} color={color} />
          }
        }}
      />
      <Tabs.Screen
        name="passwords"
        options={{
          title: "Senhas salvas",
          headerStyle: {
            backgroundColor: '#392DE9',
          },
          tabBarShowLabel: false,
          tabBarActiveTintColor: "#392DE9", // cor do ícone quando ativo
          tabBarInactiveTintColor: "#b3b3b3", // cor do ícone quando inativo
          headerTintColor: '#fff', // cor do texto no cabeçalho
          tabBarIcon: ({ size, color }) => {
            return <Entypo name="lock" size={size} color={color} />
          }
        }}
      />
    </Tabs>
  );
}
