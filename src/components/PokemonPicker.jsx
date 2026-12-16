import { pokemonChoices } from '../data/pokemon.js'

function PokemonPicker({ onClose, onSelect }) {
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
        <p>Pick the partner that feels right for you.</p>
        <div className="pokemon-grid">
          {pokemonChoices.map((pokemon) => (
            <button
              className="pokemon-option"
              key={pokemon.name}
              onClick={() => {
                onSelect(pokemon)
                onClose()
              }}
              style={{ '--pokemon-color': pokemon.color }}
              type="button"
            >
              <span className="pokemon-emoji" aria-hidden="true">{pokemon.emoji}</span>
              <span className="pokemon-name">{pokemon.name}</span>
              <span className="pokemon-type">{pokemon.type}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

export default PokemonPicker
