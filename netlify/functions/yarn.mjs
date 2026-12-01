// Yarn(getyarn.io)에서 표현이 나오는 영상 클립을 찾아 클립 ID 목록을 돌려줘요.
// 브라우저는 다른 사이트를 직접 검색할 수 없어서(CORS) 서버에서 대신 찾아요.
// 앱은 돌려받은 ID로 Yarn 공식 임베드(iframe)를 띄워요. 영상 파일을 복사하거나 저장하지 않아요.
const UUID = /yarn-clip\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/gi;

export default async (req) => {
  const q = (new URL(req.url).searchParams.get("q") || "").replace(/[^\p{L}\p{N}' ]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  if (!q) return Response.json({ ids: [] }, { status: 400 });
  try {
    const r = await fetch("https://getyarn.io/yarn-find?text=" + encodeURIComponent(q), {
      headers: { "User-Agent": "Mozilla/5.0 (HatchSpeak classroom app)", Accept: "text/html" },
    });
    if (!r.ok) return Response.json({ ids: [], upstream: r.status }, { status: 502 });
    const html = await r.text();
    const ids = [...new Set([...html.matchAll(UUID)].map((m) => m[1].toLowerCase()))].slice(0, 8);
    return Response.json({ ids, q }, { headers: { "Cache-Control": "public, max-age=86400" } });
  } catch (e) {
    return Response.json({ ids: [] }, { status: 502 });
  }
};

export const config = { path: "/api/yarn" };
