# JOGO DA COBRINHA

`PPC-CC: PUC Poços de Caldas - Ciência da Computação`

`Disciplina: ENGENHARIA DE APLICAÇÕES MÓVEIS`

`2026 - Semestre 02`

## Integrantes

- Vinícius Dal Monte Moraes (ViDalMonte - vinicius.dmm9@gmail.com)
- João Otávio Firmiano Ribeiro Batista (JoaoOtavioBatista - joaootaviofrb@gmail.com)

## Professor

- Will Ricardo Ricardo dos Santos Machado

## Código QR do projeto 

<img width="294" height="294" alt="image" src="https://github.com/user-attachments/assets/698ab250-06bd-4a71-8368-6acdb55330ff" />


exp://u.expo.dev/933fd9c0-1666-11e7-afca-d980795c5824?runtime-version=exposdk%3A58.0.0&channel-name=production&snack-channel=kRNC1kLoPT




# Descrição

O objetivo é um jogo clássico com um diferencial: cada jogador tem uma conta, e a melhor pontuação dele fica registrada em um ranking compartilhado com todos os outros jogadores.

### Funcionalidades

- **Autenticação**
  - Cadastro com nome/apelido, e-mail e senha (com confirmação).
  - Login com e-mail e senha.
  - Recuperação de senha ("Esqueci minha senha"), com envio de link por e-mail.
  - Validação dos campos e mensagens de erro em português.
- **Jogo da Cobrinha (solo)**
  - Tabuleiro 12x12, com a cobra crescendo a cada comida (10 pontos cada).
  - Controle por botões direcionais na tela (celular) ou pelas setas / **WASD** (web).
  - Pausar, reiniciar e detecção de colisão com parede e com o próprio corpo.
  - Ao final da partida, a pontuação é salva automaticamente no banco.
- **Ranking online**
  - Lista os 20 melhores jogadores, com medalhas para os três primeiros.
  - Mostra o total de partidas jogadas e destaca a posição do usuário logado.
  - O ranking guarda apenas o **melhor recorde** de cada jogador.
- **Multiplayer por turnos**
  - Dois jogadores no mesmo aparelho, um de cada vez.
  - Vence quem fizer mais pontos na rodada, com placar de vitórias acumulado.
  - Esse modo não grava dados no ranking.
- **Navegação** por barra inferior com as abas **Rank**, **Jogar** e **Sobre**.

### Tecnologias utilizadas

| Ferramenta | Versão | Para que é usada |
|---|---|---|
| [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript) | ES2022 | Linguagem de todo o projeto |
| [React](https://react.dev/) | 19.3.0 | Construção da interface com componentes, estado e hooks |
| [React Native](https://reactnative.dev/) | 0.88.1 | Interface nativa multiplataforma (Android, iOS e web) |
| [Expo](https://expo.dev/) | ~58.1.1 | Ambiente de desenvolvimento, execução e empacotamento do app |
| [React Native Paper](https://callstack.github.io/react-native-paper/) | 4.9.2 | Componentes visuais no padrão Material Design |
| [@expo/vector-icons](https://docs.expo.dev/guides/icons/) | ^15.0.2 | Ícones (MaterialCommunityIcons) |
| [expo-status-bar](https://docs.expo.dev/versions/latest/sdk/status-bar/) | ~58.0.5 | Controle da barra de status do aparelho |
| [Firebase Authentication](https://firebase.google.com/docs/auth) | API REST | Cadastro, login e recuperação de senha |
| [Cloud Firestore](https://firebase.google.com/docs/firestore) | API REST | Banco de dados dos usuários e do ranking |


# Código

<a href="src/src"> Código Fonte</a>

# Presentation

Ao entrar na pasta, clicar em "view raw" para fazer download do vídeo

