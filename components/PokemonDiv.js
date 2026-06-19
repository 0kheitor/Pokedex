import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

export default function Pokemon({ pokemon}) {
  let url;
  let id = pokemon.id;
  let name = pokemon.name;
  url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png` ;
return (
<Pressable
  style={({ hovered }) => [
    styles.container,
    hovered && styles.hoverContainer,
  ]}
>
  <Text style={styles.text}>
    {id} - {name}
  </Text>

  <Image
    source={{ uri: url }}
    style={styles.avatar}
  />
</Pressable>
);
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 10,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },

  hoverContainer: {
    transform: [{ scale: 1.05 }], // aumento menor
    boxShadow: '0 0 8px rgba(255,255,255,0.6)', // brilho menor
  },

  avatar: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },

  text: {
    color: 'white',
  },
});