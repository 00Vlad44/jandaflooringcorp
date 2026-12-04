// Gallery filter buttons and lightbox.
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  if (!items.length) return;

  // ---------- Filters ----------
  var buttons = document.querySelectorAll('.filter-btn');

  function applyFilter(cat) {
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === cat ? 'true' : 'false');
    });
    items.forEach(function (item) {
      item.hidden = !(cat === 'all' || item.getAttribute('data-category') === cat);
    });
  }

  if (buttons.length) {
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var cat = b.getAttribute('data-filter');
        applyFilter(cat);
        var url = new URL(window.location.href);
        if (cat === 'all') url.searchParams.delete('filter');
        else url.searchParams.set('filter', cat);
        history.replaceState(null, '', url);
      });
    });
    var start = new URLSearchParams(window.location.search).get('filter');
    var valid = Array.prototype.some.call(buttons, function (b) { return b.getAttribute('data-filter') === start; });
    applyFilter(valid ? start : 'all');
  }

  // ---------- Lightbox ----------
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Project photo');
  box.innerHTML =
    '<button class="lb-btn lb-close" type="button" aria-label="Close">&times;</button>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">&#8249;</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-btn lb-next" type="button" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(box);

  var img = box.querySelector('img');
  var cap = box.querySelector('figcaption');
  var current = 0;
  var lastFocus = null;

  function visibleItems() {
    return items.filter(function (i) { return !i.hidden; });
  }

  function show(index) {
    var list = visibleItems();
    if (!list.length) return;
    current = (index + list.length) % list.length;
    var item = list[current];
    var link = item.querySelector('a');
    var thumb = item.querySelector('img');
    var caption = item.querySelector('figcaption');
    img.src = link.getAttribute('href');
    img.alt = thumb.getAttribute('alt');
    cap.textContent = caption ? caption.firstChild.textContent.trim() : '';
  }

  function open(item) {
    lastFocus = document.activeElement;
    show(visibleItems().indexOf(item));
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
  }

  function close() {
    box.classList.remove('open');
    document.body.style.overflow = '';
    img.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  items.forEach(function (item) {
    item.querySelector('a').addEventListener('click', function (e) {
      e.preventDefault();
      open(item);
    });
  });

  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });

  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'Tab') {
      // keep focus inside the lightbox
      var f = box.querySelectorAll('button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe on phones
  var startX = null;
  box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
