import { readFile, writeFile } from "node:fs/promises";

const endpoint = new URL("https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/");
endpoint.searchParams.set("appid", "570");
endpoint.searchParams.set("count", "30");
endpoint.searchParams.set("maxlength", "1200");
endpoint.searchParams.set("format", "json");

const response = await fetch(endpoint, {
  headers: { "User-Agent": "KSG-DOTA-News-Sync/0.3" },
  signal: AbortSignal.timeout(30000)
});
if (!response.ok) throw new Error(`Steam API returned HTTP ${response.status}`);
const payload = await response.json();
const rows = payload?.appnews?.newsitems;
if (!Array.isArray(rows)) throw new Error("Steam API response has no appnews.newsitems array");

const items = rows.map(item => ({
  id: String(item.gid ?? ""),
  title: String(item.title ?? "").slice(0, 300),
  url: String(item.url ?? ""),
  author: String(item.author ?? ""),
  publishedAt: Number(item.date ?? 0),
  feed: String(item.feedlabel ?? item.feedname ?? ""),
  contents: String(item.contents ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 1200),
  tags: Array.isArray(item.tags) ? item.tags.map(String) : []
})).filter(item => item.id && item.title && /^https?:\/\//i.test(item.url));

const path = "data/steam-news.json";
let previous = { items: [] };
try { previous = JSON.parse(await readFile(path, "utf8")); } catch {}
const byId = new Map();
for (const item of [...items, ...(previous.items ?? [])]) if (!byId.has(item.id)) byId.set(item.id, item);
const merged = [...byId.values()].sort((a, b) => b.publishedAt - a.publishedAt).slice(0, 60);
const output = {
  source: "Steam Web API — ISteamNews/GetNewsForApp",
  appid: 570,
  checkedAt: new Date().toISOString(),
  itemCount: merged.length,
  items: merged
};
await writeFile(path, JSON.stringify(output, null, 2) + "\n", "utf8");
console.log(`Saved ${merged.length} official Dota 2 news items.`);
