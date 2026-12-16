import { PokeballIcon } from './Icons.jsx'

function PromptHeading({ text }) {
  return (
    <div className="page-heading">
      <h1 id="page-title">Pokemon Pr<PokeballIcon className="heading-ball" />mpt</h1>
      <p>{text.step}</p>
    </div>
  )
}

export default PromptHeading
