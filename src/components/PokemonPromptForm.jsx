import { colors } from '../data/pokemon.js'
import { SparkleIcon } from './Icons.jsx'

function PokemonPromptForm({
  favoriteColor,
  gender,
  onFavoriteColorChange,
  onGenderChange,
  onSubmit,
  onTimeOfDayChange,
  resetKey,
  text,
  timeOfDay,
}) {
  return (
    <form className="prompt-card" key={resetKey} onSubmit={onSubmit}>
      <div className="card-decoration card-decoration-top" aria-hidden="true" />
      <div className="card-decoration card-decoration-bottom" aria-hidden="true" />
      <div className="card-heading">
        <h2><SparkleIcon /> {text.formTitle}</h2>
        <p>{text.formDescription}</p>
      </div>

      <div className="name-fields">
        <label className="field-label">
          {text.nickname}
          <input autoComplete="nickname" name="nickname" placeholder={text.enterNickname} required />
        </label>
        <label className="field-label">
          {text.fiveDigitNumber}
          <input
            autoComplete="off"
            inputMode="numeric"
            maxLength={5}
            minLength={5}
            name="fiveDigitNumber"
            pattern="[0-9]{5}"
            placeholder={text.enterFiveDigitNumber}
            required
            type="text"
          />
          <span className="field-hint">{text.fiveDigitNumberHint}</span>
        </label>
      </div>

      <fieldset className="detail-fieldset">
        <legend>{text.detailsAndPreferences}</legend>
        <div className="detail-fields">
          <label className="visually-hidden" htmlFor="pet-preference">{text.petPreference}</label>
          <select id="pet-preference" name="petPreference" defaultValue="" required>
            <option value="" disabled>{text.petPreference}</option>
            <option value="dog">{text.dog}</option>
            <option value="cat">{text.cat}</option>
          </select>
          <label className="visually-hidden" htmlFor="landscape-preference">{text.landscapePreference}</label>
          <select id="landscape-preference" name="landscapePreference" defaultValue="" required>
            <option value="" disabled>{text.landscapePreference}</option>
            <option value="sea">{text.sea}</option>
            <option value="mountain">{text.mountain}</option>
          </select>
          <label className="visually-hidden" htmlFor="living-preference">{text.livingPreference}</label>
          <select id="living-preference" name="householdPreference" defaultValue="" required>
            <option value="" disabled>{text.livingPreference}</option>
            <option value="alone">{text.liveAlone}</option>
            <option value="withOthers">{text.liveWithOthers}</option>
          </select>
        </div>
      </fieldset>

      <div className="preference-fields">
        <fieldset className="choice-fieldset">
          <legend>{text.gender}</legend>
          <div className="choice-row">
            {['Male', 'Female', 'Other'].map((option) => (
              <label className={`choice-chip ${gender === option ? 'is-selected' : ''}`} key={option}>
                <input
                  checked={gender === option}
                  name="gender"
                  onChange={() => onGenderChange(option)}
                  type="radio"
                  value={option}
                />
                {text[option.toLowerCase()]}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="choice-fieldset color-fieldset">
          <legend>{text.favoriteColor}</legend>
          <div className="color-row">
            {colors.map((color) => (
              <label className={`color-choice ${favoriteColor === color.name ? 'is-selected' : ''}`} key={color.name} title={color.name}>
                <input
                  aria-label={color.name}
                  checked={favoriteColor === color.name}
                  name="favoriteColor"
                  onChange={() => onFavoriteColorChange(color.name)}
                  type="radio"
                  value={color.name}
                />
                <span style={{ '--swatch-color': color.value }} />
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <fieldset className="choice-fieldset time-fieldset">
        <legend>{text.timeOfDay}</legend>
        <div className="choice-row">
          {['Morning', 'Afternoon', 'Evening', 'Night'].map((option) => (
            <label className={`choice-chip ${timeOfDay === option ? 'is-selected' : ''}`} key={option}>
              <input
                checked={timeOfDay === option}
                name="timeOfDay"
                onChange={() => onTimeOfDayChange(option)}
                type="radio"
                value={option}
              />
              {text[option.toLowerCase()]}
            </label>
          ))}
        </div>
      </fieldset>

      <button className="predict-button" type="submit">
        <SparkleIcon /> {text.predict}
      </button>

    </form>
  )
}

export default PokemonPromptForm
