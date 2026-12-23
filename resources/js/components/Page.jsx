import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ChevronRight, Plus, Search } from 'lucide-react';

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

export function Page({ title, lead, back, crumbs, actions, wide, narrow, children }) {
  return (
    <div className={`page ${wide ? 'page-wide' : ''} ${narrow ? 'page-narrow' : ''}`}>
      <Head title={title} />
      {crumbs && <Breadcrumbs items={crumbs} />}
      {back && (
        <Link className="back-btn" href={back[0]}>
          <ArrowLeft size={16} aria-hidden="true" /> {back[1]}
        </Link>
      )}
      <header className="page-header">
        <div>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {actions && <div className="row-actions">{actions}</div>}
      </header>
      {children}
    </div>
  );
}

export function AddButton({ onClick, children }) {
  return (
    <button type="button" className="btn primary" onClick={onClick}>
      <Plus size={16} aria-hidden="true" /> {children}
    </button>
  );
}

export function SearchBox({ value, onChange, label }) {
  return (
    <label className="search">
      <Search size={16} aria-hidden="true" />
      <input type="search" value={value} placeholder={label} aria-label={label}
        onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export function Empty({ title, children }) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      {children}
    </div>
  );
}

export function Pager({ page }) {
  if (page.last_page <= 1) return null;

  return (
    <nav className="list-pager">
      {page.prev_page_url && <Link className="btn secondary" href={page.prev_page_url}>Sebelumnya</Link>}
      <span className="muted">Halaman {page.current_page} dari {page.last_page}</span>
      {page.next_page_url && <Link className="btn secondary" href={page.next_page_url}>Berikutnya</Link>}
    </nav>
  );
}

export function Field({ label, hint, error, children }) {
  return (
    <label className="field">
      {label}
      {children}
      {hint && <span className="hint">{hint}</span>}
      <FieldError message={error} />
    </label>
  );
}

export function FieldError({ message }) {
  return message ? <span role="alert" className="form-error">{message}</span> : null;
}
