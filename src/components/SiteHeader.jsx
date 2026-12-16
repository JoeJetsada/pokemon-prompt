import { PokeballIcon } from './Icons.jsx'

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Pokemon Prompt home">
        <PokeballIcon className="brand-ball" />
        <span>Pokemon Prompt</span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#about">About</a>
        <button className="profile-button" type="button" aria-label="Profile">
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
