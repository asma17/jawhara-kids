document.addEventListener('DOMContentLoaded', () => {
  // 0. Injection du Header & Footer communs
  if (typeof window.renderLayout === 'function') {
    window.renderLayout();
  }
  // 1. Menu mobile
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // 2. Langue FR / AR + RTL
  const savedLang = localStorage.getItem('jawhara_lang') || 'fr';
  applyLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      localStorage.setItem('jawhara_lang', lang);
      applyLanguage(lang);
    });
  });

  // 3. Initialisation automatique des carrousels depuis media-config.js
  document.querySelectorAll('[data-carousel]').forEach((el) => {
    const key = el.dataset.carousel;
    const images = window.JAWHARA_MEDIA?.[key] || [];
    if (images.length > 0) {
      initCarousel(el, images);
    }
  });

  // 4. Chargement automatique des images uniques (logo, hero, equipe, inscription)
  document.querySelectorAll('[data-media]').forEach((img) => {
    const key = img.dataset.media;
    if (window.JAWHARA_MEDIA?.[key]) {
      img.src = window.JAWHARA_MEDIA[key];
    }
  });
});

function applyLanguage(lang) {
  const dict = window.JAWHARA_I18N?.[lang] || window.JAWHARA_I18N?.fr;
  if (!dict) return;

  document.documentElement.lang = lang;
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
}

function initCarousel(container, images) {
  let current = 0;

  container.innerHTML = `
    <div class="carousel-viewport">
      <div class="carousel-track">
        ${images.map((src, i) => `
          <div class="carousel-slide">
            <img src="${src}" alt="Jawhara Kids ${i + 1}" />
          </div>
        `).join('')}
      </div>
      <button class="carousel-btn prev" type="button" aria-label="Précédent">&#10094;</button>
      <button class="carousel-btn next" type="button" aria-label="Suivant">&#10095;</button>
    </div>
    <div class="carousel-dots">
      ${images.map((_, i) => `
        <button class="carousel-dot ${i === 0 ? 'active' : ''}" type="button" aria-label="Image ${i + 1}"></button>
      `).join('')}
    </div>
  `;

  const track = container.querySelector('.carousel-track');
  const dots = container.querySelectorAll('.carousel-dot');
  const prevBtn = container.querySelector('.prev');
  const nextBtn = container.querySelector('.next');

  function update(index) {
    current = (index + images.length) % images.length;
    if (track) {
      track.style.transform = `translateX(-${current * 100}%)`;
    }
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
  }

  prevBtn.addEventListener('click', () => update(current - 1));
  nextBtn.addEventListener('click', () => update(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => update(i)));
}