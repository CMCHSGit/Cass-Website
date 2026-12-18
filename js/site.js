/* Cass Medical site behaviour: menu, scroll effects, search and the enquiry form.
   Everything degrades gracefully: with JavaScript off the menus open on focus and the form is not shown as working. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var menuBtn = doc.querySelector('.menu-btn');
  var nav = doc.getElementById('site-nav');
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    root.classList.toggle('menu-open', open);
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });

  /* ---------- Sub menus (mega menus) ---------- */
  var items = [].slice.call(doc.querySelectorAll('.nav-item'));
  function closeItems(except) {
    items.forEach(function (it) {
      if (it === except) return;
      it.classList.remove('is-open');
      var b = it.querySelector('.sub-toggle');
      if (b) { b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Show ' + b.getAttribute('data-name') + ' menu'); }
    });
  }
  items.forEach(function (it) {
    var b = it.querySelector('.sub-toggle');
    if (!b) return;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !it.classList.contains('is-open');
      closeItems(open ? it : null);
      it.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.setAttribute('aria-label', (open ? 'Hide ' : 'Show ') + b.getAttribute('data-name') + ' menu');
    });
  });
  doc.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.nav-item')) closeItems(null); });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openItem = items.filter(function (i) { return i.classList.contains('is-open'); })[0];
    closeItems(null);
    if (openItem) { var b = openItem.querySelector('.sub-toggle'); if (b) b.focus(); }
    else if (menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Header shrink and scroll progress ---------- */
  var bar = doc.querySelector('.scroll-progress i');
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.pageYOffset || root.scrollTop;
    root.classList.toggle('hdr-small', y > 40);
    if (bar) {
      var max = root.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    }
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var reveals = [].slice.call(doc.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Pulse: run when scrolled into view (cards and tiles also run on hover) ---------- */
  var pulses = [].slice.call(doc.querySelectorAll('.pulse:not(.live)'));
  if (pulses.length && !reduce && 'IntersectionObserver' in window) {
    var po = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('live', en.isIntersecting); });
    }, { threshold: 0.2 });
    pulses.forEach(function (el) { if (!el.closest('.tile,.card')) po.observe(el); });
  }

  /* ---------- Home carousel (rotates every 7 s, pauses on hover or focus, off with reduced motion) ---------- */
  var slides = [].slice.call(doc.querySelectorAll('.slide'));
  if (slides.length > 1) {
    var dots = [].slice.call(doc.querySelectorAll('.slide-ctl .dot')), count = doc.querySelector('.sc-count'), cur = 0, timer = null, paused = false;
    var show = function (n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === cur); });
      dots.forEach(function (d, i) { d.classList.toggle('on', i === cur); d.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
      if (count) count.textContent = (cur + 1) + ' / ' + slides.length;
    };
    var restart = function () { clearInterval(timer); if (!reduce && !paused) timer = setInterval(function () { show(cur + 1); }, 7000); };
    [].forEach.call(doc.querySelectorAll('.sc-btn'), function (b) { b.addEventListener('click', function () { show(cur + parseInt(b.getAttribute('data-dir'), 10)); restart(); }); });
    dots.forEach(function (d) { d.addEventListener('click', function () { show(parseInt(d.getAttribute('data-i'), 10)); restart(); }); });
    var hero = doc.querySelector('.hero');
    hero.addEventListener('mouseenter', function () { paused = true; restart(); });
    hero.addEventListener('mouseleave', function () { paused = false; restart(); });
    hero.addEventListener('focusin', function () { paused = true; restart(); });
    hero.addEventListener('focusout', function () { paused = false; restart(); });
    restart();
  }

  /* ---------- Browse the range tabs ---------- */
  var tabs = [].slice.call(doc.querySelectorAll('.tab'));
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) { var on = o === t; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      [].forEach.call(doc.querySelectorAll('.tabpanel'), function (p) { p.classList.toggle('on', p.getAttribute('data-panel') === t.getAttribute('data-tab')); });
    });
  });

  /* ---------- Search ---------- */
  var sform = doc.getElementById('search-form');
  if (sform) {
    var input = doc.getElementById('q'), list = doc.getElementById('results'), count = doc.getElementById('search-count');
    var index = null, loading = null;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var norm = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
    var base = sform.getAttribute('data-index').replace(/search-index\.json$/, '');
    var load = function () {
      if (index) return Promise.resolve(index);
      if (!loading) loading = fetch(sform.getAttribute('data-index')).then(function (r) { return r.json(); }).then(function (d) {
        index = d.map(function (e) { e._h = norm([e.t, e.k, e.m, e.d, e.x].join(' ')); e._t = norm(e.t); return e; });
        return index;
      });
      return loading;
    };
    var run = function () {
      var q = norm(input.value);
      if (!q) { list.innerHTML = ''; count.textContent = ''; return; }
      var terms = q.split(' ');
      load().then(function (idx) {
        var hits = idx.map(function (e) {
          var score = 0;
          for (var i = 0; i < terms.length; i++) {
            var t = terms[i];
            if (e._h.indexOf(t) < 0) return null;
            score += e._t.indexOf(t) >= 0 ? 3 : 1;
          }
          if (e._t === q) score += 5;
          return { e: e, s: score };
        }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 40);
        count.textContent = hits.length ? hits.length + (hits.length === 1 ? ' result' : ' results') : 'No results for “' + input.value + '”. Try a product name or manufacturer, or contact us and we will help.';
        list.innerHTML = hits.map(function (h) {
          var e = h.e;
          return '<li><span class="kind">' + esc(e.k) + (e.m ? ' · ' + esc(e.m) : '') + '</span><br><a href="' + base + esc(e.u) + '">' + esc(e.t) + '</a>' + (e.d ? '<p>' + esc(e.d) + '</p>' : '') + '</li>';
        }).join('');
      }).catch(function () { count.textContent = 'Search is not available just now. Please browse the menu or contact us.'; });
    };
    sform.addEventListener('submit', function (e) { e.preventDefault(); run(); try { history.replaceState(null, '', '?q=' + encodeURIComponent(input.value)); } catch (x) { /* ignore */ } });
    input.addEventListener('input', run);
    var qs = new URLSearchParams(location.search).get('q');
    if (qs) { input.value = qs; run(); }
  }

  /* ---------- Enquiry form ---------- */
  var form = doc.getElementById('enquiry');
  if (form) {
    var meta = function (n) { var m = doc.querySelector('meta[name="' + n + '"]'); return m ? m.getAttribute('content') : ''; };
    var endpoint = meta('cass-form'), email = meta('cass-email');
    var topic = doc.getElementById('f-topic'), pfield = doc.getElementById('product-field'), pin = doc.getElementById('f-product');
    var status = doc.getElementById('form-status');
    var params = new URLSearchParams(location.search);
    var syncProduct = function () {
      var show = /product|demonstration/i.test(topic.value) || !!pin.value;
      pfield.hidden = !show;
    };
    if (params.get('topic')) {
      var t = params.get('topic');
      [].slice.call(topic.options).forEach(function (o) { if (o.text.toLowerCase() === t.toLowerCase()) topic.value = o.text; });
    }
    if (params.get('product')) pin.value = params.get('product');
    syncProduct();
    topic.addEventListener('change', syncProduct);

    var say = function (msg, bad) { status.hidden = false; status.textContent = msg; status.classList.toggle('is-error', !!bad); };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, bad = [];
      ['name', 'email', 'topic'].forEach(function (n) { if (!f[n].value.trim()) bad.push(f[n]); });
      if (f.email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) bad.push(f.email);
      [].slice.call(form.elements).forEach(function (el) { if (el.setAttribute) el.removeAttribute('aria-invalid'); });
      if (bad.length) {
        bad.forEach(function (el) { el.setAttribute('aria-invalid', 'true'); });
        say('Please complete the highlighted fields.', true);
        bad[0].focus();
        return;
      }
      var lines = ['Name: ' + f.name.value.trim(), f.organisation.value.trim() ? 'Organisation: ' + f.organisation.value.trim() : '', 'Email: ' + f.email.value.trim(), f.phone.value.trim() ? 'Phone: ' + f.phone.value.trim() : '', pin.value.trim() ? 'Product: ' + pin.value.trim() : '', '', f.message.value.trim()].filter(function (l, i) { return l || i === 5; });
      if (endpoint) {
        var data = new FormData(form);
        say('Sending…');
        fetch(endpoint, { method: 'POST', body: data, mode: 'no-cors' }).then(function () {
          say('Thank you. We have your message and will be in touch shortly.');
          form.reset(); syncProduct();
        }).catch(function () { say('Sorry, that did not send. Please call or email us instead.', true); });
      } else {
        var subject = f.topic.value + (pin.value.trim() ? ': ' + pin.value.trim() : '');
        location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
        say('Your email app should now open with your message ready to send. If it does not, please email ' + email + ' directly.');
      }
    });
  }
})();
