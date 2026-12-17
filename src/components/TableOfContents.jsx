export default function TableOfContents({ headings = [] }) {
  if (!headings.length) {
    return <aside className="toc" aria-hidden="true" />
  }

  return (
    <aside className="toc" aria-label="Daftar isi halaman">
      <div className="toc-sticky">
        <p className="toc-title">Di halaman ini</p>
        <ul>
          {headings.map((h) => (
            <li key={h.key} className={h.level === 'h3' ? 'toc-sub' : ''}>
              <button
                type="button"
                onClick={() => h.el.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              >
                {h.text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
