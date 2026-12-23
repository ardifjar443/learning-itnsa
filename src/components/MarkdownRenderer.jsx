import { Children, cloneElement, isValidElement, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import CodeBlock from './CodeBlock'
import LearningCallout from './LearningCallout'
import TopologyDiagram from './TopologyDiagram'
// Bukan dari lib/content: file itu ikut membundel seluruh materi, sedangkan LMS juga memakai perender ini.
import { useStored } from '../lib/useStored'

// Path gambar lokal (mis. images/foo.svg) disesuaikan dengan base path Vite.
const asset = (src, base) => (/^(https?:|data:)/.test(src) ? src : base + src.replace(/^\.?\//, ''))

function extractText(node) {
  if (typeof node === 'string') return node
  if (Array.isArray(node)) return node.map(extractText).join('')
  if (isValidElement(node) && node.props?.children) return extractText(node.props.children)
  return ''
}

function stripTagFromChildren(children, tagLength) {
  const list = Children.toArray(children)
  if (!list.length) return list
  if (typeof list[0] === 'string') {
    const trimmed = list[0].slice(tagLength).replace(/^\s+/, '')
    return [trimmed, ...list.slice(1)].filter(Boolean)
  }
  return list
}

function CalloutOrBlockquote({ children }) {
  const arr = Children.toArray(children)
  const first = arr[0]
  if (isValidElement(first)) {
    const text = extractText(first)
    const match = text.match(/^\[!(NOTE|TIP|WARNING|IMPORTANT)\]\s*/i)
    if (match) {
      const variant = match[1].toLowerCase()
      const cleanedChildren = stripTagFromChildren(first.props.children, match[0].length)
      const cleanedFirst = cleanedChildren.length ? cloneElement(first, {}, cleanedChildren) : null
      return (
        <LearningCallout variant={variant}>
          {cleanedFirst}
          {arr.slice(1)}
        </LearningCallout>
      )
    }
  }
  return <blockquote>{children}</blockquote>
}

function PreOrTopology({ children }) {
  const codeClass = children?.props?.className || ''
  if (/language-(topology|topologi)\b/i.test(codeClass)) {
    const raw = extractText(children.props?.children || '')
    return <TopologyDiagram source={raw} />
  }
  return <CodeBlock>{children}</CodeBlock>
}

export default function MarkdownRenderer({ content, checklistKey, assetBase = import.meta.env.BASE_URL }) {
  const [checkedItems, , toggleCheck] = useStored(checklistKey || 'itnsa-inline-checks-temp', [])

  const components = useMemo(() => ({
    pre: PreOrTopology,
    blockquote: CalloutOrBlockquote,
    img: ({ node, src = '', alt, ...props }) => (
      <figure className="md-figure">
        <img {...props} src={asset(src, assetBase)} alt={alt || ''} loading="lazy" />
        {alt && <figcaption>{alt}</figcaption>}
      </figure>
    ),
    a: ({ node, href, children, ...props }) => (
      <a {...props} href={href} target="_blank" rel="noreferrer">{children}</a>
    ),
    li: ({ node, className, children, ...props }) => {
      if (className?.includes('task-list-item') && checklistKey) {
        const labelText = extractText(children).trim()
        const isChecked = checkedItems.includes(labelText)
        const cleanChildren = Children.toArray(children).filter(
          (child) => !(isValidElement(child) && child.type === 'input'),
        )
        return (
          <li className={`task-list-item ${isChecked ? 'is-checked' : ''}`} {...props}>
            <label className="md-task-label">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggleCheck(labelText)}
              />
              <span>{cleanChildren}</span>
            </label>
          </li>
        )
      }
      return <li className={className} {...props}>{children}</li>
    },
  }), [checklistKey, checkedItems, toggleCheck, assetBase])

  return (
    <div className="markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
