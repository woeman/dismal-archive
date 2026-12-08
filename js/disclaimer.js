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

  if (!wasDismissed()) showNote().catch(() => { /* The permanent link remains available. */ });
})();
