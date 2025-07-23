import { useState, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import useStorage from '../../hooks/useStorage'
import { FlatList } from 'react-native'
import { PasswordItem } from '@/components/PasswordItem/PasswordItem'

export default function TabPasswordsScreen() {
  const [listPasswords, setListPasswords] = useState([]);
  const focuse = useIsFocused();
  const { getItem, removeItem } = useStorage();

  useEffect(() => {
    async function loadPasswords() {
      const passwords = await getItem('@pass');
      setListPasswords(passwords);
    }
    loadPasswords();
  }, [focuse])

  async function handleDeletePassword(item: any) {
    const passwords = await removeItem('@pass', item);
    setListPasswords(passwords);
  }

  return (
    <View style={meuEstilo.content}>
      <FlatList style={{ flex: 1, paddingTop: 14, }}
        data={listPasswords}
        // recuperando os itens e transformando em uma string
        keyExtractor={(item) => String(item)}
        renderItem={({ item }) => <PasswordItem data={item} removePassword={() => handleDeletePassword(item)} />}
      />
    </View>
  )
}

const meuEstilo = StyleSheet.create({
  header: {
    backgroundColor: "#392de9",
    paddingTop: 58,
    paddingBottom: 14,
    paddingLeft: 14,
    paddingRight: 14,
  },

  title: {
    fontSize: 18,
    color: "#FFF",
    fontWeight: 'bold'
  },
  content: {
    flex: 1,
    paddingRight: 14,
    paddingLeft: 14,
  }
})