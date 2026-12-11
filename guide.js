/* POKROV DOTA visual guide layer — image cards, no raw page-text dumps */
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
  const tidy = s => String(s||'').replace(/\s+/g,' ').trim();
  const allImages = key => (DATA?.pages?.[key]?.images || []).filter(x => x.src && /^https?:\/\//i.test(x.src));
  const cardImage = (x, i) => {
    const title = tidy(x.alt || x.title || x.context || `Материал ${i+1}`);
    const desc = tidy(x.context || '').slice(0,180);
    return `<article class="visual-guide-card">
      <div class="visual-guide-art"><img src="${esc(x.src)}" alt="${esc(title)}" loading="lazy" onerror="this.closest('.visual-guide-card').classList.add('image-missing')"></div>
      <div class="visual-guide-copy"><b>${esc(title)}</b>${desc && desc.toLowerCase() !== title.toLowerCase() ? `<p>${esc(desc)}</p>`:''}</div>
    </article>`;
  };
  const pageCards = (keys, limit=18) => {
    const seen = new Set(), out=[];
    for (const key of keys) for (const x of allImages(key)) {
      const k=x.src;
      if(seen.has(k)) continue;
      seen.add(k); out.push(x);
      if(out.length>=limit) return out;
    }
    return out;
  };
  function section(titlePart,title,html){
    const sections=[...document.querySelectorAll('#hero-profile-content .hero-data-section')];
    const s=sections.find(x=>x.querySelector('h3')?.textContent.toLowerCase().includes(titlePart.toLowerCase()));
    if(!s)return;
    s.querySelector('h3').textContent=title;
    s.querySelectorAll(':scope > .guide-visual-panel').forEach(x=>x.remove());
    const wrap=document.createElement('div');wrap.className='guide-visual-panel';wrap.innerHTML=html;s.append(wrap);
  }
  function renderProfile(name){
    if(!DATA)return;
    const relics=pageCards(['items','antiques'],12);
    const souvenirs=pageCards(['souvenirs'],24);
    const builds=pageCards(['meta','builds','items'],16);
    const bosses=pageCards(['bosses'],12);
    section('РЕЛИКВИИ','⬡ РЕЛИКВИИ И ПРЕДМЕТЫ',
      `<div class="visual-guide-grid">${relics.map(cardImage).join('') || '<p class="guide-note">В источнике не удалось получить изображения предметов. Открой каталог по ссылке ниже.</p>'}</div>
       ${sourceLink(SOURCES.items,'Предметы, реликвии и рецепты')}${sourceLink(SOURCES.antiques,'Каталог антиквариата')}`);
    section('СУВЕНИРЫ','✦ СУВЕНИРЫ · КАТАЛОГ',
      `<div class="visual-guide-grid">${souvenirs.map(cardImage).join('') || '<p class="guide-note">Источник не предоставил изображения сувениров в доступной разметке.</p>'}</div>
       ${sourceLink(SOURCES.souvenirs,'Все сувениры')}`);
    section('ПОПУЛЯРНЫЕ ПРЕДМЕТЫ','▤ СБОРКИ И ПРЕДМЕТЫ',
      `<div class="visual-guide-grid">${builds.map(cardImage).join('') || '<p class="guide-note">Изображения сборок пока недоступны. Смотри актуальную мету в источнике.</p>'}</div>
       ${sourceLink(SOURCES.meta,'Мета героев и предметов')}${sourceLink(SOURCES.builds,'Сборки игроков')}`);
    section('ЛУЧШИЕ НАПАРНИКИ','♟ НАПАРНИКИ',
      `<p class="guide-note">Проверенный рейтинг сочетаний четырёх героев источник не предоставляет. Портреты команды не будем выдавать за статистику синергии.</p>${sourceLink(SOURCES.meta,'Мета героев')}`);
    section('КАК ИГРАТЬ','◉ БОССЫ И МЕХАНИКИ',
      `<div class="visual-guide-grid">${bosses.map(cardImage).join('') || '<p class="guide-note">Изображения встреч не найдены в разметке источника.</p>'}</div>
       ${sourceLink(SOURCES.bosses,'Бестиарий и боссы')}`);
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
        const cards=pageCards(['meta','builds','items'],12);
        box.innerHTML=`<b>Актуальные сборки · визуальный каталог</b><div class="visual-guide-grid">${cards.map(cardImage).join('') || '<p class="guide-note">Изображения появятся после обновления снимков источников.</p>'}</div>${sourceLink(SOURCES.meta,'Мета героев')}${sourceLink(SOURCES.builds,'Сборки игроков')}${sourceLink(SOURCES.items,'Предметы и рецепты')}`;
        builds.append(box);
      }
    }catch(e){console.warn('Visual guide data unavailable',e);}
  }
  window.addEventListener('load',load);
})();
