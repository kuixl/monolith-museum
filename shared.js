// shared.js — motion toggle (persisted in localStorage) + helpers
(function(){
  var body = document.body;
  var KEY = 'mm-reduce-motion';
  function apply(on){
    if (on) body.classList.add('reduced-motion');
    else body.classList.remove('reduced-motion');
  }
  var stored = localStorage.getItem(KEY);
  if (stored === '1') apply(true);

  var btn = document.getElementById('motionToggle');
  if (btn) {
    btn.setAttribute('aria-pressed', stored === '1' ? 'true' : 'false');
    btn.addEventListener('click', function(){
      var on = !(stored === '1');
      stored = on ? '1' : '0';
      localStorage.setItem(KEY, stored);
      apply(on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  // Mark active nav
  var page = body.getAttribute('data-page');
  if (page) {
    document.querySelectorAll('.site-nav a').forEach(function(a){
      var href = a.getAttribute('href') || '';
      var matches = (
        (page === 'home' && href === 'index.html') ||
        (page === 'exhibitions' && href === 'exhibitions.html') ||
        (page === 'stories' && href === 'stories.html') ||
        (page === 'materials' && href === 'materials.html') ||
        (page === 'manifesto' && href === 'manifesto.html') ||
        (page === 'subscribe' && href === 'subscribe.html')
      );
      if (matches) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }
})();
