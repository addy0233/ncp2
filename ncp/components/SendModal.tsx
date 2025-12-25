"use client";

import { useMemo, useState } from "react";

type NetworkKey = "trc20_usdt" | "sol" | "eth";

export default function SendModal({ username }: { username: string }) {
  const [open, setOpen] = useState(false);
  const [network, setNetwork] = useState<NetworkKey>("trc20_usdt");
  const [amount, setAmount] = useState("50");

  const feeText = useMemo(() => "$1 convenience fee", []);
  const trcNeedsEnable = useMemo(() => network === "trc20_usdt", [network]); // Day1 stub

  return (
    <>
      <button className="btn" onClick={() => setOpen(true)}>Send</button>

      {open && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)",
          display: "flex", alignItems: "center", justifyContent: "center", padding: 18, zIndex: 50
        }}>
          <div className="card" style={{ width: "min(520px, 100%)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div className="muted" style={{ fontSize: 13 }}>Send to</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>@{username}</div>
              </div>
              <button className="btn" onClick={() => setOpen(false)}>Close</button>
            </div>

            <div className="spacer" />

            <div className="muted" style={{ fontSize: 13, marginBottom: 8 }}>Network</div>
            <div className="row">
              <button className="btn" onClick={() => setNetwork("trc20_usdt")} style={{ opacity: network==="trc20_usdt" ? 1 : 0.55 }}>USDT TRC20</button>
              <button className="btn" onClick={() => setNetwork("sol")} style={{ opacity: network==="sol" ? 1 : 0.55 }}>SOL</button>
              <button className="btn" onClick={() => setNetwork("eth")} style={{ opacity: network==="eth" ? 1 : 0.55 }}>ETH</button>
            </div>

            <div className="spacer" />

            <div className="muted" style={{ fontSize: 13, marginBottom: 8 }}>Amount</div>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              style={{
                width: "100%", padding: 12, borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.14)",
                background: "rgba(255,255,255,0.06)", color: "#fff", fontSize: 16
              }}
            />

            <div className="spacer" />

            <div className="muted" style={{ fontSize: 13 }}>{feeText}</div>

            <div className="spacer" />

            {trcNeedsEnable && (
              <div className="card" style={{ padding: 12, marginBottom: 12 }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>One-time setup required</div>
                <div className="muted" style={{ fontSize: 14, marginBottom: 10 }}>
                  Enable USDT once to allow instant sends. You can revoke anytime.
                </div>
                <button className="btn" onClick={() => alert("Day1 stub: later we will call TRON approve")}>
                  Enable USDT (one time)
                </button>
              </div>
            )}

            <button
              className="btn"
              style={{ width: "100%", background: "rgba(255,255,255,0.14)" }}
              onClick={() => alert(`Day1 stub: later send ${amount} on ${network} to @${username}`)}
            >
              Confirm & Send
            </button>

            <div className="spacer" />
            <div className="muted" style={{ fontSize: 12 }}>
              NCP never holds your funds.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
