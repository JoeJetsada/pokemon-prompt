import { useState } from 'react'
import PokemonPicker from './PokemonPicker.jsx'
import PokemonPromptForm from './PokemonPromptForm.jsx'
import GeneratedPrompt from './GeneratedPrompt.jsx'
import PromptHeading from './PromptHeading.jsx'
import SiteHeader from './SiteHeader.jsx'
import { PokeballIcon } from './Icons.jsx'
import { generatePokemonPrompt } from '../utils/generatePokemonPrompt.js'

function PokemonPromptPage() {
  const [gender, setGender] = useState('Male')
  const [favoriteColor, setFavoriteColor] = useState('Red')
  const [timeOfDay, setTimeOfDay] = useState('Morning')
  const [manualPokemon, setManualPokemon] = useState(null)
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [generationError, setGenerationError] = useState('')
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  function handlePredict(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    try {
      const prompt = generatePokemonPrompt({
        firstName: String(formData.get('firstName')),
        lastName: String(formData.get('lastName')),
        day: Number(formData.get('day')),
        month: Number(formData.get('month')),
        year: String(formData.get('year')),
        gender,
        favoriteColor,
        timeOfDay,
        manualPokemon,
      })
      setGeneratedPrompt(prompt)
      setGenerationError('')
    } catch (error) {
      console.error('Unable to generate the Pokémon prompt.', error)
      setGenerationError('สร้าง prompt ไม่สำเร็จ กรุณาตรวจสอบข้อมูลแล้วลองอีกครั้ง')
    }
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
            timeOfDay={timeOfDay}
          />
          <div className="manual-choice">
            <span>Or prefer to choose directly?</span>
            <button className="manual-button" onClick={() => setIsPickerOpen(true)} type="button">
              <PokeballIcon className="manual-ball" /> Choose Pokemon Manually
            </button>
            {manualPokemon && (
              <span className="manual-selection">Selected: {manualPokemon.name}</span>
            )}
          </div>
          {generationError && <p className="generation-error" role="alert">{generationError}</p>}
          {generatedPrompt && <GeneratedPrompt prompt={generatedPrompt} />}
        </section>

        <footer className="about-footer" id="about">
          Find your perfect Pokemon partner.
        </footer>
      </main>

      {isPickerOpen && (
        <PokemonPicker
          onClose={() => setIsPickerOpen(false)}
          onSelect={setManualPokemon}
        />
      )}
    </div>
  )
}

export default PokemonPromptPage
