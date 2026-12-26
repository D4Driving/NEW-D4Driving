/* The driving tips list: search, topics, and 12 articles at a time.
   Without JavaScript the whole list simply shows. */
(function () {
  var panel = document.getElementById('find'), box = document.getElementById('search');
  var more = document.getElementById('more'), count = document.getElementById('count');
  var items = [].slice.call(document.querySelectorAll('#tips li')), STEP = 12, limit = STEP, hits = items;

  function draw() {
    items.forEach(function (li) { li.hidden = true; });
    hits.slice(0, limit).forEach(function (li) { li.hidden = false; });
    more.hidden = hits.length <= limit;
  }
  function find() {
    var words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    // A search looks everywhere, so the topic goes back to "All topics".
    if (words.length) panel.querySelector('[name=topic]').checked = true;
    var topic = panel.querySelector('[name=topic]:checked').value;
    hits = items.filter(function (li) {
      var text = li.textContent.toLowerCase();
      return (!topic || li.dataset.topic === topic) && words.every(function (w) { return text.indexOf(w) > -1; });
    });
    count.textContent = !hits.length ? 'No articles match that. Try another word, or choose a topic.'
      : hits.length === 1 ? '1 article' : hits.length + ' articles';
    limit = STEP; draw();
  }
  box.addEventListener('input', find);
  panel.addEventListener('change', function (e) { if (e.target.name === 'topic') { box.value = ''; find(); } });
  more.addEventListener('click', function () {
    var next = hits[limit]; limit += STEP; draw(); next.querySelector('a').focus();
  });
  panel.hidden = false; find();
})();
