
import { writeFile } from 'node:fs/promises';
import * as cheerio from 'cheerio';
const SOURCES = {
  meta:'https://statsdota.com/en/events/balagan-bezumiya/meta',
  items:'https://statsdota.com/en/events/balagan-bezumiya/items',
  souvenirs:'https://midwaymadness.org/souvenirs',
  builds:'https://midwaymadness.org/builds',
  antiques:'https://midwaymadness.org/antiques',
  bosses:'https://midwaymadness.org/bosses'
};
const pages={};
for(const [key,url] of Object.entries(SOURCES)){
  try{
    const response=await fetch(url,{headers:{'user-agent':'POKROV-DOTA community guide sync; source attribution preserved'}});
    if(!response.ok)throw new Error(`HTTP ${response.status}`);
    const html=await response.text();
    const $=cheerio.load(html);
    $('script,style,noscript,svg,header nav,footer').remove();
    const title=$('h1').first().text().trim()||$('title').text().trim();
    const text=$('main').text()||$('body').text();
    const clean=text.replace(/\u00a0/g,' ').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n').trim();
    if(clean.length<500)throw new Error('Page content too short; refusing to overwrite snapshot');
    pages[key]={url,title,text:clean.slice(0,250000),fetchedAt:new Date().toISOString()};
    console.log(`Saved ${key}: ${clean.length} chars`);
  }catch(error){
    console.error(`Could not refresh ${key}: ${error.message}`);
    // Do not discard the last known page if one source is temporarily unavailable.
  }
}
if(!Object.keys(pages).length)throw new Error('No guide sources could be refreshed');
let previous={};
try{previous=JSON.parse(await (await import('node:fs/promises')).readFile('data/guide-data.json','utf8'));}catch{}
const merged={...(previous.pages||{}),...pages};
const data={source:'StatsDota + Midway of Madness Compendium',checkedAt:new Date().toISOString(),pages:merged,
  note:'Source snapshots are community references. Verify patch-specific details in game; no ranked Dota 2 data is substituted.'};
await writeFile('data/guide-data.json',JSON.stringify(data,null,2)+'\n');
