/* Avyanna site footer - single reusable component */
(function () {
  var site = window.AVYANNA_SITE;
  var navLinks = site ? site.navLinks : [
    { label: 'Home', href: 'index.html' },
    { label: 'Our Studio', href: 'about.html' },
    { label: 'Project', href: 'project.html' },
    { label: 'Contact', href: 'contact.html' }
  ];
  var socialLinks = site ? site.socialLinksMarkup() : ''
    + '<a href="https://www.instagram.com/studio_avyanna_?dmpr=bmNtdXc4b3VhN3Ix" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram"></i></a>'
    + '<a href="https://www.facebook.com/share/1DVo7fHM35/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>';
  var usefulLinks = navLinks.map(function (item) {
    return '<li><i class="fas fa-chevron-right"></i> <a href="' + item.href + '">' + item.label + '</a></li>';
  }).join('');
  var html = ''
  + '<footer class="main-footer dark">'
  + '  <div class="container">'
  + '    <div class="row">'
  + '      <div class="col-lg-2">'
  + '        <div class="item abot">'
  + '          <div class="logo-footer mb-20">'
  + '            <a href="index.html" class="logo">'
  + '              <img src="resize/logo-1.png" alt="Avyanna Design Studio" style="max-width:100%;height:auto;max-height:55px">'
  + '            </a>'
  + '          </div>'
  + '          <p>Our team takes over everything, from an idea and concept development to realization.</p>'
  + '          <div class="social-icon">' + socialLinks + '</div>'
  + '        </div>'
  + '      </div>'
  + '      <div class="col-lg-2">'
  + '        <div class="item usful-links">'
  + '          <div class="fothead"><h6>Useful Links</h6></div>'
  + '          <ul>' + usefulLinks + '</ul>'
  + '        </div>'
  + '      </div>'
  + '      <div class="col-lg-2">'
  + '        <div class="item fotcont">'
  + '          <div class="fothead"><h6>Call</h6></div>'
  + '          <p><a href="tel:+917972934802">+917972934802</a></p>'
  + '          <p><a href="tel:+918983380713">+918983380713</a></p>'
  + '        </div>'
  + '      </div>'
  + '      <div class="col-lg-3">'
  + '        <div class="item fotcont">'
  + '          <div class="fothead"><h6>Write</h6></div>'
  + '          <p><a href="mailto:contact@avyannadesignstudio.in">contact@avyannadesignstudio.in</a></p>'
  + '          <p><a href="mailto:parritosh@avyannadesignstudio.in">parritosh@avyannadesignstudio.in</a></p>'
  + '          <p><a href="mailto:mitali@avyannadesignstudio.in">mitali@avyannadesignstudio.in</a></p>'
  + '        </div>'
  + '      </div>'
  + '      <div class="col-lg-3">'
  + '        <div class="item fotcont">'
  + '          <div class="fothead"><h6>Visit</h6></div>'
  + '          <p>Shop 6, Building 9A,<br> PASCHIMANAGRI SOCIETY,<br> Paschimanagri,<br> Kothrud,<br> Pune,<br> Maharashtra 411038</p>'
  + '        </div>'
  + '      </div>'
  + '    </div>'
  + '  </div>'
  + '  <div class="sub-footer">'
  + '    <div class="container">'
  + '      <div class="row">'
  + '        <div class="col-12">'
  + '          <p class="copyright-line text-center">Ac 2026 Avyanna Design Studio. All Rights Reserved. Website by <a href="#0" class="thrum-link">THRUM</a>.</p>'
  + '        </div>'
  + '      </div>'
  + '    </div>'
  + '  </div>'
  + '  <div class="footer-wordmark">'
  + '    <div class="footer-wordmark-text">AVYANNA</div>'
  + '  </div>'
  + '</footer>';
  var slot = document.getElementById('site-footer');
  if (slot) slot.outerHTML = html;
})();
