(() => {
  const list = document.getElementById('catalog');

  const catalogVersion = new URL(document.currentScript.src).search;

  async function load() {
    try {
      const res = await fetch('works.json' + catalogVersion);
      if (!res.ok) throw new Error('Failed to load works');
      const works = await res.json();

      if (!works.length) {
        list.innerHTML = '<li style="text-align:center;color:#a89b82;padding:2rem;">No folios yet. Drop HTML files into /folios/ and add entries to works.json.</li>';
        return;
      }

      list.innerHTML = works.map(w => w.feature ? featuredWork(w) : `
        <li>
          <a class="work${w.thumbnail ? ' has-thumbnail' : ''}" href="reader.html?id=${encodeURIComponent(w.id)}" role="listitem">
            ${w.thumbnail ? `<img class="work-thumbnail" src="${escapeHtml(w.thumbnail)}" width="64" height="76" alt="">` : ''}
            <div class="work-meta">
              <h2>${escapeHtml(w.title)}</h2>
              <div class="sub">${escapeHtml(w.subtitle || '')}${w.year ? ' · ' + escapeHtml(w.year) : ''}</div>
            </div>
            <span class="open">Read</span>
          </a>
        </li>
      `).join('');
    } catch (e) {
      list.innerHTML = '<li style="text-align:center;color:#a89b82;padding:2rem;">Could not load catalog.</li>';
      console.error(e);
    }
  }

  function featuredWork(w) {
    return `<li>
      <a class="work featured-work" href="reader.html?id=${encodeURIComponent(w.id)}">
        <img class="featured-portrait" src="${escapeHtml(w.feature.image)}" alt="${escapeHtml(w.feature.alt)}" width="1000" height="760">
        <div class="featured-copy">
          <div class="featured-label">Featured folio</div>
          <h2>${escapeHtml(w.title)}</h2>
          <div class="featured-authors">${escapeHtml(w.feature.byline)}</div>
          <p>${escapeHtml(w.feature.description)}</p>
          <span class="featured-edition">${escapeHtml(w.subtitle)}</span>
          <span class="open">Read folio</span>
        </div>
      </a>
    </li>`;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  load();
})();
