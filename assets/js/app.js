(function () {
  'use strict';

  /* Portrait load/fallback without inline event handlers */
  var portrait = document.getElementById('portrait-img');
  if (portrait) {
    var markLoaded = function () {
      if (portrait.naturalWidth > 0 && portrait.parentNode) {
        portrait.parentNode.classList.add('has');
      }
    };
    if (portrait.complete) {
      markLoaded();
    } else {
      portrait.addEventListener('load', markLoaded, { once: true });
    }
    portrait.addEventListener('error', function () {
      portrait.remove();
    }, { once: true });
  }

  /* Navigation */
  var nav = document.getElementById('nav');
  var burger = document.querySelector('.burger');
  var links = document.querySelectorAll('.links a');

  function closeMenu() {
    if (!nav || !burger) return;
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target)) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
      }
    });
  }
  links.forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* Staggered scroll reveals & active nav spy */
  document.querySelectorAll('.rv').forEach(function (r) {
    r.querySelectorAll('.card,.tl>li').forEach(function (c, i) {
      c.style.setProperty('--i', i);
    });
  });

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (a) {
            a.classList.toggle('on', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section').forEach(function (s) { spy.observe(s); });

    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          rv.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.rv').forEach(function (r) { rv.observe(r); });
  } else {
    document.querySelectorAll('.rv').forEach(function (r) { r.classList.add('in'); });
  }

  /* Certificates lightbox (images loaded on demand) */
  var CERTS = {
    ibm_ml: 'assets/certs/ibm_ml.jpg',
    ibm_py101: 'assets/certs/ibm_py101.jpg',
    ibm_da: 'assets/certs/ibm_da.jpg',
    excel: 'assets/certs/excel.jpg',
    sql: 'assets/certs/sql.jpg',
    pbi: 'assets/certs/pbi.jpg',
    pyds: 'assets/certs/pyds.jpg',
    pyan: 'assets/certs/pyan.jpg',
    mlm: 'assets/certs/mlm.jpg',
    ai: 'assets/certs/ai.jpg'
  };

  var lb = document.getElementById('lb');
  if (lb) {
    var lv = document.getElementById('lbv');
    document.querySelectorAll('.cv').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = CERTS[btn.dataset.k];
        if (!src) return;
        lv.style.backgroundImage = 'url("' + src + '")';
        lv.setAttribute('aria-label', btn.dataset.t + ' certificate');
        lb.showModal();
      });
    });
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lbx')) lb.close();
    });
    lb.addEventListener('close', function () {
      lv.style.backgroundImage = 'none';
    });
    ['contextmenu', 'dragstart', 'copy'].forEach(function (ev) {
      lb.addEventListener(ev, function (e) { e.preventDefault(); });
    });
  }

  /* Resume modal (preview PNG lazy-loaded on first open) */
  var rs = document.getElementById('rs');
  var rbtn = document.getElementById('rbtn');
  if (rs && rbtn) {
    var rimg = rs.querySelector('.rsv img');
    rbtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (rimg && !rimg.getAttribute('src') && rimg.dataset.src) {
        rimg.src = rimg.dataset.src;
      }
      rs.showModal();
    });
    rs.addEventListener('click', function (e) {
      if (e.target === rs || e.target.classList.contains('rsx')) rs.close();
    });
  }
})();
