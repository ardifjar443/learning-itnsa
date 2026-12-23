// Dimuat hanya saat diperlukan (lazy): perender Markdown beserta gayanya milik situs statis.
import MarkdownRenderer from '../../../src/components/MarkdownRenderer';
import '../../../src/materials.css';
import '../../css/markdown.css';

export default function MarkdownPreview({ content }) {
  return (
    <div className="markdown-scope">
      <MarkdownRenderer content={content} assetBase="/" />
    </div>
  );
}
