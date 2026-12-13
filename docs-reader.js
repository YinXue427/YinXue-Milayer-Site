(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var secs = [].slice.call(document.querySelectorAll('.doc-sec'));
  if (!secs.length) return;
  var links = [].slice.call(document.querySelectorAll('#toc a'));
  var order = secs.map(function (s) { return s.id; });
  var total = order.length;
  var now = document.getElementById('now');
  var pct = document.getElementById('pct');
  var cur = '';

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function show(id, record) {
    var idx = order.indexOf(id);
    if (idx < 0) idx = 0;
    cur = order[idx];
    secs.forEach(function (s) { s.classList.toggle('active', s.id === cur); });
    links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + cur); });
    if (now) now.textContent = pad(idx + 1);
    if (pct) pct.style.width = ((idx + 1) / total * 100).toFixed(2) + '%';
    var onLink = null;
    links.forEach(function (a) { if (a.getAttribute('href') === '#' + cur) onLink = a; });
    if (onLink && window.innerWidth <= 940) {
      try { onLink.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {}
    }
    var t = secs[idx].getAttribute('data-title');
    if (t) document.title = t + ' — Milayer 开发文档';
    if (record !== false) {
      try { history.replaceState(null, '', '#' + cur); } catch (e) { location.hash = cur; }
    }
    window.scrollTo(0, 0);
    setTimeout(function () { window.scrollTo(0, 0); }, 0);
  }

  document.getElementById('toc').addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (order.indexOf(id) >= 0) {
      e.preventDefault();
      show(id, true);
    }
  });

  window.addEventListener('hashchange', function () {
    show(location.hash.replace('#', ''), false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var idx = order.indexOf(cur);
    if (e.key === 'ArrowRight' && idx < total - 1) { show(order[idx + 1], true); }
    if (e.key === 'ArrowLeft' && idx > 0) { show(order[idx - 1], true); }
  });

  /* 复制代码 */
  [].forEach.call(document.querySelectorAll('.code'), function (box) {
    var btn = document.createElement('button');
    btn.className = 'cp'; btn.type = 'button'; btn.textContent = '复制';
    box.appendChild(btn);
    btn.addEventListener('click', function () {
      var pre = box.querySelector('pre');
      var txt = pre ? pre.innerText : '';
      var done = function () {
        btn.classList.add('done'); btn.textContent = '已复制';
        setTimeout(function () { btn.classList.remove('done'); btn.textContent = '复制'; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
      else done();
    });
  });

  show(location.hash.replace('#', '') || order[0], false);
  if (location.hash) {
    var pin = function () { window.scrollTo(0, 0); };
    window.addEventListener('load', pin);
    setTimeout(pin, 60);
    setTimeout(pin, 300);
  }
})();
