// Dimuat hanya saat diperlukan (lazy): perender Markdown beserta gayanya milik situs statis.
import { useEffect, useRef } from 'react';
import MarkdownRenderer from '../../../src/components/MarkdownRenderer';
import '../../../src/materials.css';
import '../../css/markdown.css';

export default function MarkdownPreview({ content, onHeadings }) {
  const root = useRef(null);

  // Judul bab diberi id untuk daftar "Di halaman ini".
  useEffect(() => {
    if (!onHeadings) return;

    onHeadings([...root.current.querySelectorAll('h2')].map((heading, index) => {
      heading.id = `bab-${index + 1}`;

      return { id: heading.id, text: heading.textContent };
    }));
  }, [content, onHeadings]);

  return (
    <div className="markdown-scope" ref={root}>
      <MarkdownRenderer content={content} assetBase="/" />
    </div>
  );
}
