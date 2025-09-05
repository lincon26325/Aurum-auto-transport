import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
export default function App() {
  const [pagina, setPagina] = useState('home');
  return(
<SafeAreaView style={styele.container}>
<Header pagina={pagina} setPagina={setPagina} />
<ScrollView contentContainerStyle={StyleSheet.content}>
  {pagina==='home' && <Home />}
  {pagina==='sobre' && <sobre />}
  {pagina==='servicos' && <servicos />}
  {pagina==='contato' && <contato />}c
  </ScrollView>
  <Foorter />
  </SafeAreaView>

);
}
//FAIZ O L
function Header ({ pagina, setPagina}){
  return(
    <View style={styles.header}>
      <Text style={styles.headerTitle}>GAME TECH</Text>
      <View style={styles.nav}>
        {['home', 'sobre', 'serviços', 'contato'].map((p) =>(
        <TouchableOpacity
        key={p}
        style={[styles.navButton, pagina === p && styles.navButtonActive]}
        onPress={() => setPagina(p)}
        >
          <Text style={styles.navButtonText}>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>
        </TouchableOpacity>
        ))}
       </View>
      </View>
  );
}

function Home(){
  return (
    <View style={style.section}>
      <Text style={styles.title}>Bem Vindo à nossa empresa</Text> 
       <Text>Somos líderes em soluções tecnológicas para o seu negócio.</Text>
    </View>
  );
}

function Sobre () {
  return(
    <View style={styles.section}>
      <Text styles={styles.title}>Sobre Nós</Text>
      <Text>Fundada em 2025, temos o compromisso de qualidade e inovação.</Text>
    </View>
  );
}

function Serviços () {
  return (
    <View style={styles. section}>
      <Text style={styles.title}>Nossos serviços</Text>
      <Text>- Consultoria em TI</Text>
      <Text>-Desenvolvimentos de software</Text>
      <Text>-Suporte Técnico</Text>
    </View>
  );
}

function Contato () {
  const [nome, setNome] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [ mensagem, setMensagem] = React.useState('');
}
function enviar() {
  if (!nome || !email || !mensagem) {
    Alert.alert('Erro', 'Por favor preencha todos os campos');
    return;
  }
  Alert.alert('Mensagem enviada', `Obrigado, ${nome}!Retornaremos em breve`);
  setNome('');
  setEmail('');
  setMensagem('');
}
return (
  <View style={styles.section}>
    <Text style={styles.title}>Contato</Text>
    <TextInput
      style={styles.input}
      placeholder="Nome"
      value={nome}
      onChangeText={setNome}
    />
    <TextInput
      style={styles.input}
      placeholder="Email"
      value={email}
      onChangeText={setEmail}
      keyboardType="email-address"
    />
    <TextInput
      style={[styles.input = { heigth: 100 }]}
      placeholder="Mensagem"
      value={mensagem}
      onChangeText={setMensagem}
      multiline
    />
    <TouchableOpacity style={styles.button} onPress={enviar}>
      <Text> style={styles.buttonText}Enviar</Text>
    </TouchableOpacity>
  </View>
)
function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={{ color: 'while' }}>
        2025 MInha Empresa.
        Todos os direitos reservados.
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fa'
  },
  header: {
    backgroundColor: '#004080',
    padding: 40,
    alignContent: 'center',
    alignItems: 'center'
  },
  headertitle: {
    color: 'while',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  navButton: {
    paddingVertical:8, 
    paddingHorizontal:12,
    borderRadius:4
  },
  navButtonActive:{
    backgroundColor: '#0066cc'
  },
  navButtonText: {
    color: 'while',
    fontWeight:'bold'
  },
  content: {
    padding:20,
    flexGrow:1
  },
  section:{
    marginBottom:20
  },
  title:{
    fontSize:20,
    fontWeight:'bold',
    marginBottom:10
  },
  input:{
    backgroundColor:'while',
    borderColor:'#ccc',
    borderWidth:1,
    paddingHorizontal:10,
    paddingVertical:8,
    borderRadius:4,
    marginBottom:15,
},
button: {
  backgroundColor: '#004080',
  paddingVertical:12,
  borderRadius:6,
  alignItems:'center',
},
buttonText:{
  color: 'while',
  fontWeight:'bold',
  fontSize:16
},
footer:{
  backgroundColor:'#00264d',
  padding:15,
  alignItems:'center'
},
});


