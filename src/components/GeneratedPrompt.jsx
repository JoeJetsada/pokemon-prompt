import { useEffect, useState } from 'react'

function GeneratedPrompt({ prompt }) {
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    setCopyStatus('')
  }, [prompt])

  async function handleCopy() {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard access is unavailable in this browser context.')
      }

      await navigator.clipboard.writeText(prompt)
      setCopyStatus('copied')
    } catch (error) {
      console.error('Unable to copy the generated prompt.', error)
      setCopyStatus('error')
    }
  }

  return (
    <section className="generated-prompt" aria-labelledby="generated-prompt-title">
      <div className="generated-prompt-header">
        <h2 id="generated-prompt-title">Your generated prompt</h2>
        <button className="prompt-copy-button" onClick={handleCopy} type="button">
          Copy all
        </button>
      </div>
      <textarea
        aria-label="Generated Pokémon prompt"
        className="generated-prompt-textarea"
        readOnly
        rows={20}
        value={prompt}
      />
      {copyStatus && (
        <p className={`prompt-copy-status ${copyStatus}`} role="status">
          {copyStatus === 'copied'
            ? 'คัดลอก prompt ทั้งหมดแล้ว'
            : 'คัดลอกไม่สำเร็จ กรุณาคัดลอกจากกล่องข้อความด้วยตนเอง'}
        </p>
      )}
      <p className="prompt-copy-note">
        Use this prompt with an AI image generator and upload your own photo as the character reference.
      </p>
    </section>
  )
}

export default GeneratedPrompt
