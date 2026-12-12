/* ==========================================================================
   COLESTZEN LANDING TEMPLATE – script.js
   ==========================================================================
   >>> EDIT THE CONFIG BLOCK BELOW TO CUSTOMISE THE WHOLE SITE <<<
   Never put API keys or secrets in this file – it is public.
   ========================================================================== */
(function () {
  'use strict';

  /* ============================ CONFIG START ============================ */
  const CONFIG = {
    /* ---- Product ---- */
    PRODUCT_NAME: 'Colestzen',
    PRODUCT_TAGLINE: 'Daily Support for Healthy Cholesterol Levels',
    PRODUCT_DESCRIPTION:
      'Colestzen is a dietary supplement in capsule form (60 capsules per bottle), formulated to support healthy cholesterol levels as part of a balanced diet and active lifestyle.',
    PRODUCT_IMAGE: 'assets/images/product-main.webp',
    PRODUCT_URL: 'https://www.example.com/',
    CAPSULES_PER_BOTTLE: 60,

    /* ---- Buying (ALL buy buttons use this) ---- */
    BUY_URL: '#',                 // e.g. 'https://your-affiliate-link.com/?id=123'

    /* ---- Pricing: PRICE PER BOTTLE as a number, or null to show "$XX" ---- */
    CURRENCY: '$',
    PRICE_2_BOTTLES: null,        // e.g. 69
    PRICE_3_BOTTLES: null,        // e.g. 59
    PRICE_6_BOTTLES: null,        // e.g. 49
    DAYS_PER_BOTTLE: 30,          // VERIFY against the label's serving size
    SUPPLY_NOTE:
      'Supply estimates assume one bottle per 30 days. Always follow the directions on the product label.',
    POPULAR_PACKAGE: 3,           // 2, 3 or 6. Use 0 for none.
    POPULAR_LABEL: 'Most Popular',// Only keep if true. Otherwise use "Recommended" or "".

    /* ---- Guarantee: number of days, or null if not confirmed ---- */
    GUARANTEE_DAYS: null,         // e.g. 60

    /* ---- Support / company ---- */
    SHIPPING_INFORMATION:
      'Shipping options, costs and delivery times are shown at checkout on the official order page.',
    SUPPORT_EMAIL: 'support@example.com',
    SUPPORT_PHONE: '',            // leave '' to hide everywhere
    COMPANY_NAME: '[Your Company Name]',
    COMPANY_ADDRESS: '[Your business address]',

    /* ---- About This Review (AEO/GEO transparency) ---- */
    AUTHOR_NAME: '[Add author or editorial team name]',
    LAST_UPDATED: '[Add date]',

    /* ---- Social proof: ONLY fill in with real, verifiable numbers ---- */
    RATING: null,                 // e.g. 4.7
    REVIEW_COUNT: null,           // e.g. 1250
    SOCIAL_PROOF_TEXT: '',        // e.g. 'Trusted by customers worldwide' (only if true)

    /* ---- Theme (derived from the Colestzen bottle) ---- */
    PRIMARY_COLOR: '#2B7A74',
    PRIMARY_DARK_COLOR: '#174844',
    SECONDARY_COLOR: '#DCEFEC',
    ACCENT_COLOR: '#6FB8AF',
    FONT_FAMILY: '',              // body font stack, '' = system fonts
    FONT_HEADING_FAMILY: '',      // heading font stack, '' = built-in serif stack

    /* ---- Ingredients: replace placeholders with REAL label info ----
       Never add doses, studies or citations you cannot document.
       research = URL string of a real source, or '' if none. */
    INGREDIENTS: [
      { name: 'Ingredient 1 – add name', what: 'Add a short, factual description.', why: 'Add a compliant explanation of why it is included.', amount: '', research: '', image: 'assets/images/ingredient-1.webp', alt: 'Natural ingredient used in the formula' },
      { name: 'Ingredient 2 – add name', what: 'Add a short, factual description.', why: 'Add a compliant explanation of why it is included.', amount: '', research: '', image: 'assets/images/ingredient-2.webp', alt: 'Natural ingredient used in the formula' },
      { name: 'Ingredient 3 – add name', what: 'Add a short, factual description.', why: 'Add a compliant explanation of why it is included.', amount: '', research: '', image: 'assets/images/ingredient-3.webp', alt: 'Natural ingredient used in the formula' },
      { name: 'Ingredient 4 – add name', what: 'Add a short, factual description.', why: 'Add a compliant explanation of why it is included.', amount: '', research: '', image: 'assets/images/ingredient-4.webp', alt: 'Natural ingredient used in the formula' },
      { name: 'Ingredient 5 – add name', what: 'Add a short, factual description.', why: 'Add a compliant explanation of why it is included.', amount: '', research: '', image: 'assets/images/ingredient-5.webp', alt: 'Natural ingredient used in the formula' }
    ],

    /* ---- Testimonials: ONLY real, permissioned ones. Empty = placeholder. ----
       { name:'Jane D.', location:'Austin, TX', rating:5, text:'...', verified:true, image:'assets/images/testimonial-1.webp' }
       Set verified:true ONLY if you verified the purchase. */
    TESTIMONIALS: []
  };
  /* ============================= CONFIG END ============================= */

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const root = document.documentElement;

  /* ---------- Theme ---------- */
  const themeMap = { PRIMARY_COLOR: '--primary-color', PRIMARY_DARK_COLOR: '--primary-dark', SECONDARY_COLOR: '--secondary-color', ACCENT_COLOR: '--accent-color', FONT_FAMILY: '--font-body', FONT_HEADING_FAMILY: '--font-heading' };
  Object.keys(themeMap).forEach((k) => { if (CONFIG[k]) root.style.setProperty(themeMap[k], CONFIG[k]); });

  /* ---------- Text bindings ---------- */
  $$('[data-cfg]').forEach((el) => {
    const v = CONFIG[el.getAttribute('data-cfg')];
    if (v !== null && v !== undefined && v !== '') el.textContent = v;
  });
  $$('[data-cfg-email]').forEach((el) => {
    el.textContent = CONFIG.SUPPORT_EMAIL;
    el.setAttribute('href', 'mailto:' + CONFIG.SUPPORT_EMAIL);
  });
  $$('[data-cfg-phone]').forEach((el) => {
    if (!CONFIG.SUPPORT_PHONE) { el.hidden = true; return; }
    const a = el.matches('a') ? el : $('a', el);
    if (a) { a.textContent = CONFIG.SUPPORT_PHONE; a.setAttribute('href', 'tel:' + CONFIG.SUPPORT_PHONE.replace(/[^+\d]/g, '')); }
    el.hidden = false;
  });
  const gDays = CONFIG.GUARANTEE_DAYS;
  $$('[data-guarantee]').forEach((el) => {
    const mode = el.getAttribute('data-guarantee');
    if (mode === 'title') el.textContent = gDays ? gDays + '-Day Money-Back Guarantee' : 'Money-Back Guarantee';
    if (mode === 'short') el.textContent = gDays ? gDays + '-day' : '[X]-day';
    if (mode === 'text') el.textContent = gDays
      ? 'Your order is backed by a ' + gDays + '-day money-back guarantee. Please read the full conditions before ordering.'
      : 'Guarantee terms are set by the seller. Confirm the current guarantee period and conditions on the official order page and in our Shipping & Returns information.';
  });

  /* ---------- Buy links ---------- */
  $$('[data-buy]').forEach((a) => {
    a.setAttribute('href', CONFIG.BUY_URL);
    a.setAttribute('rel', 'nofollow sponsored noopener');
    if (/^https?:\/\//i.test(CONFIG.BUY_URL)) a.setAttribute('target', '_blank');
  });
  $$('[data-product-img]').forEach((img) => img.setAttribute('src', CONFIG.PRODUCT_IMAGE));

  /* ---------- Rating row (only when real data supplied) ---------- */
  const ratingRow = $('#ratingRow');
  if (ratingRow && ((CONFIG.RATING && CONFIG.REVIEW_COUNT) || CONFIG.SOCIAL_PROOF_TEXT)) {
    let t = CONFIG.SOCIAL_PROOF_TEXT || '';
    if (CONFIG.RATING && CONFIG.REVIEW_COUNT) t = 'Rated ' + CONFIG.RATING + ' out of 5 from ' + Number(CONFIG.REVIEW_COUNT).toLocaleString('en-US') + ' customer reviews' + (t ? ' · ' + t : '');
    ratingRow.innerHTML = '<span class="stars" aria-hidden="true">★★★★★</span> <span>' + esc(t) + '</span>';
    ratingRow.hidden = false;
  }

  /* ---------- Pricing ---------- */
  const priceGrid = $('#pricingGrid');
  if (priceGrid) {
    const cur = CONFIG.CURRENCY;
    const num = (n) => typeof n === 'number' && isFinite(n);
    const money = (n) => cur + (Math.round(n * 100) % 100 === 0 ? String(Math.round(n)) : n.toFixed(2));
    const base = CONFIG.PRICE_2_BOTTLES;
    const packs = [{ n: 2, p: CONFIG.PRICE_2_BOTTLES }, { n: 3, p: CONFIG.PRICE_3_BOTTLES }, { n: 6, p: CONFIG.PRICE_6_BOTTLES }];
    priceGrid.innerHTML = packs.map((k) => {
      const popular = CONFIG.POPULAR_PACKAGE === k.n && CONFIG.POPULAR_LABEL;
      const per = num(k.p) ? money(k.p) : cur + 'XX';
      const total = num(k.p) ? money(k.p * k.n) : cur + 'XXX';
      let save = '';
      if (k.n !== 2 && num(base) && num(k.p) && k.p < base) {
        const amt = (base - k.p) * k.n;
        save = '<p class="save">Save ' + money(amt) + ' (' + Math.round(((base - k.p) / base) * 100) + '% per bottle) compared with the 2-bottle price</p>';
      }
      return '<article class="price-card' + (popular ? ' is-popular' : '') + '" aria-labelledby="pk' + k.n + '">' +
        (popular ? '<span class="badge">' + esc(CONFIG.POPULAR_LABEL) + '</span>' : '') +
        '<h3 id="pk' + k.n + '">' + k.n + ' Bottles</h3>' +
        '<p class="supply">' + (k.n * CONFIG.DAYS_PER_BOTTLE) + '-Day Supply</p>' +
        '<p class="per"><strong>' + per + '</strong> <span>/ bottle</span></p>' +
        '<p class="total">Total: ' + total + '</p>' + save +
        '<ul class="ticks small"><li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>' + k.n + ' bottles · ' + (k.n * CONFIG.CAPSULES_PER_BOTTLE) + ' capsules total</li>' +
        (gDays ? '<li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>' + gDays + '-day money-back guarantee</li>' : '') + '</ul>' +
        '<a class="btn ' + (popular ? 'btn-primary' : 'btn-outline') + ' btn-block" href="' + esc(CONFIG.BUY_URL) + '" data-buy rel="nofollow sponsored noopener"' + (/^https?:\/\//i.test(CONFIG.BUY_URL) ? ' target="_blank"' : '') + '>Choose ' + k.n + ' Bottles</a>' +
        '</article>';
    }).join('');
    const note = $('#supplyNote'); if (note) note.textContent = CONFIG.SUPPLY_NOTE;
  }

  /* ---------- Ingredients ---------- */
  const ingGrid = $('#ingredientGrid');
  if (ingGrid) {
    ingGrid.innerHTML = CONFIG.INGREDIENTS.map((i) => {
      const research = i.research
        ? '<p><strong>Research:</strong> <a href="' + esc(i.research) + '" target="_blank" rel="noopener nofollow">View source</a></p>'
        : '<p class="note"><strong>Research:</strong> Ingredient information should be verified against the product label.</p>';
      return '<article class="ing-card reveal">' +
        '<img src="' + esc(i.image) + '" width="600" height="600" loading="lazy" decoding="async" alt="' + esc(i.alt || i.name) + '">' +
        '<div class="ing-body"><h3>' + esc(i.name) + '</h3>' +
        '<p><strong>What it is:</strong> ' + esc(i.what) + '</p>' +
        '<p><strong>Why it\'s included:</strong> ' + esc(i.why) + '</p>' +
        (i.amount ? '<p><strong>Amount per serving:</strong> ' + esc(i.amount) + '</p>' : '') +
        research + '</div></article>';
    }).join('');
  }

  /* ---------- Testimonials ---------- */
  const revGrid = $('#reviewGrid');
  if (revGrid) {
    if (!CONFIG.TESTIMONIALS.length) {
      revGrid.innerHTML = '<div class="review-empty"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg><p>Customer feedback can be added here.</p></div>';
    } else {
      revGrid.innerHTML = CONFIG.TESTIMONIALS.map((t) => {
        const r = Math.max(0, Math.min(5, Number(t.rating) || 0));
        return '<figure class="review-card reveal">' +
          (r ? '<div class="stars" role="img" aria-label="' + r + ' out of 5 stars">' + '★'.repeat(r) + '☆'.repeat(5 - r) + '</div>' : '') +
          '<blockquote><p>' + esc(t.text) + '</p></blockquote>' +
          '<figcaption>' + (t.image ? '<img src="' + esc(t.image) + '" width="48" height="48" loading="lazy" alt="Photo of ' + esc(t.name) + '">' : '') +
          '<span><strong>' + esc(t.name) + '</strong>' + (t.location ? ' · ' + esc(t.location) : '') +
          (t.verified ? ' <span class="verified">Verified buyer</span>' : '') + '</span></figcaption></figure>';
      }).join('');
    }
  }

  /* ---------- Image fallbacks (real product image → neutral placeholder) ---------- */
  const BOTTLE = (name) => '<svg viewBox="0 0 200 260" role="img" aria-label="Product placeholder"><rect x="58" y="8" width="84" height="36" rx="9" fill="#fff" stroke="#cfdcd9" stroke-width="2"/><rect x="36" y="40" width="128" height="212" rx="38" fill="#fff" stroke="#cfdcd9" stroke-width="2"/><rect x="36" y="76" width="128" height="52" fill="' + esc(CONFIG.PRIMARY_COLOR) + '"/><text x="100" y="109" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#fff">' + esc(name) + '</text><text x="100" y="170" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" fill="#6b7b79">ADD YOUR PRODUCT IMAGE</text></svg>';
  const LEAF = '<svg viewBox="0 0 24 24" aria-hidden="true" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19c3-5 6-8 10-10"/></svg>';
  function fallback(img) {
    if (img.dataset.fallback && !img.dataset.tried) {
      img.dataset.tried = '1';
      img.src = img.dataset.fallback;
      return;
    }
    if (!img.parentNode) return;
    const d = document.createElement('div');
    d.className = 'img-ph ' + (img.className || '');
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', img.alt || 'Image placeholder');
    const w = img.getAttribute('width'), h = img.getAttribute('height');
    if (w && h) d.style.aspectRatio = w + ' / ' + h;
    d.innerHTML = img.dataset.ph === 'product' ? BOTTLE(CONFIG.PRODUCT_NAME) : LEAF + '<span>Image placeholder</span>';
    img.replaceWith(d);
  }
  document.addEventListener('error', (e) => { if (e.target && e.target.tagName === 'IMG') fallback(e.target); }, true);
  $$('img').forEach((img) => { if (img.loading !== 'lazy' && img.complete && img.naturalWidth === 0) fallback(img); });

  /* ---------- Header: shrink on scroll ---------- */
  const header = $('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Mobile menu ---------- */
  const btn = $('#menuToggle'), nav = $('#primaryNav');
  if (btn && nav) {
    const setMenu = (open) => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });
    window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
  }

  /* ---------- FAQ accordion ---------- */
  $$('.faq-q').forEach((q) => {
    q.addEventListener('click', () => {
      const open = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', String(!open));
      const panel = document.getElementById(q.getAttribute('aria-controls'));
      if (panel) panel.hidden = open;
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const reveals = () => $$('.reveal:not(.in)');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    reveals().forEach((el) => io.observe(el));
  } else reveals().forEach((el) => el.classList.add('in'));

  /* ---------- Sticky mobile CTA ---------- */
  const sticky = $('#stickyCta');
  if (sticky && 'IntersectionObserver' in window) {
    const st = { hero: true, pricing: false, final: false };
    const upd = () => sticky.classList.toggle('show', !st.hero && !st.pricing && !st.final);
    [['hero', '.hero'], ['pricing', '#pricing'], ['final', '#final-cta']].forEach(([k, sel]) => {
      const el = $(sel); if (!el) return;
      new IntersectionObserver((es) => { st[k] = es[0].isIntersecting; upd(); }).observe(el);
    });
  }

  /* ---------- Contact form (no backend – honest message) ---------- */
  const form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const s = $('#formStatus');
      s.textContent = 'Please connect this form to your preferred email/form service. Your message has NOT been sent.';
      s.hidden = false;
    });
  }
})();