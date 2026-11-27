import { ImageResponse } from "next/og";

// Image d'aperçu quand on partage le lien (réseaux sociaux, messageries).
// Générée une seule fois au build : aucun emoji ni police externe, donc
// aucun appel réseau nécessaire.
export const alt = "Chat'bruit — Monsieur N'importequoi, le chatbot qui pense de travers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: "#f6f0e7",
          color: "#30251f",
        }}
      >
        {/* Le visage de l'icône, en grand */}
        <svg width="320" height="320" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="30" fill="#f0d4a9" stroke="#94402a" strokeWidth="3" />
          <path d="M15 22 Q21 15 28 21" fill="none" stroke="#30251f" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M37 24 L49 24" fill="none" stroke="#30251f" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="22" cy="30" r="3.5" fill="#30251f" />
          <circle cx="43" cy="31" r="3.5" fill="#30251f" />
          <path d="M22 46 Q32 41 43 45" fill="none" stroke="#94402a" strokeWidth="3.5" strokeLinecap="round" />
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40, letterSpacing: 6, color: "#94402a", fontWeight: 700 }}>
            CHAT&apos;BRUIT
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 16 }}>
            Monsieur
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#94402a" }}>
            N&apos;importequoi.
          </div>
          <div style={{ fontSize: 32, marginTop: 28, color: "#6f5d4f", maxWidth: 620 }}>
            Le chatbot qui pense de travers. Philosophie non garantie.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
