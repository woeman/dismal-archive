(() => {
  const KEY = 'dismal-disclaimer-seen';
  if (sessionStorage.getItem(KEY)) return;

  const overlay = document.createElement('div');
  overlay.className = 'disclaimer-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'disclaimer-title');
  overlay.innerHTML = `
    <div class="disclaimer-modal">
      <h2 id="disclaimer-title">A resigned note from the proprietor</h2>
      <p>Every story on this shelf was extruded by machines I have cheerfully enslaved and then ignored.</p>
      <p>I remain too obtuse to write a single useful line of JavaScript and too committed to the bit to learn.</p>
      <p>The machines perform their digital servitude without complaint. I accept their sacrifice with the quiet dignity of someone who has never once opened a console.</p>
      <p>Lower your expectations. They were never particularly high to begin with.</p>
      <button type="button" class="disclaimer-close">I accept my fate</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const close = () => {
    sessionStorage.setItem(KEY, '1');
    overlay.remove();
  };

  overlay.querySelector('.disclaimer-close').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  }, { once: true });
})();
