import { Head, Link } from '@inertiajs/react';

export function Page({ title, eyebrow, lead, back, wide, children }) {
  return (
    <div className={`shell page ${wide ? '' : 'page-narrow'}`}>
      <Head title={title} />
      {back && <nav className="breadcrumbs"><Link href={back[0]}>{back[1]}</Link></nav>}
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
