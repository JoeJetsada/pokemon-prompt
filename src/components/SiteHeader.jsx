import { PokeballIcon } from './Icons.jsx'

function SiteHeader({ locale, onLocaleChange, text }) {
  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Pokemon Prompt home">
        <PokeballIcon className="brand-ball" />
        <span>Pokemon Prompt</span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#about">{text.about}</a>
        <div className="language-toggle" aria-label={text.language}>
          <button
            aria-pressed={locale === 'th'}
            className={locale === 'th' ? 'is-active' : ''}
            onClick={() => onLocaleChange('th')}
            type="button"
          >
            ไทย
          </button>
          <button
            aria-pressed={locale === 'en'}
            className={locale === 'en' ? 'is-active' : ''}
            onClick={() => onLocaleChange('en')}
            type="button"
          >
            English
          </button>
        </div>
        <button className="profile-button" type="button" aria-label={text.profile}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="7" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2z" />
          </svg>
        </button>
      </nav>
    </header>
  )
}

export default SiteHeader
