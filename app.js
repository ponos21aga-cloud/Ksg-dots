let LIVE_STATS = { heroes: {}, checkedAt: null, sampleRuns: null };
const DB = {
  heroes: [
    ["Bex & Bogg","free","Интеллект","Бесплатный герой Act II Finale",null],
    ["Crystal Maiden","free","Интеллект","Стартовый герой","crystal_maiden"],
    ["Dark Seer","free","Интеллект","Стартовый герой","dark_seer"],
    ["Gyrocopter","free","Ловкость","Стартовый герой","gyrocopter"],
    ["Hoodwink","free","Ловкость","Стартовый герой","hoodwink"],
    ["Kunkka","free","Сила","Стартовый герой","kunkka"],
    ["Legion Commander","free","Сила","Стартовый герой","legion_commander"],
    ["Lina","free","Интеллект","Стартовый герой","lina"],
    ["Timbersaw","free","Сила","Стартовый герой","shredder"],
    ["Axe","unlock","Сила","Открывается за 100 шестерёнок","axe"],
    ["Kez","unlock","Ловкость","Открывается за 100 шестерёнок","kez"],
    ["Largo","unlock","Универсальный","Открывается за 100 шестерёнок",null],
    ["Marci","unlock","Универсальный","Открывается за 100 шестерёнок","marci"],
    ["Mirana","unlock","Ловкость","Открывается за 100 шестерёнок","mirana"],
    ["Muerta","unlock","Интеллект","Открывается за 100 шестерёнок","muerta"],
    ["Snapfire","unlock","Универсальный","Открывается за 100 шестерёнок","snapfire"],
    ["Sniper","unlock","Ловкость","Открывается за 100 шестерёнок","sniper"],
    ["Techies","unlock","Универсальный","Открывается за 100 шестерёнок","techies"],
    ["Troll Warlord","unlock","Ловкость","Открывается за 100 шестерёнок","troll_warlord"],
    ["Venomancer","unlock","Универсальный","Открывается за 100 шестерёнок","venomancer"],
    ["Void Spirit","unlock","Универсальный","Открывается за 100 шестерёнок","void_spirit"],
    ["Arc Warden","unlock","Универсальный","Открывается за 100 шестерёнок","arc_warden"],
    ["Dawnbreaker","unlock","Сила","Открывается за 100 шестерёнок","dawnbreaker"],
    ["Dazzle","unlock","Универсальный","Открывается за 100 шестерёнок","dazzle"],
    ["Invoker","unlock","Интеллект","Открывается за 100 шестерёнок","invoker"],
    ["Keeper of the Light","unlock","Интеллект","Открывается за 100 шестерёнок","keeper_of_the_light"],
    ["Mars","unlock","Сила","Открывается за 100 шестерёнок","mars"],
    ["Oracle","unlock","Интеллект","Открывается за 100 шестерёнок","oracle"],
    ["Spirit Breaker","unlock","Сила","Открывается за 100 шестерёнок","spirit_breaker"],
    ["Ursa","unlock","Ловкость","Открывается за 100 шестерёнок","ursa"],
    ["Windranger","unlock","Универсальный","Открывается за 100 шестерёнок","windrunner"]
  ].map(([name,tier,attr,note,slug])=>({name,tier,attr,note,slug})),
  souvenirs: [
    {name:"Shopkeeper's Favor",type:"Flex Pool",desc:"Указан в стороннем справочнике как универсальный сувенир. Числовой эффект не подтверждён в этой версии."},
    {name:"Goblin's Greed",type:"Flex Pool",desc:"Указан в стороннем справочнике как универсальный сувенир. Числовой эффект не подтверждён в этой версии."},
    {name:"Unicycle",type:"Flex Pool",desc:"Указан в стороннем справочнике как универсальный сувенир. Числовой эффект не подтверждён в этой версии."},
    {name:"Ishkafel's Kaleidoscope",type:"Эксклюзив Dark Seer",desc:"Сторонний справочник связывает сувенир с изменением применения Ion Shell."},
    {name:"Damathryx' Belt",type:"Эксклюзив Dark Seer",desc:"Сторонний справочник связывает сувенир со способностью Surge."},
    {name:"Pocket Mirror",type:"Эксклюзив Dark Seer",desc:"Сторонний справочник связывает сувенир с Wall of Replica."},
    {name:"Quantum Knuckles",type:"Эксклюзив Dark Seer",desc:"Сторонний справочник связывает сувенир с Vacuum."}
  ],
  bosses: [
    {name:"Cogliacci",desc:"Финальный противник режима. Точные фазы и значения требуют отдельной проверки.",tag:"Финал"},
    {name:"Puppet King",desc:"Центральная фигура карнавала в официальном описании события. Детали встречи требуют проверки.",tag:"Лор"},
    {name:"Промежуточные боссы",desc:"Имена и механики будут добавлены после отдельной сверки с текущей версией.",tag:"Данные уточняются"}
  ],
  sources: [
    {name:"Valve — Dark Carnival: Cosmic Chaos",desc:"Официальное описание события и режима.",url:"https://www.dota2.com/cosmicchaos",label:"Официальный источник"},
    {name:"Midway of Madness Compendium",desc:"Сторонняя база по героям, сувенирам и системам режима.",url:"https://midwaymadness.org/",label:"Фанатская база"},
    {name:"Midway of Madness — Heroes",desc:"Сторонний список героев и стоимости открытия.",url:"https://midwaymadness.org/hero",label:"Фанатская база"},
    {name:"StatsDota — режим",desc:"Внешняя статистика забегов и сборок, если данные доступны.",url:"https://statsdota.com/en/events/balagan-bezumiya",label:"Статистика сообщества"}
  ]
};
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function heroCard(h){
  const image=h.slug?`<img class="hero-portrait" src="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${h.slug}.png" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'entry-icon',textContent:'♟'}))">`:`<div class="entry-icon">♟</div>`;
  return `<button class="entry hero-entry" type="button" data-hero="${esc(h.name)}" aria-label="Открыть профиль ${esc(h.name)}">${image}<span class="entry-body"><b>${esc(h.name)}</b><span class="tag">${h.tier==="free"?"Бесплатный":"100 шестерёнок"}</span><span class="hero-entry-meta">${esc(h.attr)} · ${esc(h.note)}</span></span><span class="hero-open">Открыть →</span></button>`;
}
function card(x,icon="✦",extra=""){return `<article class="entry"><div class="entry-icon">${icon}</div><div class="entry-body"><b>${esc(x.name)}</b>${extra?`<span class="tag">${esc(extra)}</span>`:""}<p>${esc(x.desc||"")}</p>${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Открыть источник ↗</a>`:""}</div></article>`;}
function renderHeroes(){
 const q=$("#hero-search").value.toLocaleLowerCase("ru");
 const f=document.querySelector("#hero-filters .active")?.dataset.filter||"all";
 const rows=DB.heroes.filter(h=>(f==="all"||h.tier===f)&&(h.name+" "+h.attr).toLocaleLowerCase("ru").includes(q));
 $("#hero-count").textContent=`Показано ${rows.length} из ${DB.heroes.length}`;
 $("#heroes-list").innerHTML=rows.map(heroCard).join("")||'<p class="muted">Ничего не найдено.</p>';
}
function statText(value, suffix=""){
 return value===null||value===undefined||value==="" ? "—" : `${value}${suffix}`;
}
function renderHeroStats(name){
 const s=LIVE_STATS.heroes?.[name];
 if(!s) return `
  <div class="hero-stat"><b>—</b><span>Винрейт команды</span></div>
  <div class="hero-stat"><b>—</b><span>Доля забегов</span></div>
  <div class="hero-stat"><b>—</b><span>Средний уровень</span></div>
  <div class="hero-stat"><b>—</b><span>Смертей за забег</span></div>
  <div class="rank-stats"><span>Забегов <b>—</b></span><span>Обновлено <b>—</b></span></div>
  <p class="data-note">Загружаем статистику из StatsDota. Если данных пока нет, проверь страницу источника.</p>`;
 return `
  <div class="hero-stat"><b>${statText(s.winRate,"%")}</b><span>Винрейт команды</span></div>
  <div class="hero-stat"><b>${statText(s.runShare,"%")}</b><span>Доля забегов</span></div>
  <div class="hero-stat"><b>${statText(s.avgLevel)}</b><span>Средний уровень</span></div>
  <div class="hero-stat"><b>${statText(s.deaths)}</b><span>Смертей за забег</span></div>
  <div class="rank-stats"><span>Забегов <b>${s.runsLabel||"—"}</b></span><span>95% интервал <b>${s.ci?`±${s.ci}%`:"—"}</b></span></div>
  <p class="data-note">Выборка StatsDota · обновлено ${LIVE_STATS.checkedAt?new Date(LIVE_STATS.checkedAt).toLocaleString("ru-RU"):"—"}. Это победа команды над финальным боссом, а не винрейт обычного матчмейкинга.</p>`;
}
function openHeroProfile(name){
 const h=DB.heroes.find(x=>x.name===name); if(!h)return;
 const slug=h.slug;
 const portrait=slug?`https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${slug}.png`:"";
 const compendium="https://midwaymadness.org/hero";
 const stats="https://statsdota.com/en/events/balagan-bezumiya";
 const souvenirRows=DB.souvenirs.filter(s=>s.type.toLowerCase().includes(h.name.toLowerCase()));
 const empty="Пока нет подтверждённых данных";
 const stat=(label,value=empty)=>`<div class="hero-stat"><b>${esc(value)}</b><span>${esc(label)}</span></div>`;
 $("#hero-profile-content").innerHTML=`
  <div class="hero-dashboard">
   <div class="hero-banner">
    ${portrait?`<img class="hero-banner-art" src="${portrait}" alt="">`:""}
    <div class="hero-banner-shade"></div>
    <div class="hero-banner-title"><span>POKROV DOTA · ПРОФИЛЬ ГЕРОЯ</span><h2>${esc(h.name)}</h2><p>${esc(h.attr)} · ${h.tier==="free"?"Бесплатный герой":"Открывается за 100 шестерёнок"}</p></div>
   </div>
   <div class="hero-dashboard-stats" id="hero-live-stats">
    ${renderHeroStats(h.name)}
   </div>
   <section class="hero-data-section">
    <h3>⬡ РЕЛИКВИИ — ТОП-6 ПО ПОРЯДКУ</h3>
    <div class="relic-strip">${Array.from({length:6},(_,i)=>`<div class="relic-slot"><b>${i+1}</b><span>—</span></div>`).join("")}</div>
    <p class="data-note">Рейтинг реликвий появится после подключения подтверждённой статистики режима.</p>
   </section>
   <section class="hero-data-section">
    <h3>♜ СУВЕНИРЫ — ЧТО БРАТЬ</h3>
    <div class="tier-panel">
     ${["S","A","B"].map(t=>`<div class="tier-row"><b class="tier-badge tier-${t.toLowerCase()}">${t}</b><div class="tier-items">${t==="S"&&souvenirRows.length?souvenirRows.map(s=>`<span class="tier-chip" title="${esc(s.name)}">${esc(s.name)}</span>`).join(""):`<span class="tier-empty">Данные не добавлены</span>`}</div></div>`).join("")}
    </div>
   </section>
   <section class="hero-data-section">
    <h3>▤ ПОПУЛЯРНЫЕ ПРЕДМЕТЫ</h3>
    <div class="item-stat-list">${["Основные предметы","Ситуативные предметы","Стартовые предметы"].map(x=>`<div class="item-stat-row"><div class="item-stat-icon">◇</div><b>${x}</b><span>Нет статистики</span></div>`).join("")}</div>
   </section>
   <section class="hero-data-section">
    <h3>♟ ЛУЧШИЕ НАПАРНИКИ</h3>
    <div class="teammate-empty">Связки героев и их показатели пока не загружены.</div>
   </section>
   <section class="hero-data-section">
    <h3>◉ КАК ИГРАТЬ</h3>
    <div class="play-guide"><p>Советы по роли героя, выбору способностей и тактике в The Midway of Madness будут добавлены после проверки по актуальной версии режима.</p></div>
   </section>
   <div class="profile-links"><a href="${compendium}" target="_blank" rel="noopener noreferrer">Compendium: герои и сувениры ↗</a><a href="${stats}" target="_blank" rel="noopener noreferrer">StatsDota: статистика режима ↗</a></div>
  </div>`;
 $("#hero-profile").classList.remove("hidden");
 $("#hero-profile").setAttribute("aria-hidden","false");
 document.body.classList.add("profile-open");
}
function closeHeroProfile(){
 $("#hero-profile").classList.add("hidden");
 $("#hero-profile").setAttribute("aria-hidden","true");
 document.body.classList.remove("profile-open");
}
function renderSouvenirs(){
 const q=$("#souvenir-search").value.toLocaleLowerCase("ru");
 const rows=DB.souvenirs.filter(x=>(x.name+" "+x.type+" "+x.desc).toLocaleLowerCase("ru").includes(q));
 $("#souvenirs-list").innerHTML=rows.map(x=>card(x,"✦",x.type)).join("")||'<p class="muted">Ничего не найдено.</p>';
}
function show(view){
 document.querySelectorAll(".view").forEach(el=>el.classList.toggle("hidden",el.id!==`view-${view}`));
 document.querySelectorAll(".tab").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
 closeHeroProfile();
 window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
$("#hero-search").addEventListener("input",renderHeroes);
$("#souvenir-search").addEventListener("input",renderSouvenirs);
$("#hero-filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll("#hero-filters .filter").forEach(x=>x.classList.toggle("active",x===b));renderHeroes();});
$("#heroes-list").addEventListener("click",e=>{const b=e.target.closest("[data-hero]");if(b)openHeroProfile(b.dataset.hero);});
$("#hero-profile-close").addEventListener("click",closeHeroProfile);
$("#hero-profile").addEventListener("click",e=>{if(e.target.id==="hero-profile")closeHeroProfile();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeHeroProfile();});
renderHeroes();renderSouvenirs();
$("#bosses-list").innerHTML=DB.bosses.map(x=>card(x,"☠",x.tag)).join("");
$("#sources-list").innerHTML=DB.sources.map(x=>card(x,"↗",x.label)).join("");
async function loadLiveStats(){
 try{
  const response=await fetch("./data/dota-stats.json?ts="+Date.now(),{cache:"no-store"});
  if(!response.ok)throw new Error("Stats file unavailable");
  const data=await response.json();
  LIVE_STATS={heroes:data.heroes||{},checkedAt:data.checkedAt||null,sampleRuns:data.sampleRuns||null};
  const openName=$("#hero-profile-content")?.querySelector(".hero-banner-title h2")?.textContent;
  if(openName){
   const hero=DB.heroes.find(h=>h.name===openName);
   if(hero) $("#hero-live-stats").innerHTML=renderHeroStats(hero.name);
  }
  const count=Object.keys(LIVE_STATS.heroes).length;
  const sync=$("#sync-label");
  if(sync) sync.textContent=`Статистика: ${count} героев`;
 }catch(e){
  console.warn("StatsDota sync unavailable",e);
 }
}

async function loadOfficialNews(){
 const target=$("#official-news");
 try{
  const response=await fetch("./data/steam-news.json?ts="+Date.now(),{cache:"no-store"});
  if(!response.ok)throw new Error("Пока нет файла новостей");
  const data=await response.json();
  const items=Array.isArray(data.items)?data.items:[];
  target.innerHTML=items.slice(0,8).map(x=>`<article class="entry"><div class="entry-icon">↗</div><div class="entry-body"><b>${esc(x.title)}</b><span class="tag">${x.publishedAt?new Date(x.publishedAt*1000).toLocaleDateString("ru-RU"):""}</span><p>${esc((x.contents||"").slice(0,360))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Открыть новость ↗</a></div></article>`).join("")||'<p class="muted">Пока нет новостей в локальном снимке.</p>';
  $("#sync-label").textContent=data.checkedAt?"Новости проверены":"База v0.5.0";
 }catch(e){target.innerHTML='<p class="muted">Лента пока не загружена. Запусти GitHub Actions после публикации файлов.</p>';}
}
loadOfficialNews();
loadLiveStats();
$("#check-update").addEventListener("click",async()=>{
 const out=$("#app-update-result");out.textContent="Проверяю…";
 try{const r=await fetch("./version.json?ts="+Date.now(),{cache:"no-store"});const v=await r.json();out.textContent=`Установлена версия ${v.version}. Последнее обновление: ${v.updatedAt}.`;}
 catch{out.textContent="Не удалось проверить версию. Обнови страницу позже.";}
});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
