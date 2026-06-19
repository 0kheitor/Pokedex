import { useState, useEffect } from 'react';
import { FlatList, View } from 'react-native';
import PokemonDiv from './PokemonDiv';

export default function PokemonList({ route }){
  const resource = route.params.resource;
  const [pokemons, setPokemons] = useState([]);

  const hookId = resource.name;

  async function savePokemons(){
    const pokemonsList = await (resource.getPokemonsList());
    setPokemons(pokemonsList);
  }

  useEffect(() => { 
    savePokemons()
  }, [hookId]);

  return(<FlatList
      data = {pokemons}
      keyExtractor = { (item) => item.id.toString()}  
      renderItem = { ({item}) => {
        return(<PokemonDiv pokemon = {item}/>)
      }}
  />)
}