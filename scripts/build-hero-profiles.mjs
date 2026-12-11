import { readFile, writeFile } from "node:fs/promises";

const HEROES = [
  "Bex & Bogg","Crystal Maiden","Dark Seer","Gyrocopter","Hoodwink","Kunkka",
  "Legion Commander","Lina","Timbersaw","Axe","Kez","Largo","Marci","Mirana",
  "Muerta","Snapfire","Sniper","Techies","Troll Warlord","Venomancer",
  "Void Spirit","Arc Warden","Dawnbreaker","Dazzle","Invoker",
  "Keeper of the Light","Mars","Oracle","Spirit Breaker","Ursa","Windranger"
];
const clean = s => String(s || "").replace(/\s+/g, " ").trim();
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

let guide = {}, stats = {};
try { guide = JSON.parse(await readFile("data/guide-data.json", "utf8")); } catch {}
try { stats = JSON.parse(await readFile("data/dota-stats.json", "utf8")); } catch {}

const meta = guide.pages?.meta?.text || "";
const heroStats = stats.heroes || {};
const heroes = {};

for (const name of HEROES) {
  // Source text may concatenate rank, hero name and tier labels (e.g. "2.Legion CommanderTop").
  const re = new RegExp("(?:^|[^A-Za-z])(?:\\d+\\.)?" + escapeRe(name) + "(?=Top|Strong|Unlocked|win share)", "i");
  const match = re.exec(meta);
  let items = [];
  let teamWinShare = null;
  let runs = null;
  if (match) {
    const start = match.index + match[0].length;
    const endGuide = meta.indexOf("Guide:", start);
    const section = endGuide >= 0 ? meta.slice(start, endGuide) : "";
    const itemMatch = section.match(/Items:\s*(.+)$/i);
    if (itemMatch) items = itemMatch[1].split(",").map(clean).filter(Boolean);
    const shareMatch = section.match(/win share\s*([\d.]+)%/i);
    const runsMatch = section.match(/([\d,]+)\s*runs/i);
    if (shareMatch) teamWinShare = Number(shareMatch[1]);
    if (runsMatch) runs = Number(runsMatch[1].replace(/,/g, ""));
  }
  heroes[name] = {
    name,
    stats: heroStats[name] || null,
    meta: { teamWinShare, runs },
    items,
    availability: (heroStats[name] || items.length || teamWinShare !== null) ? "partial" : "not-published"
  };
}
const result = {
  source: "StatsDota",
  sourceUrl: "https://statsdota.com/en/events/balagan-bezumiya",
  checkedAt: new Date().toISOString(),
  heroes,
  heroCount: HEROES.length,
  availableCount: Object.values(heroes).filter(h => h.availability === "partial").length,
  globalItems: guide.pages?.items?.text || null,
  note: "Only source-published fields are populated. Missing data is not inferred."
};
await writeFile("data/hero-profiles.json", JSON.stringify(result, null, 2) + "\n");
console.log(`Built profiles for ${HEROES.length} heroes; ${result.availableCount} have source data.`);
