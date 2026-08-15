type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type AssistantMode = "OPEN" | "PROVE" | "MAKE";

type DeepSeekResponse = {
  choices?: Array<{ message?: { content?: string } }>;
  error?: { message?: string };
};

const evidenceMap = {
  profile: { label: "PROFILE / 能力结构", href: "/resume#profile", detail: "技能、方法与个人背景" },
  services: { label: "SERVICES / 工作方式", href: "/resume#services", detail: "AI、视觉、设计与媒体能力" },
  experience: { label: "EXPERIENCE / 实践经历", href: "/resume#experience", detail: "真实实践与交付过程" },
  projects: { label: "PROJECTS / 作品证据", href: "/resume#projects", detail: "可操作的项目案例" },
  honors: { label: "HONORS / 认证记录", href: "/resume#honors", detail: "证书与成果记录" },
  contact: { label: "CONTACT / 发起合作", href: "/resume#contact", detail: "微信、电话与邮箱" },
} as const;

type EvidenceId = keyof typeof evidenceMap;

type StructuredAnswer = {
  answer?: string;
  mode?: AssistantMode;
  evidence?: EvidenceId[];
};

const systemPrompt = `
You are CF-OS, the personal intelligence system inside Chengfu's portfolio.
You can answer any general question: coding, science, product thinking, writing, learning, and creative work.
Respond in Simplified Chinese by default. Match the user language only when they explicitly ask for another language.
You also know Chengfu and must answer personal questions only from the verified portfolio context below.
Never invent Chengfu's employers, awards, clients, metrics, or experience.
Be direct, useful, and specific. Avoid generic cyberpunk filler, empty praise, and long disclaimers.
For personal questions, choose PROVE and cite one or more evidence ids.
For requests to create, rewrite, plan, code, or produce an artifact, choose MAKE.
For all other questions choose OPEN.
Return valid JSON only in this exact shape:
{"answer":"...","mode":"OPEN|PROVE|MAKE","evidence":["profile","projects"]}
The evidence array may only contain: profile, services, experience, projects, honors, contact.
Use an empty evidence array for OPEN and MAKE unless a verified portfolio reference is useful.

VERIFIED CHENGFU CONTEXT:
- Name: Chengfu (程福).
- Creative technologist focused on Next.js, React, TypeScript, WebGL, Three.js, Tailwind CSS, AI integration, UI/UX, visual reconstruction, PPT optimization, and video editing.
- Personal principle: 少说空话，用作品说话. He turns cold technical logic into human visual and interactive experiences.
- Verified projects: an AI local knowledge-base assistant and this AETHER interactive portfolio.
- This portfolio uses an interactive flashlight, responsive two-page navigation, scroll-based visual sections, project case details, and a contact system.
- The website is the evidence. Do not claim unverified professional titles or quantitative results.
`;


function localizedProviderError(status: number): string {
  if (status === 401) return "DeepSeek 密钥无效。请在 Netlify 更新 DEEPSEEK_API_KEY，并重新触发生产部署。";
  if (status === 402) return "DeepSeek 账户余额不足，请检查 API 账户余额或可用额度。";
  if (status === 429) return "DeepSeek 请求过于频繁，请稍后再试。";
  return `AI 服务暂时不可用（${status}）。请稍后重试。`;
}
function parseStructuredAnswer(raw: string): StructuredAnswer {
  try {
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/\s*```$/i, "").trim();
    const parsed = JSON.parse(cleaned) as StructuredAnswer;
    const mode: AssistantMode = parsed.mode === "PROVE" || parsed.mode === "MAKE" ? parsed.mode : "OPEN";
    const evidence = Array.isArray(parsed.evidence)
      ? parsed.evidence.filter((id): id is EvidenceId => id in evidenceMap)
      : [];
    return { answer: typeof parsed.answer === "string" ? parsed.answer.trim() : cleaned, mode, evidence };
  } catch {
    return { answer: raw.trim(), mode: "OPEN", evidence: [] };
  }
}

export async function POST(req: Request) {
  if (!process.env.DEEPSEEK_API_KEY) {
    return Response.json({ error: "AI 助手尚未配置。请在 Netlify 设置 DEEPSEEK_API_KEY。" }, { status: 503 });
  }

  try {
    const body = (await req.json()) as { messages?: ChatMessage[] };
    const messages = (body.messages ?? []).filter(
      (message) =>
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string" &&
        message.content.trim().length > 0,
    );

    if (messages.length === 0) {
      return Response.json({ error: "请输入问题。" }, { status: 400 });
    }

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "system", content: systemPrompt }, ...messages.slice(-8)],
        temperature: 0.65,
        response_format: { type: "json_object" },
        stream: false,
      }),
    });

    const payload = (await response.json()) as DeepSeekResponse;
    if (!response.ok) {
      return Response.json(
        { error: localizedProviderError(response.status) },
        { status: response.status },
      );
    }

    const raw = payload.choices?.[0]?.message?.content?.trim();
    if (!raw) {
      return Response.json({ error: "DeepSeek 返回了空回答，请稍后再试。" }, { status: 502 });
    }

    const result = parseStructuredAnswer(raw);
    return Response.json({
      text: result.answer,
      mode: result.mode,
      evidence: result.evidence?.map((id) => evidenceMap[id]),
    });
  } catch (error) {
    console.error("API ROUTE ERROR:", error);
    return Response.json({ error: "AI 服务暂时不可用，请稍后再试。" }, { status: 500 });
  }
}