import PokemonList from './components/PokemonList';

function App() {
  return (
    <div>
      <header style={{ backgroundColor: '#e53935', color: 'white', padding: '1.5rem', textAlign: 'center' }}>
        <h1>⚡ Pokemon Dashboard</h1>
        <p>Data dari PokeAPI</p>
      </header>
      <main>
        <PokemonList />
      </main>
    </div>
  );
}

export default App;