(() => {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const iframe = document.getElementById('folio');
  const titleEl = document.getElementById('reader-title');
  const fsBtn = document.getElementById('fullscreen');

  if (!id) {
    titleEl.textContent = 'No folio selected';
    return;
  }

  async function open() {
    try {
      const res = await fetch('works.json?v=unmeasured-1');
      const works = await res.json();
      const work = works.find(w => w.id === id);
      if (!work) {
        titleEl.textContent = 'Folio not found';
        return;
      }
      titleEl.textContent = work.title;
      document.title = `${work.title} · Dismal`;
      if (work.thumbnail) {
        const icon = document.createElement('link');
        icon.rel = 'icon';
        icon.href = work.thumbnail;
        document.head.append(icon);
      }
      iframe.src = work.folio;
      iframe.addEventListener('load', () => iframe.classList.add('loaded'), { once: true });
    } catch (e) {
      titleEl.textContent = 'Error loading folio';
      console.error(e);
    }
  }

  fsBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      fsBtn.textContent = 'Exit';
    } else {
      document.exitFullscreen();
      fsBtn.textContent = 'Fullscreen';
    }
  });

  document.addEventListener('fullscreenchange', () => {
    fsBtn.textContent = document.fullscreenElement ? 'Exit' : 'Fullscreen';
  });

  open();
})();
