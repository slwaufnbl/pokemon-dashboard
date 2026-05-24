export default function PokemonCard({ pokemon }) {
  return (
    <div style={styles.card}>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
        alt={pokemon.name}
        style={styles.image}
      />
      <h3 style={styles.name}>#{pokemon.id} {pokemon.name}</h3>
      <div style={styles.types}>
        {pokemon.types.map((t) => (
          <span key={t.type.name} style={{ ...styles.badge, backgroundColor: typeColors[t.type.name] || '#777' }}>
            {t.type.name}
          </span>
        ))}
      </div>
      <div style={styles.stats}>
        <p>⚡ HP: {pokemon.stats[0].base_stat}</p>
        <p>⚔️ ATK: {pokemon.stats[1].base_stat}</p>
        <p>🛡️ DEF: {pokemon.stats[2].base_stat}</p>
      </div>
    </div>
  );
}

const typeColors = {
  fire: '#F08030', water: '#6890F0', grass: '#78C850',
  electric: '#F8D030', psychic: '#F85888', ice: '#98D8D8',
  dragon: '#7038F8', dark: '#705848', fairy: '#EE99AC',
  normal: '#A8A878', fighting: '#C03028', poison: '#A040A0',
  ground: '#E0C068', flying: '#A890F0', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', steel: '#B8B8D0',
};

const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '1rem',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    transition: 'transform 0.2s',
    cursor: 'pointer',
  },
  image: { width: '120px', height: '120px' },
  name: { textTransform: 'capitalize', margin: '0.5rem 0', color: '#333' },
  types: { display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' },
  badge: { padding: '2px 10px', borderRadius: '12px', color: '#fff', fontSize: '12px', textTransform: 'capitalize' },
  stats: { fontSize: '13px', color: '#555' },
};