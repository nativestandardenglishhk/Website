(function () {
  var menuToggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');
  var subs = Array.prototype.slice.call(document.querySelectorAll('.has-sub'));

  function isDesktop() {
    return window.matchMedia('(min-width: 1441px)').matches;
  }

  function closeItem(item) {
    item.classList.remove('open');
    var btn = item.querySelector('.nav-sub-toggle');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function openItem(item) {
    subs.forEach(function (other) {
      if (other !== item) closeItem(other);
    });
    item.classList.add('open');
    var btn = item.querySelector('.nav-sub-toggle');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function closeAll() {
    subs.forEach(closeItem);
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) closeAll();
    });
  }

  subs.forEach(function (item) {
    var btn = item.querySelector('.nav-sub-toggle');
    if (!btn) return;

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (item.classList.contains('open')) closeItem(item);
      else openItem(item);
    });

    item.addEventListener('mouseenter', function () {
      if (isDesktop()) openItem(item);
    });
    item.addEventListener('mouseleave', function () {
      if (isDesktop()) closeItem(item);
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-sub')) closeAll();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var openBtn = document.querySelector('.has-sub.open .nav-sub-toggle');
      closeAll();
      if (navLinks) navLinks.classList.remove('active');
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      if (openBtn) openBtn.focus();
    }
  });
})();
