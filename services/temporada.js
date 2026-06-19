const url = 'https://pokeapi.co/api/v2/region';
import createPokemonClass from './global'

const Pokemon = createPokemonClass({regex: /pokemon-species\/([0-9]+)\/?/});

class PokedexNode {
  name;
  url;

  constructor(obj) {
    
    this.name = obj.name;
    this.url = obj.url;

  }

  async dispatch() {

    const response = await fetch(this.url);
  
    const data = await response.json();

    return data;

  }

  async dispatchForPokemonsList() {
    
    const pokemonsRedirectList = (await this.dispatch()).pokemon_entries;

    const pokemonsList = pokemonsRedirectList.map((el) => new Pokemon(el.pokemon_species));
    return pokemonsList;

  }
}

class Region {
  name;
  url;

  constructor(obj) {
    this.name = obj.name;
    this.url = obj.url;
  }

  async dispatch() {

    const response = await fetch(this.url);
    const data = await response.json();
    return data;

  }

  async getPokemonsList() {
    const data = await this.dispatch();
    const pokemonList = [];
   // const pokedexList = data.pokedexes.map((el) => new PokedexNode(el));

   // O DISPATCH NÃO É RETORNADO, portanto é necessario que eu encapsule toda a resposta numa promise final, para dar AWAIT nas camadas de cima
   const handlerPromise = new Promise((res) => {
     const pokedexList = [new PokedexNode(data.pokedexes[data.pokedexes.length - 1])];
      pokedexList.forEach(async (el, i) => {
        pokemonList.push(...(await el.dispatchForPokemonsList()));
        if(i === pokedexList.length - 1) res(pokemonList);
      });
   });

  return handlerPromise;
  }
}

export async function getRegionsList() {
  const response = await fetch(url);
  const data = await response.json();

  return data.results.map((el) => new Region(el));
}
