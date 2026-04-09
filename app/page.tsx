"use client";
import { useState } from "react";

import GenerateComment from "@/components/GenerateComment";

// e coloca no JSX:
<GenerateComment />

// =============================================
// LINKEDIN SAAS — COLE ESSE ARQUIVO NO v0.dev
// Depois conecte as variáveis do Supabase
// =============================================

type Page = "landing" | "login" | "dashboard" | "queue" | "targets" | "settings" | "pricing";

export default function App() {
  const [page, setPage] = useState<Page>("landing");
  const [loggedIn, setLoggedIn] = useState(false);

  const go = (p: Page) => setPage(p);

  if (!loggedIn && page !== "landing" && page !== "pricing") {
    return <Login onLogin={() => { setLoggedIn(true); go("dashboard"); }} onBack={() => go("landing")} />;
  }

  switch (page) {
    case "landing": return <Landing onLogin={() => go("login")} onPricing={() => go("pricing")} />;
    case "login": return <Login onLogin={() => { setLoggedIn(true); go("dashboard"); }} onBack={() => go("landing")} />;
    case "pricing": return <Pricing onBack={() => go("landing")} onStart={() => go("login")} />;
    case "dashboard": return <Layout page={page} go={go}><Dashboard /></Layout>;
    case "queue": return <Layout page={page} go={go}><Queue /></Layout>;
    case "targets": return <Layout page={page} go={go}><Targets /></Layout>;
    case "settings": return <Layout page={page} go={go}><Settings /></Layout>;
    default: return <Landing onLogin={() => go("login")} onPricing={() => go("pricing")} />;
  }
}

// =============================================
// LANDING PAGE
// =============================================
function Landing({ onLogin, onPricing }: { onLogin: () => void; onPricing: () => void }) {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .btn-primary { background: #2563eb; color: #fff; border: none; border-radius: 10px; padding: 14px 28px; font-size: 15px; font-weight: 700; cursor: pointer; transition: background 0.2s; font-family: 'DM Sans', sans-serif; }
        .btn-primary:hover { background: #1d4ed8; }
        .btn-ghost { background: transparent; color: #94a3b8; border: 1px solid #1e293b; border-radius: 10px; padding: 12px 22px; font-size: 14px; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
        .btn-ghost:hover { border-color: #334155; color: #fff; }
        .feature-card { background: #0f172a; border: 1px solid #1e293b; border-radius: 16px; padding: 28px; }
        .stat { font-family: 'Syne', sans-serif; font-size: 42px; font-weight: 800; color: #2563eb; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .float { animation: float 4s ease-in-out infinite; }
      `}</style>

      {/* Nav */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 48px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: "#fff" }}>
          <span style={{ color: "#2563eb" }}>Link</span>AI
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-ghost" onClick={onPricing}>Precos</button>
          <button className="btn-primary" onClick={onLogin}>Entrar</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "96px 24px 80px", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: "#0f172a", border: "1px solid #1e293b", borderRadius: 999, padding: "6px 18px", fontSize: 13, color: "#2563eb", marginBottom: 32, fontWeight: 500 }}>
          Automacao inteligente para o LinkedIn brasileiro
        </div>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(42px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.05, marginBottom: 24 }}>
          Cresca no LinkedIn<br />
          <span style={{ color: "#2563eb" }}>no piloto automatico</span>
        </h1>
        <p style={{ fontSize: 18, color: "#94a3b8", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 40px" }}>
          IA que comenta nas publicacoes certas, no tom certo, em portugues. Voce aparece todo dia sem abrir o app.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" style={{ fontSize: 16, padding: "16px 36px" }} onClick={onLogin}>
            Comecar gratis por 7 dias
          </button>
          <button className="btn-ghost" style={{ fontSize: 15 }} onClick={onPricing}>
            {"Ver planos ->"}
          </button>
        </div>
        <p style={{ fontSize: 13, color: "#475569", marginTop: 16 }}>Sem cartao de credito. Cancela quando quiser.</p>
      </div>

      {/* Stats */}
      <div style={{ maxWidth: 800, margin: "0 auto 96px", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
        {[
          { val: "7x", label: "mais visitas ao perfil" },
          { val: "10h", label: "economizadas por semana" },
          { val: "R$128k", label: "MRR validado no mercado" },
        ].map((s) => (
          <div key={s.val} style={{ textAlign: "center", padding: "32px 16px", background: "#0f172a", border: "1px solid #1e293b" }}>
            <div className="stat">{s.val}</div>
            <div style={{ fontSize: 14, color: "#64748b", marginTop: 6 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div style={{ maxWidth: 1000, margin: "0 auto 96px", padding: "0 24px" }}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 48 }}>
          Tudo que voce precisa
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {[
            { icon: "AI", title: "IA 100% em PT-BR", desc: "Comentarios com tom, girias e contexto do LinkedIn brasileiro. Nao parece robo." },
            { icon: "TG", title: "Segmentacao por nicho", desc: "Escolha quem voce quer aparecer: coaches, fundadores, advogados, medicos." },
            { icon: "FL", title: "Fila de aprovacao", desc: "Revise cada comentario antes de postar ou coloque no automatico total." },
            { icon: "AN", title: "Analytics de crescimento", desc: "Veja visitas ao perfil, novas conexoes e engajamento em tempo real." },
            { icon: "SC", title: "100% seguro", desc: "Proxies residenciais dedicados. Seu perfil nunca e sinalizado." },
            { icon: "AG", title: "Plano agencia", desc: "Gerencie ate 10 perfis de clientes em um unico painel." },
          ].map((f) => (
            <div key={f.title} className="feature-card">
              <div style={{ fontSize: 14, marginBottom: 12, color: "#2563eb", fontWeight: 700 }}>{f.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA final */}
      <div style={{ background: "#0f172a", borderTop: "1px solid #1e293b", padding: "80px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 40, fontWeight: 800, marginBottom: 16 }}>
          Pronto para crescer?
        </h2>
        <p style={{ color: "#94a3b8", fontSize: 16, marginBottom: 32 }}>Junte-se a profissionais que ja automatizaram sua presenca no LinkedIn.</p>
        <button className="btn-primary" style={{ fontSize: 16, padding: "16px 40px" }} onClick={onLogin}>
          Criar minha conta gratis
        </button>
      </div>

      <footer style={{ textAlign: "center", padding: "24px", color: "#334155", fontSize: 13, borderTop: "1px solid #1e293b" }}>
        © 2026 LinkAI - Feito no Brasil
      </footer>
    </div>
  );
}

// =============================================
// LOGIN / SIGNUP
// =============================================
function Login({ onLogin, onBack }: { onLogin: () => void; onBack: () => void }) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap'); * { box-sizing:border-box; } input { width:100%; padding: 12px 14px; background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; color: #fff; font-size: 14px; outline: none; font-family: 'DM Sans', sans-serif; } input:focus { border-color: #2563eb; } input::placeholder { color: #475569; }`}</style>
      <div style={{ width: "100%", maxWidth: 420, padding: "0 24px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#64748b", fontSize: 14, cursor: "pointer", marginBottom: 32 }}>{"<-"} Voltar</button>
        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 20, padding: "40px 36px" }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 4 }}>
            <span style={{ color: "#2563eb" }}>Link</span>AI
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 8, marginTop: 20 }}>
            {isSignup ? "Criar conta" : "Bem-vindo de volta"}
          </h2>
          <p style={{ color: "#64748b", fontSize: 14, marginBottom: 28 }}>
            {isSignup ? "7 dias gratis, sem cartao." : "Entre na sua conta."}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {isSignup && (
              <input placeholder="Seu nome completo" value={name} onChange={e => setName(e.target.value)} />
            )}
            <input type="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          <button
            onClick={onLogin}
            style={{ width: "100%", marginTop: 20, background: "#2563eb", color: "#fff", border: "none", borderRadius: 10, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}
          >
            {isSignup ? "Criar conta gratis" : "Entrar"}
          </button>

          <div style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "#64748b" }}>
            {isSignup ? "Ja tem conta? " : "Nao tem conta? "}
            <button onClick={() => setIsSignup(!isSignup)} style={{ background: "none", border: "none", color: "#2563eb", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>
              {isSignup ? "Entrar" : "Criar gratis"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================
// LAYOUT (sidebar + header)
// =============================================
function Layout({ children, page, go }: { children: React.ReactNode; page: Page; go: (p: Page) => void }) {
  const nav = [
    { id: "dashboard", label: "Dashboard", icon: "D" },
    { id: "queue", label: "Fila de comentarios", icon: "Q" },
    { id: "targets", label: "Contas alvo", icon: "T" },
    { id: "settings", label: "Configuracoes", icon: "S" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0a0a0f", fontFamily: "'DM Sans', sans-serif", color: "#fff" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap'); * { box-sizing: border-box; }`}</style>

      {/* Sidebar */}
      <aside style={{ width: 220, background: "#0f172a", borderRight: "1px solid #1e293b", padding: "24px 16px", display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, padding: "8px 12px", marginBottom: 16 }}>
          <span style={{ color: "#2563eb" }}>Link</span>AI
        </div>
        {nav.map(n => (
          <button
            key={n.id}
            onClick={() => go(n.id as Page)}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer",
              background: page === n.id ? "#1e293b" : "transparent",
              color: page === n.id ? "#fff" : "#64748b",
              fontSize: 14, fontWeight: page === n.id ? 600 : 400,
              textAlign: "left", fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.15s",
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 700, width: 20, textAlign: "center" }}>{n.icon}</span> {n.label}
          </button>
        ))}
        <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid #1e293b" }}>
          <div style={{ padding: "10px 12px", background: "#172032", borderRadius: 10, fontSize: 13 }}>
            <div style={{ color: "#64748b", marginBottom: 4 }}>Plano atual</div>
            <div style={{ color: "#2563eb", fontWeight: 700 }}>Pro - R$ 197/mes</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: "auto", padding: "32px 40px" }}>
        {children}
      </main>
    </div>
  );
}

// =============================================
// DASHBOARD
// =============================================
function Dashboard() {
  const metrics = [
    { label: "Comentarios postados", value: "47", sub: "+12 hoje", up: true },
    { label: "Visitas ao perfil", value: "312", sub: "+68 esta semana", up: true },
    { label: "Novas conexoes", value: "23", sub: "+5 esta semana", up: true },
    { label: "Fila pendente", value: "8", sub: "aguardando aprovacao", up: null },
  ];

  const recent = [
    { name: "Ana Beatriz Costa", headline: "CMO | Growth Marketing", comment: "Excelente perspectiva sobre growth organico, Ana! A parte sobre retencao de usuarios realmente ressoa com o que tenho visto no mercado B2B.", time: "ha 2h", status: "posted" },
    { name: "Rafael Mendes", headline: "Fundador @ TechBR", comment: "Concordo totalmente, Rafael. A combinacao de distribuicao + produto e o que separa os SaaS que escalam dos que ficam estagnados.", time: "ha 4h", status: "posted" },
    { name: "Juliana Ferreira", headline: "Advogada | Direito Digital", comment: "Ponto muito relevante sobre LGPD, Juliana. Muitas empresas ainda subestimam o impacto operacional de uma conformidade mal estruturada.", time: "ha 6h", status: "pending" },
  ];

  return (
    <div>
      <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Dashboard</h1>
      <p style={{ color: "#64748b", fontSize: 15, marginBottom: 32 }}>Boa tarde! Seu LinkedIn esta crescendo no automatico.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 40 }}>
        {metrics.map(m => (
          <div key={m.label} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "20px 24px" }}>
            <div style={{ fontSize: 13, color: "#64748b", marginBottom: 8 }}>{m.label}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800 }}>{m.value}</div>
            <div style={{ fontSize: 13, color: m.up === true ? "#22c55e" : m.up === false ? "#ef4444" : "#64748b", marginTop: 4 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Atividade recente</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {recent.map((r, i) => (
          <div key={i} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: "18px 20px", display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#1e3a5f", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0 }}>
              {r.name.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</span>
                  <span style={{ color: "#64748b", fontSize: 13, marginLeft: 8 }}>{r.headline}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 12, color: "#475569" }}>{r.time}</span>
                  <span style={{
                    fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 999,
                    background: r.status === "posted" ? "#052e16" : "#1c1917",
                    color: r.status === "posted" ? "#22c55e" : "#f59e0b",
                  }}>
                    {r.status === "posted" ? "Postado" : "Pendente"}
                  </span>
                </div>
              </div>
              <div style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.6, fontStyle: "italic" }}>
                {`"${r.comment}"`}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================
// FILA DE COMENTARIOS
// =============================================
function Queue() {
  const [items, setItems] = useState([
    { id: 1, name: "Pedro Souza", headline: "CEO @ SaaSBR", post: "O maior erro que fundadores cometem em estagio inicial e nao falar com clientes todo dia. Aprendi isso da pior forma.", comment: "Pedro, isso ressoa muito com minha experiencia. A distancia entre o que imaginamos que o cliente quer e o que ele realmente precisa so se reduz com conversas diarias. Qual foi o aprendizado mais surpreendente que voce tirou dessas conversas?", tone: "casual", status: "pending" },
    { id: 2, name: "Carla Lima", headline: "Head of Marketing | B2B", post: "Estrategia de conteudo sem distribuicao e igual a palco sem plateia. Foco em distribuicao primeiro.", comment: "Carla, ponto certeiro! A maioria das empresas investe 90% do tempo na criacao e 10% na distribuicao, quando deveria ser o contrario. Qual canal de distribuicao voce considera mais subestimado no B2B brasileiro hoje?", tone: "tecnico", status: "pending" },
    { id: 3, name: "Marcos Oliveira", headline: "Investidor Anjo | 30+ Startups", post: "Avaliacoes infladas estao voltando a matar startups brasileiras. Crescam de forma sustentavel.", comment: "Marcos, o contexto atual realmente exige mais disciplina financeira. As startups que sobrevivem sao as que constroem unit economics solidos antes de buscar capital. Quais metricas voce mais observa antes de decidir investir hoje?", tone: "formal", status: "pending" },
  ]);

  const approve = (id: number) => setItems(prev => prev.map(i => i.id === id ? { ...i, status: "posted" } : i));
  const reject = (id: number) => setItems(prev => prev.filter(i => i.id !== id));

  const toneColor: Record<string, string> = { casual: "#2563eb", tecnico: "#8b5cf6", formal: "#059669", inspiracional: "#f59e0b" };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800 }}>Fila de comentarios</h1>
        <div style={{ background: "#1e293b", borderRadius: 999, padding: "6px 14px", fontSize: 13, color: "#94a3b8" }}>
          {items.filter(i => i.status === "pending").length} pendentes
        </div>
      </div>
      <p style={{ color: "#64748b", fontSize: 15, marginBottom: 32 }}>Revise e aprove antes de postar, ou ative o modo automatico nas configuracoes.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {items.map(item => (
          <div key={item.id} style={{ background: "#0f172a", border: `1px solid ${item.status === "posted" ? "#14532d" : "#1e293b"}`, borderRadius: 16, padding: "24px", opacity: item.status === "posted" ? 0.6 : 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <div>
                <span style={{ fontWeight: 700 }}>{item.name}</span>
                <span style={{ color: "#64748b", fontSize: 13, marginLeft: 10 }}>{item.headline}</span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 999, background: toneColor[item.tone] + "20", color: toneColor[item.tone] }}>
                {item.tone}
              </span>
            </div>

            <div style={{ background: "#0a0a0f", borderRadius: 10, padding: "14px 16px", marginBottom: 14, fontSize: 13, color: "#64748b", borderLeft: "3px solid #1e293b" }}>
              <div style={{ fontSize: 11, color: "#475569", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Post original</div>
              {item.post}
            </div>

            <div style={{ background: "#0f2240", borderRadius: 10, padding: "14px 16px", marginBottom: 20, fontSize: 14, color: "#93c5fd", lineHeight: 1.7, borderLeft: "3px solid #2563eb" }}>
              <div style={{ fontSize: 11, color: "#3b82f6", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Comentario gerado</div>
              {item.comment}
            </div>

            {item.status === "pending" ? (
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => approve(item.id)} style={{ flex: 1, padding: "10px", background: "#052e16", color: "#22c55e", border: "1px solid #14532d", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>
                  Aprovar e postar
                </button>
                <button onClick={() => reject(item.id)} style={{ padding: "10px 20px", background: "transparent", color: "#64748b", border: "1px solid #1e293b", borderRadius: 10, cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
                  Rejeitar
                </button>
              </div>
            ) : (
              <div style={{ color: "#22c55e", fontSize: 14, fontWeight: 600 }}>Postado com sucesso</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================
// CONTAS ALVO
// =============================================
function Targets() {
  const [targets] = useState([
    { name: "Thiago Reis", headline: "Founder @ Meetime | SaaS de Vendas", niche: "vendas", priority: 5, comments: 12 },
    { name: "Mariana Kobayashi", headline: "Head of Product | Fintech", niche: "produto", priority: 4, comments: 8 },
    { name: "Lucas Ferreira", headline: "Investidor | Partner @ Redpoint", niche: "investimento", priority: 5, comments: 15 },
    { name: "Beatriz Alves", headline: "CEO | Consultora de Marketing Digital", niche: "marketing", priority: 3, comments: 6 },
  ]);

  const nicheColors: Record<string, string> = { vendas: "#2563eb", produto: "#8b5cf6", investimento: "#f59e0b", marketing: "#059669" };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800 }}>Contas alvo</h1>
        <button style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
          + Adicionar conta
        </button>
      </div>
      <p style={{ color: "#64748b", fontSize: 15, marginBottom: 32 }}>Perfis que a IA monitora e comenta automaticamente.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {targets.map((t, i) => (
          <div key={i} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "20px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#1e293b", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16 }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>{t.headline}</div>
                </div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 999, background: (nicheColors[t.niche] || "#2563eb") + "20", color: nicheColors[t.niche] || "#2563eb" }}>
                {t.niche}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#64748b", borderTop: "1px solid #1e293b", paddingTop: 14 }}>
              <span>Prioridade: {"*".repeat(t.priority)}<span style={{ color: "#1e293b" }}>{"*".repeat(5 - t.priority)}</span></span>
              <span>{t.comments} comentarios feitos</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================
// CONFIGURACOES
// =============================================
function Settings() {
  const [tone, setTone] = useState("casual");
  const [autoApprove, setAutoApprove] = useState(false);
  const [dailyLimit, setDailyLimit] = useState(10);

  return (
    <div>
      <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Configuracoes</h1>
      <p style={{ color: "#64748b", fontSize: 15, marginBottom: 32 }}>Personalize como a IA vai agir no seu LinkedIn.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 600 }}>
        {/* Tom de voz */}
        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "24px" }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Tom de voz padrao</div>
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>Como a IA escreve seus comentarios.</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
            {["casual", "formal", "tecnico", "inspiracional"].map(t => (
              <button key={t} onClick={() => setTone(t)} style={{
                padding: "10px 8px", borderRadius: 10, border: `1px solid ${tone === t ? "#2563eb" : "#1e293b"}`,
                background: tone === t ? "#0f2240" : "transparent", color: tone === t ? "#2563eb" : "#64748b",
                fontSize: 13, cursor: "pointer", fontWeight: tone === t ? 700 : 400, fontFamily: "'DM Sans', sans-serif",
                textTransform: "capitalize",
              }}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Limite diario */}
        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "24px" }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Comentarios por dia</div>
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>Limite diario para nao parecer bot. Recomendado: 5-15.</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <input type="range" min={1} max={30} value={dailyLimit} onChange={e => setDailyLimit(Number(e.target.value))}
              style={{ flex: 1, accentColor: "#2563eb" }} />
            <span style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Syne', sans-serif", minWidth: 36, textAlign: "right" }}>{dailyLimit}</span>
          </div>
        </div>

        {/* Auto-aprovar */}
        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Aprovacao automatica</div>
            <div style={{ fontSize: 13, color: "#64748b" }}>Liga: a IA posta direto. Desliga: voce revisa na fila.</div>
          </div>
          <button onClick={() => setAutoApprove(!autoApprove)} style={{
            width: 52, height: 28, borderRadius: 999, border: "none", cursor: "pointer",
            background: autoApprove ? "#2563eb" : "#1e293b", position: "relative", transition: "background 0.2s",
          }}>
            <span style={{
              position: "absolute", top: 4, left: autoApprove ? 28 : 4,
              width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left 0.2s",
            }} />
          </button>
        </div>

        <button style={{ padding: "14px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
          Salvar configuracoes
        </button>
      </div>
    </div>
  );
}

// =============================================
// PRICING
// =============================================
function Pricing({ onBack, onStart }: { onBack: () => void; onStart: () => void }) {
  const plans = [
    { name: "Starter", price: "R$ 97", period: "/mes", desc: "Para profissionais comecando a crescer", features: ["20 comentarios/dia", "1 perfil LinkedIn", "Fila de aprovacao", "Analytics basico", "Suporte por email"], highlight: false },
    { name: "Pro", price: "R$ 197", period: "/mes", desc: "Para quem quer crescimento acelerado", features: ["Comentarios ilimitados", "1 perfil LinkedIn", "Aprovacao automatica", "Analytics completo", "Segmentacao por nicho", "Suporte prioritario"], highlight: true },
    { name: "Agencia", price: "R$ 497", period: "/mes", desc: "Para agencias e gestores de multiplos perfis", features: ["Tudo do Pro", "Ate 10 perfis", "Dashboard multi-conta", "Relatorios por cliente", "API access", "Gerente de conta dedicado"], highlight: false },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#fff", fontFamily: "'DM Sans', sans-serif", padding: "60px 24px" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap'); * { box-sizing: border-box; }`}</style>
      <button onClick={onBack} style={{ background: "none", border: "none", color: "#64748b", fontSize: 14, cursor: "pointer", marginBottom: 40 }}>{"<-"} Voltar</button>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 44, fontWeight: 800, marginBottom: 14 }}>Planos simples e diretos</h1>
        <p style={{ color: "#94a3b8", fontSize: 17 }}>7 dias gratis em qualquer plano. Sem cartao de credito.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 960, margin: "0 auto" }}>
        {plans.map(p => (
          <div key={p.name} style={{
            background: p.highlight ? "#0f2240" : "#0f172a",
            border: `1px solid ${p.highlight ? "#2563eb" : "#1e293b"}`,
            borderRadius: 20, padding: "36px 28px",
            position: "relative", transform: p.highlight ? "scale(1.04)" : "none",
          }}>
            {p.highlight && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "#2563eb", color: "#fff", borderRadius: 999, padding: "4px 16px", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>Mais popular</div>}
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{p.name}</div>
            <div style={{ color: "#64748b", fontSize: 13, marginBottom: 20 }}>{p.desc}</div>
            <div style={{ marginBottom: 28 }}>
              <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 44, fontWeight: 800, color: p.highlight ? "#60a5fa" : "#fff" }}>{p.price}</span>
              <span style={{ color: "#64748b", fontSize: 14 }}>{p.period}</span>
            </div>
            {p.features.map(f => (
              <div key={f} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10, fontSize: 14, color: "#94a3b8" }}>
                <span style={{ color: "#22c55e", flexShrink: 0 }}>{">"}</span> {f}
              </div>
            ))}
            <button onClick={onStart} style={{
              width: "100%", marginTop: 28, padding: "14px", borderRadius: 12, border: "none",
              background: p.highlight ? "#2563eb" : "#1e293b",
              color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            }}>
              Comecar gratis
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
