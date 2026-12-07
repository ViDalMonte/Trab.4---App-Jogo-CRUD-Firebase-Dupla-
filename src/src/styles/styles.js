import {
  StyleSheet,
  Platform
} from 'react-native';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f4f6f8'
  },
  flex: {
    flex: 1
  },
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8'
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#455a64'
  },
  authContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20
  },
  authCard: {
    elevation: 4,
    borderRadius: 12
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 16
  },
  logoAvatar: {
    backgroundColor: '#2e7d32',
    marginBottom: 10
  },
  authTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  authSubtitle: {
    textAlign: 'center',
    color: '#607d8b',
    marginTop: 4
  },
  input: {
    marginBottom: 12
  },
  primaryButton: {
    marginTop: 6,
    borderRadius: 8
  },
  buttonContent: {
    paddingVertical: 6
  },
  linkButton: {
    marginTop: 8
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12
  },
  bannerErro: {
    backgroundColor: '#ffebee'
  },
  bannerSucesso: {
    backgroundColor: '#e8f5e9'
  },
  bannerTexto: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13
  },
  textoErro: {
    color: '#b71c1c'
  },
  textoSucesso: {
    color: '#1b5e20'
  },
  homeContent: {
    padding: 16
  },
  profileCard: {
    marginBottom: 16,
    elevation: 3,
    borderRadius: 12
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  profileAvatar: {
    backgroundColor: '#2e7d32',
    marginRight: 14
  },
  profileInfo: {
    flex: 1
  },
  profileName: {
    fontSize: 20
  },
  profileEmail: {
    color: '#607d8b'
  },
  divider: {
    marginVertical: 14
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  statChip: {
    marginRight: 8,
    marginBottom: 4
  },
  playCard: {
    elevation: 4,
    borderRadius: 12
  },
  playCardContent: {
    alignItems: 'center',
    paddingVertical: 24
  },
  playTitle: {
    marginTop: 10,
    fontSize: 22,
    textAlign: 'center'
  },
  playSubtitle: {
    textAlign: 'center',
    color: '#607d8b',
    marginTop: 6,
    marginBottom: 22
  },
  playButton: {
    width: '100%',
    borderRadius: 10,
    marginBottom: 12
  },
  playButtonContent: {
    paddingVertical: 10
  },
  playButtonLabel: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  rankingButton: {
    width: '100%',
    borderRadius: 10
  },
  gameContainer: {
    alignItems: 'center',
    padding: 16
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 12
  },
  scoreChip: {
    marginHorizontal: 6
  },

  board: {
    backgroundColor: '#16213e',
    borderWidth: 3,
    borderColor: '#0f3460',
    borderRadius: 8,
    position: 'relative',
    overflow: 'hidden'
  },
  food: {
    position: 'absolute',
    backgroundColor: '#ff4757'
  },
  snakeSegment: {
    position: 'absolute'
  },
  snakeHead: {
    backgroundColor: '#2ed573'
  },
  snakeBody: {
    backgroundColor: '#20bf6b'
  },
  boardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16
  },
  overlayTitle: {
    color: '#ffffff',
    marginBottom: 12
  },

  dpadContainer: {
    alignItems: 'center',
    marginTop: 18
  },
  dpadMiddleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6
  },
  dpadSpacer: {
    width: 56
  },
  dpadButton: {
    width: 60,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2e7d32',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3
  },
  keyboardHint: {
    marginTop: 12,
    fontSize: 12,
    color: '#607d8b',
    textAlign: 'center'
  },
  gameOverCard: {
    width: '100%',
    maxWidth: 360,
    marginTop: 16,
    elevation: 4,
    borderRadius: 12
  },
  gameOverContent: {
    alignItems: 'center'
  },
  gameOverTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2e7d32'
  },
  gameOverScore: {
    fontSize: 16,
    marginTop: 4,
    marginBottom: 12
  },
  savingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },
  savingText: {
    marginLeft: 8,
    color: '#455a64'
  },
  gameOverActions: {
    width: '100%',
    marginTop: 6
  },
  gameOverBtn: {
    marginTop: 8,
    borderRadius: 8
  },
  rankingContent: {
    padding: 14
  },
  emptyCard: {
    margin: 8,
    elevation: 3,
    borderRadius: 12
  },
  emptyContent: {
    alignItems: 'center',
    padding: 24
  },
  emptyTitle: {
    marginTop: 10,
    textAlign: 'center'
  },
  emptySubtitle: {
    textAlign: 'center',
    color: '#607d8b',
    marginTop: 4,
    marginBottom: 16
  },
  rankingCard: {
    marginBottom: 10,
    elevation: 2,
    borderRadius: 10
  },
  rankingCardAtual: {
    borderWidth: 2,
    borderColor: '#2e7d32',
    backgroundColor: '#f1f8e9'
  },
  rankingRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  rankBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  rankBadgeText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14
  },
  rankingInfo: {
    flex: 1
  },
  rankingName: {
    fontSize: 16
  },
  rankingMeta: {
    fontSize: 12,
    color: '#607d8b'
  },
  pointsChip: {
    backgroundColor: '#e8f5e9'
  },
  esqueciItem: {
    paddingHorizontal: 0,
    marginBottom: 4
  },
  esqueciLabel: {
    textAlign: 'left'
  },
  botoesLinha: {
    flexDirection: 'row',
    marginTop: 6
  },
  botaoMetade: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 8
  },

  barraInferior: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#cfd8dc',
    paddingBottom: Platform.OS === 'ios' ? 18 : 6
  },
  abaBotao: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRightWidth: 1,
    borderRightColor: '#eceff1'
  },
  abaBotaoAtiva: {
    backgroundColor: '#e8f5e9'
  },
  abaTexto: {
    fontSize: 12,
    marginTop: 2,
    color: '#607d8b'
  },
  abaTextoAtivo: {
    color: '#2e7d32',
    fontWeight: 'bold'
  },
  listaJogos: {
    padding: 16
  },
  jogoCard: {
    marginBottom: 12,
    borderRadius: 12
  },
  jogoCardDesativado: {
    opacity: 0.6
  },
  sobreTexto: {
    textAlign: 'center',
    fontSize: 20
  },
  botaoSair: {
    marginTop: 8
  },
  multiOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16
  },
  multiTexto: {
    textAlign: 'center'
  },
  multiDetalhe: {
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center'
  }
});
