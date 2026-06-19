import {getTypesList} from '../services/tipo';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useState, useEffect } from 'react';
import  PokedexDrawer  from '../components/PokedexDrawer';

const Drawer = createDrawerNavigator();

export default function Tipo(){
  const [types, setTypes] = useState([]);

  async function saveTypes(){
    setTypes(await getTypesList());
  }


  useEffect(() => {
    saveTypes()
  },[]);

  return <PokedexDrawer data = {types} drawer = {Drawer}/>
}