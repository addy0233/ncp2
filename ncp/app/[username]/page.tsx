import Header from "@/components/Header";
import NetworkBadges from "@/components/NetworkBadges";
import SendModal from "@/components/SendModal";
import { NETWORKS } from "@/lib/networks";

export default async function ProfilePage({ params }: { params: { username: string } }) {
  const username = params.username;

  // Day 1: stub. Day 2+ will load from DB (Supabase).
  const enabled = new Set(["trc20_usdt", "sol", "eth"]);

  return (
    <>
      <Header />
      <div className="container">
        <div className="card">
          <div className="muted" style={{ fontSize: 13 }}>Nickname</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>@{username}</div>

          <div className="spacer" />

          <NetworkBadges items={NETWORKS.map(n => ({ ...n, enabled: enabled.has(n.key) }))} />

          <div className="spacer" />

          <div className="row" style={{ alignItems: "center", justifyContent: "space-between" }}>
            <div className="muted" style={{ fontSize: 14 }}>
              Choose network → confirm in your wallet.
            </div>
            <SendModal username={username} />
          </div>
        </div>
      </div>
    </>
  );
}
