// Schutz der Kontaktadresse vor einfachen Adress-Sammlern (Scrapern):
// Im HTML steht die Adresse nur zerlegt, der Link entsteht erst im Browser.
(function () {
  function bau() {
    document.querySelectorAll('[data-mail-n]').forEach(function (el) {
      var adresse = el.dataset.mailN + '@' + el.dataset.mailD.split('').reverse().join('');
      var a = document.createElement('a');
      a.href = 'mailto:' + adresse;
      a.textContent = adresse;
      el.replaceWith(a);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bau);
  else bau();
})();
