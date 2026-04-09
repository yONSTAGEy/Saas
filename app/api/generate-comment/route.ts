// =============================================
// app/api/generate-comment/route.ts
// Salve em: src/app/api/generate-comment/route.ts
// =============================================

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { postContent, authorName, authorHeadline, tone, userContext } = await req.json();

    if (!postContent) {
      return NextResponse.json({ error: "postContent é obrigatório" }, { status: 400 });
    }

    const toneInstructions: Record<string, string> = {
      casual: "Use um tom descontraído, direto e humano. Pode usar expressões do dia a dia brasileiro. Evite ser formal demais.",
      formal: "Use um tom profissional e respeitoso. Linguagem cuidadosa, sem gírias.",
      tecnico: "Use linguagem técnica e precisa. Demonstre conhecimento do assunto com dados ou referências quando possível.",
      inspiracional: "Use um tom motivador e positivo. Agregue perspectiva e encoraje a discussão.",
    };

    const selectedTone = toneInstructions[tone] || toneInstructions.casual;

    const prompt = `Você é um especialista em LinkedIn que escreve comentários em português brasileiro que parecem 100% humanos, nunca robóticos.

CONTEXTO DO AUTOR DO POST:
- Nome: ${authorName || "Desconhecido"}
- Cargo/Headline: ${authorHeadline || "Profissional"}

CONTEÚDO DO POST:
${postContent}

${userContext ? `CONTEXTO DO USUÁRIO QUE VAI COMENTAR:\n${userContext}\n` : ""}

TOM DESEJADO: ${selectedTone}

REGRAS OBRIGATÓRIAS:
1. O comentário deve ter entre 2 e 4 frases
2. NUNCA comece com "Ótimo post!", "Excelente!", "Que conteúdo incrível!" ou qualquer elogio genérico
3. Sempre agregue valor — uma perspectiva, dado, experiência ou pergunta relevante
4. Termine com uma pergunta genuína para gerar conversa (opcional mas preferível)
5. Escreva em português brasileiro natural
6. Chame o autor pelo primeiro nome
7. Não use hashtags nem emojis em excesso (no máximo 1 emoji se fizer sentido)
8. O comentário deve parecer escrito por um humano real, não por IA

Retorne APENAS o texto do comentário, sem aspas, sem explicações, sem prefixos.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY!,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 300,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Anthropic API error:", error);
      return NextResponse.json({ error: "Erro ao gerar comentário" }, { status: 500 });
    }

    const data = await response.json();
    const comment = data.content?.[0]?.text?.trim();

    if (!comment) {
      return NextResponse.json({ error: "Comentário vazio retornado" }, { status: 500 });
    }

    return NextResponse.json({ comment });

  } catch (error) {
    console.error("Erro na rota generate-comment:", error);
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 });
  }
}