/* POKROV DOTA — automatic all-hero data layer; original palette preserved */
(() => {
  let DATA = null;
  const $ = (s, r=document) => r.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const RU = {
    "Aghanim's Scepter":"Скипетр Аганима","Kaya and Sange":"Кая и Сангэ",
    "Guardian Greaves":"Грейвы стража","Ristul's Devotion":"Преданность Ристула",
    "Assault Cuirass":"Кираса нападения","Daedalus":"Дедал",
    "Berserker's Sabatons":"Сапоги берсерка","Satanic":"Сатаник",
    "Hydra's Breath":"Дыхание гидры","Mjollnir":"Мьёлнир","Desolator":"Дезолятор",
    "Octarine Core":"Октарин","Aether Lens":"Линза эфира","Shiva's Guard":"Защита Шивы",
    "Crystalys":"Кристалис","Butterfly":"Бабочка","Specialist's Array":"Арсенал специалиста"
  };
  const images = () => [
    ...(DATA?.pages?.meta?.images || []),
    ...(DATA?.pages?.items?.images || [])
  ];
  const profileFor = name => DATA?.heroes?.[name] || null;
  function itemIcon(name) {
    const found = images().find(x => String(x.alt || "").toLowerCase() === name.toLowerCase() && x.src);
    if (found) return found.src;
    const slug = name.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
    return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${slug}.png`;
  }
  function itemMarkup(name) {
    const p = profileFor(name);
    const list = p?.items || [];
    if (!list.length) return `<div class="ref-empty"><b>Персональные предметы пока не опубликованы</b><p>Источник не предоставил список предметов для этого героя. Данные других героев не подставляются.</p><a href="https://statsdota.com/en/events/balagan-bezumiya" target="_blank" rel="noopener">Открыть StatsDota ↗</a></div>`;
    return `<div class="ref-item-list">${list.map((item,i)=>`<article class="ref-item-row"><img src="${esc(itemIcon(item))}" alt="" loading="lazy" onerror="this.classList.add('ref-icon-missing')"><div class="ref-item-main"><b>${esc(RU[item] || item)}</b>${RU[item]?`<small>${esc(item)}</small>`:""}</div><span class="ref-item-rank">${i+1}</span></article>`).join("")}</div><p class="ref-note">Предметы из меты героя StatsDota. Это не порядок покупки и не гарантия победы.</p>`;
  }
  function sectionByText(part) {
  return [...document.querySelectorAll("#hero-profile-content .hero-data-section")]
    .find(x =>
      x.dataset.refSection === part ||
      $("h3",x)?.textContent.toLowerCase().includes(part.toLowerCase())
    );
}

function setSection(part, heading, html) {
  const section = sectionByText(part);
  if (!section) return;

  section.dataset.refSection = part;

  section.querySelectorAll(":scope > .ref-section-content")
    .forEach(x => x.remove());

  const wrap = document.createElement("div");
  wrap.className = "ref-section-content";
  wrap.innerHTML = html;
  section.append(wrap);

  const h = $("h3",section);
  if (h) h.textContent = heading;
}
  function setSection(part, heading, html) {
    const section = sectionByText(part);
    if (!section) return;
    section.querySelectorAll(":scope > .ref-section-content").forEach(x=>x.remove());
    const wrap = document.createElement("div");
    wrap.className = "ref-section-content";
    wrap.innerHTML = html;
    section.append(wrap);
    const h = $("h3",section);
    if (h) h.textContent = heading;
  }
  function render(name) {
    const p = profileFor(name);
    setSection("ПОПУЛЯРНЫЕ ПРЕДМЕТЫ","▤ СБОРКА · ПРЕДМЕТЫ ГЕРОЯ",itemMarkup(name));
    const relics = `<div class="ref-relic-row">${Array.from({length:6},(_,i)=>`<div class="ref-relic-slot"><span>${i+1}</span><b>◇</b></div>`).join("")}</div><p class="ref-note">Рейтинг реликвий именно для этого героя в открытой статистике не найден.</p>`;
    setSection("РЕЛИКВИИ","⬡ РЕЛИКВИИ · ТОП-6",relics);
    setSection("СУВЕНИРЫ","♜ СУВЕНИРЫ · ЧТО БРАТЬ",`<div class="ref-tier-box">${["S","A","B"].map(t=>`<div class="ref-tier-row"><b class="ref-tier-badge ref-tier-${t.toLowerCase()}">${t}</b><div class="ref-tier-empty">Нет подтверждённого рейтинга для этого героя</div></div>`).join("")}</div>`);
    setSection("ЛУЧШИЕ НАПАРНИКИ","♟ ЛУЧШИЕ НАПАРНИКИ",`<div class="ref-partner-empty"><span>♟</span><div><b>Статистика связок не опубликована</b><p>Показываем только подтверждённые сочетания героев.</p></div></div>`);
    setSection("КАК ИГРАТЬ","◉ КАК ИГРАТЬ",`<div class="ref-tips"><p>Проверенная последовательность прокачки для этого героя пока не получена из источника.</p><a href="https://statsdota.com/en/events/balagan-bezumiya" target="_blank" rel="noopener">Открыть статистику режима ↗</a></div>`);
  }
  async function init() {
    try {
      const [guideRes, profileRes] = await Promise.all([
        fetch("./data/guide-data.json?ts="+Date.now(),{cache:"no-store"}),
        fetch("./data/hero-profiles.json?ts="+Date.now(),{cache:"no-store"})
      ]);
      if (!guideRes.ok || !profileRes.ok) throw new Error("Profile data is not available yet");
      const guide = await guideRes.json();
      const profiles = await profileRes.json();
      DATA = {...profiles,pages:guide.pages||{}};
      const original = window.openHeroProfile;
      if (typeof original === "function" && !original.__autoProfilesWrapped) {
        const wrapped = function(name) { original(name); render(name); };
        wrapped.__autoProfilesWrapped = true;
        window.openHeroProfile = wrapped;
      }
      const active = $("#hero-profile-content .hero-banner-title h2")?.textContent;
      if (active) render(active);
      const sync = $("#sync-label");
      if (sync) sync.textContent = `База героев: ${profiles.availableCount}/${profiles.heroCount}`;
    } catch (e) {
      console.warn("POKROV DOTA profile data:",e);
    }
  }
  window.addEventListener("load",init);
})();
