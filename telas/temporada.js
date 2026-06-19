import {getRegionsList} from '../services/temporada';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useState, useEffect } from 'react';
import  PokedexDrawer  from '../components/PokedexDrawer';

const Drawer = createDrawerNavigator();

export default function Temporada(){
  const [regions, setRegions] = useState([]);

  async function saveTemporada(){
    setRegions(await getRegionsList());
  }

  useEffect(() => {
    saveTemporada()
  },[]);

  return <PokedexDrawer data = {regions} drawer = {Drawer}/>
}