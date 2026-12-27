import { useEffect, useState } from 'react'
import { pokemonDatabase } from '../data/pokemon.js'
import { championVariations, lightingOptions, sceneByTimeOfDay } from '../utils/generatePokemonPrompt.js'

const teamPositions = [
  'topLeft',
  'topRight',
  'bottomLeft',
  'bottomRight',
  'shoulder',
  'hovering',
]

function getPokemonImage(pokemon) {
  if (pokemon.imageUrl) return pokemon.imageUrl
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
}

function PokemonPicker({ locale, onClose, onSubmit, text }) {
  const [team, setTeam] = useState(Array(6).fill(null))
  const [activeSlot, setActiveSlot] = useState(0)
  const [search, setSearch] = useState('')
  const [gender, setGender] = useState('')
  const [scene, setScene] = useState('')
  const [atmosphere, setAtmosphere] = useState('')
  const [championVariation, setChampionVariation] = useState('Random')
  const pokemonPageSize = 60
  const [pokemonPageIndex, setPokemonPageIndex] = useState(0)
  const [pokemonFilter, setPokemonFilter] = useState('all')
  const [pokemonType, setPokemonType] = useState('')
  const [isTypeMenuOpen, setIsTypeMenuOpen] = useState(false)
  const pokemonTypes = ['normal','fire','water','electric','grass','ice','fighting','poison','ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy']

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const filteredPokemon = pokemonDatabase.filter((pokemon) => {
    const matchesSearch = pokemon.name.toLowerCase().includes(search.trim().toLowerCase())
    const matchesFilter = pokemonFilter === 'mega'
      ? pokemon.name.startsWith('Mega ')
      : pokemonFilter === 'type'
        ? !pokemon.name.startsWith('Mega ') && pokemon.types?.includes(pokemonType)
        : true
    return matchesSearch && matchesFilter
  })
  const pokemonPageCount = Math.ceil(filteredPokemon.length / pokemonPageSize)
  const visiblePokemon = filteredPokemon.slice(
    pokemonPageIndex * pokemonPageSize,
    (pokemonPageIndex + 1) * pokemonPageSize,
  )
  const isComplete = team.every(Boolean) && gender && scene && atmosphere

  function handlePokemonSelect(pokemon) {
    const nextTeam = [...team]
    nextTeam[activeSlot] = pokemon
    setTeam(nextTeam)

    const nextEmptySlot = nextTeam.findIndex((selection) => !selection)
    if (nextEmptySlot !== -1) setActiveSlot(nextEmptySlot)
  }

  function resetSelections() {
    setTeam(Array(6).fill(null))
    setActiveSlot(0)
    setSearch('')
    setGender('')
    setScene('')
    setAtmosphere('')
    setChampionVariation('Random')
    setPokemonPageIndex(0)
    setPokemonFilter('all')
    setIsTypeMenuOpen(false)
    setPokemonType('')
  }

  function changePokemonPage(nextPageIndex) {
    setPokemonPageIndex(nextPageIndex)

    const pokemonGrid = document.querySelector('.pokemon-grid')
    if (pokemonGrid) pokemonGrid.scrollTop = 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!isComplete) return
    onSubmit({ team, gender, scene, atmosphere, championVariation })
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
                  {team[index] ? (
                    <>
                      <img src={getPokemonImage(team[index])} alt="" />
                      <span>{team[index].name}</span>
                    </>
                  ) : text.selectPokemon}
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
            <label>
              {text.championPose}
              <select value={championVariation} onChange={(event) => setChampionVariation(event.target.value)}>
                <option value="Random">{text.randomPose}</option>
                {championVariations.map((variation) => (
                  <option key={variation.id} value={variation.id}>
                    {locale === 'th' ? variation.styleTh : variation.style}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="pokemon-filter-buttons" aria-label={text.pokemonFilter}>
            <button
              className={`pokemon-filter-button ${pokemonFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => {
                setPokemonFilter('all')
                setPokemonPageIndex(0)
              }}
              type="button"
            >
              {text.allPokemon}
            </button>
            <div className="pokemon-type-menu">
              <button
                aria-expanded={isTypeMenuOpen}
                aria-haspopup="listbox"
                className={`pokemon-type-button ${pokemonFilter === 'type' ? 'is-active' : ''}`}
                onClick={() => setIsTypeMenuOpen((isOpen) => !isOpen)}
                type="button"
              >
                {pokemonFilter === 'type' ? (text[pokemonType] || pokemonType) : text.pokemonTypeFilter}
              </button>
              {isTypeMenuOpen && (
                <div className="pokemon-type-popup" role="listbox" aria-label={text.pokemonTypeFilter}>
                  {pokemonTypes.map((type) => (
                    <button
                      aria-selected={pokemonType === type}
                      className={`pokemon-type-option ${pokemonType === type ? 'is-active' : ''}`}
                      key={type}
                      onClick={() => {
                        setPokemonFilter('type')
                        setPokemonType(type)
                        setPokemonPageIndex(0)
                        setIsTypeMenuOpen(false)
                      }}
                      role="option"
                      type="button"
                    >
                      {text[type] || type}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              className={`pokemon-filter-button ${pokemonFilter === 'mega' ? 'is-active' : ''}`}
              onClick={() => {
                setPokemonFilter('mega')
                setPokemonPageIndex(0)
              }}
              type="button"
            >
              {text.megaPokemon}
            </button>
          </div>
          <p className="active-slot-label">
            {text.slot} {activeSlot + 1}: {text[teamPositions[activeSlot]]}
          </p>
          <div className="pokemon-grid">
            {visiblePokemon.map((pokemon) => (
              <button
                aria-label={`${text.slot} ${activeSlot + 1}: ${pokemon.name}, ${pokemon.size}`}
                className={`pokemon-option ${team.some((selection) => selection?.id === pokemon.id) ? 'is-selected' : ''}`}
                key={pokemon.id}
                onClick={() => handlePokemonSelect(pokemon)}
                style={{ '--pokemon-color': `var(--${pokemon.size}-pokemon-color)` }}
                type="button"
              >
                <span className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</span>
                <img
                  className="pokemon-image"
                  src={getPokemonImage(pokemon)}
                  alt={pokemon.name}
                  loading="lazy"
                />
                <span className="pokemon-name">{pokemon.name}</span>
                <span className="pokemon-type">{pokemon.size}</span>
              </button>
            ))}
            {filteredPokemon.length === 0 && (
              <p className="pokemon-search-empty">{text.noPokemon}</p>
            )}
          </div>
          {pokemonPageCount > 1 && (
            <div className="pokemon-pagination" aria-label={text.pokemonPages}>
              <button
                className="pokemon-page-button"
                disabled={pokemonPageIndex === 0}
                onClick={() => changePokemonPage(pokemonPageIndex - 1)}
                type="button"
              >
                {text.previousPage}
              </button>
              <span className="pokemon-page-status">
                {pokemonPageIndex + 1} / {pokemonPageCount}
              </span>
              <button
                className="pokemon-page-button"
                disabled={pokemonPageIndex >= pokemonPageCount - 1}
                onClick={() => changePokemonPage(pokemonPageIndex + 1)}
                type="button"
              >
                {text.nextPage}
              </button>
            </div>
          )}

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
