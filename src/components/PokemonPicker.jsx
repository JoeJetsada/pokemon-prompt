import { useState } from 'react'
import { pokemonDatabase } from '../data/pokemon.js'
import { lightingOptions, sceneByTimeOfDay } from '../utils/generatePokemonPrompt.js'

const teamPositions = [
  'topLeft',
  'topRight',
  'bottomLeft',
  'bottomRight',
  'shoulder',
  'hovering',
]

function PokemonPicker({ locale, onClose, onSubmit, text }) {
  const [team, setTeam] = useState(Array(6).fill(null))
  const [activeSlot, setActiveSlot] = useState(0)
  const [search, setSearch] = useState('')
  const [gender, setGender] = useState('')
  const [scene, setScene] = useState('')
  const [atmosphere, setAtmosphere] = useState('')

  const filteredPokemon = pokemonDatabase.filter((pokemon) => (
    pokemon.name.toLowerCase().includes(search.trim().toLowerCase())
  ))
  const isComplete = team.every(Boolean) && gender && scene && atmosphere

  function handlePokemonSelect(pokemon) {
    setTeam((currentTeam) => {
      const nextTeam = [...currentTeam]
      nextTeam[activeSlot] = pokemon
      return nextTeam
    })

    const nextEmptySlot = team.findIndex((selection, index) => index !== activeSlot && !selection)
    if (nextEmptySlot !== -1) setActiveSlot(nextEmptySlot)
  }

  function resetSelections() {
    setTeam(Array(6).fill(null))
    setActiveSlot(0)
    setSearch('')
    setGender('')
    setScene('')
    setAtmosphere('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!isComplete) return
    onSubmit({ team, gender, scene, atmosphere })
  }

  const localizedSceneNames = {
    Morning: text.championHall,
    Afternoon: text.desertTemple,
    Evening: text.stadiumRoof,
    Night: text.mountainPeak,
  }
  const localizedAtmosphereNames = {
    Red: text.redAtmosphere,
    Blue: text.blueAtmosphere,
    Green: text.greenAtmosphere,
    Yellow: text.yellowAtmosphere,
    Black: text.blackAtmosphere,
    Purple: text.purpleAtmosphere,
  }
  const localizedGenderNames = {
    Male: text.male,
    Female: text.female,
    Other: text.other,
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        aria-labelledby="picker-title"
        aria-modal="true"
        className="pokemon-picker manual-team-builder"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label={locale === 'th' ? 'ปิดหน้าต่าง' : 'Close'}
          className="picker-close"
          onClick={onClose}
          type="button"
        >
          ×
        </button>
        <h2 id="picker-title">{text.chooseTeam}</h2>
        <p>{text.pickerHelp}</p>

        <form className="manual-team-form" onSubmit={handleSubmit}>
          <div className="team-slots" aria-label={text.chooseTeam}>
            {teamPositions.map((position, index) => (
              <button
                aria-pressed={activeSlot === index}
                className={`team-slot ${activeSlot === index ? 'is-active' : ''} ${team[index] ? 'has-pokemon' : ''}`}
                key={position}
                onClick={() => setActiveSlot(index)}
                type="button"
              >
                <span className="team-slot-number">{index + 1}</span>
                <span className="team-slot-position">{text[position]}</span>
                <span className="team-slot-pokemon">
                  {team[index] ? team[index].name : text.selectPokemon}
                </span>
              </button>
            ))}
          </div>

          <div className="manual-select-fields">
            <label>
              {text.gender}
              <select value={gender} onChange={(event) => setGender(event.target.value)} required>
                <option value="" disabled>{text.gender}</option>
                {['Male', 'Female', 'Other'].map((option) => (
                  <option key={option} value={option}>{localizedGenderNames[option]}</option>
                ))}
              </select>
            </label>
            <label>
              {text.scene}
              <select value={scene} onChange={(event) => setScene(event.target.value)} required>
                <option value="" disabled>{text.scene}</option>
                {Object.keys(sceneByTimeOfDay).map((option) => (
                  <option key={option} value={option}>{localizedSceneNames[option]}</option>
                ))}
              </select>
            </label>
            <label>
              {text.atmosphere}
              <select value={atmosphere} onChange={(event) => setAtmosphere(event.target.value)} required>
                <option value="" disabled>{text.atmosphere}</option>
                {lightingOptions.map((option) => (
                  <option key={option} value={option}>{localizedAtmosphereNames[option]}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="visually-hidden" htmlFor="pokemon-search">{text.searchPokemon}</label>
          <input
            autoComplete="off"
            className="picker-search"
            id="pokemon-search"
            onChange={(event) => setSearch(event.target.value)}
            placeholder={text.searchPokemon}
            type="search"
            value={search}
          />
          <p className="active-slot-label">
            {text.slot} {activeSlot + 1}: {text[teamPositions[activeSlot]]}
          </p>
          <div className="pokemon-grid">
            {filteredPokemon.map((pokemon) => (
              <button
                aria-label={`${text.slot} ${activeSlot + 1}: ${pokemon.name}, ${pokemon.size}`}
                className="pokemon-option"
                key={pokemon.id}
                onClick={() => handlePokemonSelect(pokemon)}
                style={{ '--pokemon-color': `var(--${pokemon.size}-pokemon-color)` }}
                type="button"
              >
                <span className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</span>
                <span className="pokemon-name">{pokemon.name}</span>
                <span className="pokemon-type">{pokemon.size}</span>
              </button>
            ))}
            {filteredPokemon.length === 0 && (
              <p className="pokemon-search-empty">{text.noPokemon}</p>
            )}
          </div>

          <div className="manual-builder-actions">
            <button className="manual-reset-button" onClick={resetSelections} type="button">
              {text.resetSelection}
            </button>
            <button className="predict-button" disabled={!isComplete} type="submit">
              {text.submitManual}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default PokemonPicker
