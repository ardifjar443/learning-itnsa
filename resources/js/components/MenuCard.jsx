import { Link } from '@inertiajs/react';

export function MenuCard({ href, title, text }) {
  return (
    <div className="card module-card">
      <h3>{title}</h3>
      <p className="muted">{text}</p>
      <div className="module-card-foot"><Link className="text-link" href={href}>Buka &rarr;</Link></div>
    </div>
  );
}
