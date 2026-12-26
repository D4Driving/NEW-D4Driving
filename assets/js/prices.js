/* Block price picker on prices.html. The prices are in /lesson-calc.js; the payment
   links are read from the block table on the page, so each exists only once. */
(function () {
  'use strict';
  var range = document.getElementById('calc-hours');
  if (!range || !window.LessonCalc) return;
  var picks = [].slice.call(document.querySelectorAll('input[name="h"]'));
  var links = {};
  document.querySelectorAll('.block-grid .block-card').forEach(function (row) {
    var hrs = parseFloat(row.querySelector('.block-hrs').textContent);
    var a = row.querySelector('a[href*="buy.stripe.com"]');
    if (hrs && a) links[hrs] = a.href;
  });
  function el(id) { return document.getElementById(id); }
  function gbp(n, dp) { return '£' + n.toLocaleString('en-GB', { minimumFractionDigits: dp || 0, maximumFractionDigits: dp || 0 }); }
  function update() {
    var r = window.LessonCalc.bestPrice(range.value);
    picks.forEach(function (p) { p.checked = Number(p.value) === r.hours; });
    range.setAttribute('aria-valuetext', r.hours + (r.hours === 1 ? ' hour' : ' hours') + ', best price ' + gbp(r.total));
    el('calc-hours-out').textContent = r.hours;
    el('calc-total').textContent = gbp(r.total);
    el('calc-per').textContent = gbp(r.perHour, r.perHour % 1 ? 2 : 0);
    el('calc-save').textContent = gbp(r.saving);
    el('calc-save-line').hidden = r.saving <= 0;
    el('calc-mix').textContent = r.description;
    var book = el('calc-book');
    if (r.singleBlock && links[r.singleBlock]) {
      book.href = links[r.singleBlock]; book.target = '_blank'; book.rel = 'noopener';
      book.textContent = 'Buy this ' + r.singleBlock + '-hour block';
    } else {
      book.setAttribute('href', '/book.html'); book.removeAttribute('target'); book.removeAttribute('rel');
      book.textContent = 'Book these lessons';
    }
  }
  picks.forEach(function (p) { p.addEventListener('change', function () { range.value = p.value; update(); }); });
  range.addEventListener('input', update);
  update();
})();
