import React, { useState, useCallback } from 'react';
import {
  View
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  Provider as PaperProvider,
  Text,
  ActivityIndicator
} from 'react-native-paper';
import BarraInferior from './src/components/BarraInferior';
import CadastroScreen from './src/screens/CadastroScreen';
import JogarScreen from './src/screens/JogarScreen';
import JogoCobrinhaScreen from './src/screens/JogoCobrinhaScreen';
import JogoMultiplayerScreen from './src/screens/JogoMultiplayerScreen';
import LoginScreen from './src/screens/LoginScreen';
import RankingScreen from './src/screens/RankingScreen';
import SobreScreen from './src/screens/SobreScreen';
import { atualizarNomeExibicao, cadastrarComEmail, entrarComEmail, excluirContaAtual, limparSessao, usuarioDaSessao } from './src/services/firebaseAuth';
import { COLECAO_RANKING, COLECAO_USUARIOS, gravarDocumento, obterDocumento } from './src/services/firestore';
import { styles } from './src/styles/styles';
import { theme } from './src/theme';
import { traduzirErroFirebase } from './src/utils/erros';

export default function App() {
  const [inicializando] = useState(false);
  const [usuario, setUsuario] = useState(null);

  const [telaAuth, setTelaAuth] = useState('login');
  const [telaApp, setTelaApp] = useState('ranking');
  const [carregandoAuth, setCarregandoAuth] = useState(false);
  const [carregandoPerfil, setCarregandoPerfil] = useState(false);
  const [perfil, setPerfil] = useState({
    nome: 'Jogador',
    email: '',
    pontuacao: 0,
    partidas: 0
  });

  const carregarPerfil = useCallback(async (userAtual) => {
    if (!userAtual) return;
    setCarregandoPerfil(true);
    try {
      const [userDoc, rankDoc] = await Promise.all([
        obterDocumento(COLECAO_USUARIOS, userAtual.uid),
        obterDocumento(COLECAO_RANKING, userAtual.uid)
      ]);

      const dadosUsuario = userDoc ? userDoc.dados : {};
      const dadosRanking = rankDoc ? rankDoc.dados : {};
      const nomeFallback =
        dadosUsuario.nome ||
        dadosRanking.nome ||
        userAtual.displayName ||
        (userAtual.email ? userAtual.email.split('@')[0] : 'Jogador');

      setPerfil({
        nome: nomeFallback,
        email: dadosUsuario.email || userAtual.email || '',
        pontuacao: dadosRanking.pontuacao ?? 0,
        partidas: dadosRanking.partidas ?? 0
      });
    } catch (_error) {
      setPerfil({
        nome:
          userAtual.displayName ||
          (userAtual.email ? userAtual.email.split('@')[0] : 'Jogador'),
        email: userAtual.email || '',
        pontuacao: 0,
        partidas: 0
      });
    } finally {
      setCarregandoPerfil(false);
    }
  }, []);

  const fazerLogin = async (email, senha) => {
    setCarregandoAuth(true);
    try {
      await entrarComEmail(email, senha);
      const userAtual = usuarioDaSessao();
      setUsuario(userAtual);
      setTelaApp('ranking');
      carregarPerfil(userAtual);
      return null;
    } catch (error) {
      return traduzirErroFirebase(error);
    } finally {
      setCarregandoAuth(false);
    }
  };

  const fazerCadastro = async (nome, email, senha) => {
    setCarregandoAuth(true);
    let contaCriada = false;

    try {
      await cadastrarComEmail(email, senha);
      contaCriada = true;
      await atualizarNomeExibicao(nome);

      const uid = usuarioDaSessao().uid;
      const agora = new Date();
      await Promise.all([
        gravarDocumento(COLECAO_USUARIOS, uid, { uid, nome, email, criadoEm: agora }),
        gravarDocumento(COLECAO_RANKING, uid, {
          uid,
          nome,
          pontuacao: 0,
          ultimaPontuacao: 0,
          partidas: 0,
          atualizadoEm: agora
        })
      ]);

      setPerfil({ nome, email, pontuacao: 0, partidas: 0 });
      setUsuario(usuarioDaSessao());
      setTelaApp('ranking');
      return null;
    } catch (error) {
      if (contaCriada) {
        try {
          await excluirContaAtual();
        } catch (_deleteError) {
          limparSessao();
        }
      }
      return traduzirErroFirebase(error);
    } finally {
      setCarregandoAuth(false);
    }
  };

  const fazerLogout = () => {
    limparSessao();
    setUsuario(null);
    setTelaAuth('login');
    setPerfil({ nome: 'Jogador', email: '', pontuacao: 0, partidas: 0 });
  };

  const salvarPontuacao = useCallback(
    async (pontuacaoFinal) => {
      const userAtual = usuarioDaSessao();
      if (!userAtual) {
        return { erro: 'Usuário não autenticado.', novoRecorde: false };
      }

      const nomeBruto = (perfil.nome || userAtual.displayName || 'Jogador')
        .trim()
        .slice(0, 50);
      const nomeJogador = nomeBruto.length >= 2 ? nomeBruto : 'Jogador';

      try {
        const atual = await obterDocumento(COLECAO_RANKING, userAtual.uid);
        const recordeAnterior = atual ? (atual.dados.pontuacao ?? 0) : 0;
        const totalPartidas = (atual ? (atual.dados.partidas ?? 0) : 0) + 1;
        const novoRecorde = pontuacaoFinal > recordeAnterior;
        const melhorPontuacao = Math.max(recordeAnterior, pontuacaoFinal);

        await gravarDocumento(
          COLECAO_RANKING,
          userAtual.uid,
          {
            uid: userAtual.uid,
            nome: nomeJogador,
            pontuacao: melhorPontuacao,
            ultimaPontuacao: pontuacaoFinal,
            partidas: totalPartidas,
            atualizadoEm: new Date()
          },
          { mesclar: true }
        );

        setPerfil((prev) => ({
          ...prev,
          pontuacao: Math.max(prev.pontuacao, melhorPontuacao),
          partidas: totalPartidas
        }));

        return { erro: null, novoRecorde };
      } catch (error) {
        return { erro: traduzirErroFirebase(error), novoRecorde: false };
      }
    },
    [perfil.nome]
  );

  const renderizarConteudo = () => {
    if (inicializando) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Conectando ao Firebase...</Text>
        </View>
      );
    }

    if (!usuario) {
      if (telaAuth === 'cadastro') {
        return (
          <CadastroScreen
            onCadastrar={fazerCadastro}
            onVoltarLogin={() => setTelaAuth('login')}
            carregando={carregandoAuth}
          />
        );
      }

      return (
        <LoginScreen
          onLogin={fazerLogin}
          onIrParaCadastro={() => setTelaAuth('cadastro')}
          carregando={carregandoAuth}
        />
      );
    }

    if (telaApp === 'jogo') {
      return (
        <JogoCobrinhaScreen
          recordeAtual={perfil.pontuacao}
          onVoltar={() => setTelaApp('jogar')}
          onVerRanking={() => setTelaApp('ranking')}
          onSalvarPontuacao={salvarPontuacao}
        />
      );
    }

    if (telaApp === 'multiplayer') {
      return <JogoMultiplayerScreen onVoltar={() => setTelaApp('jogar')} />;
    }

    let conteudoAba;
    if (telaApp === 'jogar') {
      conteudoAba = (
        <JogarScreen
          perfil={perfil}
          onJogarCobrinha={() => setTelaApp('jogo')}
          onJogarMultiplayer={() => setTelaApp('multiplayer')}
        />
      );
    } else if (telaApp === 'sobre') {
      conteudoAba = <SobreScreen onSair={fazerLogout} />;
    } else {
      conteudoAba = (
        <RankingScreen
          uidAtual={usuario.uid}
          onVoltar={() => setTelaApp('jogar')}
          onIrJogar={() => setTelaApp('jogar')}
        />
      );
    }

    const abaAtiva = telaApp === 'jogar' || telaApp === 'sobre' ? telaApp : 'ranking';

    return (
      <View style={styles.flex}>
        <View style={styles.flex}>{conteudoAba}</View>
        <BarraInferior ativa={abaAtiva} onSelecionar={setTelaApp} />
      </View>
    );
  };

  return (
    <PaperProvider theme={theme}>
      <StatusBar style="auto" />
      <View style={styles.root}>{renderizarConteudo()}</View>
    </PaperProvider>
  );
}
