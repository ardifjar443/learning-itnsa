import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ChevronRight } from 'lucide-react';

// Jejak navigasi: [[alamat, label], ...].
export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Jejak halaman">
      {items.map(([href, label], index) => (
        <span key={href}>
          {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
          <Link href={href}>{label}</Link>
        </span>
      ))}
    </nav>
  );
}

export function Page({ title, eyebrow, lead, back, crumbs, wide, children }) {
  return (
    <div className={`shell page ${wide ? '' : 'page-narrow'}`}>
      <Head title={title} />
      {crumbs && <Breadcrumbs items={crumbs} />}
      {back && (
        <Link className="back-btn" href={back[0]}>
          <ArrowLeft size={16} aria-hidden="true" /> {back[1].replace(/^Kembali ke |^Ke /, '')}
        </Link>
      )}
      <header className="page-header">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </header>
      {children}
    </div>
  );
}

export function Pager({ page }) {
  if (page.last_page <= 1) return null;

  return (
    <nav className="list-pager">
      {page.prev_page_url && <Link className="text-link" href={page.prev_page_url}>Sebelumnya</Link>}
      <span className="muted">Halaman {page.current_page} dari {page.last_page}</span>
      {page.next_page_url && <Link className="text-link" href={page.next_page_url}>Berikutnya</Link>}
    </nav>
  );
}

export function FieldError({ message }) {
  return message ? <span role="alert" className="form-error">{message}</span> : null;
}
