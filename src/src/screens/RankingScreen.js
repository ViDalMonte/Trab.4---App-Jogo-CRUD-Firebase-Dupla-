import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  ScrollView
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Appbar,
  Card,
  Title,
  Paragraph,
  Button,
  Text,
  Chip,
  ActivityIndicator
} from 'react-native-paper';
import MensagemBanner from '../components/MensagemBanner';
import { listarRanking } from '../services/firestore';
import { styles } from '../styles/styles';
import { traduzirErroFirebase } from '../utils/erros';

export default function RankingScreen({ uidAtual, onVoltar, onIrJogar }) {
  const [itens, setItens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregarRanking = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const documentos = await listarRanking(20);
      setItens(documentos.map((d) => ({ id: d.id, ...d.dados })));
    } catch (error) {
      setErro(traduzirErroFirebase(error));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarRanking();
  }, [carregarRanking]);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Rank" subtitle="Melhores pontuações" />
        <Appbar.Action icon="refresh" onPress={carregarRanking} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.rankingContent}>
        <MensagemBanner mensagem={erro} />

        {carregando ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" />
            <Text style={styles.loadingText}>Carregando ranking...</Text>
          </View>
        ) : itens.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content style={styles.emptyContent}>
              <MaterialCommunityIcons name="trophy-outline" size={48} color="#9e9e9e" />
              <Title style={styles.emptyTitle}>Nenhuma pontuação ainda</Title>
              <Paragraph style={styles.emptySubtitle}>
                Jogue uma partida para registrar o primeiro recorde no banco!
              </Paragraph>
              <Button mode="contained" icon="play" onPress={onIrJogar}>
                Jogar Agora
              </Button>
            </Card.Content>
          </Card>
        ) : (
          itens.map((item, index) => {
            const isAtual = item.uid === uidAtual || item.id === uidAtual;
            const posicao = index + 1;
            const corMedalha =
              posicao === 1
                ? '#f9a825'
                : posicao === 2
                ? '#78909c'
                : posicao === 3
                ? '#a1887f'
                : '#2e7d32';

            return (
              <Card
                key={item.id}
                style={[styles.rankingCard, isAtual && styles.rankingCardAtual]}
              >
                <Card.Content style={styles.rankingRow}>
                  <View style={[styles.rankBadge, { backgroundColor: corMedalha }]}>
                    <Text style={styles.rankBadgeText}>{posicao}º</Text>
                  </View>

                  <View style={styles.rankingInfo}>
                    <Title style={styles.rankingName}>
                      {item.nome || 'Jogador'} {isAtual ? '(Você)' : ''}
                    </Title>
                    <Paragraph style={styles.rankingMeta}>
                      Partidas jogadas: {item.partidas ?? 0}
                    </Paragraph>
                  </View>

                  <Chip icon="star" mode="flat" style={styles.pointsChip}>
                    {item.pontuacao ?? 0} pts
                  </Chip>
                </Card.Content>
              </Card>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}
