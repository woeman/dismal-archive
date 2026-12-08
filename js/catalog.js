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

      list.innerHTML = works.map(w => `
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

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  load();
})();
