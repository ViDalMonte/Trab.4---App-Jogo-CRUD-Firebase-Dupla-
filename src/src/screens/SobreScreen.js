import React from 'react';
import {
  View,
  ScrollView
} from 'react-native';
import {
  Appbar,
  Card,
  Title,
  Button
} from 'react-native-paper';
import { styles } from '../styles/styles';

export default function SobreScreen({ onSair }) {
  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Sobre" />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.listaJogos}>
        <Card style={styles.jogoCard}>
          <Card.Content>
            <Title style={styles.sobreTexto}>Jogo da cobrinha com rank e salvamento de dados no Firebase</Title>
          </Card.Content>
        </Card>

        <Card style={styles.jogoCard}>
          <Card.Content>
            <Title style={styles.sobreTexto}>Dupla: Vinícius e João Otávio</Title>
          </Card.Content>
        </Card>

        <Button mode="outlined" icon="logout" onPress={onSair} style={styles.botaoSair}>
          Sair da conta
        </Button>
      </ScrollView>
    </View>
  );
}
