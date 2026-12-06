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

  // ---------- Required field checks ----------
  // Our own messages replace the browser's pop-ups. Without JavaScript the
  // browser's built-in "required" checks still apply.
  form.noValidate = true;
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  var triedSubmit = false;

  var rules = {
    name: function (v) { return v ? '' : 'Please enter your name.'; },
    phone: function (v) {
      if (!v) return 'Please enter your phone number.';
      var digits = v.replace(/\D/g, '');
      if (digits.length === 11 && digits.charAt(0) === '1') digits = digits.slice(1);
      return digits.length === 10 ? '' : 'Please enter a 10 digit phone number, for example (773) 555-0123.';
    },
    email: function (v) {
      if (!v) return 'Please enter your email.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email, for example name@example.com.';
    },
    service: function (v) { return v ? '' : 'Please choose a service.'; },
    message: function (v) { return v ? '' : 'Please tell us a little about your project.'; }
  };

  function checkField(name) {
    var input = form.elements[name];
    var error = document.getElementById(name + '-error');
    var msg = rules[name](input.value.trim());
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      error.textContent = msg;
      error.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      error.textContent = '';
      error.hidden = true;
    }
    return !msg;
  }

  function checkAll() {
    var firstBad = null;
    Object.keys(rules).forEach(function (name) {
      if (!checkField(name) && !firstBad) firstBad = form.elements[name];
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  // After the first submit attempt, update each message as the visitor fixes it
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    var update = function () { if (triedSubmit) checkField(name); };
    input.addEventListener('input', update);
    input.addEventListener('change', update);
    input.addEventListener('blur', update);
  });

  function showError(text) {
    button.disabled = false;
    button.textContent = 'Get My Free Quote';
    status.className = 'form-status error';
    status.textContent = text;
  }

  // ---------- Send through FormSubmit, then show the thank you page ----------
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    triedSubmit = true;
    status.className = 'form-status';
    status.textContent = '';

    if (!checkAll()) {
      status.className = 'form-status error';
      status.textContent = 'Please fill in the required fields above.';
      return;
    }

    var redirect = form.getAttribute('data-redirect') || 'thank-you.html';

    // Spam bots fill the hidden field; pretend it worked and send nothing
    if (form.elements._honey && form.elements._honey.value) {
      window.location.href = redirect;
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending...';

    fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (res.ok && String(data.success) === 'true') {
            window.location.href = redirect;
            return;
          }
          if (data.message && /activat/i.test(data.message)) {
            showError('Our quote form is still being set up. Please call (773) 491-9649 or email jmihu03@gmail.com.');
            return;
          }
          throw new Error(data.message || 'Request failed');
        });
      })
      .catch(function () {
        showError('Something went wrong sending your request. Please try again, call (773) 491-9649, or email jmihu03@gmail.com.');
      });
  });
})();
