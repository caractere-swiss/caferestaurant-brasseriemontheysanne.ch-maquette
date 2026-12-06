/* Confort seulement : sans script, la bulle de contact s'ouvre et se ferme par son bouton */
(function () {
  var contact = document.querySelector('.contact');
  if (!contact) return;
  document.addEventListener('click', function (e) { if (contact.open && !contact.contains(e.target)) contact.open = false; });
  contact.addEventListener('click', function (e) { if (e.target.closest('.contact__fenetre a')) contact.open = false; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && contact.open) {
      var dedans = contact.contains(document.activeElement);
      contact.open = false;
      if (dedans) contact.querySelector('summary').focus();
    }
  });
  var gages = document.querySelector('.gages');
  if (gages && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { contact.classList.toggle('contact--masque', en[en.length - 1].isIntersecting); }).observe(gages);
  }
  var t;
  window.addEventListener('scroll', function () {
    contact.classList.add('contact--defile');
    clearTimeout(t);
    t = setTimeout(function () { contact.classList.remove('contact--defile'); }, 700);
  }, { passive: true });
})();
