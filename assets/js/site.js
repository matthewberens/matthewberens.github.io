(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var search = document.getElementById('pub-search');
  var yearSel = document.getElementById('pub-year');
  var count = document.getElementById('pub-count');
  var aimsBox = document.getElementById('pub-aims');
  if (search && yearSel) {
    var items = Array.prototype.slice.call(document.querySelectorAll('ul.pubs li'));
    var groups = Array.prototype.slice.call(document.querySelectorAll('.year-group'));
    var apply = function () {
      var q = search.value.trim().toLowerCase();
      var y = yearSel.value;
      var shown = 0;
      items.forEach(function (li) {
        var ok = (!q || li.getAttribute('data-text').indexOf(q) !== -1) &&
                 (!y || li.getAttribute('data-year') === y) &&
                 (!aimsBox || !aimsBox.checked || li.getAttribute('data-aims') === '1');
        li.classList.toggle('hidden', !ok);
        if (ok) shown++;
      });
      groups.forEach(function (g) {
        var any = g.querySelector('li:not(.hidden)');
        g.classList.toggle('hidden', !any);
      });
      if (count) count.textContent = shown + ' of ' + items.length + ' shown';
    };
    search.addEventListener('input', apply);
    yearSel.addEventListener('change', apply);
    if (aimsBox) aimsBox.addEventListener('change', apply);
    apply();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.rotator'), function (root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll('.rot-slide'));
    var viewport = root.querySelector('.rot-viewport');
    var prev = root.querySelector('.rot-prev');
    var next = root.querySelector('.rot-next');
    var toggle = root.querySelector('.rot-toggle');
    var count = root.querySelector('.rot-count');
    if (slides.length < 2 || !prev || !next || !toggle) return;
    var index = 0, timer = null, hovering = false;
    var paused = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function show(i) {
      slides[index].classList.remove('is-active');
      slides[index].setAttribute('aria-hidden', 'true');
      index = (i + slides.length) % slides.length;
      slides[index].classList.add('is-active');
      slides[index].removeAttribute('aria-hidden');
      if (count) count.textContent = (index + 1) + ' of ' + slides.length;
    }
    function schedule() {
      clearTimeout(timer);
      if (!paused && !hovering) {
        timer = setTimeout(function () { show(index + 1); schedule(); }, 6000);
      }
    }
    function setPaused(p) {
      paused = p;
      toggle.textContent = p ? 'Play' : 'Pause';
      toggle.setAttribute('aria-label', p ? 'Start photo rotation' : 'Pause photo rotation');
      viewport.setAttribute('aria-live', p ? 'polite' : 'off');
      schedule();
    }

    prev.addEventListener('click', function () { show(index - 1); schedule(); });
    next.addEventListener('click', function () { show(index + 1); schedule(); });
    toggle.addEventListener('click', function () { setPaused(!paused); });
    root.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hovering = true; schedule(); } });
    root.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hovering = false; schedule(); } });
    show(0);
    setPaused(paused);
  });
})();
