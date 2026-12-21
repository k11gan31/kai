(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  window.__enter = function (e) {
    if (e) e.preventDefault();
    var intro = document.getElementById('intro');
    var story = document.getElementById('story');
    var rail = document.getElementById('chapterRail');
    if (intro) intro.classList.add('entered');
    if (story) {
      story.classList.remove('hidden');
      story.classList.add('revealed');
    }
    if (rail) rail.classList.add('visible');
    setTimeout(function () {
      if (story) story.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    // try start music on user gesture
    tryPlayMusic();
  };

  function tryPlayMusic() {
    var audio = document.getElementById('bgMusic');
    var btn = document.getElementById('musicBtn');
    if (!audio) return;
    audio.volume = 0.35;
    var p = audio.play();
    if (p && p.then) {
      p.then(function () {
        if (btn) btn.classList.add('playing');
      }).catch(function () {});
    }
  }

  function toggleMusic() {
    var audio = document.getElementById('bgMusic');
    var btn = document.getElementById('musicBtn');
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.35;
      audio.play().then(function () {
        if (btn) btn.classList.add('playing');
      }).catch(function () {});
    } else {
      audio.pause();
      if (btn) btn.classList.remove('playing');
    }
  }

  ready(function () {
    var btn = document.getElementById('btnEnter');
    if (btn) btn.addEventListener('click', window.__enter);

    var musicBtn = document.getElementById('musicBtn');
    if (musicBtn) musicBtn.addEventListener('click', toggleMusic);

    var chBtns = document.querySelectorAll('.ch-btn');
    chBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-target');
        var el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        chBtns.forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
      });
    });

    var chapters = document.querySelectorAll('.chapter[id], .arsenal-strip[id]');
    function updateActive() {
      var y = window.scrollY + window.innerHeight * 0.3;
      var cur = '';
      chapters.forEach(function (ch) {
        if (ch.offsetTop <= y) cur = ch.id;
      });
      if (cur) {
        chBtns.forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-target') === cur);
        });
      }
    }
    window.addEventListener('scroll', updateActive, { passive: true });

    var topBtn = document.getElementById('btnTop');
    if (topBtn) {
      topBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  });
})();
