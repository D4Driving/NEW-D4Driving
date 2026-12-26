/* Robert's free lesson times and his Cal.com calendar, on book.html.
   Moved from index.html in December 2026; it works the same way. */
(function() {
  const WA_BASE = 'https://wa.me/447872347686?text=';
  const DAYS    = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const MONTHS  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  /* Past this, treat the feed as behind and say so. Only ever reached on the
     availability.json fallback — the live source is fetched per page load. */
  const STALE_MINS = 180;

  /* Live availability, straight from Cal.com via the Cloudflare Worker in
     tools/availability-worker.js. Cal.com is authoritative (it applies Robert's
     buffers and minimum notice, so it will not offer a slot it would refuse to
     book) but sends no CORS headers, hence the proxy.

     Leave as '' to keep using the static availability.json. Set it to the
     deployed Worker URL to go live — the file stays as the fallback, so a
     Worker or Cal.com outage degrades to slightly-stale rather than to
     nothing. */
  const AVAIL_LIVE_URL = 'https://fancy-dream-5431.fancy-surf-7864.workers.dev/';

  /* Which Cal.com account this page books into. This is only the fallback
     for the static file, which carries no instructor of its own. */
  const AVAIL_INSTRUCTOR   = 'robert';
  const CAL_USER_FALLBACK  = 'd4driving';

  /* Raw feed plus the duration the visitor is looking at. Switching duration
     re-renders from what we already have — no refetch. */
  let availData   = null;
  let availChoice = 60;

  function fmtAgo(mins) {
    if (mins < 60) return `${mins} min`;
    const h = Math.round(mins / 60);
    if (h < 24) return h === 1 ? '1 hour' : `${h} hours`;
    const d = Math.round(h / 24);
    return d === 1 ? '1 day' : `${d} days`;
  }

  function fmt12(date) {
    let h = date.getHours(), m = date.getMinutes();
    const ampm = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return `${h}:${m.toString().padStart(2,'0')}${ampm}`;
  }

  /* Cal.com deep link for a slot.
     A card showing a single hour can go straight to the booking form with that
     time locked in. A card showing a RANGE covers several bookable hours, so it
     links to that day's time picker instead — sending someone to a fixed 9am
     form would contradict a card that says "9:00am - 1:00pm". */
  function calUrl(slot, opt) {
    const d   = slot.date;
    const ymd = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const calUser = (availData && availData.user) || CAL_USER_FALLBACK;
    const base = `https://cal.com/${calUser}/${opt.slug}?month=${ymd.slice(0,7)}&date=${ymd}`;
    const isSingle = (slot.end - slot.start) === opt.minutes * 60000;
    return isSingle ? `${base}&slot=${encodeURIComponent(slot.start.toISOString())}` : base;
  }

  /* The fallback availability.json predates durations and carries a bare
     `slots` array, so synthesise the 1-hour option from it. */
  function availOptions() {
    if (availData && Array.isArray(availData.options) && availData.options.length) return availData.options;
    return [{ minutes: 60, label: '1 hour', slug: '1hr-driving', slots: (availData && availData.slots) || [] }];
  }

  function renderDurations(opts, active) {
    const box = document.getElementById('avail-durations');
    if (!box) return;
    /* One choice is not a choice — hide the control rather than show a single
       button that does nothing. */
    box.innerHTML = opts.length < 2 ? '' : opts.map(o => `
      <button type="button" class="avail-dur" data-mins="${o.minutes}"
              aria-pressed="${o.minutes === active.minutes}">${o.label}</button>`).join('');
    box.querySelectorAll('.avail-dur').forEach(b => {
      b.addEventListener('click', () => {
        availChoice = Number(b.dataset.mins);
        renderCurrent();
      });
    });
  }

  function renderCurrent() {
    const opts = availOptions();
    const opt  = opts.find(o => o.minutes === availChoice) || opts[0];
    availChoice = opt.minutes;
    renderDurations(opts, opt);

    const ago = availData && availData.generated
      ? Math.round((Date.now() - new Date(availData.generated)) / 60000) : 0;
    const updEl = document.getElementById('avail-updated');
    if (updEl && availData && availData.generated) {
      updEl.textContent = ago < 2 ? 'Updated just now' : `Updated ${fmtAgo(ago)} ago`;
      updEl.classList.toggle('is-stale', ago > STALE_MINS);
    }

    const grid = document.getElementById('avail-grid');
    if (!opt.slots.length) {
      grid.innerHTML = `<div class="avail-empty">No ${opt.label} free in the next 45 days. Try another length above, or <a href="https://wa.me/447872347686">message Robert on WhatsApp</a>. Or <a href="/waiting-list.html">join the waiting list</a> and Robert will WhatsApp you when a slot comes up.</div>`;
      return;
    }
    renderSlots(opt.slots.map(s => ({
      date:  new Date(s.date + 'T00:00:00'),
      start: new Date(s.start),
      end:   new Date(s.end),
    })), ago, opt);
  }

  const refreshBtn = document.getElementById('avail-refresh-btn');
  function setRefreshState(loading) {
    refreshBtn.disabled = loading;
    refreshBtn.textContent = loading ? 'Checking…' : 'Check again';
  }

  function renderSlots(slots, staleMins, opt) {
    const grid = document.getElementById('avail-grid');
    if (!slots.length) {
      grid.innerHTML = '<div class="avail-empty">No availability found in the next 45 days. Please <a href="https://wa.me/447872347686">message Robert</a> directly. Or <a href="/waiting-list.html">join the waiting list</a> and Robert will WhatsApp you when a slot comes up.</div>';
      return;
    }
    let html = '';
    /* Warn when the feed itself is behind. The generator runs hourly, so
       anything over STALE_MINS means slots shown here may already be booked —
       say so rather than showing a live-looking "Available" badge on stale data. */
    if (staleMins > STALE_MINS) {
      html += `<div class="avail-stale">These times were last checked ${fmtAgo(staleMins)} ago, so some may already be taken. Message to confirm before counting on one.</div>`;
    }
    /* Group by calendar DATE, not weekday name — two different Fridays are two
       separate days, and keying on the name silently filed the later one under
       the earlier one's heading. */
    let lastDay = '';
    slots.forEach(slot => {
      const dayName    = DAYS[slot.date.getDay()];
      const dayKey     = slot.date.toDateString();
      const dateStr    = `${slot.date.getDate()} ${MONTHS[slot.date.getMonth()]}`;
      const timeStr    = `${fmt12(slot.start)} – ${fmt12(slot.end)}`;
      const isToday    = dayKey === new Date().toDateString();
      const isTomorrow = (() => { const t = new Date(); t.setDate(t.getDate()+1); return dayKey===t.toDateString(); })();
      const label      = isToday ? 'Today' : isTomorrow ? 'Tomorrow' : dayName;
      if (dayKey !== lastDay) {
        html += `<div class="avail-day-group">${label}, ${dateStr}</div>`;
        lastDay = dayKey;
      }
      const waMsg = encodeURIComponent(`Hi Robert, I'd like to book a ${opt.label} driving lesson on ${label} ${dateStr} around ${fmt12(slot.start)}. Is that available?`);
      /* Link text repeats across every card, so spell the slot out for screen
         readers rather than leaving 13 identical "Book this time" links. The
         duration only appears in the toggle visually, so name it here too. */
      const aria = `${opt.label} on ${label} ${dateStr}, ${timeStr}`;
      html += `
        <div class="avail-slot">
          <div class="avail-time">${timeStr}</div>
          <a href="${calUrl(slot, opt)}" target="_blank" rel="noopener" class="btn avail-book" aria-label="Book this time: ${aria}">Book this time</a>
          <a href="${WA_BASE}${waMsg}" target="_blank" rel="noopener" class="avail-ask" aria-label="or message Robert about ${aria}">or message Robert</a>
        </div>`;
    });
    grid.innerHTML = html;
  }

  async function loadAvailability() {
    const grid = document.getElementById('avail-grid');
    grid.innerHTML = '<p class="avail-loading">Checking free times…</p>';
    setRefreshState(true);
    try {
      let data = null;
      if (AVAIL_LIVE_URL) {
        /* Live path. Never let a slow or broken proxy hold the section
           hostage — fall through to the static file instead. */
        try {
          const ctl = new AbortController();
          const timer = setTimeout(() => ctl.abort(), 6000);
          const live = await fetch(`${AVAIL_LIVE_URL}?instructor=${AVAIL_INSTRUCTOR}&t=${Date.now()}`, { cache: 'no-store', signal: ctl.signal });
          clearTimeout(timer);
          if (live.ok) {
            const j = await live.json();
            if (j && Array.isArray(j.slots)) data = j;
          }
        } catch (liveErr) {
          console.warn('D4Driving availability: live source unavailable, using cached file —', liveErr.message);
        }
      }
      if (!data) {
        const r = await fetch(`/availability.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        data = await r.json();
      }
      availData = data;
      const anySlots = (Array.isArray(data.options) && data.options.some(o => o.slots && o.slots.length))
                     || (data.slots && data.slots.length);
      if (!anySlots) {
        grid.innerHTML = `<div class="avail-empty">No availability found in the next 45 days. You can <a href="https://wa.me/447872347686">message Robert on WhatsApp</a> to arrange a time. Or <a href="/waiting-list.html">join the waiting list</a> and Robert will WhatsApp you when a slot comes up.</div>`;
        return;
      }
      renderCurrent();
    } catch(e) {
      console.warn('D4Driving availability:', e.message);
      grid.innerHTML = `<div class="avail-empty">The free times are not loading. Please check back shortly, or <a href="https://wa.me/447872347686">message Robert on WhatsApp</a> to check availability.</div>`;
    } finally {
      setRefreshState(false);
    }
  }

  refreshBtn.addEventListener('click', loadAvailability);

  const section = document.getElementById('availability');
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { loadAvailability(); obs.disconnect(); }
  }, { rootMargin: '200px' });
  obs.observe(section);
})();

/* The Cal.com calendar loads when it is nearly in view. */
(function () {
  let calInitialised = false;

  function initCal() {
    if (calInitialised) return;
    calInitialised = true;

    (function (C, A, L) {
      let p = function (a, ar) { a.q.push(ar); };
      let d = C.document;
      C.Cal = C.Cal || function () {
        let cal = C.Cal; let ar = arguments;
        if (!cal.loaded) {
          cal.ns = {}; cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () { p(api, arguments); };
          const namespace = ar[1]; api.q = api.q || [];
          typeof namespace === "string" ? (cal.ns[namespace] = api) && p(api, ar) : p(cal, ar);
          return;
        }
        p(cal, ar);
      };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    Cal("init", { origin: "https://cal.com" });
    Cal("inline", {
      elementOrSelector: "#cal-embed",
      calLink: "d4driving",
      layout: "month_view"
    });
    Cal("ui", {
      theme: "light",
      styles: { branding: { brandColor: "#BD2026" } },
      hideEventTypeDetails: false
    });

    // Hide loader once Cal renders
    setTimeout(function () {
      const loader = document.getElementById('cal-loading');
      if (loader) loader.style.display = 'none';
    }, 2000);
  }

  const booking = document.getElementById('booking');
  if (!booking || !('IntersectionObserver' in window)) { initCal(); return; }
  const o = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) { initCal(); o.disconnect(); }
  }, { rootMargin: '300px' });
  o.observe(booking);
})();
