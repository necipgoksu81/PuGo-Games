/* PuGo Games. Small extras only: the page works without this file. */
(function () {
  'use strict';

  /* the header takes the colour of the band underneath it */
  var top = document.querySelector('.top');
  var bands = [].slice.call(document.querySelectorAll('[data-bar]'));
  if (top && bands.length) {
    var paint = function () {
      var y = top.offsetHeight / 2, now = bands[0];
      bands.forEach(function (b) { if (b.getBoundingClientRect().top <= y) now = b; }); /* later and deeper wins */
      top.style.backgroundColor = now.dataset.bar;
      top.classList.toggle('light', now.dataset.tone === 'light');
    };
    paint();
    addEventListener('scroll', paint, { passive: true });
    addEventListener('resize', paint);
  }
})();
