import { useState, useEffect } from 'react';
import PokemonList from './PokemonList';

export default function PokedexDrawer({ data, drawer:Drawer }){

  function generateResourceDrawer(resource){
    return <Drawer.Screen name = {resource.name} component={PokemonList} initialParams = { {resource} }/>
  }

  if(data.length !== 0)

  return(<Drawer.Navigator>
    { data.map(el => generateResourceDrawer(el))}
  </Drawer.Navigator>)
  
}