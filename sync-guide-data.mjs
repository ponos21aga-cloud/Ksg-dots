import { writeFile, readFile } from 'node:fs/promises';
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
    const title=$('h1').first().text().trim()||$('title').text().trim();
    const images=[];
    $('main img, article img, .content img, img').each((_,el)=>{
      const node=$(el);
      let src=node.attr('src')||node.attr('data-src')||node.attr('data-lazy-src')||'';
      if(!src && node.attr('srcset')) src=node.attr('srcset').split(',')[0].trim().split(/\s+/)[0];
      if(!src || src.startsWith('data:')) return;
      try{src=new URL(src,url).href;}catch{return;}
      const alt=(node.attr('alt')||node.attr('title')||'').trim();
      const parent=node.closest('article,li,figure,[class*="card"],[class*="item"],[class*="hero"]').first();
      const context=(parent.length?parent.text():node.parent().text()).replace(/\s+/g,' ').trim().slice(0,260);
      if(!images.some(x=>x.src===src)) images.push({src,alt,title:node.attr('title')||'',context});
    });
    $('script,style,noscript,svg,header nav,footer').remove();
    const text=($('main').text()||$('body').text()).replace(/\u00a0/g,' ').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n').trim();
    if(text.length<300)throw new Error('Page content too short; refusing to overwrite snapshot');
    pages[key]={url,title,text:text.slice(0,250000),images:images.slice(0,250),fetchedAt:new Date().toISOString()};
    console.log(`Saved ${key}: ${text.length} chars, ${images.length} images`);
  }catch(error){
    console.error(`Could not refresh ${key}: ${error.message}`);
  }
}
if(!Object.keys(pages).length)throw new Error('No guide sources could be refreshed');
let previous={};
try{previous=JSON.parse(await readFile('data/guide-data.json','utf8'));}catch{}
const merged={...(previous.pages||{}),...pages};
const data={
  source:'StatsDota + Midway of Madness Compendium',
  checkedAt:new Date().toISOString(),
  pages:merged,
  note:'Community source snapshots. Images are linked from their original publishers. Verify patch-specific details in game.'
};
await writeFile('data/guide-data.json',JSON.stringify(data,null,2)+'\n');
