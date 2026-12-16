import React from "react";
import { LOCAL_AGENTS } from "@/lib/agent-runner";
import { CONTROLLER_URL } from "@/lib/controller-client";

export default function StudioPage() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "320px 1fr 340px" }}>
      {/* Left: Local Agent Runner */}
      <aside style={{ borderRight: "1px solid #1e293b", padding: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#10b981", letterSpacing: 1 }}>
          QUBESHORT STUDIO · LOCAL
        </div>
        <h1 style={{ fontSize: 20, margin: "8px 0 16px" }}>Local Agent Runner</h1>
        <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>
          Zero server AI keys. Runs your local authenticated coding agent CLI directly on your machine.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
          {LOCAL_AGENTS.map((ag) => (
            <div
              key={ag.id}
              style={{
                background: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: 10,
                padding: 12,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 14 }}>{ag.label}</div>
              <code style={{ fontSize: 11, color: "#38bdf8", display: "block", marginTop: 6 }}>
                {ag.commandTemplate}
              </code>
            </div>
          ))}
        </div>
      </aside>

      {/* Center: Stage / Remotion Preview */}
      <section
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 32,
        }}
      >
        <div
          style={{
            width: 320,
            height: 568,
            borderRadius: 24,
            border: "2px solid #1e293b",
            background: "radial-gradient(circle at top, #0f172a, #020617)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: 24,
          }}
        >
          <div style={{ fontSize: 12, color: "#facc15", fontWeight: 800 }}>9:16 STAGE PREVIEW</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 8 }}>
            We don&apos;t generate videos. We build them.
          </div>
          <p style={{ fontSize: 13, color: "#94a3b8", marginTop: 10 }}>
            Connects to Remotion + Qubeshort Engine v4 (2D Rig / 3D Three.js / Hybrid).
          </p>
        </div>
      </section>

      {/* Right: Community Brain & Asset Vault */}
      <aside style={{ borderLeft: "1px solid #1e293b", padding: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#facc15", letterSpacing: 1 }}>
          CONTROLLER HUB
        </div>
        <h2 style={{ fontSize: 18, margin: "8px 0 12px" }}>Brain &amp; Asset Vault</h2>
        <div style={{ fontSize: 12, color: "#94a3b8" }}>
          Endpoint: <code style={{ color: "#e2e8f0" }}>{CONTROLLER_URL}</code>
        </div>
        <div
          style={{
            marginTop: 16,
            padding: 14,
            borderRadius: 12,
            background: "#0f172a",
            border: "1px solid #1e293b",
            fontSize: 13,
            color: "#cbd5e1",
            lineHeight: 1.5,
          }}
        >
          Browse community <code>.glb</code> models, 2D rigs, SFX, and self-learning anti-bug memories synced from <code>qubeshort-controller</code>.
        </div>
      </aside>
    </main>
  );
}
