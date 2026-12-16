import { useState } from 'react'
import PokemonPicker from './PokemonPicker.jsx'
import PokemonPromptForm from './PokemonPromptForm.jsx'
import PromptHeading from './PromptHeading.jsx'
import SiteHeader from './SiteHeader.jsx'
import { PokeballIcon } from './Icons.jsx'
import { pokemonChoices } from '../data/pokemon.js'

function PokemonPromptPage() {
  const [gender, setGender] = useState('Male')
  const [favoriteColor, setFavoriteColor] = useState('Red')
  const [timeOfDay, setTimeOfDay] = useState('Morning')
  const [prediction, setPrediction] = useState(null)
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  function handlePredict(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const details = [
      formData.get('firstName'),
      formData.get('lastName'),
      formData.get('day'),
      formData.get('month'),
      formData.get('year'),
      gender,
      favoriteColor,
      timeOfDay,
    ].join('')
    const seed = Array.from(details).reduce((total, character) => total + character.charCodeAt(0), 0)
    setPrediction(pokemonChoices[seed % pokemonChoices.length])
  }

  return (
    <div className="app-shell">
      <SiteHeader />

      <main className="page-main">
        <div className="dot-pattern dot-pattern-top" aria-hidden="true" />
        <div className="dot-pattern dot-pattern-bottom" aria-hidden="true" />

        <section className="prompt-section" aria-labelledby="page-title">
          <PromptHeading />
          <PokemonPromptForm
            favoriteColor={favoriteColor}
            gender={gender}
            onFavoriteColorChange={setFavoriteColor}
            onGenderChange={setGender}
            onSubmit={handlePredict}
            onTimeOfDayChange={setTimeOfDay}
            prediction={prediction}
            timeOfDay={timeOfDay}
          />
          <div className="manual-choice">
            <span>Or prefer to choose directly?</span>
            <button className="manual-button" onClick={() => setIsPickerOpen(true)} type="button">
              <PokeballIcon className="manual-ball" /> Choose Pokemon Manually
            </button>
          </div>
        </section>

        <footer className="about-footer" id="about">
          Find your perfect Pokemon partner.
        </footer>
      </main>

      {isPickerOpen && (
        <PokemonPicker
          onClose={() => setIsPickerOpen(false)}
          onSelect={(pokemon) => setPrediction(pokemon)}
        />
      )}
    </div>
  )
}

export default PokemonPromptPage
