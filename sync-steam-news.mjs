import { readFile, writeFile } from "node:fs/promises";
const url=new URL("https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/");
url.searchParams.set("appid","570");url.searchParams.set("count","30");url.searchParams.set("maxlength","1200");
const response=await fetch(url);if(!response.ok)throw new Error(`Steam API error: ${response.status}`);
const payload=await response.json();const rows=payload?.appnews?.newsitems;
if(!Array.isArray(rows))throw new Error("Invalid Steam API response");
const items=rows.filter(x=>String(x.url||"").includes("/steam_community_announcements/")).map(x=>({
 id:String(x.gid),title:String(x.title||""),url:String(x.url||""),publishedAt:Number(x.date||0),
 contents:String(x.contents||"").replace(/\{STEAM_CLAN_(?:LOC_)?IMAGE\}\/[^\s]*/g," ").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim().slice(0,1000)
})).filter(x=>x.id&&x.title&&x.url);
let old={items:[]};try{old=JSON.parse(await readFile("data/steam-news.json","utf8"));}catch{}
const map=new Map();for(const item of [...items,...(old.items||[])])if(!map.has(item.id))map.set(item.id,item);
const result={source:"Steam Web API — official Dota 2 announcements",appid:570,checkedAt:new Date().toISOString(),items:[...map.values()].sort((a,b)=>b.publishedAt-a.publishedAt).slice(0,60)};
await writeFile("data/steam-news.json",JSON.stringify(result,null,2)+"\n");
console.log(`Saved ${result.items.length} official announcements`);
