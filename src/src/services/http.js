const MAPA_ERROS_REST = {
  EMAIL_EXISTS: 'auth/email-already-in-use',
  INVALID_EMAIL: 'auth/invalid-email',
  WEAK_PASSWORD: 'auth/weak-password',
  INVALID_LOGIN_CREDENTIALS: 'auth/invalid-credential',
  INVALID_PASSWORD: 'auth/invalid-credential',
  EMAIL_NOT_FOUND: 'auth/invalid-credential',
  USER_DISABLED: 'auth/user-disabled',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'auth/too-many-requests',
  OPERATION_NOT_ALLOWED: 'auth/operation-not-allowed',
  PERMISSION_DENIED: 'permission-denied'
};

export function criarErro(mensagem, codigo, status) {
  const erro = new Error(mensagem);
  erro.code = codigo || '';
  erro.status = status;
  return erro;
}

export async function requisicaoJson(url, { metodo = 'GET', corpo, token } = {}) {
  const headers = {};
  if (corpo !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let resposta;
  try {
    resposta = await fetch(url, {
      method: metodo,
      headers,
      body: corpo !== undefined ? JSON.stringify(corpo) : undefined
    });
  } catch (_erroRede) {
    throw criarErro('Sem conexão com a internet.', 'auth/network-request-failed');
  }

  let dados = null;
  try {
    dados = await resposta.json();
  } catch (_erroJson) {
    dados = null;
  }

  if (!resposta.ok) {
    const info = (dados && dados.error) || {};
    const mensagemApi = String(info.message || '');
    const candidatos = [mensagemApi.split(' : ')[0].trim(), String(info.status || '')];
    const chave = candidatos.find((c) => MAPA_ERROS_REST[c]);
    throw criarErro(
      mensagemApi || `Erro ${resposta.status} ao falar com o Firebase.`,
      chave ? MAPA_ERROS_REST[chave] : '',
      resposta.status
    );
  }

  return dados;
}
