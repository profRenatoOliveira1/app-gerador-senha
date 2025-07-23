import { StyleSheet } from 'react-native';
import { Text, View, Image, TouchableOpacity, Modal } from 'react-native';
import Slider from '@react-native-community/slider';
import { useState } from 'react';
import PasswordModal from '../modal';

const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export default function TabOneScreen() {
  const [passLength, setPassLength] = useState(8);
  const [passwordValue, setPasswordValue] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  function gerarSenha() {
    let password = "";

    for (let i = 0; i < passLength; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    setPasswordValue(password);
    setModalVisible(true);
  }

  return (
    <View style={styles.container}>
      <Image source={require('@/assets/images/logo.png')} style={{ width: 200, height: 200 }} />

      <Text style={styles.title}>{passLength} caracteres</Text>
      <Slider
        style={{ width: 200, height: 40 }}
        minimumValue={8}
        maximumValue={16}
        minimumTrackTintColor="#392DE9"
        // maximumTrackTintColor="#000000"
        thumbTintColor='#392DE9'
        value={passLength}
        onValueChange={(value) => { setPassLength(Number(value.toFixed(0))) }}
      />
      <TouchableOpacity style={styles.button} onPress={gerarSenha}>
        <Text style={styles.buttonText}>Gerar senha</Text>
      </TouchableOpacity>
      <Modal visible={modalVisible} animationType='fade' transparent={true}>
        <PasswordModal password={passwordValue} fecharTela={() => setModalVisible(false)}></PasswordModal>
      </Modal>
      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  button: {
    backgroundColor: "#392de9",
    width: "80%",
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginBottom: 18
  },
  buttonText: {
    color: "#FFF",
    fontSize: 20,
  },
});
