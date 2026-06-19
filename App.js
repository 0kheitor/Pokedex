import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer,  DefaultTheme } from '@react-navigation/native';

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#1e1e1e',
  },
};

import { createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import  Temporada  from './telas/temporada';
import Tipo from './telas/tipo';
import Pesquisar from './telas/pesquisar';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer theme={MyTheme}>
      <Tab.Navigator initialRouteName="Pesquisar">
         <Tab.Screen name = "Temporada" component = {Temporada}/>
         <Tab.Screen name = "Pesquisar" component = {Pesquisar}/>
         <Tab.Screen name = "Tipos" component = {Tipo}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  body:{
    backgroundColor: '#111111'
  }
});
