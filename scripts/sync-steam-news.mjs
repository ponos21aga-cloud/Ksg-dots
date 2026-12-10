import { readFile, writeFile } from "node:fs/promises";

const url = new URL(
  "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/"
);
url.searchParams.set("appid", "570");
url.searchParams.set("count", "30");
url.searchParams.set("maxlength", "1200");

const response = await fetch(url);
if (!response.ok) {
  throw new Error(`Steam API error: ${response.status}`);
}

const payload = await response.json();
const rows = payload?.appnews?.newsitems;

if (!Array.isArray(rows)) {
  throw new Error("Invalid Steam API response");
}

const items = rows.map(item => ({
  id: String(item.gid),
  title: String(item.title || ""),
  url: String(item.url || ""),
  publishedAt: Number(item.date || 0),
  contents: String(item.contents || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1200)
})).filter(item => item.id && item.title && item.url);

let previous = { items: [] };

try {
  previous = JSON.parse(
    await readFile("data/steam-news.json", "utf8")
  );
} catch {}

const merged = new Map();

for (const item of [...items, ...(previous.items || [])]) {
  if (!merged.has(item.id)) merged.set(item.id, item);
}

const result = {
  source: "Steam Web API",
  appid: 570,
  checkedAt: new Date().toISOString(),
  items: [...merged.values()]
    .sort((a, b) => b.publishedAt - a.publishedAt)
    .slice(0, 60)
};

await writeFile(
  "data/steam-news.json",
  JSON.stringify(result, null, 2) + "\n"
);

console.log(`Saved ${result.items.length} news items`);
