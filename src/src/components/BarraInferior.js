import React from 'react';
import {
  View,
  TouchableOpacity
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Text
} from 'react-native-paper';
import { styles } from '../styles/styles';

export default function BarraInferior({ ativa, onSelecionar }) {
  const abas = [
    { chave: 'ranking', rotulo: 'Rank', icone: 'trophy' },
    { chave: 'jogar', rotulo: 'Jogar', icone: 'gamepad-variant' },
    { chave: 'sobre', rotulo: 'Sobre', icone: 'information' }
  ];

  return (
    <View style={styles.barraInferior}>
      {abas.map((aba) => {
        const ativo = ativa === aba.chave;
        return (
          <TouchableOpacity
            key={aba.chave}
            style={[styles.abaBotao, ativo && styles.abaBotaoAtiva]}
            onPress={() => onSelecionar(aba.chave)}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name={aba.icone}
              size={24}
              color={ativo ? '#2e7d32' : '#607d8b'}
            />
            <Text style={[styles.abaTexto, ativo && styles.abaTextoAtivo]}>{aba.rotulo}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
