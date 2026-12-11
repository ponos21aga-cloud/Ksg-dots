/* POKROV DOTA — per-hero Midway builds */
(() => {
  const SOURCES = {
    meta:'https://statsdota.com/en/events/balagan-bezumiya/meta',
    builds:'https://midwaymadness.org/builds',
    items:'https://statsdota.com/en/events/balagan-bezumiya/items'
  };
  const HEROES = [
    'Largo','Legion Commander','Marci','Mirana','Hoodwink','Venomancer',
    'Timbersaw','Dark Seer','Muerta','Kunkka','Axe','Sniper','Gyrocopter',
    'Lina','Crystal Maiden','Troll Warlord','Void Spirit','Snapfire','Kez',
    'Techies','Windranger','Invoker','Ursa','Mars','Spirit Breaker',
    'Dawnbreaker','Arc Warden','Dazzle','Keeper of the Light','Oracle'
  ];
  const RU = {
    "Aghanim's Scepter":"Скипетр Аганима","Kaya and Sange":"Кая и Сангэ",
    "Guardian Greaves":"Грейвы стража","Ristul's Devotion":"Преданность Ристула",
    "Assault Cuirass":"Кираса нападения","Daedalus":"Дедал",
    "Berserker's Sabatons":"Сапоги берсерка","Satanic":"Сатаник",
    "Hydra's Breath":"Дыхание гидры","Mjollnir":"Мьёлнир",
    "Desolator":"Дезолятор","Octarine Core":"Октарин",
    "Aether Lens":"Линза эфира","Shiva's Guard":"Защита Шивы",
    "Crystalys":"Кристалис","Phase Boots":"Фазовые сапоги",
    "Power Treads":"Силовые сапоги","Ballista":"Баллиста",
    "Parasma":"Парасма","Timeless Relic":"Вневременная реликвия",
    "Spell Prism":"Призма заклинаний","Watcher's Gaze":"Взгляд наблюдателя",
    "Trident":"Трезубец","Treads of Ermacor":"Сапоги Эрмакора",
    "Wand Of The Brine":"Жезл глубин","Slippers of the Abyss":"Тапочки бездны",
    "Paladin Sword":"Меч паладина","Enchanted Quiver":"Зачарованный колчан",
    "Dragon Lance":"Копьё дракона","recipe scroll":"свиток рецепта"
  };
  let DATA = null;
  const $ = (s,root=document)=>root.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tidy = s => String(s||'').replace(/\s+/g,' ').trim();
  const images = () => [...(DATA?.pages?.meta?.images||[]), ...(DATA?.pages?.items?.images||[])];
  function heroBuild(name) {
    const text = DATA?.pages?.meta?.text || '';
    const at = text.indexOf(name);
    if (at < 0) return null;
    const end = text.indexOf('Guide:', at);
    const block = text.slice(at, end > at ? end : at + 800);
    const match = block.match(/Items:\s*([^]+?)(?:Guide:|$)/);
    if (!match) return null;
    const names = match[1].split(',').map(tidy).filter(Boolean).slice(0,6);
    return names.length ? names : null;
  }
  function itemIcon(name) {
    const found = images().find(x => tidy(x.alt).toLowerCase() === name.toLowerCase() && x.src);
    return found?.src || '';
  }
  function buildMarkup(name) {
    const list = heroBuild(name);
    const checked = DATA?.pages?.meta?.fetchedAt || DATA?.checkedAt;
    const date = checked ? new Date(checked).toLocaleDateString('ru-RU') : 'дата неизвестна';
    if (!list) return `<div class="pd-build-empty"><b>Персональная сборка пока не найдена</b><p>StatsDota не включил этого героя в опубликованный топ сборок. Не будем подставлять ему чужие предметы.</p><a href="${SOURCES.meta}" target="_blank" rel="noopener">Проверить мету StatsDota ↗</a></div>`;
    return `<div class="pd-build-head"><span>ПРЕДМЕТЫ ИЗ ЗАБЕГОВ ЭТОГО ГЕРОЯ</span><small>Снимок источника: ${date}</small></div>
      <div class="pd-build-items">${list.map((item,i)=>{
        const icon=itemIcon(item), ru=RU[item]||item;
        return `<div class="pd-build-item">${icon?`<img src="${esc(icon)}" alt="" loading="lazy">`:'<span class="pd-build-placeholder">◇</span>'}<div><b>${esc(ru)}</b>${ru!==item?`<small>${esc(item)}</small>`:''}</div><em>${i+1}</em></div>`;
      }).join('')}</div>
      <p class="pd-build-note">Это наиболее часто указанные предметы в статистике победных забегов, не гарантированный порядок покупки. Источник не публикует здесь последовательность сборки.</p>
      <a class="pd-build-source" href="${SOURCES.meta}" target="_blank" rel="noopener">Источник: StatsDota · мета режима ↗</a>`;
  }
  function replaceSection(titlePart,title,html) {
    const sections=[...document.querySelectorAll('#hero-profile-content .hero-data-section')];
    const s=sections.find(x=>$( 'h3',x)?.textContent.toLowerCase().includes(titlePart.toLowerCase()));
    if(!s)return;
    s.querySelectorAll(':scope > .pd-build-panel, :scope > .guide-visual-panel').forEach(x=>x.remove());
    const wrap=document.createElement('div');wrap.className='pd-build-panel';wrap.innerHTML=html;s.append(wrap);
    const h=$('h3',s);if(h)h.textContent=title;
  }
  function renderProfile(name) {
    replaceSection('ПОПУЛЯРНЫЕ ПРЕДМЕТЫ','⚒ СБОРКА ЭТОГО ГЕРОЯ',buildMarkup(name));
    replaceSection('РЕЛИКВИИ','⬡ РЕЛИКВИИ И ПРЕДМЕТЫ',
      `<p class="pd-build-note">Статистика реликвий по конкретному герою в доступном источнике отдельно не опубликована.</p><a class="pd-build-source" href="${SOURCES.items}" target="_blank" rel="noopener">Каталог предметов и рецептов ↗</a>`);
    replaceSection('СУВЕНИРЫ','✦ СУВЕНИРЫ',
      `<p class="pd-build-note">Подтверждённый персональный рейтинг сувениров для этого героя пока не получен. Не показываем общие предметы вместо сувениров.</p>`);
    replaceSection('КАК ИГРАТЬ','◉ НАВЫКИ И ТАКТИКА',
      `<p class="pd-build-note">Проверенная последовательность прокачки способностей для этого героя в текущем режиме пока не загружена.</p><a class="pd-build-source" href="${SOURCES.builds}" target="_blank" rel="noopener">Сборки игроков Midway of Madness ↗</a>`);
  }
  function renderBuildDirectory() {
    const target=$('#view-builds'); if(!target || target.querySelector('.pd-build-directory'))return;
    const wrap=document.createElement('div');wrap.className='pd-build-directory';
    wrap.innerHTML=`<h3>СБОРКИ ПО ГЕРОЯМ</h3><p>Выбери героя — откроется его персональный список предметов из статистики режима.</p><div class="pd-build-directory-grid">${HEROES.map(name=>`<button type="button" data-pd-hero="${esc(name)}">${esc(name)} <span>Открыть →</span></button>`).join('')}</div>`;
    target.append(wrap);
    wrap.addEventListener('click',e=>{
      const b=e.target.closest('[data-pd-hero]');if(!b)return;
      const name=b.dataset.pdHero;
      if(typeof window.openHeroProfile==='function')window.openHeroProfile(name);
      else document.querySelector(`[data-hero="${CSS.escape(name)}"]`)?.click();
    });
  }
  async function load() {
    try {
      const r=await fetch('./data/guide-data.json?ts='+Date.now(),{cache:'no-store'});
      if(!r.ok)throw Error('guide-data unavailable');
      DATA=await r.json();
      const label=$('#sync-label');
      if(label)label.textContent=`Мета героев · ${DATA.checkedAt?new Date(DATA.checkedAt).toLocaleDateString('ru-RU'):''}`;
      const original=window.openHeroProfile;
      if(typeof original==='function'&&!original.__personalBuildWrapped){
        const wrapped=function(name){original(name);renderProfile(name);};
        wrapped.__personalBuildWrapped=true;window.openHeroProfile=wrapped;
      }
      const active=$('#hero-profile-content .hero-banner-title h2')?.textContent;
      if(active)renderProfile(active);
      renderBuildDirectory();
    } catch(e) { console.warn('Personal builds unavailable',e); }
  }
  window.addEventListener('load',load);
})();
