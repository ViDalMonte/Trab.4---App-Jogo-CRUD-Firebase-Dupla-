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
  Paragraph,
  Button,
  TextInput,
  Avatar
} from 'react-native-paper';
import MensagemBanner from '../components/MensagemBanner';
import { styles } from '../styles/styles';
import { validarEmail } from '../utils/validacao';

export default function CadastroScreen({ onCadastrar, onVoltarLogin, carregando }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');

  const handleCadastrar = async () => {
    setErro('');
    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim();

    if (nomeLimpo.length < 2 || nomeLimpo.length > 50) {
      setErro('Informe seu nome/apelido (entre 2 e 50 caracteres).');
      return;
    }
    if (!validarEmail(emailLimpo)) {
      setErro('Informe um e-mail válido.');
      return;
    }
    if (senha.length < 6) {
      setErro('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem.');
      return;
    }

    const mensagemErro = await onCadastrar(nomeLimpo, emailLimpo, senha);
    if (mensagemErro) setErro(mensagemErro);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.authContainer} keyboardShouldPersistTaps="handled">
        <Card style={styles.authCard}>
          <Card.Content>
            <View style={styles.logoContainer}>
              <Avatar.Icon size={60} icon="account-plus" style={styles.logoAvatar} />
              <Title style={styles.authTitle}>Criar Conta</Title>
              <Paragraph style={styles.authSubtitle}>
                Cadastre-se para salvar seu recorde no banco
              </Paragraph>
            </View>

            <MensagemBanner mensagem={erro} />

            <TextInput
              label="Nome ou Apelido *"
              value={nome}
              onChangeText={setNome}
              mode="outlined"
              style={styles.input}
              left={<TextInput.Icon name="account" />}
              disabled={carregando}
            />

            <TextInput
              label="E-mail *"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              left={<TextInput.Icon name="email" />}
              disabled={carregando}
            />

            <TextInput
              label="Senha (mín. 6 caracteres) *"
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
              disabled={carregando}
            />

            <TextInput
              label="Confirmar Senha *"
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
              mode="outlined"
              secureTextEntry={!mostrarSenha}
              autoCapitalize="none"
              style={styles.input}
              left={<TextInput.Icon name="lock-check" />}
              disabled={carregando}
            />

            <Button
              mode="contained"
              onPress={handleCadastrar}
              loading={carregando}
              disabled={carregando}
              icon="check"
              style={styles.primaryButton}
              contentStyle={styles.buttonContent}
            >
              Cadastrar
            </Button>

            <Button
              mode="text"
              onPress={onVoltarLogin}
              disabled={carregando}
              style={styles.linkButton}
            >
              Já tenho conta (Voltar ao Login)
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
