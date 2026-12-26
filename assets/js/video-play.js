/* Plays Robert's films on the page. Any link <a data-yt="VIDEO_ID" href="…youtube…">
   becomes a player when pressed; one plays at a time. Nothing is asked of YouTube
   before that, and without this script the link simply opens YouTube. */
(function () {
  'use strict';
  var link = null, box = null;
  function close() {
    if (!box) return;
    box.remove(); link.hidden = false; box = null;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-yt]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    close();
    var name = a.querySelector('strong');
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
    f.title = 'Video: ' + (name || a).textContent.trim();
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = 'Close video';
    b.addEventListener('click', function () { var back = link; close(); back.focus(); });
    var y = document.createElement('a');
    y.href = a.href; y.target = '_blank'; y.rel = 'noopener'; y.textContent = 'Open on YouTube';
    var bar = document.createElement('p');
    bar.append(b, y);
    link = a; box = document.createElement('div');
    box.className = 'yt'; box.append(f, bar);
    a.after(box); a.hidden = true;
    f.focus();
  });
})();
