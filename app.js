const starterData = {
  heroes: [
    {name:"Каталог героев", desc:"Список героев режима появится после подключения проверенного источника.", icon:"♟"},
    {name:"Сборки и роли", desc:"Сборки будут помечаться патчем и датой проверки.", icon:"⚔"}
  ],
  relics: [
    {name:"Каталог реликвий", desc:"Описания, редкость и эффекты будут добавлены из проверенной базы.", icon:"✦"},
    {name:"Синергии", desc:"Связки реликвий и героев — после проверки игровых данных.", icon:"◇"}
  ],
  bosses: [
    {name:"Тактики боссов", desc:"Механики, фазы и рекомендации будут добавлены после верификации.", icon:"☠"}
  ],
  updates: [
    {name:"Старт проекта", desc:"Создана оболочка PWA. Игровые данные пока не подключены.", icon:"↻", date:new Date().toLocaleDateString("ru-RU")}
  ]
};
const $ = s => document.querySelector(s);
function renderList(target, items){
  $(target).innerHTML = items.map(x=>`<article class="entry"><div class="entry-icon">${x.icon||"✦"}</div><div><b>${escapeHtml(x.name)}</b><p>${escapeHtml(x.desc||"")}</p></div></article>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function show(view){
  document.querySelectorAll(".view").forEach(el=>el.classList.toggle("hidden",el.id!==`view-${view}`));
  document.querySelectorAll(".tab").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
renderList("#heroes-list",starterData.heroes);
renderList("#relics-list",starterData.relics);
renderList("#bosses-list",starterData.bosses);
renderList("#updates-list",starterData.updates);
function filterList(input, data, target){
  $(input).addEventListener("input",e=>{
    const q=e.target.value.toLocaleLowerCase("ru");
    renderList(target,data.filter(x=>(x.name+" "+x.desc).toLocaleLowerCase("ru").includes(q)));
  });
}
filterList("#hero-search",starterData.heroes,"#heroes-list");
filterList("#relic-search",starterData.relics,"#relics-list");
$("#check-update").addEventListener("click",async()=>{
  const result=$("#app-update-result");
  result.textContent="Проверяется версия оболочки…";
  try{
    const r=await fetch("./version.json",{cache:"no-store"});
    if(!r.ok) throw new Error("version.json не опубликован");
    const v=await r.json();
    result.textContent=`Версия оболочки: ${v.version||"не указана"}. ${v.note||""}`;
  }catch(e){result.textContent="Проверка обновлений приложения пока не подключена. Для автоматических игровых обновлений нужен серверный источник данных.";}
});
if("serviceWorker" in navigator && location.protocol!=="file:"){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
