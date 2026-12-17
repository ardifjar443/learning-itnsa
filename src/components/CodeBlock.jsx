import { useRef, useState } from 'react'
import { Check, Copy, Terminal } from 'lucide-react'

export default function CodeBlock({ children }) {
  const ref = useRef(null)
  const [copied, setCopied] = useState(false)

  const codeClass = children?.props?.className || ''
  const langMatch = codeClass.match(/language-([\w-]+)/)
  const lang = langMatch ? langMatch[1] : 'terminal'

  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText || '')
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch { /* clipboard tidak tersedia */ }
  }

  return (
    <div className="code-block">
      <div className="code-bar">
        <span className="code-lang">
          <Terminal size={12} aria-hidden="true" />
          {lang}
        </span>
        <button type="button" className="copy-btn" onClick={copy}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Tersalin' : 'Salin'}</span>
        </button>
      </div>
      <pre ref={ref}>{children}</pre>
    </div>
  )
}
