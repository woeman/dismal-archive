(() => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.warn('Prudence could not register its service worker.', error);
    });
  }

  const button = document.getElementById('install-app');
  const help = document.getElementById('install-help');
  if (!button || !help) return;

  const standalone = window.matchMedia('(display-mode: standalone)');
  const appleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(navigator.userAgent);
  const directions = help.querySelector('p');
  let promptEvent;
  let installed = false;

  if (appleMobile) {
    directions.textContent = 'In Safari, open Share and choose Add to Home Screen. Turn on Open as Web App if shown, then tap Add.';
  } else if (android) {
    directions.textContent = 'In Chrome, open the browser menu and look for Install. On some versions it’s under Install and create shortcut or Add to Home screen.';
  }

  function update() {
    const inApp = installed || standalone.matches || navigator.standalone === true;
    button.hidden = inApp || !promptEvent;
    help.hidden = inApp || Boolean(promptEvent) || !(appleMobile || android);
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    update();
  });
  button.addEventListener('click', async () => {
    const event = promptEvent;
    if (!event) return;
    promptEvent = undefined;
    update();
    try {
      await event.prompt();
      await event.userChoice;
    } catch (error) {
      console.warn('Prudence could not open the install prompt.', error);
    }
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    promptEvent = undefined;
    update();
  });
  standalone.addEventListener('change', update);
  update();
})();
