// Mobile menu, scroll reveals, footer year and the quote form.
(function () {
  document.documentElement.classList.remove('no-js');

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Fade sections in as they scroll into view
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  // Pre-select the service in the quote form from ?service=Kitchen
  var form = document.getElementById('quote-form');
  if (!form) return;

  var params = new URLSearchParams(window.location.search);
  var wanted = params.get('service');
  var select = form.querySelector('select[name="service"]');
  if (wanted && select) {
    Array.prototype.forEach.call(select.options, function (opt) {
      if (opt.value.toLowerCase() === wanted.toLowerCase()) select.value = opt.value;
    });
  }

  // Send the form to Formspree in the background, then show the thank you page.
  // Without JavaScript the form still posts normally.
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (e) {
    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      e.preventDefault();
      status.className = 'form-status error';
      status.textContent = 'The quote form is not connected yet. Please email us or call while we finish setting it up.';
      return;
    }
    e.preventDefault();
    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Sending...';
    status.className = 'form-status';
    status.textContent = '';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        window.location.href = form.getAttribute('data-redirect') || 'thank-you.html';
      })
      .catch(function () {
        button.disabled = false;
        button.textContent = 'Get My Free Quote';
        status.className = 'form-status error';
        status.textContent = 'Something went wrong sending your request. Please try again, or email info@jandaflooringcorp.com.';
      });
  });
})();
