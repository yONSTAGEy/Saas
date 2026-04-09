"use client";
// =============================================
// components/GenerateComment.tsx
// Salve em: src/components/GenerateComment.tsx
// =============================================

import { useState } from "react";

type Tone = "casual" | "formal" | "tecnico" | "inspiracional";

interface GeneratedItem {
  id: number;
  authorName: string;
  authorHeadline: string;
  postContent: string;
  comment: string;
  tone: Tone;
  status: "pending" | "posted" | "rejected";
}

export default function GenerateComment() {
  const [postContent, setPostContent] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [authorHeadline, setAuthorHeadline] = useState("");
  const [tone, setTone] = useState<Tone>("casual");
  const [loading, setLoading] = useState(false);
  const [queue, setQueue] = useState<GeneratedItem[]>([]);
  const [error, setError] = useState("");

  const toneColors: Record<Tone, string> = {
    casual: "#2563eb",
    formal: "#059669",
    tecnico: "#8b5cf6",
    inspiracional: "#f59e0b",
  };

  async function handleGenerate() {
    if (!postContent.trim()) {
      setError("Cole o conteúdo do post antes de gerar.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/generate-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postContent, authorName, authorHeadline, tone }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || "Erro ao gerar comentário.");
        return;
      }

      setQueue((prev) => [
        {
          id: Date.now(),
          authorName: authorName || "Autor desconhecido",
          authorHeadline: authorHeadline || "",
          postContent,
          comment: data.comment,
          tone,
          status: "pending",
        },
        ...prev,
      ]);

      // Limpa os campos
      setPostContent("");
      setAuthorName("");
      setAuthorHeadline("");
    } catch {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  function approve(id: number) {
    setQueue((prev) => prev.map((i) => (i.id === id ? { ...i, status: "posted" } : i)));
  }

  function reject(id: number) {
    setQueue((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#fff", maxWidth: 720 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap'); * { box-sizing: border-box; } textarea, input { background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; color: #fff; font-family: 'DM Sans', sans-serif; font-size: 14px; padding: 12px 14px; width: 100%; outline: none; resize: vertical; } textarea:focus, input:focus { border-color: #2563eb; } textarea::placeholder, input::placeholder { color: #475569; }`}</style>

      {/* Formulário */}
      <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "28px", marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, marginBottom: 20 }}>
          Gerar comentário com IA
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
          <input
            placeholder="Nome do autor do post"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
          />
          <input
            placeholder="Cargo / Headline do autor"
            value={authorHeadline}
            onChange={(e) => setAuthorHeadline(e.target.value)}
          />
        </div>

        <textarea
          rows={5}
          placeholder="Cole aqui o conteúdo do post do LinkedIn..."
          value={postContent}
          onChange={(e) => setPostContent(e.target.value)}
          style={{ marginBottom: 16 }}
        />

        {/* Tom */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 10 }}>Tom do comentário</div>
          <div style={{ display: "flex", gap: 8 }}>
            {(["casual", "formal", "tecnico", "inspiracional"] as Tone[]).map((t) => (
              <button
                key={t}
                onClick={() => setTone(t)}
                style={{
                  padding: "8px 16px", borderRadius: 999, border: `1px solid ${tone === t ? toneColors[t] : "#1e293b"}`,
                  background: tone === t ? toneColors[t] + "20" : "transparent",
                  color: tone === t ? toneColors[t] : "#64748b",
                  fontSize: 13, fontWeight: tone === t ? 700 : 400,
                  cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{ background: "#2d0a0a", border: "1px solid #7f1d1d", borderRadius: 10, padding: "10px 14px", fontSize: 14, color: "#f87171", marginBottom: 16 }}>
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            width: "100%", padding: "14px", background: loading ? "#1e3a5f" : "#2563eb",
            color: "#fff", border: "none", borderRadius: 12,
            fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "'DM Sans', sans-serif", transition: "background 0.2s",
          }}
        >
          {loading ? "Gerando comentário..." : "Gerar comentário com IA"}
        </button>
      </div>

      {/* Fila */}
      {queue.length > 0 && (
        <div>
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {queue.filter((i) => i.status === "pending").length} pendente(s) na fila
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {queue.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#0f172a",
                  border: `1px solid ${item.status === "posted" ? "#14532d" : "#1e293b"}`,
                  borderRadius: 16, padding: "22px",
                  opacity: item.status === "posted" ? 0.6 : 1,
                  transition: "opacity 0.3s",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, alignItems: "center" }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>{item.authorName}</span>
                    {item.authorHeadline && (
                      <span style={{ color: "#64748b", fontSize: 13, marginLeft: 8 }}>{item.authorHeadline}</span>
                    )}
                  </div>
                  <span style={{
                    fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 999,
                    background: toneColors[item.tone] + "20", color: toneColors[item.tone],
                  }}>
                    {item.tone}
                  </span>
                </div>

                <div style={{ background: "#0a0a0f", borderRadius: 10, padding: "12px 14px", marginBottom: 12, fontSize: 13, color: "#64748b", borderLeft: "3px solid #1e293b" }}>
                  <div style={{ fontSize: 11, color: "#475569", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Post original</div>
                  {item.postContent.length > 200 ? item.postContent.slice(0, 200) + "..." : item.postContent}
                </div>

                <div style={{ background: "#0f2240", borderRadius: 10, padding: "14px 16px", marginBottom: 18, fontSize: 14, color: "#93c5fd", lineHeight: 1.7, borderLeft: "3px solid #2563eb" }}>
                  <div style={{ fontSize: 11, color: "#3b82f6", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Comentário gerado</div>
                  {item.comment}
                </div>

                {item.status === "pending" ? (
                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      onClick={() => approve(item.id)}
                      style={{ flex: 1, padding: "10px", background: "#052e16", color: "#22c55e", border: "1px solid #14532d", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Aprovar e postar
                    </button>
                    <button
                      onClick={() => reject(item.id)}
                      style={{ padding: "10px 20px", background: "transparent", color: "#64748b", border: "1px solid #1e293b", borderRadius: 10, cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Rejeitar
                    </button>
                  </div>
                ) : (
                  <div style={{ color: "#22c55e", fontSize: 14, fontWeight: 600 }}>✓ Aprovado para postagem</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}