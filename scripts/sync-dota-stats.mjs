import { readFile, writeFile } from "node:fs/promises";
import * as cheerio from "cheerio";

const SOURCE = "https://statsdota.com/en/events/balagan-bezumiya";
const response = await fetch(SOURCE, {
  headers: { "user-agent": "POKROV-DOTA community stats sync (with StatsDota attribution)" }
});
if (!response.ok) throw new Error(`StatsDota returned HTTP ${response.status}`);
const html = await response.text();
const $ = cheerio.load(html);

const clean = value => String(value || "").replace(/\s+/g, " ").trim();
const numeric = value => {
  const match = clean(value).replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
};
const canonical = new Map([
  ["Crystal Maiden","Crystal Maiden"],["Dark Seer","Dark Seer"],
  ["Gyrocopter","Gyrocopter"],["Hoodwink","Hoodwink"],["Kunkka","Kunkka"],
  ["Legion Commander","Legion Commander"],["Lina","Lina"],["Timbersaw","Timbersaw"],
  ["Axe","Axe"],["Kez","Kez"],["Largo","Largo"],["Marci","Marci"],
  ["Mirana","Mirana"],["Muerta","Muerta"],["Snapfire","Snapfire"],
  ["Sniper","Sniper"],["Techies","Techies"],["Troll Warlord","Troll Warlord"],
  ["Venomancer","Venomancer"],["Void Spirit","Void Spirit"],["Arc Warden","Arc Warden"],
  ["Dawnbreaker","Dawnbreaker"],["Dazzle","Dazzle"],["Invoker","Invoker"],
  ["Keeper of the Light","Keeper of the Light"],["Mars","Mars"],
  ["Oracle","Oracle"],["Spirit Breaker","Spirit Breaker"],["Ursa","Ursa"],
  ["Windranger","Windranger"]
]);

let parsed = {};
let sampleRuns = null;
for (const table of $("table").toArray()) {
  const rows = $(table).find("tr").toArray();
  if (rows.length < 2) continue;
  const headers = $(rows[0]).find("th,td").map((_,el)=>clean($(el).text()).toLowerCase()).get();
  const idx = {
    hero: headers.findIndex(x=>x.includes("hero")),
    share: headers.findIndex(x=>x.includes("run share")),
    runs: headers.findIndex(x=>x==="runs" || x.includes("runs")),
    wins: headers.findIndex(x=>x.includes("wins")),
    level: headers.findIndex(x=>x.includes("avg level")),
    deaths: headers.findIndex(x=>x.includes("deaths per run"))
  };
  if (idx.hero<0 || idx.share<0 || idx.runs<0 || idx.wins<0 || idx.level<0 || idx.deaths<0) continue;

  for (const row of rows.slice(1)) {
    const cells = $(row).find("td").toArray();
    if (cells.length <= Math.max(...Object.values(idx))) continue;
    const heroCell = $(cells[idx.hero]);
    const imageAlt = clean(heroCell.find("img").attr("alt"));
    const heroText = clean(heroCell.text()).replace(/Starting|Unlockable/gi,"").trim();
    const heroName = canonical.get(imageAlt) || canonical.get(heroText);
    if (!heroName) continue;

    const shareText = clean($(cells[idx.share]).text());
    const runsText = clean($(cells[idx.runs]).text());
    const winsText = clean($(cells[idx.wins]).text());
    const winMatch = winsText.match(/(\d+(?:[.,]\d+)?)\s*%/);
    const ciMatch = winsText.match(/±\s*(\d+(?:[.,]\d+)?)/);
    const runNumber = numeric(runsText);
    if (runNumber !== null) sampleRuns = Math.max(sampleRuns || 0, runNumber);

    parsed[heroName] = {
      runShare: numeric(shareText),
      runs: runNumber,
      runsLabel: runsText,
      winRate: winMatch ? Number(winMatch[1].replace(",", ".")) : numeric(winsText),
      ci: ciMatch ? Number(ciMatch[1].replace(",", ".")) : null,
      avgLevel: numeric($(cells[idx.level]).text()),
      deaths: numeric($(cells[idx.deaths]).text())
    };
  }
  if (Object.keys(parsed).length) break;
}

if (Object.keys(parsed).length < 10) {
  throw new Error(`Could not reliably parse StatsDota hero table (parsed ${Object.keys(parsed).length}). Existing data will be preserved.`);
}

let previous = {};
try { previous = JSON.parse(await readFile("data/dota-stats.json","utf8")); } catch {}
const result = {
  source: "StatsDota",
  sourceUrl: SOURCE,
  checkedAt: new Date().toISOString(),
  sampleRuns,
  heroes: parsed,
  note: "Run share and team win rate for Midway of Madness. Not ordinary ranked-match win rate. Attribution: StatsDota."
};
await writeFile("data/dota-stats.json", JSON.stringify(result,null,2)+"\n");
console.log(`Saved StatsDota stats for ${Object.keys(parsed).length} heroes.`);
