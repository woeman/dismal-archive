(() => {
  const catalog = document.getElementById('catalog');
  const version = new URL(document.currentScript.src).search;
  const anthology = [
    { id: 'looking', title: 'I · The Art of Looking', introduction: 'Ordinary human gestures, observed from the skirting board.' },
    { id: 'authority', title: 'II · The Uses of Authority', introduction: 'Who owns the daylight, writes the rule, or gets to explain the war?' },
    { id: 'crossings', title: 'III · Crossings', introduction: 'Voyages, retrievals, and the places the Quen come to call home.' }
  ];
  const companions = { id: 'companions', title: 'Companion Readers', introduction: 'Two compulsory readers from the stranger corners of the Quen syllabus.' };

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }

  function reader(work) {
    return 'reader.html?id=' + encodeURIComponent(work.id);
  }

  function hook(work) {
    return esc(work.description || work.feature?.description);
  }

  function poster(work, index, total) {
    const feature = work.feature;
    const titleId = 'feature-title-' + index;
    return `<article class="lead-folio" role="group" aria-roledescription="slide"
        aria-label="${index + 1} of ${total}" ${index ? 'inert aria-hidden="true"' : ''}>
      <a class="work featured-work" href="${reader(work)}" aria-labelledby="${titleId}">
        <img class="featured-portrait" src="${esc(feature.image)}" alt="${esc(feature.alt)}"
             width="1536" height="1024" fetchpriority="${index ? 'low' : 'high'}">
        <div class="featured-copy">
          <div><h3 id="${titleId}">${esc(work.title)}</h3>
            ${feature.byline ? `<div class="featured-authors">${esc(feature.byline)}</div>` : ''}
            <p>${hook(work)}</p>
          </div>
          <span class="open">Read the folio</span>
        </div>
      </a>
      <a class="poster-link" href="${esc(feature.image)}" aria-label="View the full poster for ${esc(work.title)}">View poster</a>
    </article>`;
  }

  function featureSpread(works) {
    if (!works.length) return '';
    return `<section class="feature-spread" aria-roledescription="carousel" aria-labelledby="feature-heading">
      <div class="contents-rule"><h2 id="feature-heading">Featured folios</h2><a href="#shelves">Browse by shelf <span aria-hidden="true">↓</span></a></div>
      ${works.length > 1 ? `<div class="poster-controls">
        <button type="button" data-rotation>Pause rotation</button>
        <div class="poster-paging">
          <button type="button" data-previous aria-label="Previous poster">←</button>
          <span class="poster-count">1 / ${works.length}</span>
          <button type="button" data-next aria-label="Next poster">→</button>
        </div>
      </div>` : ''}
      <div class="poster-window"><div class="poster-track">${works.map((work, i) => poster(work, i, works.length)).join('')}</div></div>
      ${works.length > 1 ? `<div class="poster-index" role="group" aria-label="Choose a featured folio">
        ${works.map((work, i) => `<button type="button" data-poster="${i}" aria-label="Show ${esc(work.title)}" ${i ? '' : 'aria-current="true"'}>${esc(work.feature.shortTitle || work.title)}</button>`).join('')}
      </div><span class="poster-status" role="status"></span>` : ''}
    </section>`;
  }

  function startRotation() {
    const carousel = catalog.querySelector('.feature-spread');
    const toggle = carousel?.querySelector('[data-rotation]');
    if (!toggle) return;
    const track = carousel.querySelector('.poster-track');
    const slides = Array.from(track.children);
    const titles = Array.from(carousel.querySelectorAll('[data-poster]'));
    const count = carousel.querySelector('.poster-count');
    const status = carousel.querySelector('.poster-status');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const preferenceKey = 'prudence-poster-rotation';
    let preference;
    try { preference = localStorage.getItem(preferenceKey); } catch {}
    let playing = preference ? preference === 'playing' : !motion.matches;
    let index = 0;
    let timer;

    function schedule() {
      clearTimeout(timer);
      if (playing && !document.hidden && !track.contains(document.activeElement)) {
        timer = setTimeout(() => show(index + 1, false), 20_000);
      }
    }

    function show(next, announce = true) {
      index = (next + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((slide, i) => {
        slide.inert = i !== index;
        if (i === index) {
          slide.removeAttribute('aria-hidden');
          titles[i].setAttribute('aria-current', 'true');
        } else {
          slide.setAttribute('aria-hidden', 'true');
          titles[i].removeAttribute('aria-current');
        }
      });
      count.textContent = `${index + 1} / ${slides.length}`;
      if (announce) status.textContent = slides[index].querySelector('h3').textContent;
      schedule();
    }

    function updateToggle() {
      toggle.toggleAttribute('data-paused', !playing);
      toggle.textContent = playing ? 'Pause rotation' : 'Play rotation';
      schedule();
    }

    carousel.querySelector('[data-previous]').addEventListener('click', () => show(index - 1));
    carousel.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
    titles.forEach((button, i) => button.addEventListener('click', () => show(i)));
    toggle.addEventListener('click', () => {
      playing = !playing;
      preference = playing ? 'playing' : 'paused';
      try { localStorage.setItem(preferenceKey, preference); } catch {}
      updateToggle();
    });
    track.addEventListener('focusin', schedule);
    track.addEventListener('focusout', () => queueMicrotask(schedule));
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', () => {
      if (!preference) { playing = !motion.matches; updateToggle(); }
    });
    updateToggle();
  }

  function storyRow(work, works) {
    const editions = works.filter(item => item.editionOf === work.id);
    const accounts = works.filter(item => item.partOf === work.id);
    const thumb = work.thumbnail ? `<img src="${esc(work.thumbnail)}" width="64" height="76" loading="lazy" alt="">` : '';
    return `<li class="story-entry">
      <a class="story-link" href="${reader(work)}">
        ${thumb}
        <span class="story-copy"><span class="story-title">${esc(work.title)}</span><span class="story-hook">${hook(work)}</span>
        ${editions.length ? `<span class="edition-label">${esc(work.edition)}</span>` : ''}
        ${accounts.length ? '<span class="edition-label">Read the collection</span>' : ''}</span>
        <span class="story-arrow" aria-hidden="true">↗</span>
      </a>
      ${editions.map(item => `<a class="other-edition" href="${reader(item)}"><span>${esc(item.edition || item.title)} <span aria-hidden="true">↗</span></span><em>${hook(item)}</em></a>`).join('')}
      ${accounts.length ? `<details class="account-contents"><summary>Field accounts (${accounts.length})</summary>
        <ol class="account-list">${accounts.map(item => storyRow(item, [])).join('')}</ol></details>` : ''}
    </li>`;
  }

  function shelf(section, books, works, level) {
    if (!books.length) return '';
    return `<details class="book-shelf">
      <summary><h${level}><span class="shelf-name">${esc(section.title)}</span>
        <span class="shelf-intro">${esc(section.introduction)}</span>
        <span class="shelf-count">${books.length} ${books.length === 1 ? 'title' : 'titles'}</span>
        <span class="disclosure" aria-hidden="true"></span></h${level}></summary>
      <ul class="story-list">${books.map(work => storyRow(work, works)).join('')}</ul>
    </details>`;
  }

  async function load() {
    try {
      const res = await fetch('works.json' + version);
      if (!res.ok) throw new Error('Could not fetch the catalog');
      const works = await res.json();
      if (!works.length) {
        catalog.textContent = 'No folios yet.';
        return;
      }
      const ids = new Set(works.map(work => work.id));
      const books = works.filter(work => !ids.has(work.partOf) && !ids.has(work.editionOf));
      const knownShelves = new Set([...anthology, companions].map(section => section.id));
      const chapters = anthology.map(section =>
        shelf(section, books.filter(work => work.shelf === section.id), works, 3)
      ).join('');
      const companionShelf = shelf(companions, books.filter(work => work.shelf === companions.id), works, 2);
      const otherShelf = shelf({ title: 'Other folios', introduction: '' }, books.filter(work => !knownShelves.has(work.shelf)), works, 2);
      catalog.innerHTML = featureSpread(books.filter(work => work.feature)) +
        `<div id="shelves" tabindex="-1">
          ${chapters ? `<section aria-labelledby="anthology-title"><div class="anthology-heading"><p>PRUDENCE anthology</p>
            <h2 id="anthology-title">A Reasonable Distance</h2></div>${chapters}</section>` : ''}
          ${companionShelf}${otherShelf}
        </div>`;
      startRotation();
    } catch (error) {
      catalog.textContent = 'Could not load the catalog. Please refresh to try again.';
      console.error(error);
    }
  }

  load();
})();
