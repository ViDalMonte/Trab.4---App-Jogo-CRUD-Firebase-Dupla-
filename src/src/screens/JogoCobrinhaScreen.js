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
  Card,
  Title,
  Paragraph,
  Button,
  Text,
  Chip,
  ActivityIndicator
} from 'react-native-paper';
import MensagemBanner from '../components/MensagemBanner';
import { COBRA_INICIAL, DIRECAO_INICIAL, DIRECOES, GRID_SIZE, OPOSTOS, PONTOS_POR_COMIDA, VELOCIDADE_MS } from '../game/constantes';
import { gerarComida } from '../game/motor';
import { styles } from '../styles/styles';

export default function JogoCobrinhaScreen({ recordeAtual, onVoltar, onVerRanking, onSalvarPontuacao }) {
  const [cobra, setCobra] = useState(COBRA_INICIAL);
  const [comida, setComida] = useState(() => gerarComida(COBRA_INICIAL));
  const [pontuacao, setPontuacao] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [venceu, setVenceu] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [statusSalvamento, setStatusSalvamento] = useState('');
  const [erroSalvamento, setErroSalvamento] = useState('');

  const cobraRef = useRef(COBRA_INICIAL);
  const comidaRef = useRef(comida);
  const direcaoAtualRef = useRef(DIRECAO_INICIAL);
  const proximaDirecaoRef = useRef(DIRECAO_INICIAL);
  const pontuacaoRef = useRef(0);
  const pausadoRef = useRef(false);
  const gameOverRef = useRef(false);
  const salvouPartidaRef = useRef(false);

  const larguraTela = Dimensions.get('window').width;
  const cellSize = Math.floor(Math.min(larguraTela - 36, 336) / GRID_SIZE);
  const boardSize = cellSize * GRID_SIZE;

  const finalizarPartida = useCallback(
    async (pontosFinais, jogadorVenceu = false) => {
      if (salvouPartidaRef.current) return;
      salvouPartidaRef.current = true;
      gameOverRef.current = true;
      setGameOver(true);
      setVenceu(jogadorVenceu);
      setSalvando(true);
      setErroSalvamento('');

      const resultado = await onSalvarPontuacao(pontosFinais);
      setSalvando(false);

      if (resultado.erro) {
        setErroSalvamento(resultado.erro);
      } else if (resultado.novoRecorde) {
        setStatusSalvamento(`Novo recorde salvo no banco: ${pontosFinais} pts!`);
      } else {
        setStatusSalvamento('Pontuação registrada no banco com sucesso.');
      }
    },
    [onSalvarPontuacao]
  );

  const reiniciarJogo = useCallback(() => {
    const novaComida = gerarComida(COBRA_INICIAL);
    cobraRef.current = COBRA_INICIAL;
    comidaRef.current = novaComida;
    direcaoAtualRef.current = DIRECAO_INICIAL;
    proximaDirecaoRef.current = DIRECAO_INICIAL;
    pontuacaoRef.current = 0;
    pausadoRef.current = false;
    gameOverRef.current = false;
    salvouPartidaRef.current = false;

    setCobra(COBRA_INICIAL);
    setComida(novaComida);
    setPontuacao(0);
    setPausado(false);
    setGameOver(false);
    setVenceu(false);
    setStatusSalvamento('');
    setErroSalvamento('');
  }, []);

  const alterarDirecao = useCallback((novaDirecao) => {
    if (gameOverRef.current || pausadoRef.current) return;
    if (OPOSTOS[direcaoAtualRef.current] === novaDirecao) return;
    proximaDirecaoRef.current = novaDirecao;
  }, []);

  const alternarPausa = () => {
    if (gameOver) return;
    const proximo = !pausado;
    pausadoRef.current = proximo;
    setPausado(proximo);
  };

  useEffect(() => {
    if (gameOver || pausado) return undefined;

    const timer = setInterval(() => {
      const cobraAtual = cobraRef.current;
      const direcao = proximaDirecaoRef.current;
      direcaoAtualRef.current = direcao;

      const { dx, dy } = DIRECOES[direcao];
      const cabeca = cobraAtual[0];

      const novaCabeca = { x: cabeca.x + dx, y: cabeca.y + dy };

      if (
        novaCabeca.x < 0 ||
        novaCabeca.x >= GRID_SIZE ||
        novaCabeca.y < 0 ||
        novaCabeca.y >= GRID_SIZE
      ) {
        finalizarPartida(pontuacaoRef.current, false);
        return;
      }

      const comidaAtual = comidaRef.current;
      const comeu =
        comidaAtual && novaCabeca.x === comidaAtual.x && novaCabeca.y === comidaAtual.y;

      const corpoParaChecar = comeu ? cobraAtual : cobraAtual.slice(0, -1);
      const bateuNoCorpo = corpoParaChecar.some(
        (seg) => seg.x === novaCabeca.x && seg.y === novaCabeca.y
      );

      if (bateuNoCorpo) {
        finalizarPartida(pontuacaoRef.current, false);
        return;
      }

      const novaCobra = comeu
        ? [novaCabeca, ...cobraAtual]
        : [novaCabeca, ...cobraAtual.slice(0, -1)];

      cobraRef.current = novaCobra;
      setCobra(novaCobra);

      if (comeu) {
        const novosPontos = pontuacaoRef.current + PONTOS_POR_COMIDA;
        pontuacaoRef.current = novosPontos;
        setPontuacao(novosPontos);

        const proximaComida = gerarComida(novaCobra);
        if (!proximaComida) {
          finalizarPartida(novosPontos, true);
          return;
        }
        comidaRef.current = proximaComida;
        setComida(proximaComida);
      }
    }, VELOCIDADE_MS);

    return () => clearInterval(timer);
  }, [gameOver, pausado, finalizarPartida]);

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return undefined;

    const handleKeyDown = (event) => {
      const mapaTeclas = {
        ArrowUp: 'UP',
        w: 'UP',
        W: 'UP',
        ArrowDown: 'DOWN',
        s: 'DOWN',
        S: 'DOWN',
        ArrowLeft: 'LEFT',
        a: 'LEFT',
        A: 'LEFT',
        ArrowRight: 'RIGHT',
        d: 'RIGHT',
        D: 'RIGHT'
      };
      const direcao = mapaTeclas[event.key];
      if (direcao) {
        event.preventDefault();
        alterarDirecao(direcao);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [alterarDirecao]);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={onVoltar} />
        <Appbar.Content title="Jogo da Cobrinha" subtitle={`Pontos: ${pontuacao}`} />
        <Appbar.Action
          icon={pausado ? 'play' : 'pause'}
          onPress={alternarPausa}
          disabled={gameOver}
        />
        <Appbar.Action icon="restart" onPress={reiniciarJogo} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.gameContainer}>
        <View style={styles.scoreRow}>
          <Chip icon="star" style={styles.scoreChip}>
            Pontos: {pontuacao}
          </Chip>
          <Chip icon="trophy" style={styles.scoreChip}>
            Recorde: {Math.max(recordeAtual, pontuacao)}
          </Chip>
        </View>

        <View style={[styles.board, { width: boardSize, height: boardSize }]}>
          {comida && (
            <View
              style={[
                styles.food,
                {
                  width: cellSize - 4,
                  height: cellSize - 4,
                  borderRadius: cellSize / 2,
                  left: comida.x * cellSize + 2,
                  top: comida.y * cellSize + 2
                }
              ]}
            />
          )}

          {cobra.map((segmento, index) => {
            const isCabeca = index === 0;
            return (
              <View
                key={`${index}-${segmento.x}-${segmento.y}`}
                style={[
                  styles.snakeSegment,
                  isCabeca ? styles.snakeHead : styles.snakeBody,
                  {
                    width: cellSize - 2,
                    height: cellSize - 2,
                    borderRadius: isCabeca ? 6 : 4,
                    left: segmento.x * cellSize + 1,
                    top: segmento.y * cellSize + 1
                  }
                ]}
              />
            );
          })}

          {pausado && !gameOver && (
            <View style={styles.boardOverlay}>
              <Title style={styles.overlayTitle}>Pausado</Title>
              <Button mode="contained" icon="play" onPress={alternarPausa}>
                Continuar
              </Button>
            </View>
          )}
        </View>

        {gameOver ? (
          <Card style={styles.gameOverCard}>
            <Card.Content style={styles.gameOverContent}>
              <Title style={styles.gameOverTitle}>
                {venceu ? 'Você venceu!' : 'Fim de Jogo!'}
              </Title>
              <Paragraph style={styles.gameOverScore}>
                Sua pontuação: {pontuacao} pts
              </Paragraph>

              {salvando ? (
                <View style={styles.savingRow}>
                  <ActivityIndicator size="small" />
                  <Text style={styles.savingText}>Salvando pontuação no Firebase...</Text>
                </View>
              ) : (
                <>
                  <MensagemBanner mensagem={erroSalvamento} tipo="erro" />
                  <MensagemBanner mensagem={statusSalvamento} tipo="sucesso" />
                </>
              )}

              <View style={styles.gameOverActions}>
                <Button
                  mode="contained"
                  icon="restart"
                  onPress={reiniciarJogo}
                  style={styles.gameOverBtn}
                >
                  Jogar Novamente
                </Button>
                <Button
                  mode="outlined"
                  icon="trophy"
                  onPress={onVerRanking}
                  style={styles.gameOverBtn}
                >
                  Ver Ranking
                </Button>
              </View>
            </Card.Content>
          </Card>
        ) : (
          <View style={styles.dpadContainer}>
            <TouchableOpacity
              style={styles.dpadButton}
              onPress={() => alterarDirecao('UP')}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons name="arrow-up-bold" size={30} color="#fff" />
            </TouchableOpacity>

            <View style={styles.dpadMiddleRow}>
              <TouchableOpacity
                style={styles.dpadButton}
                onPress={() => alterarDirecao('LEFT')}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons name="arrow-left-bold" size={30} color="#fff" />
              </TouchableOpacity>

              <View style={styles.dpadSpacer} />

              <TouchableOpacity
                style={styles.dpadButton}
                onPress={() => alterarDirecao('RIGHT')}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons name="arrow-right-bold" size={30} color="#fff" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.dpadButton}
              onPress={() => alterarDirecao('DOWN')}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons name="arrow-down-bold" size={30} color="#fff" />
            </TouchableOpacity>

            {Platform.OS === 'web' && (
              <Paragraph style={styles.keyboardHint}>
                Dica: você também pode usar as setas do teclado ou WASD.
              </Paragraph>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
