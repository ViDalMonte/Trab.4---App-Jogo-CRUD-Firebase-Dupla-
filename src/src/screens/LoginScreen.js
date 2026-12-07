import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Platform,
  KeyboardAvoidingView
} from 'react-native';
import {
  Card,
  Title,
  Button,
  TextInput,
  Checkbox
} from 'react-native-paper';
import MensagemBanner from '../components/MensagemBanner';
import { enviarEmailRedefinicaoSenha } from '../services/firebaseAuth';
import { styles } from '../styles/styles';
import { traduzirErroFirebase } from '../utils/erros';
import { validarEmail } from '../utils/validacao';

export default function LoginScreen({ onLogin, onIrParaCadastro, carregando }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [esqueci, setEsqueci] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const handleLogar = async () => {
    setErro('');
    setSucesso('');
    const emailLimpo = email.trim();
    if (!validarEmail(emailLimpo)) {
      setErro('Informe um e-mail válido.');
      return;
    }

    if (esqueci) {
      setEnviando(true);
      try {
        await enviarEmailRedefinicaoSenha(emailLimpo);
        setSucesso('Enviamos um link para redefinir sua senha. Confira seu e-mail.');
        setEsqueci(false);
      } catch (error) {
        setErro(traduzirErroFirebase(error));
      } finally {
        setEnviando(false);
      }
      return;
    }

    if (!senha) {
      setErro('Informe sua senha.');
      return;
    }

    const mensagemErro = await onLogin(emailLimpo, senha);
    if (mensagemErro) setErro(mensagemErro);
  };

  const ocupado = carregando || enviando;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.authContainer} keyboardShouldPersistTaps="handled">
        <Card style={styles.authCard}>
          <Card.Content>
            <Title style={styles.authTitle}>Autenticação</Title>

            <MensagemBanner mensagem={erro} />
            <MensagemBanner mensagem={sucesso} tipo="sucesso" />

            <TextInput
              label="E-mail"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              left={<TextInput.Icon name="email" />}
              disabled={ocupado}
            />

            {!esqueci && (
              <TextInput
                label="Senha"
                value={senha}
                onChangeText={setSenha}
                mode="outlined"
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
                style={styles.input}
                left={<TextInput.Icon name="lock" />}
                right={
                  <TextInput.Icon
                    name={mostrarSenha ? 'eye-off' : 'eye'}
                    onPress={() => setMostrarSenha((prev) => !prev)}
                  />
                }
                disabled={ocupado}
              />
            )}

            <Checkbox.Item
              label="Esqueci minha senha"
              status={esqueci ? 'checked' : 'unchecked'}
              onPress={() => setEsqueci((prev) => !prev)}
              position="leading"
              style={styles.esqueciItem}
              labelStyle={styles.esqueciLabel}
              disabled={ocupado}
            />

            <View style={styles.botoesLinha}>
              <Button
                mode="contained"
                onPress={handleLogar}
                loading={ocupado}
                disabled={ocupado}
                icon={esqueci ? 'email-send' : 'login'}
                style={styles.botaoMetade}
                contentStyle={styles.buttonContent}
              >
                {esqueci ? 'Enviar link' : 'Logar'}
              </Button>

              <Button
                mode="outlined"
                onPress={onIrParaCadastro}
                disabled={ocupado}
                icon="account-plus"
                style={styles.botaoMetade}
                contentStyle={styles.buttonContent}
              >
                Cadastrar
              </Button>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
