export default function Header() {
  return (
    <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div className="badge">NCP</div>
        <div className="muted" style={{ fontSize: 14 }}>Nickname Crypto Pay</div>
      </div>
      <div className="muted" style={{ fontSize: 14 }}>$1 convenience fee</div>
    </div>
  );
}
