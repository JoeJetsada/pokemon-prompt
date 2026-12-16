import { useState } from 'react'

function GeneratedPrompt({ locale, prompt, text }) {
  const [copyState, setCopyState] = useState({ prompt: '', status: '' })
  const copyStatus = copyState.prompt === prompt ? copyState.status : ''

  async function handleCopy() {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard access is unavailable in this browser context.')
      }

      await navigator.clipboard.writeText(prompt)
      setCopyState({ prompt, status: 'copied' })
    } catch (error) {
      console.error('Unable to copy the generated prompt.', error)
      setCopyState({ prompt, status: 'error' })
    }
  }

  return (
    <section className="generated-prompt" aria-labelledby="generated-prompt-title" lang={locale}>
      <div className="generated-prompt-header">
        <h2 id="generated-prompt-title">{text.generatedPrompt}</h2>
        <button className="prompt-copy-button" onClick={handleCopy} type="button">
          {text.copyAll}
        </button>
      </div>
      <textarea
        aria-label={text.promptTextareaLabel}
        className="generated-prompt-textarea"
        readOnly
        rows={20}
        value={prompt}
      />
      {copyStatus && (
        <p className={`prompt-copy-status ${copyStatus}`} role="status">
          {copyStatus === 'copied'
            ? text.copied
            : text.copyFailed}
        </p>
      )}
      <p className="prompt-copy-note">
        {text.promptHelp}
      </p>
    </section>
  )
}

export default GeneratedPrompt
