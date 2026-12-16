import { useState } from 'react'
import { pokemonDatabase } from '../data/pokemon.js'

function PokemonPicker({ onClose, onSelect }) {
  const [search, setSearch] = useState('')
  const filteredPokemon = pokemonDatabase.filter((pokemon) => (
    pokemon.name.toLowerCase().includes(search.trim().toLowerCase())
  ))

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        aria-labelledby="picker-title"
        aria-modal="true"
        className="pokemon-picker"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="Close Pokemon picker"
          className="picker-close"
          onClick={onClose}
          type="button"
        >
          ×
        </button>
        <h2 id="picker-title">Choose your Pokemon</h2>
        <p>Pick a Pokémon to use as your sixth team member.</p>
        <label className="visually-hidden" htmlFor="pokemon-search">Search Pokémon</label>
        <input
          autoComplete="off"
          className="picker-search"
          id="pokemon-search"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name"
          type="search"
          value={search}
        />
        <div className="pokemon-grid">
          {filteredPokemon.map((pokemon) => (
            <button
              aria-label={`Choose ${pokemon.name}, ${pokemon.size}`}
              className="pokemon-option"
              key={pokemon.id}
              onClick={() => {
                onSelect(pokemon)
                onClose()
              }}
              style={{ '--pokemon-color': `var(--${pokemon.size}-pokemon-color)` }}
              type="button"
            >
              <span className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</span>
              <span className="pokemon-name">{pokemon.name}</span>
              <span className="pokemon-type">{pokemon.size}</span>
            </button>
          ))}
          {filteredPokemon.length === 0 && (
            <p className="pokemon-search-empty">No Pokémon match that search.</p>
          )}
        </div>
      </section>
    </div>
  )
}

export default PokemonPicker
