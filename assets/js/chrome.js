/* The shared menu: drop-down panels on wide screens, a full-screen menu on phones.
   Without JavaScript every link is still in the footer. */
(function () {
  var root = document.documentElement;
  var buttons = [].slice.call(document.querySelectorAll('.site-c [data-menu]'));
  var sheet = document.getElementById('site-more');
  var tabs = document.querySelector('.site-tabs');
  var open = null; // the button whose panel is showing
  function pane(b) { return document.getElementById(b.getAttribute('data-menu')); }

  /* While the phone menu covers the page, nothing behind it can be reached. */
  function cover(on) {
    root.classList.toggle('site-locked', on);
    [].forEach.call(document.body.children, function (el) {
      if (el !== sheet && el !== tabs) el.inert = on;
    });
  }
  function close(refocus) {
    if (!open) return;
    var b = open;
    open = null;
    pane(b).hidden = true;
    b.setAttribute('aria-expanded', 'false');
    if (pane(b) === sheet) cover(false);
    if (refocus) b.focus();
  }
  buttons.forEach(function (b) {
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', b.getAttribute('data-menu'));
    b.addEventListener('click', function () {
      var was = open === b;
      close(false);
      if (was) return;
      open = b;
      pane(b).hidden = false;
      b.setAttribute('aria-expanded', 'true');
      if (pane(b) === sheet) { cover(true); sheet.scrollTop = 0; sheet.querySelector('[data-close]').focus(); }
    });
  });
  sheet.querySelector('[data-close]').addEventListener('click', function () { close(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(true); });
  document.addEventListener('click', function (e) {
    if (!open) return;
    if (e.target.closest('a') && (pane(open).contains(e.target) || tabs.contains(e.target))) close(false); // also links to a section of this page
    else if (!e.target.closest('[data-menu]') && !pane(open).contains(e.target)) close(false);
  });
  /* Turning a tablet can hide the open menu's button; never leave the page locked. */
  window.matchMedia('(max-width:860px)').addEventListener('change', function () { close(false); });
})();
