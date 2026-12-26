/* Moving parts of the Polish page (nauka-jazdy-peterborough.html): background film,
   the five stages and the car picture. The quizzes are in ready-check.js. */
(function () {
  'use strict';
  var root = document.documentElement;
  var PL = (root.lang || '').toLowerCase().indexOf('pl') === 0;
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  function calm() { return mqReduce.matches; }

  var TIP = PL ? 'Rada Roberta:' : 'Robert\'s tip:';

  /* ── Background videos: only on wider screens, never with reduced/calm motion or Save-Data ── */
  var saveData = navigator.connection && navigator.connection.saveData;
  function syncVideos() {
    document.querySelectorAll('video[data-src]').forEach(function (v) {
      var want = !calm() && !saveData && window.innerWidth >= 761;
      if (want && !v.src) {
        v.src = v.getAttribute('data-src');
        v.addEventListener('canplay', function () { v.classList.add('ready'); }, { once: true });
      }
      if (want) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      else if (v.src) v.pause();
    });
  }
  syncVideos();
  mqReduce.addEventListener && mqReduce.addEventListener('change', syncVideos);

  /* ── Journey: light up stages and draw the line as it scrolls into view ── */
  var journey = document.getElementById('journey');
  if (journey) {
    var stages = journey.querySelectorAll('.j-stage');
    var fill = journey.querySelector('.journey-line span');
    var wide = window.matchMedia('(min-width: 900px)');
    var ticking = false;
    function update() {
      ticking = false;
      var r = journey.querySelector('.journey-track').getBoundingClientRect();
      var vh = window.innerHeight;
      var prog = Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (r.height + vh * 0.3)));
      if (calm()) prog = 1;
      var lit = Math.ceil(prog * stages.length);
      stages.forEach(function (s, i) { s.classList.toggle('on', i < lit); });
      if (fill) fill.style.transform = (wide.matches ? 'scaleX(' : 'scaleY(') + prog + ')';
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ── Interactive car ── */
  var CAR = PL ? {
    mirrors: { t: 'Lusterka', p: 'Najpierw lusterko wsteczne, potem boczne po stronie, w którą jedziesz. Sprawdzaj je przed sygnalizowaniem, zmianą prędkości lub kierunku.', tip: 'Egzaminator patrzy na Twoje oczy. Liczy się szybkie, wyraźne spojrzenie, a nie wpatrywanie się.' },
    blindspot: { t: 'Martwe pole', p: 'Lusterka nie pokazują wszystkiego. Przed ruszeniem i przed zmianą pasa obejrzyj się przez ramię w miejsce, którego nie widać w lusterkach.', tip: 'Ruszanie bez sprawdzenia martwego pola to jeden z najczęstszych błędów na egzaminie.' },
    indicators: { t: 'Kierunkowskazy', p: 'Sygnalizuj wyraźnie i z wyprzedzeniem, zawsze po sprawdzeniu lusterek. Upewnij się, że kierunkowskaz wyłączył się po skręcie.', tip: 'Niewyłączony kierunkowskaz może wprowadzić innych w błąd.' },
    dashboard: { t: 'Kontrolki', p: 'Czerwona kontrolka oznacza: zatrzymaj się bezpiecznie i sprawdź, co się dzieje. Pomarańczowa: sprawdź to wkrótce. Przed egzaminem poznaj te najważniejsze.', tip: 'W elektrycznym C-HR+ nie słychać silnika, więc to kontrolka „Ready” mówi, że auto może ruszyć.' },
    showme: { t: 'Pytania „show me, tell me”', p: 'Na początku egzaminu dostajesz jedno pytanie „tell me”. W trakcie jazdy jedno pytanie „show me”, np. jak odparować przednią szybę.', tip: 'Każde z tych pytań ćwiczymy w aucie, więc w dniu egzaminu nic Cię nie zaskoczy.' },
    dual: { t: 'Podwójne pedały', p: 'Auto ma dodatkowy hamulec po stronie instruktora, więc lekcje są bezpieczne od pierwszego dnia. To zabezpieczenie, a nie sposób, żeby instruktor jechał za Ciebie.', tip: 'Świadomość, że on tam jest, pomaga nerwowym kursantom się rozluźnić i szybciej uczyć.' }
  } : {
    mirrors: { t: 'Mirrors', p: 'Interior mirror first, then the door mirror on the side you are moving to. Check them before you signal, change speed or change direction.', tip: 'Examiners watch your eyes. A quick, obvious glance counts; a stare does not.' },
    blindspot: { t: 'Blind spots', p: 'Mirrors cannot show everything. Before moving off, and before changing lanes, look over your shoulder into the area your mirrors miss.', tip: 'Moving off without a blind-spot check is one of the most common test faults.' },
    indicators: { t: 'Indicators', p: 'Signal clearly and in good time, only after checking your mirrors. Make sure it cancels once you have turned.', tip: 'A signal left flashing can mislead other road users.' },
    dashboard: { t: 'Warning lights', p: 'Red lights mean stop safely and investigate. Amber lights mean get it checked soon. Know where the ones that matter are before your test.', tip: 'In an electric car like the C-HR+ there is no engine noise, so the "Ready" light tells you the car can move.' },
    showme: { t: 'Show me, tell me', p: 'At the start of the test you are asked one "tell me" question. While driving you are asked one "show me" question, such as demisting the windscreen.', tip: 'We practise every question in the car, so none of them is a surprise on the day.' },
    dual: { t: 'Dual controls', p: 'The car has a second brake on the instructor\'s side, so lessons stay safe while you learn. It is there as a safety net, not to drive the car for you.', tip: 'Knowing it is there helps nervous learners relax and learn faster.' }
  };
  var carWrap = document.getElementById('car-explorer');
  if (carWrap) {
    var info = carWrap.querySelector('.car-info');
    var ctrls = carWrap.querySelectorAll('[data-car]');
    function show(key) {
      var d = CAR[key]; if (!d) return;
      info.innerHTML = '<h3>' + d.t + '</h3><p>' + d.p + '</p><p class="tip"><strong>' + TIP + '</strong> ' + d.tip + '</p>';
      ctrls.forEach(function (c) {
        var on = c.getAttribute('data-car') === key;
        if (c.classList.contains('hotspot')) c.setAttribute('aria-pressed', String(on));
        else c.setAttribute('aria-selected', String(on));
      });
    }
    ctrls.forEach(function (c) { c.addEventListener('click', function () { show(c.getAttribute('data-car')); }); });
    show('mirrors');
  }

})();
