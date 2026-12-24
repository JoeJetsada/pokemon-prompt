import { useState } from 'react'
import PokemonPicker from './PokemonPicker.jsx'
import PokemonPromptForm from './PokemonPromptForm.jsx'
import GeneratedPrompt from './GeneratedPrompt.jsx'
import PromptHeading from './PromptHeading.jsx'
import SiteHeader from './SiteHeader.jsx'
import { PokeballIcon } from './Icons.jsx'
import { uiText } from '../data/uiText.js'
import { generatePokemonPrompt } from '../utils/generatePokemonPrompt.js'

function PokemonPromptPage() {
  const [locale, setLocale] = useState('en')
  const [gender, setGender] = useState('Male')
  const [favoriteColor, setFavoriteColor] = useState('Red')
  const [timeOfDay, setTimeOfDay] = useState('Morning')
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [generatedCount, setGeneratedCount] = useState(0)
  const [generationError, setGenerationError] = useState('')
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [formKey, setFormKey] = useState(0)
  const text = uiText[locale]

  function handlePredict(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    try {
      const prompt = generatePokemonPrompt({
        nickname: String(formData.get('nickname')),
        fiveDigitNumber: String(formData.get('fiveDigitNumber')),
        petPreference: String(formData.get('petPreference')),
        landscapePreference: String(formData.get('landscapePreference')),
        householdPreference: String(formData.get('householdPreference')),
        gender,
        favoriteColor,
        timeOfDay,
        locale,
      })
      setGeneratedPrompt(prompt)
      setGeneratedCount((count) => count + 1)
      setGenerationError('')
    } catch (error) {
      console.error('Unable to generate the Pokémon prompt.', error)
      setGenerationError(text.generationError)
    }
  }

  function handleManualSubmit({ team, gender: selectedGender, scene, atmosphere, championVariation: selectedChampionVariation }) {
    try {
      const prompt = generatePokemonPrompt({
        gender: selectedGender,
        manualTeam: team,
        scene,
        atmosphere,
        championVariation: selectedChampionVariation,
        locale,
      })
      setGeneratedPrompt(prompt)
      setGeneratedCount((count) => count + 1)
      setGenerationError('')
      setIsPickerOpen(false)
    } catch (error) {
      console.error('Unable to generate the manual Pokémon prompt.', error)
      setGenerationError(text.generationError)
    }
  }

  function handleReset() {
    setGender('Male')
    setFavoriteColor('Red')
    setTimeOfDay('Morning')
    setGeneratedPrompt('')
    setGenerationError('')
    setIsPickerOpen(false)
    setFormKey((key) => key + 1)
  }

  return (
    <div className="app-shell" lang={locale}>
      <SiteHeader locale={locale} onLocaleChange={setLocale} text={text} />

      <main className="page-main">
        <div className="dot-pattern dot-pattern-top" aria-hidden="true" />
        <div className="dot-pattern dot-pattern-bottom" aria-hidden="true" />

        <section className="prompt-section" aria-labelledby="page-title">
          <PromptHeading text={text} />
          <PokemonPromptForm
            favoriteColor={favoriteColor}
            gender={gender}
            onFavoriteColorChange={setFavoriteColor}
            onGenderChange={setGender}
            onSubmit={handlePredict}
            onTimeOfDayChange={setTimeOfDay}
            resetKey={formKey}
            text={text}
            timeOfDay={timeOfDay}
          />
          <div className="manual-choice">
            <span>{text.chooseDirectly}</span>
            <button className="manual-button" onClick={() => setIsPickerOpen(true)} type="button">
              <PokeballIcon className="manual-ball" /> {text.chooseManually}
            </button>
            <button className="manual-reset-button page-reset-button" onClick={handleReset} type="button">
              {text.restart}
            </button>
          </div>
          {generatedCount > 0 && (
            <p className="generated-count" aria-live="polite">
              {text.promptsGenerated} <strong>{generatedCount}</strong>
            </p>
          )}
          {generationError && <p className="generation-error" role="alert">{generationError}</p>}
          {generatedPrompt && <GeneratedPrompt locale={locale} prompt={generatedPrompt} text={text} />}
        </section>

        <footer className="about-footer" id="about">
          {text.footer}
        </footer>
      </main>

      {isPickerOpen && (
        <PokemonPicker
          locale={locale}
          onClose={() => setIsPickerOpen(false)}
          onSubmit={handleManualSubmit}
          text={text}
        />
      )}
    </div>
  )
}

export default PokemonPromptPage
