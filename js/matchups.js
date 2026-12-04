// POTUS Kombat: matchup-only fatalities (DOWN, UP + PUNCH against one rival), the bosses' fatalities and the
// Liberty Bell's death, Truman's landslide bomb, and John Muir's walk-ons in Yosemite.
'use strict';
FATAL.add(K => {
  const { R, P, PI, rnd, lerp, pick, ease, walkTo, J, prop } = K;
  const S = {};
  const still = V => ({ def: V.def, d: V.d, x: V.x, y: V.y, face: V.face, t: V.t, st: Object.assign({}, V.st2, { dead: true }) });
  const drawStill = (g, f, pose, o = {}) => R.digi(g, f.x, f.y, gg => R.draw(gg, f, pose, o), Object.assign({ box: [50, 20, 280, 310] }, o.tint ? { tint: o.tint } : {}));
  // someone who isn't fighting (a cameo), drawn like a fighter
  const person = (g, def, x, y, face, pose, t, st = {}) => { const f = { def, d: def.dk, x, y, face, t, st }; R.digi(g, x, y, gg => R.draw(gg, f, R.resolve(def.dk, pose), {}), { box: [50, 20, 280, 310] }); };
  const say = (api, str, x, size = 11, fill = 'white', life = 1.6) => api.bubble(str, x, api.FLOOR - 172, { size, life, fill });
  const coinGib = (x, y) => FX.gib('coin', x, y, rnd(-180, 180), rnd(-360, -140), { vr: rnd(-12, 12), draw: g => { g.fillStyle = '#e8c048'; g.beginPath(); g.ellipse(0, 0, 3, 3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#a88020'; g.fillRect(-1, -1.6, 2, 3.2); } });

  // =====================================================================================
  // JOHN ADAMS beats JEFFERSON: Jefferson Survives. "Thomas Jefferson survives," Adams said on his deathbed,
  // July 4, 1826. He didn't: Jefferson had died a few hours earlier.
  // =====================================================================================
  S.vs_survives = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let cal = 0, page = 0, flying = [];
    const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUNE', 'JULY', 'AUG', 'SEPT', 'OCT', 'NOV', 'DEC'];
    const pages = []; for (let y = 1801; y <= 1826; y++) pages.push([MONTHS[(y * 7) % 12], 1 + (y * 13) % 28, y]); pages.push(['JULY', 4, 1826]);
    const sheet = (g, x, y, p, rot = 0) => {
      g.save(); g.translate(x, y); g.rotate(rot);
      g.fillStyle = '#f2ead6'; g.fillRect(-22, -26, 44, 52); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.6; g.strokeRect(-22, -26, 44, 52);
      g.fillStyle = '#a01818'; g.fillRect(-22, -26, 44, 11); g.fillStyle = '#f8f0e0'; g.font = '8px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText(p[0], 0, -17.6);
      g.fillStyle = '#1a1410'; g.font = '22px Anton, Impact, sans-serif'; g.fillText(String(p[1]), 0, 9); g.font = '8px Anton, Impact, sans-serif'; g.fillText(String(p[2]), 0, 21); g.textAlign = 'left';
      g.restore();
    };
    const cx = () => (A.x + V.x) / 2;
    prop({ layer: 'back', draw(g) {
      if (!cal) return;
      const x = cx(), y = F - 168;
      R.line(g, x, y - 40, x, y - 26, '#3a2a18', 1.2); R.ball(g, x, y - 40, 1.6, '#c8a040');
      sheet(g, x, y, pages[Math.min(page, pages.length - 1)]);
      for (const f of flying) sheet(g, f.x, f.y, f.p, f.r);
    } });
    s.at(0.5, () => say(api, 'THOMAS JEFFERSON SURVIVES.', A.x, 11, 'white', 1.8));
    s.at(1.2, () => { cal = 1; api.sfx('thud'); });
    for (let i = 0; i < pages.length - 1; i++) s.at(1.6 + i * 0.07, () => { flying.push({ x: cx(), y: F - 168, p: pages[i], r: 0, vx: rnd(-60, 60), vy: rnd(-120, -40), vr: rnd(-6, 6) }); page = i + 1; api.sfx('slash'); });
    s.at(3.6, () => { api.sfx('gong'); api.shake(4); });
    s.at(4.2, () => { api.sfx('thud'); V.scriptPose = PS.down(V); V.snapPose = true; api.shake(5); FX.dust(V.x, F, 10); });
    s.at(4.9, () => say(api, 'FIFTY YEARS TO THE DAY.', A.x, 11, 'gold', 1.8));
    s.at(6.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      for (const f of flying) { f.vy += 500 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.r += f.vr * dt; }
      flying = flying.filter(f => f.y < F + 40);
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 110, dt, api, 140); return; }
      // Adams points at the calendar; Jefferson stares at it, clutches his chest, and keels over
      A.scriptPose = t < 3.6 ? P({ hy: 3, lean: -0.05, head: -0.25, aF: [2.4, 0.1], aB: [0.3, 0.2], fF: [10, 0], fB: [-10, 0] }) : P({ hy: 3, lean: -0.08, head: -0.05, aF: [0.95, 2.5], aB: [0.95, 2.5], fF: [10, 0], fB: [-10, 0] });
      if (t < 3.6) V.scriptPose = P({ hy: 4, lean: -0.05, head: -0.3, aF: [0.3, 0.2], aB: [0.3, 0.2], fF: [8, 0], fB: [-8, 0] });
      else if (t < 4.2) { V.scriptPose = P({ hy: 8, lean: 0.4, head: 0.3, aF: [1.1, 2.3], aB: [0.9, 2.4], fF: [8, 0], fB: [-10, 0] }); V.ro.dx = rnd(-1, 1); }
      else V.ro.dx = 0;
    };
  };

  // =====================================================================================
  // TEDDY ROOSEVELT vs TAFT: Bull Moose Split. 1912: the Progressive "Bull Moose" party split the Republicans
  // in two. A bull moose tramples through and the loser comes apart down party lines.
  // =====================================================================================
  function moose(g, x, y, face, t, sc = 1) {
    g.save(); g.translate(x, y); g.scale(face * sc, sc);
    const ph = t * 16, D = '#3a2412', M = '#4e3018', L = '#2a180a';
    const leg = (lx, a, b) => { const k = [lx + Math.sin(a) * 14, -34 + Math.cos(a) * 14]; RIG.line(g, lx, -40, k[0], k[1], M, 5); RIG.line(g, k[0], k[1], k[0] + Math.sin(a + b) * 18, k[1] + Math.cos(a + b) * 18, L, 3.2); };
    leg(-24, Math.sin(ph + 1) * 0.6, Math.max(0, Math.sin(ph + 2.5)) * 1.2); leg(18, Math.sin(ph + 3.4) * 0.6, -Math.max(0, Math.sin(ph + 4.8)) * 1.1);
    // body with the shoulder hump
    g.fillStyle = M; g.beginPath(); g.moveTo(-34, -46); g.bezierCurveTo(-36, -66, -10, -64, 4, -74); g.bezierCurveTo(16, -80, 30, -70, 30, -56); g.bezierCurveTo(30, -42, 10, -36, -6, -36); g.bezierCurveTo(-22, -36, -34, -38, -34, -46); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,220,180,0.1)'; g.beginPath(); g.ellipse(-2, -62, 20, 6, -0.1, 0, PI * 2); g.fill();
    // the long head, low and forward, the bell under the chin, the great palmate antlers
    g.fillStyle = D; g.beginPath(); g.moveTo(24, -66); g.quadraticCurveTo(40, -64, 52, -52); g.quadraticCurveTo(56, -44, 50, -42); g.quadraticCurveTo(40, -46, 26, -50); g.closePath(); g.fill();
    g.beginPath(); g.ellipse(36, -42, 3, 7, 0.2, 0, PI * 2); g.fill();
    g.fillStyle = '#100804'; g.fillRect(41, -58, 2, 2); g.fillRect(53, -47, 2, 1.4);
    g.fillStyle = '#c8b090';
    for (const s2 of [1, 0.85]) { g.save(); g.translate(34, -66); g.scale(s2, s2); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-6, -12, -2, -22); g.lineTo(14, -24); g.quadraticCurveTo(24, -18, 20, -8); g.closePath(); g.fill(); for (let i = 0; i < 5; i++) RIG.line(g, -2 + i * 4.4, -22 - (i % 2) * 1, -3 + i * 5, -30 - (i % 2) * 3, '#c8b090', 1.8); g.restore(); }
    leg(-30, Math.sin(ph) * 0.6, Math.max(0, Math.sin(ph + 1.6)) * 1.2); leg(24, Math.sin(ph + 2.4) * 0.6, -Math.max(0, Math.sin(ph + 3.9)) * 1.1);
    // short tail
    RIG.line(g, -34, -50, -40, -44, D, 3);
    g.restore();
  }
  S.vs_bullmoose = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let mx = null, halves = null, cutX = V.x, hh = 120;
    prop({ layer: 'front', draw(g) { if (mx != null) moose(g, mx, F, A.face, s.t, 1.25); } });
    s.at(0.5, () => say(api, 'I AM AS STRONG AS A BULL MOOSE.', A.x, 10));
    s.at(1.2, () => { mx = A.x - A.face * 330; api.sfx('horn'); api.shake(4); });
    s.at(1.95, () => {
      api.sfx('big'); api.sfx('crunch'); api.sfx('splat'); api.shake(14); api.flash();
      hh = api.hurtH(V); cutX = V.x; const f = still(V), pose = R.resolve(V.d, PS.dizzy(V.t)); V.hidden = true;
      // down the middle: the front half in Republican red, the back half in Progressive green
      halves = prop({ layer: 'back', u: 0, draw(g, p) {
        for (const sd of [-1, 1]) {
          g.save(); g.translate(cutX + sd * p.u * 26, F); g.rotate(sd * p.u * 1.2); g.translate(-cutX, -F);
          g.beginPath(); g.rect(sd < 0 ? cutX - 140 : cutX, -400, 140, 800); g.clip();
          drawStill(g, f, pose, { tint: sd * A.face < 0 ? [1.35, 0.7, 0.7] : [0.75, 1.25, 0.8] });
          g.fillStyle = '#8a0010'; g.fillRect(cutX - 1.6, F - hh * 1.05, 3.2, hh * 1.05);
          g.restore();
        }
        if (p.u > 0.6) {
          TXT.draw(g, 'G.O.P.', cutX - A.face * 50, F - 40, { size: 10, align: 'center', fill: 'blood', italic: false });
          TXT.draw(g, 'BULL MOOSE', cutX + A.face * 50, F - 40, { size: 10, align: 'center', fill: 'green', italic: false });
        }
      } });
      for (let i = 0; i < 4; i++) FX.spurt(cutX, F - hh * (0.3 + i * 0.2), (i % 2 ? 1 : -1), 1.4);
      FX.burst(cutX, F - hh * 0.5, 10, ['guts', 'chunk', 'bone', 'kidney'], 1.2); FX.drops(3);
    });
    s.at(3.4, () => { api.sfx('thud'); FX.blood(cutX, F - 6, 30, 0, 1); });
    s.at(3.8, () => say(api, 'SPLIT DOWN PARTY LINES.', A.x, 12, 'gold', 1.8));
    s.at(5.8, () => { s.done = true; mx = null; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 120, dt, api, 160); return; }
      if (mx != null) mx += A.face * 560 * dt;
      // he steps aside and waves the moose through
      A.scriptPose = t < 1.2 ? P({ hy: 3, lean: -0.1, head: -0.1, aF: [2.9, 0.1], aB: [0.6, -1.4], fF: [10, 0], fB: [-10, 0], jaw: 0.3 }) : P({ hy: 4, lean: 0.05, head: 0, aF: [1.7, 0.2], aB: [0.3, 0.2], fF: [12, 0], fB: [-12, 0] });
      if (!halves) V.scriptPose = PS.dizzy(V.t); else halves.u = ease(Math.min(1, (t - 2.0) / 1.2));
    };
  };

  // =====================================================================================
  // FDR beats HOOVER: Hooverville. New Deal machinery rolls over him and leaves a shantytown with his name on it.
  // =====================================================================================
  S.vs_hooverville = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let dx = null, flat = null, town = 0, tx = 0;
    // a 1930s crawler tractor with a dozer blade, CCC green, WPA on the side
    prop({ layer: 'front', draw(g) {
      if (dx == null) return;
      g.save(); g.translate(dx, F); g.scale(A.face, 1);
      g.fillStyle = '#1a1a1c'; g.beginPath(); g.ellipse(-10, -10, 34, 10, 0, 0, PI * 2); g.fill();
      for (let i = 0; i < 9; i++) { const q = ((s.t * 120 + i * 8) % 72) - 46; g.fillStyle = '#3a3a3e'; g.fillRect(q, -2, 4, 3); }
      for (const wx of [-36, -10, 16]) { R.ball(g, wx, -10, 6, '#4a4a50'); R.ball(g, wx, -10, 2, '#8a8a90'); }
      g.fillStyle = '#2e5a2a'; g.fillRect(-40, -46, 50, 26); g.fillStyle = '#3a7034'; g.fillRect(-40, -46, 50, 4);
      g.fillStyle = '#20401e'; g.fillRect(-36, -70, 22, 26); g.fillStyle = '#9ac0d0'; g.fillRect(-32, -66, 14, 10);
      R.line(g, 2, -46, 2, -62, '#2a2a2a', 3); if (Math.random() < 0.15) FX.puff(dx + A.face * 2, F - 64, 'rgba(60,60,60,0.5)', 1, 1);
      g.fillStyle = '#f0e8c8'; g.font = '9px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('WPA', -15, -27); g.textAlign = 'left';
      // the blade out front
      R.line(g, 10, -30, 34, -18, '#4a4a4e', 3); g.fillStyle = '#6a6a70'; g.beginPath(); g.moveTo(32, -46); g.quadraticCurveTo(42, -24, 34, 0); g.lineTo(40, 0); g.quadraticCurveTo(48, -24, 38, -46); g.closePath(); g.fill();
      g.fillStyle = '#e8e0c0'; g.font = '5px Anton, Impact, sans-serif'; g.save(); g.translate(39, -22); g.rotate(PI / 2); g.textAlign = 'center'; g.fillText('NEW DEAL', 0, 0); g.restore(); g.textAlign = 'left';
      g.restore();
    } });
    // the shantytown: tin and crate shacks, a barrel fire, the sign
    prop({ layer: 'back', draw(g) {
      if (town <= 0) return;
      const u = Math.min(1, town), x = tx;
      const shack = (sx, w, h, c, roof) => { const hh2 = h * u; g.fillStyle = c; g.fillRect(sx - w / 2, F - hh2, w, hh2); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < w / 5; i++) g.fillRect(sx - w / 2 + i * 5, F - hh2, 1, hh2);
        g.fillStyle = roof; g.beginPath(); g.moveTo(sx - w / 2 - 4, F - hh2); g.lineTo(sx + w / 2 + 4, F - hh2 - 6 * u); g.lineTo(sx + w / 2 + 4, F - hh2 - 2 * u); g.lineTo(sx - w / 2 - 4, F - hh2 + 4 * u); g.fill(); g.fillStyle = '#100c08'; g.fillRect(sx - 4, F - hh2 * 0.55, 8, hh2 * 0.55); };
      shack(x - 52, 40, 34, '#6a5a44', '#8a8e94'); shack(x + 6, 46, 42, '#7a6a50', '#6e7278'); shack(x + 60, 34, 30, '#5a4a38', '#9a9ea4');
      g.fillStyle = '#3a3a3e'; g.fillRect(x + 28, F - 16 * u, 12, 16 * u); if (u >= 1 && Math.random() < 0.5) FX.fire(x + 34 + rnd(-3, 3), F - 18, 1, 0.8);
      if (u >= 1) { const sx = x + A.face * 100; R.line(g, sx, F, sx, F - 56, '#5a3a1a', 2.4); g.fillStyle = '#e8dcb8'; g.fillRect(sx - 38, F - 70, 76, 15); g.strokeStyle = '#5a3a1a'; g.strokeRect(sx - 38, F - 70, 76, 15);
        g.fillStyle = '#2a1a0a'; g.font = '10px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('HOOVERVILLE', sx, F - 58.6); g.textAlign = 'left'; }
    } });
    s.at(0.5, () => say(api, 'A NEW DEAL FOR THE AMERICAN PEOPLE.', A.x, 10));
    s.at(1.2, () => { dx = A.x - A.face * 160; api.sfx('horn'); });
    s.at(2.05, () => {
      api.sfx('crunch'); api.sfx('splat'); api.sfx('big'); api.shake(14); api.flash();
      const f = still(V), pose = R.resolve(V.d, PS.down(V)); V.hidden = true; tx = V.x;
      FX.burst(V.x, F - 10, 12, ['guts', 'chunk', 'bone', 'brain'], 1.2); FX.blood(V.x, F - 2, 40, 0, 1.4); FX.drops(3);
      flat = prop({ layer: 'back', draw(g) { g.save(); g.translate(V.x, F); g.scale(1.5, 0.12); g.translate(-V.x, -F); drawStill(g, f, pose); g.restore(); g.fillStyle = 'rgba(130,0,12,0.85)'; g.beginPath(); g.ellipse(V.x, F - 1, 46, 4, 0, 0, PI * 2); g.fill(); } });
    });
    s.at(3.3, () => { town = 0.01; api.sfx('thud'); });
    s.at(4.3, () => say(api, 'HAPPY DAYS ARE HERE AGAIN!', A.x, 12, 'gold', 1.8));
    s.at(6.4, () => { s.done = true; dx = null; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 120, dt, api, 160); return; }
      if (dx != null) dx += A.face * 280 * dt;
      if (town > 0 && town < 1) town = Math.min(1, town + dt * 2);
      A.scriptPose = t < 1.2 ? P({ hy: 2, lean: -0.1, head: -0.12, aF: [2.0, 1.4], aB: [0.4, 0.6], jaw: 0.2 }) : P({ hy: 2, lean: 0, head: -0.1, aF: [1.6, 0.2], aB: [0.4, 0.6], jaw: 0.2 });
      if (!flat) { V.scriptPose = PS.dizzy(V.t); }
    };
  };

  // =====================================================================================
  // JFK beats NIXON: The 1960 Debate. The first televised debate. The cameras roll in, the picture goes black
  // and white, the lights come up, and Nixon sweats until he melts. Kennedy smiles for the camera.
  // =====================================================================================
  S.vs_debate = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let tv = 0, sweat = 0, melt = 0, f = null, pose = null, hh = 120, cam = 0, smile = 0;
    const drops = [];
    // sweat, then the melt
    prop({ layer: 'front', draw(g) {
      for (const d of drops) { g.fillStyle = 'rgba(200,230,255,0.85)'; g.beginPath(); g.ellipse(d.x, d.y, 1.2, 1.8, 0, 0, PI * 2); g.fill(); }
      if (!f) return;
      if (melt < 1) { g.save(); g.translate(V.x, F); g.scale(1 + melt * 0.9, 1 - melt * 0.86); g.translate(-V.x, -F); drawStill(g, f, pose, { tint: [1 + melt * 0.2, 1 - melt * 0.2, 1 - melt * 0.3] }); g.restore(); }
      const pw = 10 + melt * 44; g.fillStyle = 'rgba(150,40,30,0.85)'; g.beginPath(); g.ellipse(V.x, F - 1, pw, 3 + melt * 2, 0, 0, PI * 2); g.fill();
      g.fillStyle = 'rgba(30,30,40,0.9)'; g.beginPath(); g.ellipse(V.x + 8, F - 2, pw * 0.4, 2, 0, 0, PI * 2); g.fill();
    } });
    // the studio lights from above, the black and white picture, the cameras in the foreground, the ON AIR light
    prop({ layer: 'front', draw(g) {
      if (tv <= 0) return;
      for (const x of [V.x, A.x]) { const gr = g.createLinearGradient(x, -60, x, F); gr.addColorStop(0, `rgba(255,255,240,${0.35 * tv})`); gr.addColorStop(1, 'rgba(255,255,240,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 10, -60); g.lineTo(x + 10, -60); g.lineTo(x + 60, F); g.lineTo(x - 60, F); g.closePath(); g.fill(); }
      // 1960 studio cameras on pedestals, rolling in from the edges
      for (const [cx, face] of [[api.cam + lerp(-60, 46, cam), 1], [api.cam + api.W - lerp(-60, 46, cam), -1]]) {
        g.save(); g.translate(cx, F + 20); g.scale(face, 1);
        R.line(g, 0, 0, 0, -70, '#3a3a40', 5); for (const sd of [-1, 1]) R.line(g, 0, -4, sd * 18, 14, '#2a2a30', 3);
        g.fillStyle = '#4a4a52'; g.fillRect(-20, -100, 44, 30); g.fillStyle = '#5a5a62'; g.fillRect(-20, -100, 44, 4);
        g.fillStyle = '#1a1a1e'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(30, -94 + i * 7, 3.2, 0, PI * 2); g.fill(); }
        g.fillStyle = '#2a2a30'; g.fillRect(24, -98, 14, 26);
        g.fillStyle = '#e8e8e8'; g.font = '6px Anton, Impact, sans-serif'; g.fillText('CBS', -14, -82);
        g.restore();
      }
      // black and white television
      g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(128,128,128,${tv})`; g.fillRect(api.cam - 40, -400, api.W + 80, 900); g.restore();
      if (tv > 0.9) { g.fillStyle = '#e01818'; g.beginPath(); g.arc(api.cam + 22, 30, 4, 0, PI * 2); g.fill(); TXT.draw(g, 'ON AIR', api.cam + 30, 25, { size: 9, fill: 'red', italic: false }); }
    } });
    s.at(0.4, () => { api.sfx('blip'); });
    s.at(0.6, () => say(api, 'GOOD EVENING. THE CANDIDATES NEED NO INTRODUCTION.', (A.x + V.x) / 2, 8, 'white', 1.6));
    s.at(1.4, () => { api.zoom(1.7, V.x, F - api.hurtH(V) * 0.75); api.sfx('whoosh'); });
    s.at(2.0, () => say(api, 'I THINK WE CAN DO BETTER.', A.x, 10, 'white', 1.4));
    s.at(3.6, () => { hh = api.hurtH(V); f = still(V); pose = R.resolve(V.d, P({ hy: 4, lean: 0.1, head: 0.2, aF: [0.4, 0.3], aB: [0.3, 0.3], fF: [8, 0], fB: [-8, 0] })); V.hidden = true; api.sfx('hiss'); });
    s.at(5.2, () => { api.zoom(1.6, A.x, F - api.hurtH(A) * 0.8); smile = 1; api.sfx('ding'); });
    s.at(5.6, () => api.bubble('*SMILE*', A.x, F - api.hurtH(A) - 6, { size: 10, life: 1.4, fill: 'gold' }));
    s.at(7.0, () => { api.zoom(1); s.done = true; });
    s.tick = (t, dt) => {
      tv = Math.min(1, Math.max(0, (t - 0.3) / 0.4)); cam = ease(Math.min(1, Math.max(0, (t - 0.3) / 0.8)));
      if (t < 0.4) { V.scriptPose = PS.stance(V.t); walkTo(A, V.x - A.face * 120, dt, api, 160); return; }
      for (const d of drops) { d.vy += 260 * dt; d.y += d.vy * dt; }
      while (drops.length && drops[0].y > F) drops.shift();
      if (t > 1.6 && t < 4.6 && Math.random() < (t < 3.6 ? (t - 1.6) * 0.5 : 1)) { const h = J(V, 'head'); drops.push({ x: h[0] + rnd(-8, 8), y: h[1] + rnd(-10, 6), vy: rnd(20, 60) }); }
      if (!f) { V.scriptPose = P({ hy: 4, lean: 0.05, head: 0.1 + Math.sin(t * 2) * 0.05, aF: [0.4, 0.3], aB: [0.3, 0.3], fF: [8, 0], fB: [-8, 0] }); V.ro.dx = t > 2.6 ? rnd(-0.6, 0.6) : 0; }
      else melt = Math.min(1, (t - 3.6) / 1.4);
      A.scriptPose = P({ hy: 2, lean: -0.05, head: -0.05, aF: smile ? [1.55, 0.05] : [0.4, 0.3], aB: [0.3, 0.2], fF: [9, 0], fB: [-9, 0], jaw: smile ? 0.15 : 0 });
    };
  };

  // =====================================================================================
  // REAGAN beats CARTER: There You Go Again. Reagan's line from their 1980 debate, then the swamp rabbit that
  // swam at Carter's boat in 1979 comes back to finish the job.
  // =====================================================================================
  function rabbit(g, x, y, face, t, mode) {
    g.save(); g.translate(x, y); g.scale(face * 1.5, 1.5);
    const hop = mode === 'hop' ? Math.abs(Math.sin(t * 10)) * 10 : 0, B = '#6a5238', L = '#8a6e4e';
    g.translate(0, -hop);
    g.fillStyle = B; g.beginPath(); g.ellipse(-4, -12, 14, 10, -0.2, 0, PI * 2); g.fill();
    g.beginPath(); g.ellipse(-14, -4, 8, 6, 0, 0, PI * 2); g.fill(); g.fillStyle = '#f0ece4'; g.beginPath(); g.arc(-19, -10, 3.4, 0, PI * 2); g.fill();
    g.fillStyle = B; g.beginPath(); g.ellipse(10, -20, 7, 6, 0.3, 0, PI * 2); g.fill();
    for (const ex of [0, 4]) { g.fillStyle = ex ? L : B; g.beginPath(); g.ellipse(6 + ex, -34, 2.4, 9, -0.3 + ex * 0.06, 0, PI * 2); g.fill(); }
    g.fillStyle = '#e01818'; g.fillRect(12, -23, 2.4, 2.4);
    // bared teeth, mouth open when it bites
    g.fillStyle = '#2a0808'; g.beginPath(); g.ellipse(16, -16, 2.4, mode === 'bite' ? 2.6 : 0.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#f4f0d8'; g.fillRect(14.6, -18.4, 2.6, 2.4);
    g.fillStyle = L; g.beginPath(); g.ellipse(6, -3, 4, 3, 0, 0, PI * 2); g.fill();
    g.restore();
  }
  S.vs_againgo = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let rx = null, mode = 'hop', bites = 0;
    prop({ layer: 'front', draw(g) { if (rx != null) rabbit(g, rx, mode === 'bite' ? F - api.hurtH(V) * 0.12 : F, -A.face, s.t, mode); } });
    s.at(0.4, () => say(api, 'THERE YOU GO AGAIN.', A.x, 12, 'white', 1.6));
    s.at(1.6, () => { rx = V.x + A.face * 260; api.sfx('hiss'); });
    for (let i = 0; i < 8; i++) s.at(2.6 + i * 0.2, () => { bites++; mode = 'bite'; api.sfx(i % 2 ? 'gnaw' : 'splat'); api.shake(4); const c = J(V, i % 3 ? 'chest' : 'head'); FX.blood(c[0], c[1], 14, -A.face, 1); if (i % 2) FX.burst(c[0], c[1], 2, ['chunk', 'tooth'], 0.8); });
    s.at(3.4, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); FX.blood(V.x, F - 4, 30, 0, 1.2); });
    s.at(4.4, () => { mode = 'hop'; FX.burst(V.x, F - 10, 8, ['guts', 'chunk', 'bone'], 1); });
    s.at(4.9, () => say(api, 'WELL...', A.x, 12, 'gold', 1.4));
    s.at(6.2, () => { s.done = true; rx = null; });
    s.tick = (t, dt) => {
      if (t < 0.4) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 110, dt, api, 140); return; }
      // the head tilt and the grin; the rabbit hops in, mauls, and hops away
      A.scriptPose = P({ hy: 2, lean: -0.04, head: 0.18, aF: [0.3, 0.2], aB: [0.3, 0.2], fF: [9, 0], fB: [-9, 0], jaw: 0.1 });
      if (rx != null && t < 2.6) rx = lerp(rx, V.x + A.face * 14, Math.min(1, dt * 4));
      if (rx != null && t > 4.4) rx += A.face * 240 * dt;
      if (t < 2.6) V.scriptPose = PS.dizzy(V.t); else if (t < 3.4) { V.scriptPose = PS.hitHigh; V.ro.dx = rnd(-1.5, 1.5); } else V.ro.dx = 0;
    };
  };

  // =====================================================================================
  // REAGAN vs BUSH: Voodoo Economics. Bush's name for Reagan's plan in the 1980 primaries. A voodoo doll of the
  // loser gets the pins, one at a time.
  // =====================================================================================
  S.vs_voodoo = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let doll = 0;
    const pins = [];
    const PINS = [['chest', '#e02020', 'chest'], ['belly', '#2050e0', 'belly'], ['legF', '#f0c020', 'kneeF'], ['armF', '#20b040', 'handF'], ['head', '#e8e8e8', 'head']];
    const dollAt = () => { const h = J(A, 'handFx'); return [h[0] + A.face * 4, h[1] - 14]; };
    prop({ layer: 'front', draw(g) {
      if (!doll) return;
      const [x, y] = dollAt();
      g.save(); g.translate(x, y); g.scale(A.face, 1);
      // burlap body in the loser's colors, stitched X eyes on a little cloth head, the real head's hair on top
      g.fillStyle = V.def.col.torso; g.fillRect(-5, -2, 10, 14); g.fillStyle = V.def.col.legU || V.def.col.torso; g.fillRect(-5, 12, 4, 10); g.fillRect(1, 12, 4, 10);
      g.fillStyle = V.def.col.armU || V.def.col.torso; g.fillRect(-10, 0, 5, 3); g.fillRect(5, 0, 5, 3);
      g.restore();
      R.drawHeadAt(g, { def: V.def, d: V.d }, x, y - 2, 0, 0.42, { dead: pins.length > 4, t: s.t });
      g.strokeStyle = 'rgba(40,20,10,0.6)'; g.lineWidth = 0.5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x - 4, y + 2 + i * 4); g.lineTo(x + 4, y + 2 + i * 4); g.stroke(); }
      for (const p of pins) { const px = x + p.dx, py = y + p.dy; R.line(g, px - p.ox, py - p.oy, px + p.ox * 0.4, py + p.oy * 0.4, '#c8ccd4', 0.6); R.ball(g, px - p.ox, py - p.oy, 1.4, p.c); }
    } });
    s.at(0.4, () => { doll = 1; api.sfx('blip'); say(api, 'VOODOO ECONOMICS.', A.x, 12, 'white', 1.4); });
    PINS.forEach(([part, c, j], i) => s.at(1.6 + i * 0.55, () => {
      const off = { chest: [0, 3], belly: [0, 8], legF: [-3, 17], armF: [8, 1], head: [0, -8] }[part];
      pins.push({ dx: off[0], dy: off[1], ox: rnd(-6, 6), oy: rnd(4, 7), c });
      api.sfx('slash'); api.sfx(i === 4 ? 'big' : 'splat'); api.shake(4 + i * 2);
      const p = J(V, j); FX.spurt(p[0], p[1], rnd(-0.6, 0.6), 1.2); FX.blood(p[0], p[1], 16, 0, 1);
      if (i === 4) { V.ro.noHead = true; FX.burst(p[0], p[1], 10, ['brain', 'chunk', 'bone', 'tooth'], 1.3); FX.drops(4); }
      V.snapPose = true;
    }));
    s.at(4.4, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); FX.blood(V.x, F - 4, 30, 0, 1.2); });
    s.at(4.9, () => say(api, A.def.id === 'bush' ? 'READ MY PINS.' : 'TRICKLE DOWN.', A.x, 13, 'gold', 1.8));
    s.at(6.6, () => { doll = 0; s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.4) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 100, dt, api, 140); return; }
      const stab = pins.length && t - (1.6 + (pins.length - 1) * 0.55) < 0.2;
      A.scriptPose = P({ hy: 3, lean: 0.05, head: 0.15, aF: [1.5, 0.4], aB: stab ? [1.4, 0.2] : [1.1, 1.2], fF: [9, 0], fB: [-9, 0] });
      if (t < 4.4) { const n = pins.length; V.scriptPose = n === 0 ? PS.dizzy(V.t) : n % 2 ? PS.hitHigh : PS.hitLow; V.ro.dx = n ? rnd(-1, 1) : 0; } else V.ro.dx = 0;
    };
  };

  // =====================================================================================
  // WASHINGTON beats BENEDICT ARNOLD: Traitor's Rope. Major John Andre, Arnold's British contact, was hanged as
  // a spy at Tappan on October 2, 1780, from a gibbet over a wagon that was driven out from under him.
  // Arnold gets the same.
  // =====================================================================================
  S.vs_traitor = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let rise = 0, cart = 0, noose = false, drop = false, swing = 0, vy = 0, gx = V.x;
    const CH = 26, beam = 150;
    prop({ layer: 'back', draw(g) {
      if (rise <= 0) return;
      const top = F - beam * rise;
      for (const sx of [-30, 30]) { g.fillStyle = '#4a3420'; g.fillRect(gx + sx - 3, top, 6, F - top); }
      g.fillStyle = '#5a3e24'; g.fillRect(gx - 38, top - 6, 76, 7);
      if (noose) { const n = J(V, 'neck'); R.line(g, gx, top, n[0], n[1] - 3, '#c8b080', 1.4); }
      // the wagon, driven out from under him
      const wx = gx + A.face * cart * 140;
      g.fillStyle = '#6a4828'; g.fillRect(wx - 26, F - CH, 52, 10); g.fillStyle = '#5a3a1e'; g.fillRect(wx - 26, F - CH - 6, 52, 6);
      for (const sd of [-1, 1]) { g.strokeStyle = '#3a2410'; g.lineWidth = 2; g.beginPath(); g.arc(wx + sd * 16, F - 9, 9, 0, PI * 2); g.stroke(); for (let i = 0; i < 4; i++) { const a = i * PI / 4 + cart * 6; R.line(g, wx + sd * 16 - Math.cos(a) * 9, F - 9 - Math.sin(a) * 9, wx + sd * 16 + Math.cos(a) * 9, F - 9 + Math.sin(a) * 9, '#3a2410', 0.8); } }
    } });
    prop({ layer: 'front', draw(g) { if (noose) { const n = J(V, 'neck'); g.strokeStyle = '#c8b080'; g.lineWidth = 2; g.beginPath(); g.ellipse(n[0], n[1], 6, 3, 0, 0, PI * 2); g.stroke(); } } });
    s.at(0.5, () => say(api, 'TREASON OF THE BLACKEST DYE.', A.x, 11));
    s.at(0.9, () => { gx = V.x; api.sfx('creak'); api.shake(4); });
    s.at(2.0, () => { noose = true; api.sfx('whoosh'); });
    s.at(2.4, () => say(api, 'HANG HIM AS A SPY.', A.x, 12, 'white', 1.2));
    s.at(3.6, () => { api.sfx('horn'); });
    s.at(4.0, () => { drop = true; api.sfx('crunch'); api.sfx('big'); api.shake(10); api.flash(); const n = J(V, 'neck'); FX.blood(n[0], n[1], 6, 0, 0.5); });
    s.at(5.3, () => say(api, 'TELL THE KING.', A.x, 13, 'gold', 1.8));
    s.at(7.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 110, dt, api, 140); return; }
      rise = t < 0.9 ? 0 : ease(Math.min(1, (t - 0.9) / 0.9));
      A.scriptPose = t < 3.6 ? PS.stance(A.t) : t < 4.2 ? P({ hy: 4, lean: 0.1, head: 0, aF: [2.6, 0.2], aB: [0.3, 0.2], fF: [10, 0], fB: [-10, 0] }) : P({ hy: 3, lean: -0.05, head: -0.1, aF: [0.95, 2.5], aB: [0.95, 2.5], fF: [10, 0], fB: [-10, 0] });
      if (t > 0.9 && !drop) { V.y = F - CH * rise; V.ro.noShadow = true; V.scriptPose = t > 2.0 ? P({ hy: 0, lean: 0, head: 0.2, aF: [-0.2, 0.2], aB: [-0.25, 0.2], fF: [3, 0], fB: [-3, 0] }) : PS.dizzy(V.t); }
      if (t > 3.8) cart = Math.min(1, cart + dt * 2.2);
      if (drop) {
        if (V.y < F - CH + 22) { vy += 1200 * dt; V.y = Math.min(F - CH + 22, V.y + vy * dt); }
        swing += dt; V.ro.dx = Math.sin(swing * 4) * 6 * Math.exp(-swing * 0.4);
        V.scriptPose = P({ hy: 0, lean: Math.sin(swing * 4) * 0.08, head: 0.7, aF: [-0.15, 0.1], aB: [-0.2, 0.1], fF: [2, 4], fB: [-2, 5] });
      }
    };
  };

  // =====================================================================================
  // MADISON beats KING GEORGE III: The Burning of Washington, turned around. In 1814 the King's army burned the
  // White House and Dolley Madison saved Washington's portrait. Now the King burns, and Dolley runs past
  // with the portrait all the same.
  // =====================================================================================
  S.vs_burning = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let burning = false, dolley = null, crown = null;
    s.at(0.5, () => say(api, 'YOU BURNED OUR HOUSE IN 1814.', A.x, 11));
    s.at(1.4, () => { api.sfx('fire'); burning = true; V.ro.char = true; api.shake(6); const hh = api.hurtH(V); for (let i = 0; i < 100; i++) FX.fire(V.x + rnd(-30, 30), F - rnd(0, hh * 1.3), 1, 2); });
    s.at(2.0, () => { dolley = { x: api.cam - 40, t: 0 }; api.sfx('whoosh'); });
    s.at(2.6, () => { V.st2.noCrown = true; const h = J(V, 'head'); crown = { x: h[0], y: h[1] - 14, vx: A.face * 60, vy: -200, r: 0 }; api.sfx('clang'); });
    s.at(3.4, () => { burning = false; V.ro.skeleton = true; V.ro.ash = true; api.sfx('fire'); });
    s.at(4.3, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('crunch'); FX.burst(V.x, F - 20, 10, ['bone'], 0.8); for (let i = 0; i < 20; i++) FX.puff(V.x + rnd(-30, 30), F - rnd(0, 30), 'rgba(90,90,90,0.6)', 1, 2); });
    s.at(4.7, () => say(api, 'NOW IT IS YOUR TURN.', A.x, 12, 'gold', 1.8));
    s.at(6.4, () => { s.done = true; });
    prop({ layer: 'front', draw(g) {
      if (dolley && GAME.projectiles.dolley) { g.save(); g.translate(dolley.x, F - 54); GAME.projectiles.dolley.draw(g, {}, 1, dolley.t); g.restore(); }
      if (crown) BOSSKIT.crown && BOSSKIT.crown(g, crown.x, crown.y, 1.1);
    } });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 110, dt, api, 140); return; }
      if (dolley) { dolley.t += dt; dolley.x += 300 * dt; if (dolley.x > api.cam + api.W + 60) dolley = null; }
      if (crown) { crown.vy += 900 * dt; crown.x += crown.vx * dt; crown.y = Math.min(F - 4, crown.y + crown.vy * dt); if (crown.y >= F - 4) crown.vx *= 0.92; }
      A.scriptPose = P({ hy: 3, lean: -0.06, head: -0.1, aF: t < 1.4 ? [1.6, 0.1] : [0.4, 0.3], aB: [0.3, 0.2], fF: [10, 0], fB: [-10, 0] });
      if (t < 4.3) { V.scriptPose = burning ? P({ hy: 6, lean: -0.2 + Math.sin(t * 9) * 0.15, head: -0.4, aF: [2.6 + Math.sin(t * 22) * 0.3, 0.4], aB: [2.4, 0.5], fF: [8, 0], fB: [-10, 0] }) : P({ hy: 4, lean: 0.1, head: 0.2, aF: [0.5, 0.4], aB: [0.4, 0.4], fF: [8, 0], fB: [-8, 0] }); V.ro.dx = burning ? Math.sin(t * 7) * 3 : 0; }
      if (burning) for (const j of ['head', 'chest', 'belly', 'handF', 'kneeF', 'kneeB']) if (Math.random() < 0.7) { const p = J(V, j); FX.fire(p[0] + rnd(-4, 4), p[1], 1, 1.1); }
    };
  };

  // =====================================================================================
  // THE LIBERTY BELL GOLEM: Let Freedom Ring. It hops up and comes down over the loser like a cloche, tolls
  // until there's nothing solid left inside, then tips over and pours them out.
  // =====================================================================================
  S.golem = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let trapped = false, pool = 0, tolls = 0;
    prop({ layer: 'back', draw(g) { if (pool > 0) { g.fillStyle = 'rgba(130,0,12,0.92)'; g.beginPath(); g.ellipse(A.x + A.face * 40 * pool, F, 20 + pool * 50, 3 + pool * 3, 0, 0, PI * 2); g.fill(); } } });
    s.at(0.6, () => { api.sfx('whoosh'); A.ro.noShadow = true; });
    s.at(1.2, () => { trapped = true; V.hidden = true; A.ro.top = true; api.sfx('clang'); api.sfx('big'); api.shake(12); FX.dust(A.x, F, 20); });
    for (let i = 0; i < 6; i++) s.at(1.8 + i * 0.42, () => { tolls++; api.sfx('gong'); api.shake(6 + i); for (let k = 0; k < 6; k++) FX.puff(A.x + rnd(-40, 40), F - rnd(40, 120), 'rgba(230,200,140,0.35)', 1, 2); if (i > 2) FX.blood(A.x, F - 3, 6, 0, 0.6); });
    s.at(2.4, () => api.bubble('DONG.', A.x, F - 190, { size: 14, life: 1.2, fill: 'gold' }));
    s.at(4.6, () => { api.sfx('slurp'); });
    s.at(4.8, () => { for (let i = 0; i < 6; i++) FX.spurt(A.x + A.face * 30, F - 6, A.face * 0.8, 1.5); FX.burst(A.x + A.face * 30, F - 6, 6, ['bone', 'tooth'], 0.6); });
    s.at(6.4, () => { A.ro.noShadow = false; A.ro.top = false; s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 70, dt, api, 100); return; }
      if (t < 1.2) {
        // up and over, coming down right on top
        const u = (t - 0.6) / 0.6; A.x = lerp(A.x, V.x, Math.min(1, dt * 8)); A.y = F - Math.sin(u * PI) * 110;
        A.scriptPose = P({ hy: 0, lean: 0, head: -0.2, aF: [2.8, 0.2], aB: [2.7, 0.3], fF: [6, -10], fB: [-6, -10] }); V.scriptPose = PS.dizzy(V.t); return;
      }
      A.y = F; A.x = V.x;
      if (t < 4.4) { const sw = tolls ? Math.sin((t - 1.8) * PI / 0.42) * 0.12 : 0; A.scriptPose = P({ hyL: 0.2, lean: sw, head: 0, aF: [0.2, 0.1], aB: [0.2, 0.1], fF: [10, 0], fB: [-10, 0], jaw: 0.4 }); A.ro.dx = rnd(-1, 1) * (tolls ? 1 : 0); return; }
      // tip over and pour
      A.ro.dx = 0;
      const tip = t < 5.6 ? ease(Math.min(1, (t - 4.4) / 0.5)) : 1 - ease(Math.min(1, (t - 5.6) / 0.5));
      A.scriptPose = P({ hyL: 0.3, lean: tip * 1.1, head: 0.3, aF: [1.6, 0.3], aB: [1.5, 0.3], fF: [16, 0], fB: [-10, 0] });
      if (t > 4.6 && t < 5.8) { pool = Math.min(1, pool + dt * 1.1); if (Math.random() < 0.8) FX.blood(A.x + A.face * 30, F - 8, 3, A.face, 0.7); }
    };
  };
  // beaten, the Bell cracks the rest of the way and falls to pieces
  S.golem_death = (s, A, V, api) => {
    const F = api.FLOOR;
    s.at(0.3, () => { api.sfx('clang'); api.shake(6); V.st2.dead = true; });
    s.at(0.9, () => { api.sfx('crunch'); api.shake(8); });
    s.at(1.5, () => {
      api.sfx('big'); api.sfx('gong'); api.shake(16); api.flash(); V.hidden = true;
      const hh = api.hurtH(V);
      for (let i = 0; i < 18; i++) FX.gib('bronze', V.x + rnd(-20, 20), F - rnd(10, hh), rnd(-260, 260), rnd(-480, -160), { vr: rnd(-10, 10), draw: g => { g.fillStyle = i % 3 ? '#8a6434' : '#b88a48'; g.beginPath(); g.moveTo(-6, -4); g.lineTo(5, -6); g.lineTo(7, 3); g.lineTo(-3, 6); g.closePath(); g.fill(); g.fillStyle = 'rgba(90,150,120,0.35)'; g.fillRect(-3, -2, 4, 3); } });
      for (let i = 0; i < 20; i++) FX.puff(V.x + rnd(-40, 40), F - rnd(0, hh), 'rgba(200,170,120,0.5)', 1, 2);
    });
    s.at(2.2, () => api.bubble('LIBERTY CRACKS. IT DOES NOT BREAK.', A.x, F - 172, { size: 9, life: 1.8, fill: 'gold' }));
    s.at(4.0, () => { s.done = true; });
    s.tick = (t, dt) => { if (t < 1.5) { V.scriptPose = api.PS.dizzy(V.t); V.ro.dx = rnd(-1, 1) * t * 2; } };
  };

  // =====================================================================================
  // BENEDICT ARNOLD: Turncoat. He peels the loser's skin off like a coat, turns it inside out and wears it.
  // =====================================================================================
  S.arnold = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let coat = 0, flayed = false, f = null, pose = null;
    const skinCol = V.def.col.hand || '#e0b090', clothCol = V.def.col.torso;
    prop({ layer: 'front', draw(g) {
      if (!coat) return;
      if (coat === 1) {
        // held up between his hands, inside out: raw pink with the loser's clothes showing at the edges
        const a = J(A, 'handFx'), b = J(A, 'handBx'), x = (a[0] + b[0]) / 2, y = Math.min(a[1], b[1]);
        g.fillStyle = clothCol; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + 14, y); g.lineTo(x + 18, y + 40); g.lineTo(x - 18, y + 40); g.closePath(); g.fill();
        g.fillStyle = skinCol; g.fillRect(x - 12, y + 2, 24, 34); g.fillStyle = 'rgba(180,20,30,0.6)'; for (let i = 0; i < 6; i++) g.fillRect(x - 10 + i * 4, y + 4 + (i % 2) * 4, 2, 26);
      } else {
        // worn over his shoulders like a cape
        const sh = J(A, 'chest'), x = sh[0] - A.face * 8, y = sh[1] - 16;
        g.fillStyle = clothCol; g.beginPath(); g.moveTo(x - A.face * 4, y); g.quadraticCurveTo(x - A.face * 22, y + 20, x - A.face * 18, y + 52); g.lineTo(x + A.face * 6, y + 46); g.closePath(); g.fill();
        g.fillStyle = 'rgba(200,40,50,0.35)'; g.fillRect(x - 3, y + 4, 4, 40);
      }
    } });
    prop({ layer: 'back', draw(g) { if (f) drawStill(g, f, pose, { tint: [1.5, 0.35, 0.35] }); } });
    s.at(0.5, () => say(api, 'IT IS ALL ABOUT WHICH SIDE YOU ARE ON.', A.x, 9));
    s.at(1.5, () => {
      api.sfx('slash'); api.sfx('scream'); api.sfx('splat'); api.shake(10); api.flash();
      coat = 1; f = still(V); pose = R.resolve(V.d, PS.dizzy(V.t)); V.hidden = true; flayed = true;
      FX.blood(V.x, F - api.hurtH(V) * 0.6, 40, A.face, 1.4); for (let i = 0; i < 4; i++) FX.spurt(V.x, F - api.hurtH(V) * (0.3 + i * 0.15), rnd(-1, 1), 1.3);
    });
    s.at(2.6, () => { coat = 2; api.sfx('whoosh'); });
    s.at(3.2, () => { pose = R.resolve(V.d, PS.down(V)); api.sfx('thud'); api.sfx('splat'); api.shake(6); FX.burst(V.x, F - 10, 10, ['guts', 'chunk', 'bone'], 1.1); FX.blood(V.x, F - 4, 30, 0, 1.2); });
    s.at(3.8, () => say(api, 'TURNCOAT.', A.x, 15, 'gold', 1.8));
    s.at(5.6, () => { coat = 0; s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 34, dt, api, 120); return; }
      if (!flayed) { V.scriptPose = PS.dizzy(V.t); A.scriptPose = P({ hy: 6, lean: 0.3, head: 0.1, aF: [1.5, 0.4], aB: [1.4, 0.5], fF: [12, 0], fB: [-12, 0] }); return; }
      A.scriptPose = t < 2.6 ? P({ hy: 2, lean: -0.15, head: -0.2, aF: [2.6, 0.2], aB: [2.5, 0.3], fF: [10, 0], fB: [-10, 0] }) : P({ hy: 2, lean: -0.05, head: 0, aF: [0.4, 0.3], aB: [0.6, 0.6], fF: [10, 0], fB: [-10, 0], jaw: 0.1 });
      if (t < 3.2 && Math.random() < 0.6) FX.blood(V.x + rnd(-6, 6), F - rnd(20, 90), 2, rnd(-1, 1), 0.5);
    };
  };

  // =====================================================================================
  // KING GEORGE III: The Stamp Act. A royal tax stamp the size of a door comes down on the loser, again and
  // again, and squeezes the money out of them.
  // =====================================================================================
  S.george = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let sy = -300, squash = 0, hits = 0, seal = 0, hh = 120, f = null, pose = null;
    prop({ layer: 'back', draw(g) {
      if (seal > 0) { g.globalAlpha = seal; g.fillStyle = '#a01020'; g.beginPath(); g.ellipse(V.x, F - 1, 40, 5, 0, 0, PI * 2); g.fill(); TXT.draw(g, 'TAXED', V.x, F - 7, { size: 9, align: 'center', fill: 'gold', italic: false }); g.globalAlpha = 1; }
      if (f && squash < 1) { g.save(); g.translate(V.x, F); g.scale(1 + squash * 0.6, 1 - squash * 0.95); g.translate(-V.x, -F); drawStill(g, f, pose); g.restore(); }
    } });
    prop({ layer: 'front', draw(g) {
      if (sy <= -299) return;
      const x = V.x, y = sy;
      g.fillStyle = '#5a3418'; g.fillRect(x - 8, y - 130, 16, 70); R.ball(g, x, y - 134, 13, '#6a4020');
      g.fillStyle = '#3a2410'; g.fillRect(x - 46, y - 62, 92, 26); g.fillStyle = '#8a1020'; g.fillRect(x - 50, y - 36, 100, 36);
      g.fillStyle = '#f0d878'; g.font = '11px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('STAMP ACT', x, y - 20); g.font = '8px Anton, Impact, sans-serif'; g.fillText('ANNO 1765  G III R', x, y - 8); g.textAlign = 'left';
    } });
    s.at(0.5, () => say(api, 'TAXATION.', A.x, 13, 'white', 1.2));
    for (let i = 0; i < 4; i++) s.at(1.4 + i * 0.7, () => {
      hits = i + 1; api.sfx('big'); api.sfx('thud'); if (i) api.sfx('splat'); api.shake(10 + i * 2); api.flash();
      if (!f) { hh = api.hurtH(V); f = still(V); pose = R.resolve(V.d, PS.dizzy(V.t)); V.hidden = true; }
      for (let k = 0; k < 6 + i * 3; k++) coinGib(V.x + rnd(-20, 20), F - 10);
      FX.blood(V.x, F - 6, 20 + i * 10, 0, 1 + i * 0.2); if (i === 3) { FX.burst(V.x, F - 6, 12, ['guts', 'chunk', 'bone', 'brain'], 1.3); FX.drops(4); }
      api.sfx('ding');
    });
    s.at(4.4, () => { seal = 1; });
    s.at(4.8, () => say(api, 'WITHOUT REPRESENTATION.', A.x, 12, 'gold', 1.8));
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 110, dt, api, 140); return; }
      // the stamp falls, rises, falls again, each time lower down what's left
      if (t >= 1.0 && t < 4.3) { const k = Math.floor((t - 1.0) / 0.7), ph = ((t - 1.0) % 0.7) / 0.7, floorY = F, top = F - 170;
        sy = ph < 0.57 ? lerp(top, floorY, ease(ph / 0.57)) : lerp(floorY, top, (ph - 0.57) / 0.43); squash = Math.min(0.97, hits * 0.24); }
      else if (t >= 4.3) { sy = Math.max(-300, sy - 600 * dt); squash = 1; }
      A.scriptPose = P({ hy: 2, lean: -0.08, head: -0.15, aF: [2.7, 0.2], aB: [0.3, 0.2], fF: [9, 0], fB: [-9, 0], jaw: 0.1 });
      if (!f) V.scriptPose = PS.dizzy(V.t);
    };
  };

  // =====================================================================================
  // HARRY S. TRUMAN, landslide victories only: the bomb. A B-29 crosses overhead, one bomb, a flash, a little
  // mushroom cloud, and the loser is gone but for a shadow on the floor. On anything less than a landslide
  // he does Dewey Defeats Truman instead.
  // =====================================================================================
  S.truman_nuke = (s, A, V, api) => {
    if (A.hp < 85) return FATAL.get('truman')(s, A, V, api);   // the bomb takes a win with 85% health or more
    const PS = api.PS, F = api.FLOOR;
    let plane = -1, bomb = null, cloud = 0, f = null, pose = null, white = 0;
    prop({ layer: 'back', draw(g) {
      if (plane >= 0 && plane <= 1) {
        const x = api.cam - 60 + plane * (api.W + 120), y = 30;
        g.save(); g.translate(x, y); g.fillStyle = '#b8bcc4'; g.fillRect(-26, -3, 52, 6); g.beginPath(); g.moveTo(26, -3); g.lineTo(32, 0); g.lineTo(26, 3); g.fill();
        g.fillRect(-6, -18, 12, 36); g.fillRect(-26, -9, 6, 9); g.fillStyle = '#2a2a2e'; for (const px of [-16, -10, 10, 16]) g.fillRect(-3, px > 0 ? px - 4 : px, 2, 2); g.restore();
      }
      if (f) { g.save(); g.globalAlpha = 0.6; g.translate(V.x, F); g.scale(1.1, 0.08); g.translate(-V.x, -F); drawStill(g, f, pose, { tint: [0.1, 0.1, 0.1] }); g.restore(); }
    } });
    prop({ layer: 'front', draw(g) {
      if (bomb) { g.save(); g.translate(bomb.x, bomb.y); g.fillStyle = '#4a4e44'; g.beginPath(); g.ellipse(0, 0, 4, 9, 0, 0, PI * 2); g.fill(); g.fillRect(-4, -12, 8, 3); g.restore(); }
      if (cloud > 0) {
        // the mushroom: a fireball, then a column climbing into a rolling cap (glowing orange underneath, lit
        // from above), a ring of dust racing out along the floor; then it spreads, thins and blows away
        const age = cloud, x = V.x, rise = Math.min(1, age / 1.2), fade = Math.max(0, Math.min(1, (age - 2.0) / 1.6)), A0 = 1 - fade;
        const top = F - 40 - rise * 100 - fade * 16, capR = 20 + rise * 14 + fade * 16, drift = fade * 26;
        if (age < 0.5) { const r = 10 + age * 60, gr = g.createRadialGradient(x, F - r * 0.6, 0, x, F - r * 0.6, r); gr.addColorStop(0, 'rgba(255,255,230,1)'); gr.addColorStop(0.5, 'rgba(255,190,80,0.95)'); gr.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, F - r * 0.6, r, 0, PI * 2); g.fill(); }
        // the dust ring along the ground
        const ring = 20 + age * 70; g.fillStyle = `rgba(170,150,120,${0.55 * A0})`; g.beginPath(); g.ellipse(x, F - 4, ring, 7 + age * 2, 0, 0, PI * 2); g.fill();
        for (const sd of [-1, 1]) { const gx = x + sd * ring * 0.7, gr2 = g.createRadialGradient(gx, F - 8, 0, gx, F - 8, ring * 0.45); gr2.addColorStop(0, `rgba(200,185,160,${0.45 * A0})`); gr2.addColorStop(1, 'rgba(200,185,160,0)'); g.fillStyle = gr2; g.beginPath(); g.ellipse(gx, F - 8, ring * 0.45, 12 + age * 3, 0, 0, PI * 2); g.fill(); }
        // the stem: narrow, twisting, thinning out as it fades
        for (let i = 0; i < 12; i++) { const u = i / 11, y = lerp(F - 6, top + capR * 0.4, u), w = lerp(12, 7, u) * (1 + fade * 0.6), sx = x + Math.sin(s.t * 3 + i) * 1.5 + drift * u;
          g.fillStyle = `rgba(${lerp(120, 170, u)},${lerp(95, 140, u)},${lerp(80, 120, u)},${0.85 * A0})`; g.beginPath(); g.arc(sx, y, w, 0, PI * 2); g.fill(); }
        // the cap: a ring of billows rolling over and down, dark grey below, bright above
        const cx = x + drift;
        for (let i = 0; i < 16; i++) {
          const a = i / 16 * PI * 2 + s.t * 1.6, bx = cx + Math.cos(a) * capR, by = top + Math.sin(a) * capR * 0.42, r = capR * 0.42 * (1 + fade * 0.5);
          const lit = 0.5 - Math.sin(a) * 0.5, c = [lerp(110, 230, lit), lerp(90, 215, lit), lerp(80, 195, lit)];
          g.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${0.9 * A0})`; g.beginPath(); g.arc(bx, by, r, 0, PI * 2); g.fill();
        }
        g.fillStyle = `rgba(220,205,185,${0.9 * A0})`; g.beginPath(); g.ellipse(cx, top - capR * 0.18, capR * 0.9, capR * 0.5, 0, 0, PI * 2); g.fill();
        // the fire still glowing under the cap early on
        const glowA = Math.max(0, 1 - age / 1.8) * A0; g.fillStyle = `rgba(255,140,40,${0.75 * glowA})`; g.beginPath(); g.ellipse(cx, top + capR * 0.3, capR * 0.9, capR * 0.3, 0, 0, PI * 2); g.fill();
        g.fillStyle = `rgba(255,220,140,${0.6 * glowA})`; g.beginPath(); g.ellipse(cx, top + capR * 0.32, capR * 0.5, capR * 0.14, 0, 0, PI * 2); g.fill();
      }
      if (white > 0) { g.fillStyle = `rgba(255,255,250,${white})`; g.fillRect(api.cam - 40, -400, api.W + 80, 900); }
    } });
    s.at(1.0, () => { plane = 0; api.sfx('horn'); });
    s.at(1.6, () => { bomb = { x: V.x, y: 30, vy: 60 }; api.sfx('whoosh'); });
    s.tick = (t, dt) => {
      if (t < 0.4) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 150, dt, api, 180); return; }
      if (plane >= 0 && plane <= 1) plane += dt / 1.6;
      if (bomb) { bomb.vy += 600 * dt; bomb.y += bomb.vy * dt;
        if (bomb.y >= F - api.hurtH(V)) { bomb = null; white = 1; cloud = 0.01; api.sfx('boom'); api.sfx('big'); api.shake(20); f = still(V); pose = R.resolve(V.d, PS.dizzy(V.t)); V.hidden = true; FX.burst(V.x, F - 30, 10, ['bone', 'chunk'], 1.4); s.boomT = t; } }
      if (white > 0) white = Math.max(0, white - dt * 1.4);
      if (cloud > 0) cloud += dt;   // seconds since the bomb went off
      if (s.boomT && !s.said && t > s.boomT + 1.4) { s.said = 1; say(api, "IT'S A LANDSLIDE.", A.x, 13, 'gold', 1.8); }
      if (s.boomT && t > s.boomT + 3.9) { cloud = 0; s.done = true; }
      // he shields his eyes from the flash
      A.scriptPose = !s.boomT || t < s.boomT + 1.2 ? P({ hy: 4, lean: -0.1, head: -0.2, aF: [2.3, 2.3], aB: [0.4, 0.3], fF: [10, 0], fB: [-12, 0] }) : P({ hy: 3, lean: -0.05, head: -0.1, aF: [0.9, 2.5], aB: [0.9, 2.5], fF: [10, 0], fB: [-10, 0], jaw: 0.1 });
      if (!s.boomT) V.scriptPose = P({ hy: 4, lean: -0.1, head: -0.5, aF: [0.3, 0.2], aB: [0.3, 0.2], fF: [8, 0], fB: [-8, 0] });
    };
  };

  // =====================================================================================
  // JOHN MUIR in YOSEMITE. After Truman's bomb or Hoover's dam, Muir walks on, kicks the winner where it
  // hurts, and gets the last word.
  // =====================================================================================
  function withMuir(base, line, when) {
    return (s, A, V, api) => {
      base(s, A, V, api);
      if (api.stage !== 'yosemite' || (when && !when(A))) return;
      const muir = ROSTER.ALL.muir; if (!muir) return;
      // a low front kick, straight to the crotch (the stock kick lands chest high)
      const LOWKICK0 = P({ hy: 2, lean: -0.15, aF: [0.9, 1.9], aB: [0.3, 2.4], lF: [0.9, 1.6], fB: [-5, 0] });
      const LOWKICK1 = P({ hy: 2, lean: -0.1, head: 0.2, aF: [1.0, 1.7], aB: [-0.6, 1.1], lF: [1.8, 0.05], fB: [-4, 0] });
      let realDone = false, m0 = null, mx = 0, mface = 1, kicked = false, fell = false;
      const baseTick = s.tick;
      Object.defineProperty(s, 'done', { get: () => realDone, set: v => { if (v && m0 == null) { m0 = s.t; mface = A.face; mx = A.x - A.face * (api.W * 0.6); } else if (v) realDone = true; } });
      prop({ layer: 'front', draw(g) {
        if (m0 == null || realDone) return;   // gone for good once he's walked off
        const u = s.t - m0, ph = u * 9;
        const pose = u < 1.6 || (u > 3.6) ? api.PS.walk(ph) : u < 1.85 ? LOWKICK0 : u < 2.3 ? LOWKICK1 : api.PS.stance(u);
        person(g, muir, mx, api.FLOOR, u > 3.6 ? -mface : mface, pose, u);
      } });
      s.tick = (t, dt) => {
        if (m0 == null) { if (baseTick) baseTick(t, dt); return; }
        const u = t - m0;
        // Muir strides in from behind the winner, who turns to see who it is
        if (u < 1.6) { mx = lerp(mx, A.x - mface * 60, Math.min(1, dt * 2.4)); if (u > 0.8) A.face = -mface; A.scriptPose = api.PS.stance(A.t); return; }
        if (u > 1.95 && !kicked) { kicked = true; api.sfx('punch'); api.sfx('big'); api.shake(8); api.bubble('OOF!', A.x, api.FLOOR - 150, { size: 12, life: 0.9, fill: 'white' }); }
        if (kicked && !fell) A.scriptPose = P({ hy: 14, lean: 0.9, head: 0.6, aF: [0.6, 1.4], aB: [0.5, 1.5], fF: [6, 0], fB: [-6, 0], jaw: 0.4 });
        if (u > 2.6 && !fell) { fell = true; A.scriptPose = api.PS.down(A); A.snapPose = true; api.sfx('thud'); FX.dust(A.x, api.FLOOR, 10); }
        if (u > 2.9 && !s.muirSaid) { s.muirSaid = 1; api.bubble(line, mx, api.FLOOR - 160, { size: 11, life: 2.2, fill: 'gold' }); }
        // he walks back the way he came, and the celebration waits until he's off the screen
        if (u > 3.6) mx -= mface * 140 * dt;
        if (u > 3.6 && (mx < api.cam - 40 || mx > api.cam + api.W + 40)) { realDone = true; A.face = mface; }
      };
    };
  }
  S.truman_nuke = withMuir(S.truman_nuke, 'NOT IN YOSEMITE, HARRY.', A => A.hp >= 85);   // only after the bomb, not Dewey
  // his regular fatality input: the bomb on a win with 85% health or more, otherwise Dewey Defeats Truman
  const dewey = FATAL.get('truman');
  if (dewey) S.truman = (s, A, V, api) => (A.hp >= 85 ? S.truman_nuke : dewey)(s, A, V, api);
  const hoover = FATAL.get('hoover');
  if (hoover) S.hoover = withMuir(hoover, "THAT'S FOR HETCH HETCHY.");

  return S;
}, { noCenter: [] });
