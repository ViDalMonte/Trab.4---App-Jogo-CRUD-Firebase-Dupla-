import { firebaseConfig } from '../config/firebaseConfig';
import { criarErro, requisicaoJson } from './http';

const URL_AUTH = 'https://identitytoolkit.googleapis.com/v1';

const URL_TOKEN = 'https://securetoken.googleapis.com/v1/token';

let sessao = null;

const authRest = (acao, corpo) =>
  requisicaoJson(`${URL_AUTH}/${acao}?key=${firebaseConfig.apiKey}`, { metodo: 'POST', corpo });

function criarSessao(dados) {
  sessao = {
    uid: dados.localId,
    email: dados.email || '',
    displayName: dados.displayName || '',
    idToken: dados.idToken,
    refreshToken: dados.refreshToken,
    expiraEm: Date.now() + (Number(dados.expiresIn) || 3600) * 1000
  };
  return sessao;
}

export function usuarioDaSessao() {
  if (!sessao) return null;
  return { uid: sessao.uid, email: sessao.email, displayName: sessao.displayName };
}

export async function entrarComEmail(email, senha) {
  const dados = await authRest('accounts:signInWithPassword', {
    email,
    password: senha,
    returnSecureToken: true
  });
  return criarSessao(dados);
}

export async function cadastrarComEmail(email, senha) {
  const dados = await authRest('accounts:signUp', {
    email,
    password: senha,
    returnSecureToken: true
  });
  return criarSessao(dados);
}

export async function obterIdToken() {
  if (!sessao) throw criarErro('Usuário não autenticado.', '');

  if (Date.now() > sessao.expiraEm - 60000) {
    let resposta;
    try {
      resposta = await fetch(`${URL_TOKEN}?key=${firebaseConfig.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(sessao.refreshToken)}`
      });
    } catch (_erroRede) {
      throw criarErro('Sem conexão com a internet.', 'auth/network-request-failed');
    }
    const dados = await resposta.json();
    if (!resposta.ok) throw criarErro('Sessão expirada. Entre novamente.', '', resposta.status);

    sessao.idToken = dados.id_token;
    sessao.refreshToken = dados.refresh_token;
    sessao.expiraEm = Date.now() + (Number(dados.expires_in) || 3600) * 1000;
  }

  return sessao.idToken;
}

export async function atualizarNomeExibicao(nome) {
  await authRest('accounts:update', {
    idToken: await obterIdToken(),
    displayName: nome,
    returnSecureToken: false
  });
  sessao.displayName = nome;
}

export async function excluirContaAtual() {
  await authRest('accounts:delete', { idToken: await obterIdToken() });
  sessao = null;
}

export function limparSessao() {
  sessao = null;
}

export async function enviarEmailRedefinicaoSenha(email) {
  await authRest('accounts:sendOobCode', { requestType: 'PASSWORD_RESET', email });
}
