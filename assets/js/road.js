/* The learner's road on the homepage. Draws a road through the signs wherever they
   sit, and drives the car along it with the visitor's own scrolling. */
(function () {
  'use strict';
  var road = document.querySelector('.road');
  if (!road) return;
  var $ = function (q) { return road.querySelector(q); };
  var svg = $('.rd'), base = $('.rd-base'), done = $('.rd-done'), mid = $('.rd-mid'), car = $('.rd-car');
  var stops = [].slice.call(road.querySelectorAll('.stop'));
  var calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 860px)');
  var total = 0, end = 0, marks = [], lane = 0, size = 1, at = null, frame = 0;

  /* The road always runs downwards, so each height is one place along it. */
  function along(y) {
    var lo = 0, hi = total;
    for (var i = 0; i < 18; i++) { var m = (lo + hi) / 2; if (base.getPointAtLength(m).y < y) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  function draw() {
    road.classList.add('on');
    var box = road.getBoundingClientRect(), w = box.width, h = box.height, phone = small.matches, wide = phone ? 58 : 104;
    var pts = stops.map(function (s, i) {
      var r = s.querySelector('.sign').getBoundingClientRect(), left = i % 2 === 0;
      return [phone ? (left ? 34 : 29) : w * (left ? .59 : .41), r.top - box.top + r.height / 2];
    });
    var y0 = pts[0][1], d = 'M' + pts[0][0] + ' 0V' + y0, was = pts[0];
    pts.slice(1).forEach(function (p) {
      var m = (was[1] + p[1]) / 2;
      d += 'C' + was[0] + ' ' + m + ' ' + p[0] + ' ' + m + ' ' + p[0] + ' ' + p[1];
      was = p;
    });
    d += 'V' + h;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    [base, done, mid].forEach(function (p) { p.setAttribute('d', d); });
    base.style.strokeWidth = done.style.strokeWidth = wide;
    total = base.getTotalLength();
    done.style.strokeDasharray = total + ' ' + total;
    lane = wide / 4; size = phone ? .78 : 1.35;
    marks = pts.map(function (p) { return along(p[1]); });
    end = Math.max(marks[marks.length - 1], along(h - 40 * size));
    at = null;
    move();
  }

  function put(l) {
    var a = base.getPointAtLength(Math.max(0, l - 2)), b = base.getPointAtLength(Math.min(total, l + 2)), p = base.getPointAtLength(l);
    var dx = b.x - a.x, dy = b.y - a.y, n = Math.sqrt(dx * dx + dy * dy) || 1;
    // (dy, -dx) points to the driver's left: this is a British road
    car.setAttribute('transform', 'translate(' + (p.x + dy / n * lane) + ' ' + (p.y - dx / n * lane) + ') rotate(' + (Math.atan2(dy, dx) * 180 / Math.PI + 90) + ') scale(' + size + ')');
    done.style.strokeDashoffset = l >= end - 1 ? 0 : total - l;
    stops.forEach(function (s, i) { s.classList.toggle('lit', l >= marks[i] - 1); });
    road.classList.toggle('passed', l >= end - 1);
  }

  function goal() {
    if (calm.matches) return end;
    var start = along(36 * size);
    return Math.min(end, Math.max(start, along(innerHeight * .55 - road.getBoundingClientRect().top)));
  }

  /* A short, soft catch-up, so a mouse wheel does not make the car jump. */
  function step() {
    frame = 0;
    var to = goal();
    at = at === null || calm.matches || Math.abs(to - at) < .5 ? to : at + (to - at) * .18;
    put(at);
    if (at !== to) move();
  }
  function move() { if (!frame) frame = requestAnimationFrame(step); }

  draw();
  addEventListener('scroll', move, { passive: true });
  calm.addEventListener('change', move);
  new ResizeObserver(draw).observe(road);
  addEventListener('resize', move);
})();
