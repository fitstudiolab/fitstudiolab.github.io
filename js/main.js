/**
 * FitStudioLab Studio - Production Vanilla JS Core with i18n
 * Lightweight, accessible, zero-dependency multilingual engine
 */

(function () {
  'use strict';

  // Fallback Datasets for offline file:// protocol compatibility
  const FALLBACK_APPS = [
    {
      "id": "shipping-cam",
      "name": "ShippingCamApp",
      "description": {
        "en": "Video & photo evidence recorder for order packaging and shipping label tracking. Built for online sellers & e-commerce store owners to resolve claims fast.",
        "vi": "Ứng dụng quay video và chụp ảnh bằng chứng đóng gói hàng hóa, ghi vết mã đơn hàng vận chuyển dành riêng cho chủ shop bán hàng online và thương mại điện tử. Giúp giải quyết khiếu nại nhanh chóng và chống thất thoát."
      },
      "icon": "assets/logo/logo.svg",
      "version": "v1.0.0",
      "category": {
        "en": "Utilities",
        "vi": "Tiện ích"
      },
      "badge": {
        "en": "Android Native",
        "vi": "Android Native"
      },
      "featured": true,
      "features": {
        "en": [
          "Order Packaging Video Recorder",
          "Barcode & Shipping Label Scanner",
          "Transparent Evidence Management",
          "100% Secure Local Device Storage"
        ],
        "vi": [
          "Quay video đóng hàng",
          "Quét & Ghi dấu mã đơn",
          "Quản lý bằng chứng minh bạch",
          "Lưu trữ cục bộ an toàn"
        ]
      },
      "googlePlay": "https://play.google.com/store/apps/details?id=com.fitstudiolab.shippingcam",
      "appStore": "",
      "github": "",
      "privacy": "privacy.html"
    }
  ];

  let currentLang = localStorage.getItem('fitstudio_lang') || 
    (navigator.language && navigator.language.startsWith('vi') ? 'vi' : 'en');
  let i18nDict = null;

  document.addEventListener('DOMContentLoaded', async () => {
    await initI18n();
    initThemeToggle();
    initMobileNav();
    highlightActiveNav();
    initCopyButtons();

    if (document.getElementById('donate-grid-container')) {
      initDonatePage();
    }

    if (document.getElementById('app-grid-container')) {
      initAppCatalogPage();
    } else if (document.getElementById('featured-apps-container')) {
      initHomePageFeaturedApps();
    }

    if (document.getElementById('faq-container')) {
      initFAQAccordion();
    }
  });

  /* --------------------------------------------------------------------------
     DONATION DATA ENGINE
     -------------------------------------------------------------------------- */
  async function initDonatePage() {
    try {
      const res = await fetch('data/donate.json');
      if (!res.ok) return;
      const data = await res.json();

      const paypalLink = document.getElementById('donate-paypal-link');
      if (paypalLink && data.paypal && data.paypal.url) {
        paypalLink.href = data.paypal.url;
        if (!data.paypal.enabled) paypalLink.closest('.donate-card').style.display = 'none';
      }

      const githubLink = document.getElementById('donate-github-link');
      if (githubLink && data.githubSponsors && data.githubSponsors.url) {
        githubLink.href = data.githubSponsors.url;
        if (!data.githubSponsors.enabled) githubLink.closest('.donate-card').style.display = 'none';
      }

      const vietqrImg = document.getElementById('donate-vietqr-img');
      const vietqrCopyBtn = document.getElementById('donate-vietqr-copy-btn');
      const vietqrBankText = document.getElementById('donate-vietqr-bank-text');

      if (data.vietqr) {
        if (vietqrImg && data.vietqr.qrImage) {
          vietqrImg.src = data.vietqr.qrImage;
        }
        if (vietqrCopyBtn && data.vietqr.copyText) {
          vietqrCopyBtn.setAttribute('data-copy', data.vietqr.copyText);
        }
        if (vietqrBankText) {
          vietqrBankText.textContent = `${data.vietqr.accountHolder} - ${data.vietqr.bankName}: ${data.vietqr.accountNumber}`;
        }
      }
    } catch (e) {
      console.warn('Could not load data/donate.json', e);
    }
  }

  /* --------------------------------------------------------------------------
     1. INTERNATIONALIZATION (i18n) ENGINE
     -------------------------------------------------------------------------- */
  async function initI18n() {
    try {
      const res = await fetch('data/i18n.json');
      i18nDict = await res.json();
    } catch (e) {
      i18nDict = null; // Fallback if file protocol fails
    }

    const langToggleBtn = document.getElementById('lang-toggle-btn');
    if (langToggleBtn) {
      updateLangToggleButton(langToggleBtn);
      langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'vi' : 'en';
        localStorage.setItem('fitstudio_lang', currentLang);
        updateLangToggleButton(langToggleBtn);
        applyTranslations();
        
        // Re-render dynamic pages
        if (document.getElementById('app-grid-container')) initAppCatalogPage();
        if (document.getElementById('featured-apps-container')) initHomePageFeaturedApps();
        if (document.getElementById('faq-container')) initFAQAccordion();

        showToast(currentLang === 'vi' ? 'Đã chuyển sang Tiếng Việt' : 'Switched to English');
      });
    }

    applyTranslations();
  }

  function updateLangToggleButton(btn) {
    btn.textContent = currentLang === 'vi' ? 'VI | EN' : 'EN | VI';
    btn.setAttribute('aria-label', `Change Language to ${currentLang === 'vi' ? 'English' : 'Vietnamese'}`);
  }

  function applyTranslations() {
    if (!i18nDict || !i18nDict[currentLang]) return;
    const langData = i18nDict[currentLang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (langData[key]) {
        el.innerHTML = langData[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (langData[key]) {
        el.placeholder = langData[key];
      }
    });
  }

  function getLocalizedText(field) {
    if (typeof field === 'object' && field !== null) {
      return field[currentLang] || field['en'] || field['vi'] || '';
    }
    return field || '';
  }

  /* --------------------------------------------------------------------------
     2. THEME TOGGLE SYSTEM
     -------------------------------------------------------------------------- */
  function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const storedTheme = localStorage.getItem('fitstudio_theme');
    
    if (storedTheme) {
      document.documentElement.setAttribute('data-theme', storedTheme);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 
          (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('fitstudio_theme', nextTheme);
        showToast(currentLang === 'vi' ? `Đã chuyển sang giao diện ${nextTheme}` : `Switched to ${nextTheme} theme`);
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. MOBILE NAVIGATION
     -------------------------------------------------------------------------- */
  function initMobileNav() {
    const toggleBtn = document.getElementById('mobile-nav-toggle-btn');
    const navList = document.getElementById('site-nav-list');

    if (toggleBtn && navList) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = navList.classList.contains('site-nav__list--open');
        if (isOpen) {
          navList.classList.remove('site-nav__list--open');
          toggleBtn.setAttribute('aria-expanded', 'false');
        } else {
          navList.classList.add('site-nav__list--open');
          toggleBtn.setAttribute('aria-expanded', 'true');
        }
      });

      navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          navList.classList.remove('site-nav__list--open');
          toggleBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     4. ACTIVE NAVIGATION HIGHLIGHTER
     -------------------------------------------------------------------------- */
  function highlightActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.site-nav__link');

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('site-nav__link--active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('site-nav__link--active');
        link.removeAttribute('aria-current');
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. APP RENDERING ENGINE
     -------------------------------------------------------------------------- */
  async function fetchAppsData() {
    try {
      const response = await fetch('data/apps.json');
      if (!response.ok) throw new Error('Network error');
      return await response.json();
    } catch (e) {
      return FALLBACK_APPS;
    }
  }

  function createAppCardHTML(app) {
    const badgeText = getLocalizedText(app.badge);
    const categoryText = getLocalizedText(app.category);
    const descriptionText = getLocalizedText(app.description);
    const featuresList = (typeof app.features === 'object' && !Array.isArray(app.features))
      ? (app.features[currentLang] || app.features['en'] || [])
      : (app.features || []);

    const badgeHTML = badgeText 
      ? `<span class="badge badge--accent">${escapeHTML(badgeText)}</span>` 
      : `<span class="badge badge--outline">${escapeHTML(app.version)}</span>`;

    const featuresHTML = featuresList && featuresList.length 
      ? `<ul class="app-card__features">
          ${featuresList.map(f => `<li class="app-card__feature-tag">${escapeHTML(f)}</li>`).join('')}
         </ul>` 
      : '';

    return `
      <article class="app-card" data-category="${escapeHTML(categoryText).toLowerCase()}" id="app-${app.id}">
        <div>
          <div class="app-card__header">
            <img src="${escapeHTML(app.icon)}" alt="${escapeHTML(app.name)} Icon" class="app-card__icon" loading="lazy" />
            ${badgeHTML}
          </div>
          <div class="app-card__body">
            <div class="app-card__category">${escapeHTML(categoryText)}</div>
            <h3 class="app-card__title">${escapeHTML(app.name)}</h3>
            <p class="app-card__description">${escapeHTML(descriptionText)}</p>
            ${featuresHTML}
          </div>
        </div>
        <div class="app-card__actions">
          ${app.googlePlay ? `<a href="${app.googlePlay}" target="_blank" rel="noopener noreferrer" class="app-card__link" title="Get on Google Play">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a2.372 2.372 0 0 1-.61-1.603V3.417c0-.6.225-1.155.609-1.603zM15.206 13.414l2.766 2.766-12.062 6.953 9.296-9.719zM15.206 10.586L5.91 0.867l12.062 6.953-2.766 2.766zM16.62 12l2.946-1.701c.712-.411.712-1.082 0-1.493L16.62 12z"/></svg>
            Google Play
          </a>` : ''}
          ${app.appStore ? `<a href="${app.appStore}" target="_blank" rel="noopener noreferrer" class="app-card__link" title="Download on App Store">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.54c.66-.8 1.11-1.92.99-3.04-.96.04-2.12.64-2.8 1.44-.61.71-1.15 1.86-1.01 2.96 1.07.08 2.16-.56 2.82-1.36z"/></svg>
            App Store
          </a>` : ''}
          ${app.github ? `<a href="${app.github}" target="_blank" rel="noopener noreferrer" class="app-card__link" title="View Source on GitHub">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            GitHub
          </a>` : ''}
          ${app.privacy ? `<a href="${app.privacy}" class="app-card__link" title="Privacy Policy">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Privacy
          </a>` : ''}
        </div>
      </article>
    `;
  }

  async function initHomePageFeaturedApps() {
    const container = document.getElementById('featured-apps-container');
    if (!container) return;

    const apps = await fetchAppsData();
    const featured = apps.filter(a => a.featured).slice(0, 3);
    container.innerHTML = featured.map(createAppCardHTML).join('');
  }

  async function initAppCatalogPage() {
    const container = document.getElementById('app-grid-container');
    const searchInput = document.getElementById('app-search-input');
    const categoryTabsContainer = document.getElementById('category-tabs-container');

    if (!container) return;

    const apps = await fetchAppsData();
    let currentCategory = 'all';
    let searchQuery = '';

    if (categoryTabsContainer) {
      const rawCategories = [...new Set(apps.map(a => getLocalizedText(a.category)))];
      const categories = ['all', ...rawCategories];
      categoryTabsContainer.innerHTML = categories.map(cat => `
        <button class="filter-tab ${cat === 'all' ? 'filter-tab--active' : ''}" data-category="${escapeHTML(cat.toLowerCase())}">
          ${cat === 'all' ? (currentLang === 'vi' ? 'Tất cả ứng dụng' : 'All Applications') : escapeHTML(cat)}
        </button>
      `).join('');

      categoryTabsContainer.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          categoryTabsContainer.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('filter-tab--active'));
          tab.classList.add('filter-tab--active');
          currentCategory = tab.getAttribute('data-category');
          filterAndRender();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterAndRender();
      });
    }

    function filterAndRender() {
      const filtered = apps.filter(app => {
        const catText = getLocalizedText(app.category).toLowerCase();
        const descText = getLocalizedText(app.description).toLowerCase();
        const matchesCategory = currentCategory === 'all' || catText === currentCategory;
        const matchesSearch = !searchQuery || 
          app.name.toLowerCase().includes(searchQuery) || 
          descText.includes(searchQuery) ||
          catText.includes(searchQuery);
        return matchesCategory && matchesSearch;
      });

      if (filtered.length === 0) {
        container.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--color-muted);">
          <h3>${currentLang === 'vi' ? 'Không tìm thấy ứng dụng' : 'No applications found'}</h3>
          <p>${currentLang === 'vi' ? 'Thử tìm kiếm từ khóa khác.' : 'Try searching for another term.'}</p>
        </div>`;
      } else {
        container.innerHTML = filtered.map(createAppCardHTML).join('');
      }
    }

    filterAndRender();
  }

  /* --------------------------------------------------------------------------
     6. FAQ ACCORDION ENGINE
     -------------------------------------------------------------------------- */
  async function initFAQAccordion() {
    const container = document.getElementById('faq-container');
    const searchInput = document.getElementById('faq-search-input');
    if (!container) return;

    let faqData = [];
    try {
      const response = await fetch('data/faq.json');
      faqData = await response.json();
    } catch (e) {
      faqData = [];
    }

    function renderFAQ(query = '') {
      let html = '';
      faqData.forEach(catObj => {
        const categoryName = getLocalizedText(catObj.category);
        const matchingItems = catObj.items.filter(item => {
          const qText = getLocalizedText(item.question).toLowerCase();
          const aText = getLocalizedText(item.answer).toLowerCase();
          return !query || qText.includes(query) || aText.includes(query);
        });

        if (matchingItems.length > 0) {
          html += `<div style="margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem; font-size: 1.125rem; color: var(--color-primary);">${escapeHTML(categoryName)}</h3>
            <div class="faq-list">
              ${matchingItems.map(item => `
                <div class="faq-item">
                  <button class="faq-item__question" aria-expanded="false">
                    <span>${escapeHTML(getLocalizedText(item.question))}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div class="faq-item__answer">
                    <p>${escapeHTML(getLocalizedText(item.answer))}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>`;
        }
      });

      if (!html) {
        html = `<p style="text-align: center; color: var(--color-muted); padding: 2rem;">${currentLang === 'vi' ? 'Không tìm thấy câu hỏi tương ứng' : 'No matching FAQ found'}</p>`;
      }

      container.innerHTML = html;

      container.querySelectorAll('.faq-item__question').forEach(btn => {
        btn.addEventListener('click', () => {
          const faqItem = btn.closest('.faq-item');
          const isOpen = faqItem.classList.contains('faq-item--open');
          
          container.querySelectorAll('.faq-item').forEach(i => i.classList.remove('faq-item--open'));
          
          if (!isOpen) {
            faqItem.classList.add('faq-item--open');
            btn.setAttribute('aria-expanded', 'true');
          } else {
            btn.setAttribute('aria-expanded', 'false');
          }
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        renderFAQ(e.target.value.toLowerCase().trim());
      });
    }

    renderFAQ();
  }

  /* --------------------------------------------------------------------------
     7. CLIPBOARD COPY UTILITY & TOAST
     -------------------------------------------------------------------------- */
  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const textToCopy = btn.getAttribute('data-copy');
        if (navigator.clipboard && textToCopy) {
          navigator.clipboard.writeText(textToCopy).then(() => {
            showToast(currentLang === 'vi' ? 'Đã sao chép vào bộ nhớ tạm!' : 'Copied to clipboard!');
          }).catch(() => {
            showToast(currentLang === 'vi' ? 'Sao chép thất bại' : 'Failed to copy');
          });
        }
      });
    });
  }

  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 200ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 2500);
  }

  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

})();
