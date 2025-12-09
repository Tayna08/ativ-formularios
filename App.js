import React, { useState, useEffect } from "react";
import { View, Text, TextInput, ScrollView, StyleSheet } from "react-native";

// ---- Funções auxiliares -----

// Mascara simples manual
const maskCPF = (v) =>
  v
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

const maskPhone = (v) =>
  v
    .replace(/\D/g, "")
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{4,5})(\d{4})$/, "$1-$2");

const maskCEP = (v) =>
  v.replace(/\D/g, "").replace(/(\d{5})(\d)/, "$1-$2");

const maskDate = (v) =>
  v
    .replace(/\D/g, "")
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2})(\d{4})$/, "$1/$2");

// Validação CPF (algoritmo oficial)
function validateCPF(cpf) {
  cpf = cpf.replace(/\D/g, "");

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(cpf[i]) * (10 - i);
  let digit1 = (sum * 10) % 11;
  if (digit1 === 10) digit1 = 0;

  if (digit1 !== parseInt(cpf[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(cpf[i]) * (11 - i);
  let digit2 = (sum * 10) % 11;
  if (digit2 === 10) digit2 = 0;

  return digit2 === parseInt(cpf[10]);
}

export default function App() {
  const [form, setForm] = useState({
    nome: "",
    nascimento: "",
    cpf: "",
    telFixo: "",
    celular: "",
    cep: "",
    endereco: "",
    numero: "",
    complemento: "",
    cidade: "",
    estado: "",
    email: "",
    senha: "",
    confirmarSenha: "",
    pai: "",
    mae: "",
  });

  const [errors, setErrors] = useState({});
  const [idade, setIdade] = useState(null);

  function handleChange(field, value) {
    let masked = value;

    if (field === "cpf") masked = maskCPF(value);
    if (field === "telFixo" || field === "celular") masked = maskPhone(value);
    if (field === "cep") masked = maskCEP(value);
    if (field === "nascimento") masked = maskDate(value);

    setForm({ ...form, [field]: masked });
  }

  // Calcular idade automaticamente
  useEffect(() => {
    const d = form.nascimento.replace(/\D/g, "");
    if (d.length === 8) {
      const dia = parseInt(d.substring(0, 2));
      const mes = parseInt(d.substring(2, 4)) - 1;
      const ano = parseInt(d.substring(4, 8));

      const hoje = new Date();
      const nasc = new Date(ano, mes, dia);

      if (nasc <= hoje) {
        let age = hoje.getFullYear() - ano;
        if (
          hoje.getMonth() < mes ||
          (hoje.getMonth() === mes && hoje.getDate() < dia)
        ) {
          age--;
        }
        setIdade(age);
      }
    }
  }, [form.nascimento]);

  // --------- Validações Manuais ---------
  function validate() {
    let e = {};

    if (!form.nome.includes(" "))
      e.nome = "Informe nome e sobrenome.";

    if (form.nascimento.replace(/\D/g, "").length !== 8)
      e.nascimento = "Data inválida.";

    if (!validateCPF(form.cpf))
      e.cpf = "CPF inválido.";

    if (form.telFixo.replace(/\D/g, "").length !== 10)
      e.telFixo = "Telefone fixo precisa de 10 dígitos.";

    if (form.celular.replace(/\D/g, "").length !== 11)
      e.celular = "Celular precisa de 11 dígitos.";

    if (form.cep.replace(/\D/g, "").length !== 8)
      e.cep = "CEP inválido.";

    if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = "Email inválido.";

    if (form.senha.length < 8)
      e.senha = "A senha deve ter no mínimo 8 caracteres.";

    if (form.confirmarSenha !== form.senha)
      e.confirmarSenha = "As senhas não coincidem.";

    if (idade < 18) {
      if (!form.pai) e.pai = "Campo obrigatório para menores.";
      if (!form.mae) e.mae = "Campo obrigatório para menores.";
    }

    setErrors(e);
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.container}>
        <Text style={styles.title}>Informações Pessoais</Text>

        {/* Nome */}
        <TextInput
          style={[styles.input, errors.nome && styles.error]}
          placeholder="Nome Completo"
          value={form.nome}
          onChangeText={(v) => handleChange("nome", v)}
        />
        {errors.nome && <Text style={styles.errorText}>{errors.nome}</Text>}

        {/* Data */}
        <TextInput
          style={[styles.input, errors.nascimento && styles.error]}
          placeholder="DD/MM/AAAA"
          keyboardType="numeric"
          value={form.nascimento}
          onChangeText={(v) => handleChange("nascimento", v)}
        />
        {idade !== null && <Text>Idade: {idade}</Text>}
        {errors.nascimento && <Text style={styles.errorText}>{errors.nascimento}</Text>}

        {/* CPF */}
        <TextInput
          style={[styles.input, errors.cpf && styles.error]}
          placeholder="CPF"
          keyboardType="numeric"
          value={form.cpf}
          onChangeText={(v) => handleChange("cpf", v)}
        />
        {errors.cpf && <Text style={styles.errorText}>{errors.cpf}</Text>}

        {/* Fixo */}
        <TextInput
          style={[styles.input, errors.telFixo && styles.error]}
          placeholder="Telefone Fixo"
          keyboardType="numeric"
          value={form.telFixo}
          onChangeText={(v) => handleChange("telFixo", v)}
        />
        {errors.telFixo && <Text style={styles.errorText}>{errors.telFixo}</Text>}

        {/* Celular */}
        <TextInput
          style={[styles.input, errors.celular && styles.error]}
          placeholder="Celular"
          keyboardType="numeric"
          value={form.celular}
          onChangeText={(v) => handleChange("celular", v)}
        />
        {errors.celular && <Text style={styles.errorText}>{errors.celular}</Text>}

        {/* Se menor de idade */}
        {idade !== null && idade < 18 && (
          <>
            <Text style={styles.title}>Informações dos Pais</Text>

            <TextInput
              style={[styles.input, errors.pai && styles.error]}
              placeholder="Nome do Pai"
              value={form.pai}
              onChangeText={(v) => handleChange("pai", v)}
            />
            {errors.pai && <Text style={styles.errorText}>{errors.pai}</Text>}

            <TextInput
              style={[styles.input, errors.mae && styles.error]}
              placeholder="Nome da Mãe"
              value={form.mae}
              onChangeText={(v) => handleChange("mae", v)}
            />
            {errors.mae && <Text style={styles.errorText}>{errors.mae}</Text>}
          </>
        )}

        <Text style={styles.title}>Endereço</Text>

        <TextInput
          style={[styles.input, errors.cep && styles.error]}
          placeholder="CEP"
          keyboardType="numeric"
          value={form.cep}
          onChangeText={(v) => handleChange("cep", v)}
        />
        {errors.cep && <Text style={styles.errorText}>{errors.cep}</Text>}

        <TextInput
          style={styles.input}
          placeholder="Endereço"
          value={form.endereco}
          onChangeText={(v) => handleChange("endereco", v)}
        />

        <TextInput
          style={styles.input}
          placeholder="Número"
          value={form.numero}
          onChangeText={(v) => handleChange("numero", v)}
        />

        <TextInput
          style={styles.input}
          placeholder="Complemento (opcional)"
          value={form.complemento}
          onChangeText={(v) => handleChange("complemento", v)}
        />

        <TextInput
          style={styles.input}
          placeholder="Cidade"
          value={form.cidade}
          onChangeText={(v) => handleChange("cidade", v)}
        />

        <TextInput
          style={styles.input}
          placeholder="Estado"
          value={form.estado}
          onChangeText={(v) => handleChange("estado", v)}
        />

        <Text style={styles.title}>Dados da Conta</Text>

        <TextInput
          style={[styles.input, errors.email && styles.error]}
          placeholder="Email"
          autoCapitalize="none"
          value={form.email}
          onChangeText={(v) => handleChange("email", v)}
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        <TextInput
          style={[styles.input, errors.senha && styles.error]}
          placeholder="Senha"
          secureTextEntry
          value={form.senha}
          onChangeText={(v) => handleChange("senha", v)}
        />
        {errors.senha && <Text style={styles.errorText}>{errors.senha}</Text>}

        <TextInput
          style={[styles.input, errors.confirmarSenha && styles.error]}
          placeholder="Confirmar Senha"
          secureTextEntry
          value={form.confirmarSenha}
          onChangeText={(v) => handleChange("confirmarSenha", v)}
        />
        {errors.confirmarSenha && (
          <Text style={styles.errorText}>{errors.confirmarSenha}</Text>
        )}

        <Text style={styles.submit} onPress={validate}>
          VALIDAR FORMULÁRIO
        </Text>
      </View>
    </ScrollView>
  );
}

// --------- ESTILOS ---------
const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 80,
  },
  title: {
    fontSize: 20,
    marginTop: 20,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
  },
  error: {
    borderColor: "red",
  },
  errorText: {
    color: "red",
    marginTop: 4,
  },
  submit: {
    marginTop: 30,
    backgroundColor: "#0066cc",
    padding: 15,
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    borderRadius: 8,
  },
});
