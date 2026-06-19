import createPokemonClass from './global';
const url = 'https://pokeapi.co/api/v2/type/';

const Pokemon = createPokemonClass({regex: /pokemon\/([0-9]+)\/?/});

class Type{
  name;
  url;

  constructor(obj){
    this.name = obj.name;
    this.url = obj.url;
  }

  async dispatch() {
    const response = await fetch(this.url);
    const data = await response.json();
    return data;

  }

  async getPokemonsList(){
    const data = await this.dispatch();
    const pokemonList = data.pokemon.map((el) => {
      return new Pokemon(el.pokemon);
    });
    return pokemonList;
  }
}

export async function getTypesList() {
  const response = await fetch(url);
  const data = await response.json();

  return data.results.map((el) => new Type(el));
}