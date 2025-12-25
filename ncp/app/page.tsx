import Header from "@/components/Header";

export default function Page() {
  return (
    <>
      <Header />
      <div className="container">
        <div className="card">
          <h1 className="h1">NCP</h1>
          <div className="spacer" />
          <p className="p">Send crypto by nickname. No addresses. No mistakes.</p>
          <div className="spacer" />
          <div className="row">
            <a className="btn" href="/artem">Open demo profile</a>
            <span className="badge">$1 convenience fee</span>
          </div>
          <div className="spacer" />
          <div className="muted" style={{ fontSize: 13 }}>
            Example: <span className="badge">ncp.to/artem</span>
          </div>
        </div>
      </div>
    </>
  );
}
