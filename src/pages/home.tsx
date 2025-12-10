import { useState, useEffect } from "react";

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      dream_world: {
        front_default: string;
      }
    }
  };
}

const Home = () => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon/mewtwo")
      .then(res => res.json())
      .then(data => setPokemon(data));
  }, []);

  return (
    <div>
      <h1>Consumindo dados de uma API</h1>
      {pokemon && (
        <li key={pokemon.id}>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        </li>
      )}
    </div>
  );
};

export default Home;
