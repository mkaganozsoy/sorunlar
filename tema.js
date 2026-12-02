// Tema, ilk boyamadan önce seçilir (titreme olmasın)
(function () {
  var t = null;
  try { t = localStorage.getItem('tema'); } catch (e) { /* depolama kapalı */ }
  var dark = t === 'koyu' || (t !== 'acik' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
