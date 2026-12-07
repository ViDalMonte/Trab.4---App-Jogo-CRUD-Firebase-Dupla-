import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Appbar,
  Title,
  Button,
  Text,
  Chip
} from 'react-native-paper';
import { GRID_SIZE, JOGADORES, OPOSTOS, VELOCIDADE_MS } from '../game/constantes';
import { avancarTurno, estadoInicialTurno } from '../game/motor';
import { styles } from '../styles/styles';

export default function JogoMultiplayerScreen({ onVoltar }) {
  const [estado, setEstado] = useState(estadoInicialTurno);
  const [vez, setVez] = useState(0);
  const [resultados, setResultados] = useState([null, null]);
  const [vitorias, setVitorias] = useState([0, 0]);
  const [iniciado, setIniciado] = useState(false);
  const [pausado, setPausado] = useState(false);

  const estadoRef = useRef(estado);
  const proximaRef = useRef(estado.direcao);

  const rodandoRef = useRef(false);

  const rodando = iniciado && !pausado && !estado.fim;
  rodandoRef.current = rodando;
  const rodadaEncerrada = resultados[0] !== null && resultados[1] !== null;

  const cellSize = Math.floor(Math.min(Dimensions.get('window').width - 36, 336) / GRID_SIZE);
  const boardSize = cellSize * GRID_SIZE + 6;
  const jogador = JOGADORES[vez];

  const alterarDirecao = useCallback((direcao) => {
    if (!rodandoRef.current) return;
    if (OPOSTOS[estadoRef.current.direcao] === direcao) return;
    proximaRef.current = direcao;
  }, []);

  const prepararTurno = (proximaVez) => {
    const novo = estadoInicialTurno();
    estadoRef.current = novo;
    proximaRef.current = novo.direcao;
    setEstado(novo);
    setVez(proximaVez);
    setIniciado(false);
    setPausado(false);
  };

  const novaRodada = () => {
    setResultados([null, null]);
    prepararTurno(0);
  };

  useEffect(() => {
    if (!rodando) return undefined;

    const timer = setInterval(() => {
      const novo = avancarTurno(estadoRef.current, proximaRef.current);
      estadoRef.current = novo;
      setEstado(novo);
      if (!novo.fim) return;

      clearInterval(timer);
      const novosResultados = vez === 0 ? [novo.pontos, null] : [resultados[0], novo.pontos];
      setResultados(novosResultados);
      if (vez === 1 && novosResultados[0] !== novosResultados[1]) {
        const vencedor = novosResultados[0] > novosResultados[1] ? 0 : 1;
        setVitorias((v) => v.map((n, i) => (i === vencedor ? n + 1 : n)));
      }
    }, VELOCIDADE_MS);

    return () => clearInterval(timer);
  }, [rodando, vez, resultados]);

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return undefined;

    const teclas = {
      w: 'UP', s: 'DOWN', a: 'LEFT', d: 'RIGHT',
      arrowup: 'UP', arrowdown: 'DOWN', arrowleft: 'LEFT', arrowright: 'RIGHT'
    };
    const handleKeyDown = (event) => {
      const direcao = teclas[event.key.toLowerCase()];
      if (direcao) {
        event.preventDefault();
        alterarDirecao(direcao);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [alterarDirecao]);

  let titulo = `Vez do ${jogador.nome}`;
  let detalhe = vez === 1 ? `Pontos a bater: ${resultados[0]}` : '';
  let rotulo = 'Começar';
  let acao = () => setIniciado(true);

  if (pausado) {
    titulo = 'Pausado';
    detalhe = '';
    rotulo = 'Continuar';
    acao = () => setPausado(false);
  } else if (rodadaEncerrada) {
    const [a, b] = resultados;
    titulo = a === b ? 'Empate!' : `${JOGADORES[a > b ? 0 : 1].nome} venceu!`;
    detalhe = `J1: ${a} pts  |  J2: ${b} pts`;
    rotulo = 'Nova rodada';
    acao = novaRodada;
  } else if (estado.fim) {
    titulo = `${jogador.nome} fez ${estado.pontos} pts`;
    detalhe = 'Passe o aparelho para o Jogador 2';
    rotulo = 'Vez do Jogador 2';
    acao = () => prepararTurno(1);
  }

  const botao = (direcao, icone) => (
    <TouchableOpacity
      style={[styles.dpadButton, { backgroundColor: jogador.corBotao }]}
      onPress={() => alterarDirecao(direcao)}
      activeOpacity={0.7}
    >
      <MaterialCommunityIcons name={icone} size={30} color="#fff" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={onVoltar} />
        <Appbar.Content
          title="Multiplayer"
          subtitle={`Vitórias: J1 ${vitorias[0]} x ${vitorias[1]} J2`}
        />
        <Appbar.Action
          icon={pausado ? 'play' : 'pause'}
          onPress={() => setPausado((p) => !p)}
          disabled={!iniciado || estado.fim}
        />
        <Appbar.Action icon="restart" onPress={novaRodada} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.gameContainer}>
        <View style={styles.scoreRow}>
          <Chip icon="account" style={styles.scoreChip}>
            {jogador.nome}
          </Chip>
          <Chip icon="star" style={styles.scoreChip}>
            Pontos: {estado.pontos}
          </Chip>
        </View>

        <View style={[styles.board, { width: boardSize, height: boardSize }]}>
          {estado.comida && (
            <View
              style={[
                styles.food,
                {
                  width: cellSize - 4,
                  height: cellSize - 4,
                  borderRadius: cellSize / 2,
                  left: estado.comida.x * cellSize + 2,
                  top: estado.comida.y * cellSize + 2
                }
              ]}
            />
          )}

          {estado.cobra.map((seg, index) => (
            <View
              key={index}
              style={[
                styles.snakeSegment,
                {
                  backgroundColor: index === 0 ? jogador.cor : jogador.corCorpo,
                  width: cellSize - 2,
                  height: cellSize - 2,
                  borderRadius: index === 0 ? 6 : 4,
                  left: seg.x * cellSize + 1,
                  top: seg.y * cellSize + 1
                }
              ]}
            />
          ))}

          {!rodando && (
            <View style={styles.multiOverlay}>
              <Title style={[styles.overlayTitle, styles.multiTexto]}>{titulo}</Title>
              {detalhe !== '' && <Text style={styles.multiDetalhe}>{detalhe}</Text>}
              <Button mode="contained" icon="play" onPress={acao}>
                {rotulo}
              </Button>
            </View>
          )}
        </View>

        <View style={styles.dpadContainer}>
          {botao('UP', 'arrow-up-bold')}
          <View style={styles.dpadMiddleRow}>
            {botao('LEFT', 'arrow-left-bold')}
            <View style={styles.dpadSpacer} />
            {botao('RIGHT', 'arrow-right-bold')}
          </View>
          {botao('DOWN', 'arrow-down-bold')}
        </View>
      </ScrollView>
    </View>
  );
}
