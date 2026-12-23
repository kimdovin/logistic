// 관세청 UNI-PASS 중계 함수
// 웹 화면은 키 없이 /api/unipass 로 요청하고, 여기서 키를 붙여 관세청에 보내요.
// 키는 Netlify 사이트 설정 > Environment variables 에 넣어요: CARGO_KEY, FX_KEY, TARIFF_KEY

const BASE = "https://unipass.customs.go.kr:38010/ext/rest/";

// 허용하는 관세청 기능만 열어 둬요 (경로: 쓸 키, 캐시 시간)
const ALLOW = {
  "cargCsclPrgsInfoQry/retrieveCargCsclPrgsInfo": { key: "CARGO_KEY", cache: 0 },      // 화물 통관 진행
  "trifFxrtInfoQry/retrieveTrifFxrtInfo":         { key: "FX_KEY", cache: 3600 },      // 고시 환율
  "trrtQry/retrieveTrrt":                         { key: "TARIFF_KEY", cache: 86400 }, // 관세율
};

export default async (req) => {
  const u = new URL(req.url).searchParams.get("u") || "";
  const [path, qs = ""] = u.split("?");
  const rule = ALLOW[path];
  if (!rule) return new Response("허용되지 않은 요청이에요", { status: 400 });

  const key = process.env[rule.key];
  if (!key) return new Response("서버에 " + rule.key + " 키가 없어요", { status: 500 });

  const params = new URLSearchParams(qs);
  params.set("crkyCn", key); // 화면에서 보낸 키 자리는 무시하고 서버 키를 넣어요
  if ([...params.keys()].length > 8) return new Response("요청이 너무 길어요", { status: 400 });

  try {
    const r = await fetch(BASE + path + "?" + params.toString(), { signal: AbortSignal.timeout(10000) });
    const text = await r.text();
    return new Response(text, {
      status: r.ok ? 200 : 502,
      headers: {
        "content-type": "application/xml; charset=utf-8",
        "cache-control": rule.cache ? `public, max-age=${rule.cache}` : "no-store",
      },
    });
  } catch {
    return new Response("관세청 연결 실패", { status: 502 });
  }
};

export const config = { path: "/api/unipass" };
