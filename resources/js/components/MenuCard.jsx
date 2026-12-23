import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

// Seluruh kartu bisa diklik.
export function MenuCard({ href, title, text, icon: Icon }) {
  return (
    <Link className="card menu-card" href={href}>
      {Icon && <span className="stat-icon" aria-hidden="true"><Icon size={18} /></span>}
      <span className="menu-card-text">
        <strong>{title}</strong>
        <small>{text}</small>
      </span>
      <ArrowRight size={18} className="menu-card-arrow" aria-hidden="true" />
    </Link>
  );
}
