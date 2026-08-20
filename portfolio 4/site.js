/* Shared behaviour for every page. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- scroll reveal --- */
  var items = document.querySelectorAll('.rv');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* --- video: respect reduced motion, and don't burn bandwidth off-screen --- */
  var vids = document.querySelectorAll('video[data-auto]');

  if (reduce) {
    vids.forEach(function (v) {
      v.removeAttribute('autoplay');
      v.setAttribute('controls', '');
      v.pause();
    });
    return;
  }

  if (!('IntersectionObserver' in window)) return;

  var vio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        var p = v.play();
        if (p && p.catch) { p.catch(function () { /* autoplay blocked; harmless */ }); }
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.2 });

  vids.forEach(function (v) { vio.observe(v); });
})();
