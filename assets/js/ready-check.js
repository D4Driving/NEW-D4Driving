/* The test-ready check, the theory questions and the road signs game.
   Shared by ready-check.html and nauka-jazdy-peterborough.html; the language comes
   from <html lang>. Nothing is stored except the best score, until the tab closes. */
(function () {
  'use strict';
  var PL = (document.documentElement.lang || '').toLowerCase().indexOf('pl') === 0;

  /* ── Text in both languages ── */
  var T = PL ? {
    qOf: function (a, b) { return 'Pytanie ' + a + ' z ' + b; },
    right: 'Dobrze. ', wrong: 'Niezupełnie. ', next: 'Następne pytanie', score: 'Zobacz wynik',
    book: 'Umów lekcję', again: 'Zacznij od nowa', playAgain: 'Zagraj jeszcze raz', notSaved: 'Twoje odpowiedzi nigdzie nie są zapisywane.',
    ready: [
      ['Wygląda na to, że jesteś prawie gotowy(-a) do egzaminu.', 'Lekcja z egzaminem próbnym to potwierdzi i dopracuje szczegóły.'],
      ['Jesteś na dobrej drodze.', 'Kilka lekcji skupionych na słabszych punktach zrobi dużą różnicę.'],
      ['Świetny moment, żeby zacząć porządnie.', 'Spokojne, uporządkowane lekcje najpierw budują podstawy, a reszta przychodzi łatwiej.']
    ],
    theoryScore: function (s, n) { return 'Twój wynik: ' + s + ' na ' + n; },
    theoryBest: function (b) { return 'Najlepszy wynik podczas tej wizyty: ' + b + '.'; },
    theoryMore: null,
    card: function (n) { return 'Karta ' + n + ', zakryta'; }, cardDown: 'Karta, zakryta', sign: 'Znak: ', meaning: 'Znaczenie: ',
    match: function (s) { return 'Para: ' + s + '.'; }, allDone: function (m) { return 'Wszystkie sześć par w ' + m + ' ruchach. Brawo!'; }, noPair: 'To nie para. Spróbuj jeszcze raz.'
  } : {
    qOf: function (a, b) { return 'Question ' + a + ' of ' + b; },
    right: 'Correct. ', wrong: 'Not quite. ', next: 'Next question', score: 'See my score',
    book: 'Check free times', again: 'Start again', playAgain: 'Play again', notSaved: 'Your answers are not saved anywhere.',
    ready: [
      ['You sound nearly test-ready.', 'A mock test lesson will confirm it and polish the last details.'],
      ['You\'re on your way.', 'A few focused lessons on the areas you marked lower will make a real difference.'],
      ['A great time to start properly.', 'Calm, structured lessons build the basics first, so the rest comes easier.']
    ],
    theoryScore: function (s, n) { return 'You scored ' + s + ' out of ' + n; },
    theoryBest: function (b) { return 'Best this visit: ' + b + '. For all 14 topics, try the theory quiz.'; },
    theoryMore: ['/theory-quiz.html', 'Practise more theory'],
    card: function (n) { return 'Card ' + n + ', face down'; }, cardDown: 'Card, face down', sign: 'Sign: ', meaning: 'Meaning: ',
    match: function (s) { return 'Match: ' + s + '.'; }, allDone: function (m) { return 'All six matched in ' + m + ' moves. Nicely done.'; }, noPair: 'Not a pair. Try again.'
  };
  /* ── Generic one-question-at-a-time quiz ── */
  function quiz(el, qs, finish) {
    if (!el) return;
    var i = 0, score = 0;
    function render() {
      if (i >= qs.length) { el.innerHTML = finish(score); bindRestart(); return; }
      var q = qs[i];
      var html = '<p class="quiz-progress">' + T.qOf(i + 1, qs.length) + '</p><p class="quiz-q" id="' + el.id + '-q">' + q.q + '</p><div class="quiz-opts" role="group" aria-labelledby="' + el.id + '-q">';
      q.a.forEach(function (opt, n) { html += '<button type="button" class="quiz-opt" data-n="' + n + '">' + opt + '</button>'; });
      html += '</div><p class="play-msg" aria-live="polite"></p>';
      el.innerHTML = html;
      el.querySelectorAll('.quiz-opt').forEach(function (b) { b.addEventListener('click', function () { pick(+b.getAttribute('data-n')); }); });
    }
    function pick(n) {
      var q = qs[i];
      if (typeof q.c === 'number') {
        var btns = el.querySelectorAll('.quiz-opt');
        btns.forEach(function (b) { b.disabled = true; });
        btns[q.c].classList.add('right');
        if (n === q.c) score++; else btns[n].classList.add('wrong');
        el.querySelector('.play-msg').textContent = (n === q.c ? T.right : T.wrong) + (q.why || '');
        var next = document.createElement('button');
        next.type = 'button'; next.className = 'btn btn-red'; next.style.marginTop = '12px';
        next.textContent = i + 1 < qs.length ? T.next : T.score;
        next.addEventListener('click', function () { i++; render(); el.querySelector('button').focus(); });
        el.appendChild(next); next.focus();
      } else { score += (q.pts ? q.pts[n] : 0); i++; render(); var f = el.querySelector('button'); if (f) f.focus(); }
    }
    function bindRestart() {
      var r = el.querySelector('[data-restart]');
      if (r) r.addEventListener('click', function () { i = 0; score = 0; render(); });
    }
    render();
  }

  /* Are you test-ready? Self-assessment, 0–2 points each */
  var READY = PL ? [
    { q: 'Jak czujesz się przy ruszaniu i bezpiecznym zatrzymywaniu?', a: ['Jeszcze niepewnie', 'Raczej dobrze', 'Całkowicie pewnie'] },
    { q: 'Czy radzisz sobie na ruchliwych rondach bez pomocy?', a: ['Jeszcze nie', 'Czasami', 'Tak, za każdym razem'] },
    { q: 'Jak idą Ci manewry (parkowanie, zatrzymanie po prawej stronie)?', a: ['Dopiero się uczę', 'Coraz lepiej', 'Dokładnie i pod kontrolą'] },
    { q: 'Czy dał(a)byś radę jechać sam(a) przez 20 minut według nawigacji lub znaków?', a: ['Nie', 'Z kilkoma podpowiedziami', 'Tak'] },
    { q: 'Czy masz za sobą pełny egzamin próbny?', a: ['Jeszcze nie', 'Tak, z kilkoma poważnymi błędami', 'Tak, i zdany'] },
    { q: 'Czy zdałeś(-aś) już egzamin teoretyczny?', a: ['Jeszcze nie', 'Mam wyznaczony termin', 'Tak'] }
  ] : [
    { q: 'How do you feel about moving off and stopping safely?', a: ['Not confident yet', 'Mostly fine', 'Completely comfortable'] },
    { q: 'Can you deal with busy roundabouts without help?', a: ['Not yet', 'Sometimes', 'Yes, every time'] },
    { q: 'How are your manoeuvres (parking, pulling up on the right)?', a: ['Still learning them', 'Getting there', 'Accurate and under control'] },
    { q: 'Could you follow sat nav or road signs for 20 minutes on your own?', a: ['No', 'With a few prompts', 'Yes'] },
    { q: 'Have you done a full mock test?', a: ['Not yet', 'Yes, with a few serious faults', 'Yes, and passed it'] },
    { q: 'Have you passed your theory test?', a: ['Not yet', 'Booked', 'Yes'] }
  ];
  READY.forEach(function (q) { q.pts = [0, 1, 2]; });
  quiz(document.getElementById('ready-quiz'), READY, function (s) {
    var r = T.ready[s >= 10 ? 0 : s >= 5 ? 1 : 2];
    return '<div class="quiz-result"><h3>' + r[0] + '</h3><p>' + r[1] + ' ' + T.notSaved + '</p><div class="quiz-actions"><a class="btn btn-red" href="' + (PL ? '#cta' : '/book-assessment.html') + '">' + T.book + '</a><button type="button" class="btn btn-outline alt" data-restart>' + T.again + '</button></div></div>';
  });

  /* Theory questions game (facts from the Highway Code) */
  var THEORY = PL ? [
    { q: 'Jaka jest typowa całkowita droga zatrzymania przy 30 mph?', a: ['12 metrów', '23 metry', '36 metrów', '53 metry'], c: 1, why: 'Highway Code podaje 23 metry (75 stóp).' },
    { q: 'Jakie jest krajowe ograniczenie prędkości dla samochodu na drodze jednojezdniowej?', a: ['50 mph', '60 mph', '70 mph', '40 mph'], c: 1, why: 'Dla samochodów na drogach jednojezdniowych to 60 mph.' },
    { q: 'Jaki odstęp zostawić za pojazdem przed Tobą w dobrych, suchych warunkach?', a: ['Co najmniej sekundę', 'Co najmniej dwie sekundy', 'Co najmniej pięć sekund', 'Jedną długość auta'], c: 1, why: 'Co najmniej dwie sekundy, a na mokrej drodze co najmniej dwa razy więcej.' },
    { q: 'Co zwykle oznaczają niebieskie okrągłe znaki?', a: ['Ostrzeżenie', 'Nakaz', 'Kierunek jazdy', 'Zakaz'], c: 1, why: 'Niebieskie okrągłe znaki to znaki nakazu.' },
    { q: 'Jaka jest minimalna dopuszczalna głębokość bieżnika opon samochodu?', a: ['1 mm', '1,6 mm', '2 mm', '3 mm'], c: 1, why: '1,6 mm na środkowych trzech czwartych szerokości bieżnika, na całym obwodzie opony.' },
    { q: 'Kto odpowiada za to, by 12-letni pasażer miał zapięte pasy?', a: ['Dziecko', 'Rodzic dziecka', 'Kierowca', 'Nikt'], c: 2, why: 'Za pasażerów poniżej 14 lat odpowiada kierowca.' },
    { q: 'Na przejściu typu pelican miga pomarańczowe światło. Co robisz?', a: ['Ustępuję pieszym, którzy jeszcze przechodzą', 'Zatrzymuję się i czekam na zielone', 'Przyspieszam, żeby przejechać', 'Używam klaksonu'], c: 0, why: 'Możesz jechać dalej tylko wtedy, gdy przejście jest wolne.' },
    { q: 'Jaka jest typowa całkowita droga zatrzymania przy 70 mph?', a: ['53 metry', '73 metry', '96 metrów', '120 metrów'], c: 2, why: 'To 96 metrów, czyli około 24 długości samochodu.' }
  ] : [
    { q: 'What is the typical overall stopping distance at 30 mph?', a: ['12 metres', '23 metres', '36 metres', '53 metres'], c: 1, why: 'The Highway Code gives 23 metres (75 feet).' },
    { q: 'What is the national speed limit for a car on a single carriageway road?', a: ['50 mph', '60 mph', '70 mph', '40 mph'], c: 1, why: 'It is 60 mph for cars on single carriageways.' },
    { q: 'In good, dry conditions, what gap should you leave to the vehicle in front?', a: ['At least one second', 'At least two seconds', 'At least five seconds', 'One car length'], c: 1, why: 'At least a two-second gap, at least doubled on wet roads.' },
    { q: 'What do blue circular signs usually tell you?', a: ['A warning', 'A positive instruction', 'Directions', 'A prohibition'], c: 1, why: 'Blue circles give a mandatory, positive instruction.' },
    { q: 'What is the legal minimum tread depth for car tyres?', a: ['1 mm', '1.6 mm', '2 mm', '3 mm'], c: 1, why: '1.6 mm across the central three-quarters of the tread, all the way round.' },
    { q: 'Who is responsible for making sure a 12-year-old passenger wears a seat belt?', a: ['The child', 'The child\'s parent', 'The driver', 'Nobody'], c: 2, why: 'The driver is responsible for passengers under 14.' },
    { q: 'At a pelican crossing the amber light is flashing. What should you do?', a: ['Give way to pedestrians still crossing', 'Stop and wait for green', 'Speed up to get across', 'Sound your horn'], c: 0, why: 'You may go on only if the crossing is clear.' },
    { q: 'What is the typical overall stopping distance at 70 mph?', a: ['53 metres', '73 metres', '96 metres', '120 metres'], c: 2, why: 'It is 96 metres, about 24 car lengths.' }
  ];
  quiz(document.getElementById('theory-game'), THEORY, function (s) {
    var best = s; try { best = Math.max(+sessionStorage.getItem('d4-theory-best') || 0, s); sessionStorage.setItem('d4-theory-best', best); } catch (e) {}
    var more = T.theoryMore ? '<a class="btn btn-red" href="' + T.theoryMore[0] + '">' + T.theoryMore[1] + '</a>' : '';
    return '<div class="quiz-result"><h3>' + T.theoryScore(s, THEORY.length) + '</h3><p>' + T.theoryBest(best) + '</p><div class="quiz-actions">' + more + '<button type="button" class="btn btn-outline alt" data-restart>' + T.playAgain + '</button></div></div>';
  });

  /* Road signs memory game: match each sign to its meaning */
  var SIGN_SVG = {
    stop: '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="20,2 44,2 62,20 62,44 44,62 20,62 2,44 2,20" fill="#BD2026"/><text x="32" y="38" font-size="15" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial">STOP</text></svg>',
    giveway: '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="4,6 60,6 32,58" fill="#BD2026"/><polygon points="14,12 50,12 32,45" fill="#fff"/></svg>',
    noentry: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#BD2026"/><rect x="12" y="27" width="40" height="10" fill="#fff"/></svg>',
    limit30: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#BD2026"/><circle cx="32" cy="32" r="23" fill="#fff"/><text x="32" y="40" font-size="22" font-weight="800" fill="#111" text-anchor="middle" font-family="Arial">30</text></svg>',
    roundabout: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#1d5fb4"/><g fill="none" stroke="#fff" stroke-width="5"><path d="M32 14a18 18 0 0 1 17 12"/><path d="M47 42a18 18 0 0 1-21 7"/><path d="M17 43a18 18 0 0 1 4-24"/></g></svg>',
    national: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#fff" stroke="#111" stroke-width="2"/><line x1="12" y1="48" x2="50" y2="12" stroke="#111" stroke-width="8"/></svg>'
  };
  var SIGN_NAME = PL
    ? { stop: 'Stop i ustąp pierwszeństwa', giveway: 'Ustąp pierwszeństwa', noentry: 'Zakaz wjazdu', limit30: 'Ograniczenie do 30 mph', roundabout: 'Mini rondo', national: 'Krajowe ograniczenie prędkości' }
    : { stop: 'Stop and give way', giveway: 'Give way', noentry: 'No entry', limit30: '30 mph limit', roundabout: 'Mini roundabout', national: 'National speed limit' };
  var mem = document.getElementById('memory-game');
  if (mem) {
    var grid = mem.querySelector('.mem-grid'), msg = mem.querySelector('.play-msg'), movesEl = mem.querySelector('[data-moves]');
    var first = null, lock = false, moves = 0, matched = 0;
    function deal() {
      var cards = [];
      Object.keys(SIGN_SVG).forEach(function (k) { cards.push({ k: k, sign: true }, { k: k, sign: false }); });
      for (var i = cards.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = cards[i]; cards[i] = cards[j]; cards[j] = t; }
      grid.innerHTML = '';
      first = null; lock = false; moves = 0; matched = 0; movesEl.textContent = '0'; msg.textContent = '';
      cards.forEach(function (c, n) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'mem-card'; b.dataset.k = c.k;
        b.setAttribute('aria-label', T.card(n + 1));
        b.innerHTML = '<span class="back" aria-hidden="true">?</span><span class="face">' + (c.sign ? SIGN_SVG[c.k] : SIGN_NAME[c.k]) + '</span>';
        b.dataset.label = (c.sign ? T.sign : T.meaning) + SIGN_NAME[c.k];
        b.addEventListener('click', function () { flip(b); });
        grid.appendChild(b);
      });
    }
    function flip(b) {
      if (lock || b === first || b.classList.contains('done')) return;
      b.classList.add('up'); b.setAttribute('aria-label', b.dataset.label);
      if (!first) { first = b; return; }
      moves++; movesEl.textContent = String(moves);
      if (first.dataset.k === b.dataset.k) {
        first.classList.add('done'); b.classList.add('done'); matched++;
        msg.textContent = T.match(SIGN_NAME[b.dataset.k]);
        first = null;
        if (matched === 6) msg.textContent = T.allDone(moves);
      } else {
        lock = true; msg.textContent = T.noPair;
        var a = first; first = null;
        setTimeout(function () { [a, b].forEach(function (x) { x.classList.remove('up'); x.setAttribute('aria-label', T.cardDown); }); lock = false; }, 1000);
      }
    }
    mem.querySelector('[data-shuffle]').addEventListener('click', deal);
    deal();
  }
})();
