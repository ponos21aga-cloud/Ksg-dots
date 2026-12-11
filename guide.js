/* POKROV DOTA — per-hero reference layout, original palette preserved */
(() => {
  const SOURCES = {
    meta: 'https://statsdota.com/en/events/balagan-bezumiya/meta',
    builds: 'https://midwaymadness.org/builds',
    items: 'https://statsdota.com/en/events/balagan-bezumiya/items'
  };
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
    "Dragon Lance":"Копьё дракона","Radiance":"Радиация"
  };
  let DATA = null;
  const $ = (s, r=document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tidy = s => String(s || '').replace(/\s+/g,' ').trim();
  const images = () => [
    ...(DATA?.pages?.meta?.images || []),
    ...(DATA?.pages?.items?.images || []),
    ...(DATA?.pages?.builds?.images || [])
  ];

  function heroItems(heroName) {
    const text = DATA?.pages?.meta?.text || '';
    const sectionStart = text.indexOf('Best heroes in Midway of Madness');
    const from = sectionStart >= 0 ? sectionStart : 0;
    const tail = text.slice(from);
    const escaped = heroName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(?:^|\\s)(?:\\d+\\.)?' + escaped + '(?=Top|Strong|Unlocked|win share)', 'i');
    const match = re.exec(tail);
    if (!match) return [];
    const start = match.index + match[0].length;
    const itemAt = tail.indexOf('Items:', start);
    if (itemAt < 0 || itemAt - start > 240) return [];
    const end = tail.indexOf('Guide:', itemAt);
    if (end < 0) return [];
    return tail.slice(itemAt + 6, end).split(',').map(tidy).filter(Boolean).slice(0, 8);
  }

  function itemIcon(name) {
    const found = images().find(x => tidy(x.alt).toLowerCase() === name.toLowerCase() && x.src);
    if (found) return found.src;
    const slug = name.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
    return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${slug}.png`;
  }

  function itemListMarkup(heroName) {
    const list = heroItems(heroName);
    if (!list.length) return `<div class="ref-empty"><b>Персональная сборка не найдена</b><p>StatsDota пока не публикует список предметов для этого героя. Чужая сборка не подставляется.</p><a href="${SOURCES.meta}" target="_blank" rel="noopener">Открыть мету режима ↗</a></div>`;
    return `<div class="ref-item-list">${list.map((item, i) => `
      <article class="ref-item-row">
        <img src="${esc(itemIcon(item))}" alt="" loading="lazy" onerror="this.classList.add('ref-icon-missing')">
        <div class="ref-item-main">
          <b>${esc(RU[item] || item)}</b>
          ${RU[item] ? `<small>${esc(item)}</small>` : ''}
          <div class="ref-item-track"><i></i></div>
        </div>
        <span class="ref-item-rank">${i + 1}</span>
      </article>`).join('')}</div>
      <p class="ref-note">Предметы взяты из статистики забегов этого героя. Это не порядок покупки: источник не публикует последовательность сборки или проценты побед по каждому предмету.</p>`;
  }

  function replaceSection(titlePart, title, html) {
    const sections = [...document.querySelectorAll('#hero-profile-content .hero-data-section')];
    const section = sections.find(x => $('h3', x)?.textContent.toLowerCase().includes(titlePart.toLowerCase()));
    if (!section) return;
    section.querySelectorAll(':scope > .ref-section-content').forEach(x => x.remove());
    const content = document.createElement('div');
    content.className = 'ref-section-content';
    content.innerHTML = html;
    section.append(content);
    const heading = $('h3', section);
    if (heading) heading.textContent = title;
  }

  function renderHero(heroName) {
    replaceSection('РЕЛИКВИИ', '⬡ РЕЛИКВИИ · ТОП-6 ПО ПОРЯДКУ',
      `<div class="ref-relic-row">${Array.from({length:6}, (_,i) => `<div class="ref-relic-slot"><span>${i+1}</span><b>◇</b></div>`).join('')}</div><p class="ref-note">Подтверждённый рейтинг реликвий именно для ${esc(heroName)} пока недоступен.</p>`);
    replaceSection('СУВЕНИРЫ', '♜ СУВЕНИРЫ · ЧТО БРАТЬ',
      `<div class="ref-tier-box">${['S','A','B'].map(t => `<div class="ref-tier-row"><b class="ref-tier-badge ref-tier-${t.toLowerCase()}">${t}</b><div class="ref-tier-empty">Нет проверенного рейтинга для этого героя</div></div>`).join('')}</div>`);
    replaceSection('ПОПУЛЯРНЫЕ ПРЕДМЕТЫ', '▤ СБОРКА · ПРЕДМЕТЫ ГЕРОЯ', itemListMarkup(heroName));
    replaceSection('ЛУЧШИЕ НАПАРНИКИ', '♟ ЛУЧШИЕ НАПАРНИКИ',
      `<div class="ref-partner-empty"><span>♟</span><div><b>Данные о связках не опубликованы</b><p>Здесь появятся герои-партнёры и показатели, когда источник предоставит статистику.</p></div></div>`);
    replaceSection('КАК ИГРАТЬ', '◉ КАК ИГРАТЬ',
      `<div class="ref-tips"><p>Проверенная последовательность прокачки и тактика для этого героя в текущем режиме пока не загружены.</p><a href="${SOURCES.builds}" target="_blank" rel="noopener">Открыть сборки игроков Midway ↗</a></div>`);
  }

  function renderDirectory() {
    const target = $('#view-builds');
    if (!target || target.querySelector('.ref-build-directory')) return;
    const names = ['Largo','Legion Commander','Marci','Mirana','Hoodwink','Venomancer','Timbersaw','Dark Seer','Muerta','Kunkka','Axe','Sniper','Gyrocopter','Lina','Crystal Maiden','Troll Warlord','Void Spirit','Snapfire','Kez','Techies','Windranger','Invoker','Ursa','Mars','Spirit Breaker','Dawnbreaker','Arc Warden','Dazzle','Keeper of the Light','Oracle'];
    const box = document.createElement('div');
    box.className = 'ref-build-directory';
    box.innerHTML = `<h3>СБОРКИ ПО ГЕРОЯМ</h3><p>Выбери героя, чтобы открыть его статистику предметов.</p><div class="ref-build-grid">${names.map(n => `<button type="button" data-ref-hero="${esc(n)}">${esc(n)} <span>→</span></button>`).join('')}</div>`;
    target.append(box);
    box.addEventListener('click', e => {
      const button = e.target.closest('[data-ref-hero]');
      if (button) window.openHeroProfile?.(button.dataset.refHero);
    });
  }

  async function init() {
    try {
      const response = await fetch('./data/guide-data.json?ts=' + Date.now(), {cache:'no-store'});
      if (!response.ok) throw new Error('Guide data unavailable');
      DATA = await response.json();
      const original = window.openHeroProfile;
      if (typeof original === 'function' && !original.__refLayoutWrapped) {
        const wrapped = function(name) {
          original(name);
          renderHero(name);
        };
        wrapped.__refLayoutWrapped = true;
        window.openHeroProfile = wrapped;
      }
      const activeName = $('#hero-profile-content .hero-banner-title h2')?.textContent;
      if (activeName) renderHero(activeName);
      renderDirectory();
    } catch (error) {
      console.warn('POKROV DOTA hero layout:', error);
    }
  }
  window.addEventListener('load', init);
})();
