import { firebaseConfig } from '../config/firebaseConfig';
import { obterIdToken } from './firebaseAuth';
import { requisicaoJson } from './http';

export const COLECAO_USUARIOS = 'usuarios';

export const COLECAO_RANKING = 'ranking';

const URL_FIRESTORE = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;

function paraValorFirestore(valor) {
  if (valor instanceof Date) return { timestampValue: valor.toISOString() };
  if (typeof valor === 'number') {
    return Number.isInteger(valor) ? { integerValue: String(valor) } : { doubleValue: valor };
  }
  if (typeof valor === 'boolean') return { booleanValue: valor };
  return { stringValue: String(valor) };
}

function paraCamposFirestore(objeto) {
  const campos = {};
  Object.keys(objeto).forEach((chave) => {
    campos[chave] = paraValorFirestore(objeto[chave]);
  });
  return campos;
}

function deValorFirestore(valor) {
  if ('integerValue' in valor) return Number(valor.integerValue);
  if ('doubleValue' in valor) return valor.doubleValue;
  if ('stringValue' in valor) return valor.stringValue;
  if ('booleanValue' in valor) return valor.booleanValue;
  if ('timestampValue' in valor) return valor.timestampValue;
  return null;
}

function deDocumentoFirestore(documento) {
  const campos = documento.fields || {};
  const dados = {};
  Object.keys(campos).forEach((chave) => {
    dados[chave] = deValorFirestore(campos[chave]);
  });
  return { id: String(documento.name).split('/').pop(), dados };
}

export async function obterDocumento(colecao, id) {
  try {
    const documento = await requisicaoJson(`${URL_FIRESTORE}/${colecao}/${id}`, {
      token: await obterIdToken()
    });
    return deDocumentoFirestore(documento);
  } catch (erro) {
    if (erro.status === 404) return null;
    throw erro;
  }
}

export async function gravarDocumento(colecao, id, dados, { mesclar = false } = {}) {
  let url = `${URL_FIRESTORE}/${colecao}/${id}`;
  if (mesclar) {
    url += `?${Object.keys(dados)
      .map((campo) => `updateMask.fieldPaths=${encodeURIComponent(campo)}`)
      .join('&')}`;
  }
  await requisicaoJson(url, {
    metodo: 'PATCH',
    corpo: { fields: paraCamposFirestore(dados) },
    token: await obterIdToken()
  });
}

export async function listarRanking(maximo = 20) {
  const resposta = await requisicaoJson(`${URL_FIRESTORE}:runQuery`, {
    metodo: 'POST',
    token: await obterIdToken(),
    corpo: {
      structuredQuery: {
        from: [{ collectionId: COLECAO_RANKING }],
        orderBy: [{ field: { fieldPath: 'pontuacao' }, direction: 'DESCENDING' }],
        limit: maximo
      }
    }
  });
  return (resposta || []).filter((item) => item.document).map((item) => deDocumentoFirestore(item.document));
}
