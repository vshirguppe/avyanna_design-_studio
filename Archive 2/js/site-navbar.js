/* Avyanna site navbar - single reusable component */
(function () {
  var SITE = {
    navLinks: [
      { label: 'Home', href: 'index.html' },
      { label: 'Our Studio', href: 'about.html' },
      { label: 'Project', href: 'project.html' },
      { label: 'Contact', href: 'contact.html' }
    ],
    socialLinks: [
      { label: 'Instagram', icon: 'fab fa-instagram', href: 'https://www.instagram.com/studio_avyanna_?dmpr=bmNtdXc4b3VhN3Ix' },
      { label: 'Facebook', icon: 'fab fa-facebook-f', href: 'https://www.facebook.com/share/1DVo7fHM35/' }
    ],
    socialLinksMarkup: function () {
      return this.socialLinks.map(function (s) {
        return '<a href="' + s.href + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '"><i class="' + s.icon + '"></i></a>';
      }).join('');
    }
  };
  window.AVYANNA_SITE = SITE;

  var slot = document.getElementById('site-navbar');
  if (slot) {
    var items = SITE.navLinks.map(function (item) {
      return '<li class="nav-item">'
        + '<a class="nav-link" href="' + item.href + '">' + item.label + '</a>'
        + '</li>';
    }).join('');
    slot.outerHTML = '<nav class="navbar change navbar-expand-lg">'
      + '  <div class="container-fluid" style="padding: 0rem 0.6rem;">'
      + '    <a class="logo-q" href="index.html"><img src="resize/logo-1.png" alt="" style="max-height:55px;width:auto"></a>'
      + '    <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent"'
      + '      aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">'
      + '      <span class="icon-bar"><i class="fas fa-bars"></i></span>'
      + '    </button>'
      + '    <div class="collapse navbar-collapse" id="navbarSupportedContent">'
      + '      <ul class="navbar-nav ml-auto">' + items + '</ul>'
      + '      <div class="social-icon">' + SITE.socialLinksMarkup() + '</div>'
      + '    </div>'
      + '  </div>'
      + '</nav>';
  }

  var socialSlots = document.querySelectorAll('[data-site-social]');
  for (var i = 0; i < socialSlots.length; i++) {
    socialSlots[i].outerHTML = '<div class="social-icon">' + SITE.socialLinksMarkup() + '</div>';
  }
})();
