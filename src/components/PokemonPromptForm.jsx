import { colors } from '../data/pokemon.js'
import { SparkleIcon } from './Icons.jsx'

function PokemonPromptForm({
  favoriteColor,
  gender,
  onFavoriteColorChange,
  onGenderChange,
  onSubmit,
  onTimeOfDayChange,
  prediction,
  timeOfDay,
}) {
  return (
    <form className="prompt-card" onSubmit={onSubmit}>
      <div className="card-decoration card-decoration-top" aria-hidden="true" />
      <div className="card-decoration card-decoration-bottom" aria-hidden="true" />
      <div className="card-heading">
        <h2><SparkleIcon /> Predict Your Pokemon</h2>
        <p>Enter your details to reveal your destined Pokemon partner</p>
      </div>

      <div className="name-fields">
        <label className="field-label">
          First Name
          <input autoComplete="given-name" name="firstName" placeholder="Enter first name" required />
        </label>
        <label className="field-label">
          Last Name
          <input autoComplete="family-name" name="lastName" placeholder="Enter last name" required />
        </label>
      </div>

      <fieldset className="birth-fieldset">
        <legend>Birth Date</legend>
        <div className="birth-fields">
          <label className="visually-hidden" htmlFor="birth-day">Day</label>
          <select id="birth-day" name="day" defaultValue="" required>
            <option value="" disabled>Day</option>
            {Array.from({ length: 31 }, (_, index) => (
              <option key={index + 1} value={index + 1}>{index + 1}</option>
            ))}
          </select>
          <label className="visually-hidden" htmlFor="birth-month">Month</label>
          <select id="birth-month" name="month" defaultValue="" required>
            <option value="" disabled>Month</option>
            {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month) => (
              <option key={month} value={month}>{month}</option>
            ))}
          </select>
          <label className="visually-hidden" htmlFor="birth-year">Year</label>
          <select id="birth-year" name="year" defaultValue="" required>
            <option value="" disabled>Year</option>
            {Array.from({ length: 110 }, (_, index) => new Date().getFullYear() - index).map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </fieldset>

      <div className="preference-fields">
        <fieldset className="choice-fieldset">
          <legend>Gender</legend>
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
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="choice-fieldset color-fieldset">
          <legend>Favorite Color</legend>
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
        <legend>Preferred Time of Day</legend>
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
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <button className="predict-button" type="submit">
        <SparkleIcon /> Predict Pokemon
      </button>

      {prediction && (
        <div className="prediction-result" role="status">
          <span className="result-emoji" aria-hidden="true">{prediction.emoji}</span>
          <span>Your Pokemon partner is <strong>{prediction.name}</strong>!</span>
        </div>
      )}
    </form>
  )
}

export default PokemonPromptForm
