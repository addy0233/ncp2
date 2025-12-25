type Network = { key: string; label: string; enabled: boolean };

export default function NetworkBadges({ items }: { items: Network[] }) {
  return (
    <div className="row">
      {items.map((n) => (
        <span key={n.key} className="badge" style={{ opacity: n.enabled ? 1 : 0.35 }}>
          {n.label}
        </span>
      ))}
    </div>
  );
}
