const DB = {
  patch: "7.42b",
  checked: "10.12.2026",
  heroes: [
    ["Bex & Bogg","free","Интеллект","Бесплатный герой Act II Finale"],
    ["Crystal Maiden","free","Интеллект","Стартовый герой"],
    ["Dark Seer","free","Интеллект","Стартовый герой"],
    ["Gyrocopter","free","Ловкость","Стартовый герой"],
    ["Hoodwink","free","Ловкость","Стартовый герой"],
    ["Kunkka","free","Сила","Стартовый герой"],
    ["Legion Commander","free","Сила","Стартовый герой"],
    ["Lina","free","Интеллект","Стартовый герой"],
    ["Timbersaw","free","Сила","Стартовый герой"],
    ["Axe","unlock","Сила","Открывается за 100 шестерёнок"],
    ["Kez","unlock","Ловкость","Открывается за 100 шестерёнок"],
    ["Largo","unlock","Универсальный","Открывается за 100 шестерёнок"],
    ["Marci","unlock","Универсальный","Открывается за 100 шестерёнок"],
    ["Mirana","unlock","Ловкость","Открывается за 100 шестерёнок"],
    ["Muerta","unlock","Интеллект","Открывается за 100 шестерёнок"],
    ["Snapfire","unlock","Универсальный","Открывается за 100 шестерёнок"],
    ["Sniper","unlock","Ловкость","Открывается за 100 шестерёнок"],
    ["Techies","unlock","Универсальный","Открывается за 100 шестерёнок"],
    ["Troll Warlord","unlock","Ловкость","Открывается за 100 шестерёнок"],
    ["Venomancer","unlock","Универсальный","Открывается за 100 шестерёнок"],
    ["Void Spirit","unlock","Универсальный","Открывается за 100 шестерёнок"],
    ["Arc Warden","unlock","Универсальный","Открывается за 100 шестерёнок"],
    ["Dawnbreaker","unlock","Сила","Открывается за 100 шестерёнок"],
    ["Dazzle","unlock","Универсальный","Открывается за 100 шестерёнок"],
    ["Invoker","unlock","Интеллект","Открывается за 100 шестерёнок"],
    ["Keeper of the Light","unlock","Интеллект","Открывается за 100 шестерёнок"],
    ["Mars","unlock","Сила","Открывается за 100 шестерёнок"],
    ["Oracle","unlock","Интеллект","Открывается за 100 шестерёнок"],
    ["Spirit Breaker","unlock","Сила","Открывается за 100 шестерёнок"],
    ["Ursa","unlock","Ловкость","Открывается за 100 шестерёнок"],
    ["Windranger","unlock","Универсальный","Открывается за 100 шестерёнок"]
  ].map(([name,tier,attr,note])=>({name,tier,attr,note})),
  souvenirs: [
    {name:"Shopkeeper's Favor",type:"Flex Pool",desc:"Указан в справочнике как универсальный сувенир из Flex Pool. Числовой эффект здесь пока не приводится."},
    {name:"Goblin's Greed",type:"Flex Pool",desc:"Указан в справочнике как универсальный сувенир из Flex Pool. Числовой эффект здесь пока не приводится."},
    {name:"Unicycle",type:"Flex Pool",desc:"Указан в справочнике как универсальный сувенир из Flex Pool. Числовой эффект здесь пока не приводится."},
    {name:"Ishkafel's Kaleidoscope",type:"Эксклюзив Dark Seer",desc:"Позволяет направлять Ion Shell на землю; в описании гайда указаны сокращённая длительность и замедление врагов внутри оболочек."},
    {name:"Damathryx' Belt",type:"Эксклюзив Dark Seer",desc:"Связан с Surge: затронутые юниты восстанавливают здоровье за пройденное расстояние."},
    {name:"Pocket Mirror",type:"Эксклюзив Dark Seer",desc:"Меняет взаимодействие Wall of Replica и создаёт иллюзию героя при применении заклинаний."},
    {name:"Quantum Knuckles",type:"Эксклюзив Dark Seer",desc:"Связан с Vacuum: притянутые враги дают временный бонус к интеллекту и атакам с cleave."}
  ],
  bosses: [
    {name:"Cogliacci",desc:"Финальный противник режима. Сторонний гайд описывает финальную встречу и дополнительную форму; точные фазы и значения требуют отдельной проверки.",tag:"Финал"},
    {name:"Puppet King",desc:"Персонаж и центральная фигура карнавала, упоминается в официальном описании. Детали его роли как босса требуют проверки по текущей версии.",tag:"Официальный лор"},
    {name:"Промежуточные боссы",desc:"Справочник режима указывает несколько боссов на маршруте. Имена и механики будут добавлены после отдельной сверки.",tag:"Данные уточняются"}
  ],
  guide: [
    {name:"Формат",desc:"Кооперативный PvE-режим на четырёх игроков; можно искать группу или играть с друзьями."},
    {name:"Повторяемость",desc:"Комнаты, противники и магические эффекты меняются от забега к забегу."},
    {name:"Сувениры",desc:"Подбираются по ходу забега и дают особые эффекты, меняющие способности и стиль игры."},
    {name:"Снаряжение",desc:"Предметы можно покупать и улучшать особыми аугментами, которые меняются между забегами."},
    {name:"Прогресс",desc:"Есть открываемые персонажи и постоянные улучшения, применяемые в следующих забегах."},
    {name:"Финальная цель",desc:"Продвигаться через испытания карнавала и подготовить команду к финальной встрече с Cogliacci."}
  ],
  sources: [
    {name:"Valve — Dark Carnival: Cosmic Chaos",desc:"Официальное описание Midway of Madness: кооператив на четырёх игроков, сувениры, аугменты и постоянные улучшения.",url:"https://www.dota2.com/cosmicchaos",label:"Официальный источник"},
    {name:"Midway of Madness — Compendium",desc:"Сторонняя база по ростеру, сувенирам и системам режима. Использована как справочный источник; сведения могут отличаться от игры.",url:"https://midwaymadness.org/",label:"Фанатская база"},
    {name:"Midway of Madness — Heroes",desc:"Список 31 героя, стоимость открытия и атрибуты по версии 7.42b.",url:"https://midwaymadness.org/hero",label:"Фанатская база"},
    {name:"Midway of Madness — How to Play",desc:"Правила и обзор прогрессии режима.",url:"https://midwaymadness.org/how-to-play",label:"Фанатский гайд"},
    {name:"Midwaywiki — Mechanics",desc:"Дополнительные сведения о механиках магазина и экономики.",url:"https://midwaywiki.com/mechanics/",label:"Фанатская wiki"}
  ],
  updates: [
    {name:"KSG DOTA v0.2.0",desc:"Добавлен ростер из 31 героя, начальный каталог сувениров, сведения о режиме, боссе-финале и ссылки на источники.",date:"10.12.2026"},
    {name:"KSG DOTA v0.1.0",desc:"Создана PWA-оболочка и опубликована на GitHub Pages.",date:"10.12.2026"}
  ]
};
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function card(x,icon="✦",extra=""){return `<article class="entry"><div class="entry-icon">${icon}</div><div class="entry-body"><b>${esc(x.name)}</b>${extra?`<span class="tag">${esc(extra)}</span>`:""}<p>${esc(x.desc||x.note||"")}</p></div></article>`;}
function renderHeroes(){
 const q=$("#hero-search").value.toLocaleLowerCase("ru");
 const f=document.querySelector("#hero-filters .active")?.dataset.filter||"all";
 const rows=DB.heroes.filter(h=>(f==="all"||h.tier===f)&&(h.name+" "+h.attr).toLocaleLowerCase("ru").includes(q));
 $("#hero-count").textContent=`Показано ${rows.length} из ${DB.heroes.length}`;
 $("#heroes-list").innerHTML=rows.map(h=>card({name:h.name,desc:`${h.attr} · ${h.note}`},h.tier==="free"?"♟":"✦",h.tier==="free"?"Бесплатный":"100 шестерёнок")).join("")||'<p class="muted">Ничего не найдено.</p>';
}
function renderSouvenirs(){
 const q=$("#souvenir-search").value.toLocaleLowerCase("ru");
 const rows=DB.souvenirs.filter(x=>(x.name+" "+x.type+" "+x.desc).toLocaleLowerCase("ru").includes(q));
 $("#souvenirs-list").innerHTML=rows.map(x=>card(x,"✦",x.type)).join("")||'<p class="muted">Ничего не найдено.</p>';
}
function renderList(target,items,icon){$(target).innerHTML=items.map(x=>card(x,icon,x.tag||"")).join("");}
function show(view){
 document.querySelectorAll(".view").forEach(el=>el.classList.toggle("hidden",el.id!==`view-${view}`));
 document.querySelectorAll(".tab").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
 window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
$("#hero-search").addEventListener("input",renderHeroes);
$("#souvenir-search").addEventListener("input",renderSouvenirs);
$("#hero-filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll("#hero-filters .filter").forEach(x=>x.classList.toggle("active",x===b));renderHeroes();});
renderHeroes();renderSouvenirs();renderList("#bosses-list",DB.bosses,"☠");renderList("#guide-list",DB.guide,"➤");renderList("#sources-list",DB.sources,"↗");
$("#updates-list").innerHTML=DB.updates.map(x=>`<article class="entry"><div class="entry-icon">↻</div><div class="entry-body"><b>${esc(x.name)}</b><span class="tag">${esc(x.date)}</span><p>${esc(x.desc)}</p></div></article>`).join("");
async function loadOfficialNews(){
 const target=$("#official-news"); if(!target)return;
 target.innerHTML='<p class="muted">Загружаю последние официальные новости Dota 2…</p>';
 try{
  const response=await fetch("./data/steam-news.json",{cache:"no-store"});
  if(!response.ok)throw new Error("Файл новостей пока не опубликован");
  const data=await response.json(); const items=Array.isArray(data.items)?data.items:[];
  const stamp=data.checkedAt?new Date(data.checkedAt).toLocaleString("ru-RU"):"проверка ещё не выполнялась";
  const status=$("#last-sync"); if(status)status.textContent=`Последняя проверка: ${stamp}`;
  target.innerHTML=`<div class="section-head"><div><small>STEAM WEB API · APP 570</small><h2>Официальные новости Dota 2</h2></div></div>`+
   (items.length?items.slice(0,12).map(item=>`<article class="entry"><div class="entry-icon">↗</div><div class="entry-body"><b>${esc(item.title)}</b><span class="tag">${item.publishedAt?new Date(item.publishedAt*1000).toLocaleDateString("ru-RU"):""}</span><p>${esc(item.contents||item.feed||"Открыть публикацию Steam.")}</p><p><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">Открыть источник ↗</a></p></div></article>`).join(""):'<p class="muted">Пока нет сохранённых публикаций. Дождитесь первого запуска GitHub Actions.</p>');
 }catch(error){target.innerHTML=`<p class="muted">Новости пока недоступны: ${esc(error.message)}. После первого запуска GitHub Actions здесь появится лента.</p>`;}
}
loadOfficialNews();

$("#check-update").addEventListener("click",async()=>{
 const out=$("#app-update-result");out.textContent="Проверяю версию приложения…";
 try{const r=await fetch("./version.json",{cache:"no-store"});if(!r.ok)throw Error();const v=await r.json();out.textContent=`Установлена версия ${v.version}. ${v.note||""}`;}
 catch{out.textContent="Не удалось проверить version.json. Игровая база от этой кнопки не обновляется.";}
});
if("serviceWorker"in navigator&&location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
