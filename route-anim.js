/* Animated route playback for Leaflet maps (routes.html).
 *
 * Draws a route turn by turn: frames the stretch ahead, draws the line with a
 * moving dot, zooms in on the turn point, holds, then moves on. At the finish
 * it pulls back to the whole route.
 *
 * It only ever animates a track the page already holds. routes.html gets that
 * track from Supabase under RLS, so a locked route never reaches this code.
 * Never feed it a bundled list of routes or GPX files (see the ops repo plan
 * plans/2026-11-28-route-player-on-routes-page.md).
 *
 *   const a = RouteAnim.create(map, track, waypoints, { onStep, onState });
 *   a.play(); a.pause(); a.next(); a.prev(); a.restart(); a.destroy();
 *
 * track:     [[lat, lon], ...]
 * waypoints: [{ lat, lon, name }, ...]  (first is the start)
 * onStep(done, total)   called after every change of turn
 * onState(state)        'playing' | 'paused' | 'finished'
 */
(function () {
  'use strict';

  const RED = '#BD2026';
  const reduceMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function create(map, track, waypoints, opts) {
    opts = opts || {};
    const pauseMs = opts.pauseMs ?? 1600;
    const dist = (a, b) => map.distance(a, b);
    const segs = buildSegments(track, waypoints.map(w => [w.lat, w.lon]), dist);

    const lines = [];
    let step = 0, playing = false, raf = null, timer = null, token = 0, alive = true;
    const car = L.marker(track[0], {
      icon: L.divIcon({
        className: '',
        html: '<div style="width:14px;height:14px;border-radius:50%;background:#fff;' +
              'border:4px solid ' + RED + ';box-shadow:0 0 0 4px rgba(189,32,38,.3);"></div>',
        iconSize: [22, 22], iconAnchor: [11, 11],
      }),
      interactive: false, keyboard: false, zIndexOffset: 1000,
    }).addTo(map);

    const emitStep = () => opts.onStep && opts.onStep(step, segs.length);
    const emitState = s => opts.onState && opts.onState(s);
    const wait = ms => new Promise(r => { timer = setTimeout(r, ms); });

    function cancelMotion() {
      token++;
      cancelAnimationFrame(raf); raf = null;
      clearTimeout(timer); timer = null;
      map.stop();
    }

    // Draw segment s over `dur` ms. Resolves true when complete, false if cancelled.
    function drawSegment(s, dur) {
      const seg = segs[s], my = token;
      const line = L.polyline([seg.pts[0]], {
        color: RED, weight: 6, opacity: 1, lineCap: 'round', lineJoin: 'round', interactive: false,
      }).addTo(map);
      lines[s] = line;
      if (dur <= 0) { completeSegment(s); return Promise.resolve(true); }
      const t0 = performance.now();
      return new Promise(resolve => {
        const tick = () => {
          if (my !== token) return resolve(false);
          const f = Math.min(1, (performance.now() - t0) / dur);
          const target = f * seg.len;
          let i = 1;
          while (i < seg.cum.length - 1 && seg.cum[i] < target) i++;
          const a = seg.pts[i - 1], b = seg.pts[i];
          const span = seg.cum[i] - seg.cum[i - 1];
          const k = span > 0 ? Math.min(1, (target - seg.cum[i - 1]) / span) : 1;
          const p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
          line.setLatLngs(seg.pts.slice(0, i).concat([p]));
          car.setLatLng(p);
          if (f < 1) raf = requestAnimationFrame(tick);
          else { raf = null; completeSegment(s); resolve(true); }
        };
        raf = requestAnimationFrame(tick);
      });
    }

    function completeSegment(s) {
      lines[s].setLatLngs(segs[s].pts);
      car.setLatLng(segs[s].pts[segs[s].pts.length - 1]);
      step = s + 1;
      emitStep();
    }

    // One turn: frame the stretch ahead, draw it, close in on the turn point.
    async function doStep() {
      const my = token, s = step, seg = segs[s], still = reduceMotion();
      if (still) {
        map.fitBounds(L.latLngBounds(seg.pts), { padding: [60, 60], maxZoom: 16, animate: false });
        await drawSegment(s, 0);
        return my === token;
      }
      map.flyToBounds(L.latLngBounds(seg.pts), { padding: [60, 60], maxZoom: 16, duration: 0.9 });
      await wait(950); if (my !== token) return false;
      const dur = Math.max(900, Math.min(6000, seg.len * 4));   // ~250 m of road per second
      if (!(await drawSegment(s, dur))) return false;
      if (step < segs.length) {
        map.flyTo(seg.pts[seg.pts.length - 1], 17, { duration: 0.8 });
        await wait(850); if (my !== token) return false;
      }
      return true;
    }

    function overview(animate) {
      const b = L.latLngBounds(track);
      if (animate && !reduceMotion()) map.flyToBounds(b, { padding: [40, 40], duration: 1.1 });
      else map.fitBounds(b, { padding: [40, 40], animate: false });
    }

    async function loop() {
      const my = token;
      while (playing && my === token && step < segs.length) {
        if (!(await doStep())) return;
        if (step < segs.length) { await wait(pauseMs); if (my !== token) return; }
      }
      if (my === token && step >= segs.length) {
        playing = false; overview(true); emitState('finished');
      }
    }

    function play() {
      if (!alive) return;
      if (step >= segs.length) reset();
      playing = true; emitState('playing'); loop();
    }

    // Pausing mid-stretch finishes that stretch at once, so the map is never half-drawn.
    function pause() {
      if (!alive) return;
      const mid = raf !== null;
      cancelMotion();
      if (mid) completeSegment(step);
      playing = false; emitState('paused');
    }

    function next() {
      if (!alive || step >= segs.length) return;
      pause();
      const s = step;
      map.fitBounds(L.latLngBounds(segs[s].pts), { padding: [60, 60], maxZoom: 16, animate: false });
      drawSegment(s, 0);
      if (step < segs.length) map.setView(segs[s].pts[segs[s].pts.length - 1], 17, { animate: !reduceMotion() });
      else { overview(false); emitState('finished'); }
    }

    function prev() {
      pause();
      if (step === 0) return;
      step--;
      map.removeLayer(lines[step]); lines[step] = null;
      const at = step ? segs[step - 1].pts[segs[step - 1].pts.length - 1] : track[0];
      car.setLatLng(at);
      map.setView(at, step ? 17 : map.getZoom(), { animate: !reduceMotion() });
      emitStep();
    }

    function reset() {
      cancelMotion();
      lines.forEach(l => l && map.removeLayer(l)); lines.length = 0;
      step = 0; car.setLatLng(track[0]); emitStep();
    }

    function restart() { reset(); overview(false); play(); }

    function destroy() {
      if (!alive) return;
      cancelMotion(); playing = false; alive = false;
      lines.forEach(l => l && map.removeLayer(l));
      map.removeLayer(car);
    }

    emitStep();
    return {
      play, pause, next, prev, restart, destroy,
      get playing() { return playing; },
      get step() { return step; },
      get total() { return segs.length; },
    };
  }

  // Split the track into one segment per pair of consecutive waypoints. The
  // search runs forward from the previous match, so routes that loop back past
  // an earlier waypoint (most test routes) still split in the right order.
  function buildSegments(track, wps, dist) {
    const idx = [0];
    let from = 0;
    for (let w = 1; w < wps.length; w++) {
      let best = from, bd = Infinity;
      for (let i = from; i < track.length; i++) {
        const d = dist(wps[w], track[i]);
        if (d < bd) { bd = d; best = i; }
        if (d < 15 && i > from) { best = i; break; }   // first close pass wins
      }
      idx.push(best); from = best;
    }
    idx[idx.length - 1] = track.length - 1;

    const segs = [];
    for (let s = 0; s < idx.length - 1; s++) {
      const pts = track.slice(idx[s], idx[s + 1] + 1);
      if (pts.length < 2) pts.push(pts[0]);
      const cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + dist(pts[i - 1], pts[i]));
      segs.push({ pts, cum, len: cum[cum.length - 1] });
    }
    return segs;
  }

  window.RouteAnim = { create };
})();
