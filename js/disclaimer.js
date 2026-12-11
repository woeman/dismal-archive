// The AI disclaimer: a short rotating notice once per visit (sessionStorage, with a cookie fallback),
// and the full proprietor's note always reachable from the "AI disclaimer" link.
(() => {
  const key = 'dismal-disclaimer-seen';
  const cookie = key + '=1';

  function wasDismissed() {
    try {
      if (sessionStorage.getItem(key)) return true;
    } catch { /* Storage can be disabled even on an ordinary page load. */ }
    try {
      return document.cookie.split('; ').includes(cookie);
    } catch {
      return false;
    }
  }

  function rememberDismissal() {
    try {
      sessionStorage.setItem(key, '1');
    } catch {
      try {
        const path = new URL('.', location.href).pathname;
        document.cookie = cookie + '; Path=' + path + '; SameSite=Lax';
      } catch { /* Dismissal still works when the browser disallows persistence. */ }
    }
  }

  const pageAccept = document.querySelector('.note-page .note-accept');
  if (pageAccept) {
    pageAccept.addEventListener('click', rememberDismissal);
    return;
  }

  const link = document.querySelector('a.note-link');
  if (!link || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  let pending;

  async function createDialog() {
    const response = await fetch(link.href);
    if (!response.ok) throw new Error('Could not load the proprietor’s note');
    const source = new DOMParser().parseFromString(await response.text(), 'text/html');
    const article = source.querySelector('.proprietor-note');
    const dialog = document.createElement('dialog');
    dialog.className = 'proprietor-dialog';
    dialog.setAttribute('aria-labelledby', 'note-title');
    const accept = article.querySelector('.note-accept');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = accept.className;
    button.textContent = accept.textContent;
    button.addEventListener('click', () => dialog.close());
    accept.replaceWith(button);
    dialog.append(article);
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', rememberDismissal);
    document.body.append(dialog);
    return dialog;
  }

  async function showNote() {
    pending ??= createDialog().catch(error => {
      pending = null;
      throw error;
    });
    const dialog = await pending;
    if (!dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      dialog.querySelector('#note-title').focus({preventScroll: true});
    }
  }

  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    showNote().catch(() => location.assign(link.href));
  });

  // Each visit opens with a slim notice carrying one short line from data/ai-lines.json, picked by
  // js/ai-line.js and different from last visit's. The full note stays one tap away, here and in
  // the "AI disclaimer" link. The plain line below shows if the lines can't be loaded.
  function showBanner() {
    const banner = document.createElement('aside');
    banner.className = 'note-banner';
    banner.setAttribute('aria-label', 'AI disclaimer');
    const line = document.createElement('p');
    const text = document.createElement('span');
    text.dataset.aiLine = 'archive';
    text.textContent = 'Every story on this shelf was made with AI.';
    const more = document.createElement('a');
    more.href = link.getAttribute('href');
    more.textContent = 'Read the AI disclaimer';
    line.append(text, ' ', more);
    const ok = document.createElement('button');
    ok.type = 'button';
    ok.textContent = 'OK';
    ok.setAttribute('aria-label', 'Dismiss the AI disclaimer notice');
    banner.append(line, ok);
    more.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      banner.remove();
      showNote().catch(() => location.assign(link.href));
    });
    ok.addEventListener('click', () => { rememberDismissal(); banner.remove(); });
    document.body.append(banner);
    window.aiLine?.apply(banner);
  }

  if (!wasDismissed()) showBanner();
})();
