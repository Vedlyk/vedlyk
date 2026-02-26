document.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash');
  const main = document.getElementById('main');

  const SPLASH_DURATION = 3200;
  const FADE_DURATION = 600;

  setTimeout(() => {
    splash.classList.add('fade-out');

    setTimeout(() => {
      main.classList.remove('hidden');
      main.classList.add('reveal');

      splash.addEventListener('transitionend', () => {
        splash.remove();
      });
    }, FADE_DURATION);
  }, SPLASH_DURATION);
});
