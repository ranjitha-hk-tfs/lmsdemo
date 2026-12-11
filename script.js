const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  mobileMenu.hidden = expanded;
});
mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    mobileMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
});
document.querySelectorAll('.keycap').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.download-notice').textContent = `The ${button.dataset.platform} download is not available yet.`;
  });
});
document.querySelectorAll('.result').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.result').forEach((row) => row.classList.remove('active'));
    button.classList.add('active');
  });
});
