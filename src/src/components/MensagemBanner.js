import React from 'react';
import {
  View
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Text
} from 'react-native-paper';
import { styles } from '../styles/styles';

export default function MensagemBanner({ mensagem, tipo = 'erro' }) {
  if (!mensagem) return null;
  const isSucesso = tipo === 'sucesso';
  return (
    <View style={[styles.banner, isSucesso ? styles.bannerSucesso : styles.bannerErro]}>
      <MaterialCommunityIcons
        name={isSucesso ? 'check-circle-outline' : 'alert-circle-outline'}
        size={18}
        color={isSucesso ? '#1b5e20' : '#b71c1c'}
      />
      <Text style={[styles.bannerTexto, isSucesso ? styles.textoSucesso : styles.textoErro]}>
        {mensagem}
      </Text>
    </View>
  );
}
