/**
 * Blocs communs (Header & Footer) injectés automatiquement sur toutes les pages.
 * Une seule modification ici se répercute partout sur le site.
 */
window.renderLayout = function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navItems = [
    { href: 'index.html', key: 'navHome', label: 'Accueil' },
    { href: 'apropos.html', key: 'navAbout', label: 'À propos' },
    { href: 'activites.html', key: 'navActivities', label: 'Activités' },
    { href: 'galerie.html', key: 'navGallery', label: 'Galerie' },
    { href: 'juin.html', key: 'navJune', label: 'Activités de Juin' },
    { href: 'inscription.html', key: 'navRegister', label: 'Inscription' },
    { href: 'contact.html', key: 'navContact', label: 'Contact' }
  ];

  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand">
            <img src="${window.JAWHARA_MEDIA?.logo || 'assets/img/logo.png'}" alt="Logo Jawhara Kids" class="brand-logo" />
            <div class="brand-text">
              <span class="brand-name" data-i18n="brandName">Jawhara Kids</span>
              <span class="brand-tagline" data-i18n="brandTagline">Garderie scolaire • Menzel Bourguiba</span>
            </div>
          </a>

          <nav aria-label="Navigation principale">
            <ul class="nav-menu">
              ${navItems.map(item => `
                <li>
                  <a href="${item.href}" class="nav-link ${currentPage === item.href ? 'active' : ''}" data-i18n="${item.key}">
                    ${item.label}
                  </a>
                </li>
              `).join('')}
            </ul>
          </nav>

          <div class="header-actions">
            <div class="lang-switch" role="group" aria-label="Choix de la langue">
              <button type="button" class="lang-btn active" data-lang="fr">FR</button>
              <button type="button" class="lang-btn" data-lang="ar">AR</button>
            </div>
            <button type="button" class="mobile-toggle" aria-label="Menu">☰</button>
          </div>
        </div>
      </header>
    `;
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h3 class="footer-title" data-i18n="brandName">Jawhara Kids</h3>
              <p data-i18n="footerDesc">Garderie scolaire à Menzel Bourguiba accueillant les enfants de 6 à 12 ans dans un cadre sûr et bienveillant.</p>
            </div>
            <div>
              <h3 class="footer-title" data-i18n="footerNavTitle">Navigation</h3>
              <ul class="footer-links">
                ${navItems.map(item => `
                  <li><a href="${item.href}" data-i18n="${item.key}">${item.label}</a></li>
                `).join('')}
              </ul>
            </div>
            <div>
              <h3 class="footer-title" data-i18n="footerContactTitle">Contact</h3>
              <ul class="footer-links">
                <li>Rue Remada, 7050 Menzel Bourguiba</li>
                <li>Tél : <a href="tel:97953014"><bdi dir="ltr">97 953 014</bdi></a></li>
                <li><a href="mailto:dhiaeddineblel@hotmail.fr">dhiaeddineblel@hotmail.fr</a></li>
                <li><a href="mailto:oumaymablel@gmail.com">oumaymablel@gmail.com</a></li>
                <li><a href="https://www.facebook.com/jawharakids" target="_blank" rel="noopener">Facebook • Jawhara Kids</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span data-i18n="footerRights">© 2026 Jawhara Kids — Tous droits réservés.</span><br>
            <span data-i18n="footerCredit">Site créé par asmaablele@gmail.com</span>
          </div>
        </div>
      </footer>
    `;
  }
};