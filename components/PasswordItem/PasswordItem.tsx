import React, { useState } from "react";
import { Text, StyleSheet, Pressable, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type PasswordItemProps = {
  data: string;
  removePassword: () => void;
};

export function PasswordItem({ data, removePassword }: PasswordItemProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Pressable onLongPress={removePassword} style={meuEstilo.container}>
      <Text style={meuEstilo.text}>
        {showPassword ? data : '•'.repeat(data.length)}
      </Text>

      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
        <MaterialCommunityIcons
          name={showPassword ? 'eye-off' : 'eye'}
          size={24}
          color="#FFF"
        />
      </TouchableOpacity>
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
  }
});