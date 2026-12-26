/* The homepage: the "When can you start?" box, the roundabout sign and the lines
   about Robert's diary. The booking itself happens on book-assessment.html. */
(function () {
  'use strict';
  var LOCAL = ['localhost', '127.0.0.1'].indexOf(location.hostname) > -1;
  var API = LOCAL ? 'http://127.0.0.1:54321/functions/v1' : 'https://zzgmwdbvboalehafyict.supabase.co/functions/v1';
  var all = function (q) { return [].slice.call(document.querySelectorAll(q)); };

  /* The answers travel in this tab's storage, never in the address. */
  var form = document.querySelector('#start form'), pc = document.getElementById('start-postcode'), err = document.getElementById('start-err');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var value = pc.value.trim();
    err.textContent = value ? '' : 'Please enter your postcode.';
    if (!value) { pc.setAttribute('aria-invalid', 'true'); pc.focus(); return; }
    pc.removeAttribute('aria-invalid');
    try { sessionStorage.setItem('d4-start', JSON.stringify({ postcode: value, car: form.elements.car.value })); } catch (x) { /* they type it again */ }
    location.assign('book-assessment.html?from=home');
  });

  /* Roundabout sign: each exit shows its own answer */
  var exits = all('[data-exit]');
  exits.forEach(function (b) {
    b.addEventListener('click', function () {
      exits.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      all('[data-answer]').forEach(function (a) { a.hidden = a.dataset.answer !== b.dataset.exit; });
    });
  });

  /* Robert's diary. Says something only when the diary has answered. */
  function say(first) {
    if (first) {
      var p = {};
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', day: 'numeric', month: 'long' })
        .formatToParts(new Date(first)).forEach(function (x) { p[x.type] = x.value; });
      all('[data-next]').forEach(function (n) { n.textContent = p.weekday + ' ' + p.day + ' ' + p.month; });
    }
    all('[data-diary]').forEach(function (n) { n.hidden = n.dataset.diary !== (first ? 'open' : 'full'); });
  }
  function ask() {
    try {
      var kept = JSON.parse(sessionStorage.getItem('d4-diary'));
      if (kept && Date.now() - kept.at < 6e5) { say(kept.first); return; }
    } catch (x) { /* ask again */ }
    var stop = new AbortController(), t = setTimeout(function () { stop.abort(); }, 6000);
    // PE1 1HF is only a covered postcode: Robert's times are the same everywhere
    fetch(API + '/assessment-availability?postcode=PE1%201HF', { cache: 'no-store', signal: stop.signal })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (d) {
        if (!d.covered || !Array.isArray(d.slots)) return;
        var first = d.slots.length ? d.slots[0].start : null;
        say(first);
        try { sessionStorage.setItem('d4-diary', JSON.stringify({ at: Date.now(), first: first })); } catch (x) { /* ask next time */ }
      })
      .catch(function () { /* no answer, no claim */ })
      .then(function () { clearTimeout(t); });
  }
  if (window.requestIdleCallback) requestIdleCallback(ask, { timeout: 2000 }); else setTimeout(ask, 500);
})();
