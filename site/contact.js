/* Confort seulement : sans script, la bulle de contact s'ouvre et se ferme par son bouton */
(function () {
  var contact = document.querySelector('.contact');
  if (contact) {
    document.addEventListener('click', function (e) { if (contact.open && !contact.contains(e.target)) contact.open = false; });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && contact.open) { contact.open = false; contact.querySelector('summary').focus(); }
    });
  }
  var gages = document.querySelector('.gages');
  if (contact && gages && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { contact.classList.toggle('contact--masque', en[0].isIntersecting); }).observe(gages);
  }
})();
