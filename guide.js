
/* POKROV DOTA live guide layer */
(() => {
  const SOURCES = {
    meta:'https://statsdota.com/en/events/balagan-bezumiya/meta',
    items:'https://statsdota.com/en/events/balagan-bezumiya/items',
    souvenirs:'https://midwaymadness.org/souvenirs',
    builds:'https://midwaymadness.org/builds',
    antiques:'https://midwaymadness.org/antiques',
    bosses:'https://midwaymadness.org/bosses'
  };
  let DATA = null;
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sourceLink = (url,label) => `<a class="guide-source" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  const linesFor = (text, query, max=8) => {
    const lines=String(text||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);
    const q=query.toLowerCase();
    let i=lines.findIndex(x=>x.toLowerCase().includes(q));
    if(i<0) return [];
    return lines.slice(Math.max(0,i-1),Math.min(lines.length,i+max)).filter(x=>x.length>2).slice(0,max);
  };
  function section(titlePart,title,html){
    const sections=[...document.querySelectorAll('#hero-profile-content .hero-data-section')];
    const s=sections.find(x=>x.querySelector('h3')?.textContent.toLowerCase().includes(titlePart.toLowerCase()));
    if(!s)return;
    s.querySelector('h3').textContent=title;
    const old=s.querySelector(':scope > .guide-panel'); if(old)old.remove();
    const wrap=document.createElement('div');wrap.className='guide-panel';wrap.innerHTML=html;s.append(wrap);
  }
  function renderProfile(name){
    if(!DATA)return;
    const meta=DATA.pages?.meta?.text||'';
    const items=DATA.pages?.items?.text||'';
    const souvenir=DATA.pages?.souvenirs?.text||'';
    const heroLines=linesFor(meta,name,12);
    const itemLines=linesFor(items,'Recipes of all items',14);
    const souvenirLines=linesFor(souvenir,name,10);
    section('РЕЛИКВИИ','✦ ПРЕДМЕТЫ И РЕЛИКВИИ · ОБНОВЛЯЕМАЯ БАЗА',
      `<p class="guide-note">Данные каталога и предметов обновляются автоматически из внешних справочников. Статистика предметов не доказывает причинный эффект.</p>${itemLines.map((x,i)=>`<div class="guide-row"><span class="guide-rank">${i+1}</span><div><b>${esc(x)}</b></div></div>`).join('')||'<p class="guide-note">Подробный каталог смотри в источнике.</p>'}${sourceLink(SOURCES.items,'Рецепты, компоненты и стоимость')}`);
    section('СУВЕНИРЫ','✦ СУВЕНИРЫ · КАТАЛОГ И ПУЛЫ ГЕРОЕВ',
      `${souvenirLines.map((x,i)=>`<div class="guide-row"><span class="guide-rank">${i+1}</span><div><b>${esc(x)}</b></div></div>`).join('')||'<p class="guide-note">Пул сувениров конкретного героя доступен в полном каталоге. В приложении не подменяем его непроверенным списком.</p>'}${sourceLink(SOURCES.souvenirs,'Все сувениры и усиления')}`);
    section('ПОПУЛЯРНЫЕ ПРЕДМЕТЫ','▤ АКТУАЛЬНАЯ СБОРКА · STATS DOTA',
      `${heroLines.map((x,i)=>`<div class="guide-row"><span class="guide-rank">${i+1}</span><div><b>${esc(x)}</b></div></div>`).join('')||'<p class="guide-note">Отдельная карточка героя доступна в актуальной базе сборок.</p>'}<p class="guide-note">Сборки обновляются по свежей выборке забегов. Порядок в списке не обязательно означает порядок покупки.</p>${sourceLink(SOURCES.meta,'Актуальная мета и сборки')}${sourceLink(SOURCES.builds,'Победные сборки игроков')}`);
    section('ЛУЧШИЕ НАПАРНИКИ','♟ КОМАНДА И СИНЕРГИЯ',
      `<p class="guide-note">В открытом агрегате StatsDota нет надёжной статистики конкретных сочетаний четырёх героев. Не показываем выдуманный рейтинг напарников.</p>${sourceLink('https://midwaymadness.org/','Командные составы и тир-листы')}`);
    section('КАК ИГРАТЬ','◉ ГАЙД И МЕХАНИКИ',
      `<p class="guide-note">Правила, усиления, боссы и пулы обновляются по справочнику режима. Для патч-зависимых значений открой актуальную карточку.</p>${sourceLink(SOURCES.bosses,'Боссы и встречи')}${sourceLink(SOURCES.antiques,'Антиквариат, рецепты и пулы')}`);
  }
  async function load(){
    try{
      const r=await fetch('./data/guide-data.json?ts='+Date.now(),{cache:'no-store'});
      if(!r.ok)throw Error('guide-data unavailable');
      DATA=await r.json();
      const label=document.querySelector('#sync-label');
      if(label)label.textContent=`Гайды обновлены · ${DATA.checkedAt?new Date(DATA.checkedAt).toLocaleDateString('ru-RU'):''}`;
      const original=window.openHeroProfile;
      if(typeof original==='function'&&!original.__liveGuideWrapped){
        const wrapped=function(name){original(name);renderProfile(name);};
        wrapped.__liveGuideWrapped=true;window.openHeroProfile=wrapped;
      }
      const active=document.querySelector('#hero-profile-content .hero-banner-title h2')?.textContent;
      if(active)renderProfile(active);
      const builds=document.querySelector('#view-builds');
      if(builds&&!builds.querySelector('.live-guide-links')){
        const box=document.createElement('div');box.className='notice live-guide-links';
        box.innerHTML=`<b>Актуальные сборки и база режима</b><p>Автоматический снимок справочников обновляется по расписанию. Полные карточки, фильтры по сложности и победные матчи доступны в первоисточниках.</p>${sourceLink(SOURCES.meta,'Мета героев и предметов')}${sourceLink(SOURCES.builds,'Победные сборки игроков')}${sourceLink(SOURCES.items,'Рецепты и стоимость')}`;
        builds.append(box);
      }
    }catch(e){console.warn('Live guide data unavailable',e);}
  }
  window.addEventListener('load',load);
})();
