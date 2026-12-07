export const GRID_SIZE = 12;

export const VELOCIDADE_MS = 190;

export const PONTOS_POR_COMIDA = 10;

export const COBRA_INICIAL = [
  { x: 5, y: 6 },
  { x: 4, y: 6 },
  { x: 3, y: 6 }
];

export const DIRECAO_INICIAL = 'RIGHT';

export const DIRECOES = {
  UP: { dx: 0, dy: -1 },
  DOWN: { dx: 0, dy: 1 },
  LEFT: { dx: -1, dy: 0 },
  RIGHT: { dx: 1, dy: 0 }
};

export const OPOSTOS = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT'
};

export const JOGADORES = [
  { nome: 'Jogador 1', cor: '#2ed573', corCorpo: '#20bf6b', corBotao: '#2e7d32' },
  { nome: 'Jogador 2', cor: '#4bcffa', corCorpo: '#0fbcf9', corBotao: '#0277bd' }
];
