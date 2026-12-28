// Clavier : Echap ferme le bouton de contact, Tab reste dans le menu mobile ouvert
document.addEventListener('keydown', function (e) {
  var fab = document.querySelector('.fab[open]');
  if (e.key === 'Escape' && fab) { fab.open = false; fab.querySelector('summary').focus(); }
  var menu = document.getElementById('mobileMenu');
  if (e.key === 'Tab' && menu && menu.classList.contains('open')) {
    var f = menu.querySelectorAll('a[href],button'), first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (!menu.contains(a)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  }
});
