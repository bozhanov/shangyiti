// 排行榜后端：Cloudflare Worker + D1（取代已反复暂停的 Supabase）
// 接口挂在同一站点 www.shangyiti.com/leaderboard，走橙云 CDN，永不暂停

const RANK_URL = "https://www.shangyiti.com/leaderboard";

export async function fetchTopScores(limit = 200) {
  const res = await fetch(`${RANK_URL}?limit=${limit}`, { cache: "no-store" });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}

export async function insertScore(name, score) {
  const res = await fetch(RANK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, score }),
  });
  if (!res.ok) throw new Error(String(res.status));
}
