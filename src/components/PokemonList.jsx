import { useState, useEffect } from 'react';
import axios from 'axios';
import PokemonCard from './PokemonCard';

const TYPES = ['all', 'fire', 'water', 'grass', 'electric', 'psychic', 'ice', 'dragon', 'normal', 'fighting', 'poison', 'flying', 'bug', 'rock', 'ghost'];

export default function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchPokemons();
  }, []);

  const fetchPokemons = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=50');
      const details = await Promise.all(
        res.data.results.map((p) => axios.get(p.url))
      );
      setPokemons(details.map((d) => d.data));
    } catch (err) {
      setError('Gagal mengambil data Pokemon!');
    } finally {
      setLoading(false);
    }
  };

  const filtered = pokemons.filter((p) => {
    const matchSearch = p.name.includes(search.toLowerCase());
    const matchType = filter === 'all' || p.types.some((t) => t.type.name === filter);
    return matchSearch && matchType;
  });

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem', fontSize: '1.5rem' }}>⏳ Memuat data Pokemon...</div>;
  if (error) return <div style={{ textAlign: 'center', color: 'red', padding: '2rem' }}>{error} <button onClick={fetchPokemons}>Coba Lagi</button></div>;

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
      <input
        type="text"
        placeholder="🔍 Cari Pokemon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', boxSizing: 'border-box' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{ padding: '6px 14px', borderRadius: '20px', border: 'none', cursor: 'pointer', backgroundColor: filter === type ? '#e53935' : '#eee', color: filter === type ? '#fff' : '#333', textTransform: 'capitalize', fontWeight: filter === type ? 'bold' : 'normal' }}
          >
            {type}
          </button>
        ))}
      </div>
      <p style={{ marginBottom: '1rem', color: '#666' }}>Menampilkan {filtered.length} Pokemon</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
        {filtered.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </div>
  );
}