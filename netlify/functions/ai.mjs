// Hatch & Speak AI 함수: 브라우저에서 /api/ai 로 보낸 요청을 Claude API에 전달해요.
// API 키는 Netlify 환경 변수 ANTHROPIC_API_KEY 에만 저장하고, 코드나 GitHub에는 절대 넣지 않아요.
const MODEL = "claude-haiku-5-5";

export default async (req) => {
  if (req.method !== "POST") return new Response("Method Not Allowed", { status: 405 });

  const key = Netlify.env.get("ANTHROPIC_API_KEY");
  if (!key) return Response.json({ error: "no_key" }, { status: 501 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ error: "bad_json" }, { status: 400 }); }

  const prompt = String(body?.prompt || "").slice(0, 4000);
  if (!prompt) return Response.json({ error: "empty" }, { status: 400 });

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }]
    })
  });

  if (!r.ok) return Response.json({ error: "upstream", status: r.status }, { status: 502 });
  const data = await r.json();
  const text = (data.content || []).filter(c => c.type === "text").map(c => c.text).join("");
  return Response.json({ text });
};

export const config = { path: "/api/ai" };
