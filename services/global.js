
export default function pokemonClassFactory({ regex }) {
  return class Pokemon {
    id;
    url;
    name;
    regex = regex;

    constructor(obj) {
      this.id = obj.url.match(this.regex)[1];
      this.url = obj.url;
      this.name = obj.name;

      console.log(this);
    }

    async dispatch() {
      const response = await fetch(this.url);
      const data = await response.json();
      return data;
    }
  };
}
