/* ColestZenHealth.com — Minimal Vanilla JS */
(function() {
  'use strict';

  // Mobile Nav Toggle
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.nav-menu');
  
  if (toggle && menu) {
    toggle.addEventListener('click', function() {
      var isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu on link click (mobile)
    var navLinks = menu.querySelectorAll('a');
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // FAQ Accordion
  var faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var item = this.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(function(openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      
      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Active nav highlighting
  var currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  var navAnchors = document.querySelectorAll('.nav-menu a');
  navAnchors.forEach(function(a) {
    var href = a.getAttribute('href').replace(/\/+$/, '') || '/';
    if (href === currentPath || (currentPath === '' && href === '/')) {
      a.classList.add('active');
    }
  });

})();