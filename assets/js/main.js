/* devTheKiwi.log — 테마 전환 + 링크 복사 */
(function () {
  var root = document.documentElement;
  var KEY = 'dwt-theme';
  var btn = document.getElementById('theme-toggle');

  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set === 'dark' || set === 'light') return set;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncLabel() {
    if (!btn) return;
    btn.setAttribute('aria-label', currentTheme() === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
  }

  if (btn) {
    syncLabel();
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      syncLabel();
    });
  }

  document.querySelectorAll('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = window.location.href;
      var done = function () {
        b.textContent = '복사됨!';
        setTimeout(function () { b.textContent = '링크 복사'; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          window.prompt('이 주소를 복사하세요', text);
        });
      } else {
        window.prompt('이 주소를 복사하세요', text);
      }
    });
  });
})();
