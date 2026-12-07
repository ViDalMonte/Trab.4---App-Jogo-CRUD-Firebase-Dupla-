export function traduzirErroFirebase(error) {
  const codigo = error?.code || '';
  const mapaErros = {
    'auth/invalid-email': 'E-mail inválido.',
    'auth/user-disabled': 'Esta conta foi desativada.',
    'auth/user-not-found': 'Usuário não encontrado.',
    'auth/wrong-password': 'Senha incorreta.',
    'auth/invalid-login-credentials': 'E-mail ou senha incorretos.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
    'auth/weak-password': 'A senha deve ter pelo menos 6 caracteres.',
    'auth/too-many-requests': 'Muitas tentativas. Aguarde um instante e tente novamente.',
    'auth/network-request-failed': 'Sem conexão com a internet.',
    'auth/operation-not-allowed':
      'Ative o login por E-mail/Senha no Firebase Console (Authentication -> Sign-in method).',
    'permission-denied':
      'Permissão negada no Firestore. Verifique as regras de segurança no Firebase Console.'
  };

  return mapaErros[codigo] || error?.message || 'Ocorreu um erro inesperado.';
}
