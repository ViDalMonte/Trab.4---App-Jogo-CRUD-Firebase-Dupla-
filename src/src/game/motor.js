import { COBRA_INICIAL, DIRECAO_INICIAL, DIRECOES, GRID_SIZE, PONTOS_POR_COMIDA } from './constantes';

export function gerarComida(cobra) {
  const livres = [];
  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const ocupado = cobra.some((seg) => seg.x === x && seg.y === y);
      if (!ocupado) {
        livres.push({ x, y });
      }
    }
  }
  if (livres.length === 0) return null;
  return livres[Math.floor(Math.random() * livres.length)];
}

export function estadoInicialTurno() {
  return {
    cobra: COBRA_INICIAL,
    direcao: DIRECAO_INICIAL,
    comida: gerarComida(COBRA_INICIAL),
    pontos: 0,
    fim: false
  };
}

export function avancarTurno(estado, direcao) {
  const { cobra, comida, pontos } = estado;
  const cabeca = {
    x: cobra[0].x + DIRECOES[direcao].dx,
    y: cobra[0].y + DIRECOES[direcao].dy
  };
  const comeu = Boolean(comida) && cabeca.x === comida.x && cabeca.y === comida.y;
  const corpo = comeu ? cobra : cobra.slice(0, -1);
  const bateu =
    cabeca.x < 0 ||
    cabeca.x >= GRID_SIZE ||
    cabeca.y < 0 ||
    cabeca.y >= GRID_SIZE ||
    corpo.some((seg) => seg.x === cabeca.x && seg.y === cabeca.y);

  if (bateu) return { ...estado, fim: true };

  const novaCobra = [cabeca, ...corpo];
  const novaComida = comeu ? gerarComida(novaCobra) : comida;
  return {
    cobra: novaCobra,
    direcao,
    comida: novaComida,
    pontos: comeu ? pontos + PONTOS_POR_COMIDA : pontos,
    fim: !novaComida
  };
}
