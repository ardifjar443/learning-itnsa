export function StatTile({ icon: Icon, label, value }) {
  return (
    <div className="stat">
      <span className="stat-icon" aria-hidden="true"><Icon size={18} /></span>
      <div>
        <strong>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}
