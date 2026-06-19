
export async function getPokemon(identifier){
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${identifier}`);
  const data = await response.json();
  const {id, name} = data;
  return {id, name};
}