import React from 'react';
import {
  View,
  ScrollView
} from 'react-native';
import {
  Appbar,
  Card,
  List
} from 'react-native-paper';
import { styles } from '../styles/styles';

export default function JogarScreen({ perfil, onJogarCobrinha, onJogarMultiplayer }) {
  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Jogar" subtitle={`Seu recorde: ${perfil.pontuacao} pts`} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.listaJogos}>
        <Card style={styles.jogoCard}>
          <List.Item
            title="Cobrinha"
            description="Toque para jogar e entrar no ranking"
            left={(props) => <List.Icon {...props} icon="snake" color="#2e7d32" />}
            right={(props) => <List.Icon {...props} icon="play" color="#2e7d32" />}
            onPress={onJogarCobrinha}
          />
        </Card>

        <Card style={styles.jogoCard}>
          <List.Item
            title="Cobrinha Multiplayer"
            description="2 jogadores, um de cada vez, sem ranking"
            left={(props) => <List.Icon {...props} icon="account-multiple" color="#0277bd" />}
            right={(props) => <List.Icon {...props} icon="play" color="#0277bd" />}
            onPress={onJogarMultiplayer}
          />
        </Card>
      </ScrollView>
    </View>
  );
}
