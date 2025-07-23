import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, TouchableOpacity, ToastAndroid } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

type PasswordItemProps = {
  data: string;
  removePassword: () => void;
};

export function PasswordItem({ data, removePassword }: PasswordItemProps) {
  const [showPassword, setShowPassword] = useState(false);

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(data);
    ToastAndroid.show("Senha copiada!", ToastAndroid.SHORT);
  };

  return (
    <Pressable onLongPress={removePassword} style={meuEstilo.container}>
      <Text style={meuEstilo.text}>
        {showPassword ? data : '•'.repeat(data.length)}
      </Text>

      <View style={meuEstilo.actions}>
        <TouchableOpacity onPress={copyToClipboard} style={meuEstilo.iconButton}>
          <Feather name="copy" size={22} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={meuEstilo.iconButton}>
          <MaterialCommunityIcons
            name={showPassword ? 'eye-off' : 'eye'}
            size={24}
            color="#FFF"
          />
        </TouchableOpacity>
      </View>
    </Pressable>
  );
}

const meuEstilo = StyleSheet.create({
  container: {
    backgroundColor: "#0e0e0e",
    padding: 14,
    width: "100%",
    marginBottom: 14,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  text: {
    color: "#FFF",
    fontSize: 16
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  iconButton: {
    padding: 4
  }
});