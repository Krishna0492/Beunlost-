/**
 * UNLOST — Zero-FOUC Obsidian Theme Initializer
 * Runs synchronously inside <head> before paint to enforce deep black / silver contrast.
 */
(function () {
  try {
    var root = document.documentElement;
    root.setAttribute('data-theme', 'dark');
    root.classList.add('dark');
    try {
      localStorage.setItem('unlost_theme', 'dark');
    } catch (_storageErr) {}
  } catch (_e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
