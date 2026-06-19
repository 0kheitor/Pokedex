import { View, TextInput, Pressable, StyleSheet, Text } from 'react-native';
import PokemonDiv from '../components/PokemonDiv';
import {useState, useEffect} from 'react';
import {getPokemon} from '../services/pesquisar';

export default function Pesquisar(){
  const [name, setName] = useState('');
  const [id, setId] = useState(1);
  const [sendName, setSendName] = useState('');
  const [sendId, setSendId] = useState(0);

  async function savePokemon(value){
    try{
      const {id:ID, name:NAME} = await  getPokemon(value);
      setId(ID);
      setName(NAME);
      setSendName(NAME);
      setSendId(ID);
    }catch(e){
      console.log(e.message)
    }
  }

  useEffect(() => {
    savePokemon(id)
  }, []);

  return(
    <View style={styles.container}>
  <PokemonDiv pokemon={{ id: sendId, name: sendName }} />

  <TextInput
    style={styles.input}
    placeholder="ID"
    placeholderTextColor="#888"
    value={id}
    onChangeText={(text) => setId(Number(text))}
  />

  <TextInput
    style={styles.input}
    placeholder="Nome"
    placeholderTextColor="#888"
    value={name}
    onChangeText={(text) => setName(text)}
  />

  <Pressable
    style={styles.button}
    onPress={() => savePokemon(id)}
  >
    <Text style={styles.buttonText}>Pesquisar por ID</Text>
  </Pressable>

  <Pressable
    style={styles.button}
    onPress={() => savePokemon(name)}
  >
    <Text style={styles.buttonText}>Pesquisar por Nome</Text>
  </Pressable>
</View>);



}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 40,
    gap: 15,
  },

  input: {
    width: 280,
    height: 45,
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 12,
    paddingHorizontal: 15,
    color: 'white',
    fontSize: 16,
    outlineStyle: 'none', // RN Web
  },

  button: {
    width: 280,
    height: 45,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#777',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});