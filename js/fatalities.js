// POTUS Kombat: fatalities (scripted timelines). Every one comes from history.
'use strict';
FATAL.add(K => {
  const { R, P, PI, rnd, lerp, pick, ease, walkTo, J, prop, headGib, skullGib } = K;
  const S = {};
  // the victim as a still picture, for props that cut, freeze or mount them
  const still = V => ({ def: V.def, d: V.d, x: V.x, y: V.y, face: V.face, t: V.t, st: Object.assign({}, V.st2, { dead: true }) });
  const drawStill = (g, f, pose, o = {}) => R.digi(g, f.x, f.y, gg => R.draw(gg, f, pose, o), { box: [50, 20, 280, 310] });

  // a federal judge of 1801, built like a fighter: black robe, white bands at the throat, grey hair tied back
  function judgeDef(i) {
    const { dims, humanHead, fillLit } = KIT;
    const skin = ['#e8b89a', '#d6a07e', '#c88c68', '#eabfa2'][i % 4], hair = ['#e2ded6', '#bcb6ac', '#d0cbc2', '#9a948a'][i % 4], ROBE = '#131316';
    const def = {
      id: 'judge' + i, k: [1.0, 1.04, 0.97, 1.02][i % 4],
      d: dims({ shW: 15.5, chest: 15.5, belly: 13 + (i % 2) * 2, back: 12, thighR: 8, shR: 6 }),
      col: { torso: ROBE, armU: ROBE, armL: ROBE, cuff: '#f0ece4', hand: skin, legU: ROBE, legL: ROBE, foot: '#0a0a0c', neck: skin },
      mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' },
      torsoDetail(g, d, st, L) {
        R.poly(g, [[d.chest * 0.5, -L * 1.04], [d.chest * 0.92, -L * 1.0], [d.chest * 0.8, -L * 0.8], [d.chest * 0.62, -L * 0.82]], '#f0ece4');
        g.fillStyle = 'rgba(255,255,255,0.06)'; for (let k = 0; k < 4; k++) g.fillRect(-d.back + k * 7, -L * 0.9, 1.2, L * 0.85);
      },
      // the robe falls to the ankles over both legs
      skirt(g, d, J) { const h = J.hip, a = J.LF.ank, b = J.LB.ank; R.poly(g, [[h[0] - d.back * 1.1, h[1] - 8], [h[0] + d.chest * 1.0, h[1] - 8], [Math.max(a[0], b[0]) + 8, a[1] - 6], [Math.min(a[0], b[0]) - 8, b[1] - 6]], ROBE); },
      frontHand(g, d, J, st) {
        if (!st.gavel) return;
        const w = J.AF.wr, a = J.AF.a2, c = Math.cos(a), sn = Math.sin(a);
        R.line(g, w[0] - c * 3, w[1] - sn * 3, w[0] + c * 15, w[1] + sn * 15, '#6a4020', 2);
        g.save(); g.translate(w[0] + c * 15, w[1] + sn * 15); g.rotate(a); g.fillStyle = '#5a3418'; g.fillRect(-3, -6, 6, 12); g.fillStyle = '#8a5a30'; g.fillRect(-3, -6, 6, 2); g.restore();
      },
      head(g, st) {
        humanHead(g, st, {
          skin, chin: 1.8 + (i % 3) * 0.6, nose: 0.8 + (i % 2) * 0.6, eyeC: '#3a3a3a', browC: 'rgba(140,130,120,0.95)', cleanJaw: 1,
          back(g) { g.beginPath(); g.ellipse(-4, -15, 11.5, 11.5, 0, 0, PI * 2); fillLit(g, hair, -4, -15, 12, 0.18, -0.45); R.line(g, -12, -8, -14, 0, hair, 2.6); },
          front(g) { if (i % 2) { g.beginPath(); g.moveTo(-6, -10); g.bezierCurveTo(-9, -22, -2, -28.4, 4, -27.6); g.quadraticCurveTo(0, -24, -2.4, -17); g.quadraticCurveTo(-3, -13, -3, -10); g.closePath(); fillLit(g, hair, 0, -22, 10, 0.18, -0.45); } else { g.beginPath(); g.ellipse(-2.6, -13.6, 3.4, 2.4, -0.2, 0, PI * 2); fillLit(g, hair, -2.4, -13.6, 4, 0.18, -0.4); } },
          mouth(g) { R.line(g, 8.4, -4.4, 11, -4.8, 'rgba(110,40,35,0.9)', 0.9); },
        });
      },
    };
    const kk = def.k * 1.14, dd = {}; for (const key in def.d) dd[key] = def.d[key] * kk; dd.k = kk; def.dk = dd;
    return def;
  }

  // a Continental soldier, built like a fighter: blue coat with buff facings, white waistcoat and breeches,
  // black gaiters, a black tricorn, a Brown Bess musket with a bayonet
  function continentalDef(i) {
    const { dims, humanHead, fillLit } = KIT;
    const skin = ['#e8b89a', '#d6a07e', '#c88c68', '#eabfa2', '#b07a58'][i % 5], hair = ['#3a2a1a', '#6a4428', '#1a1208', '#8a6a48', '#2a1a10'][i % 5];
    const COAT = '#1e3266', BUFF = '#d8c48e', WHITE = '#ece6d6';
    const def = {
      id: 'continental' + i, k: [1.0, 0.97, 1.03, 0.99, 1.01][i % 5],
      d: dims({ shW: 15, chest: 15, belly: 11.5, back: 11, thighR: 7, shR: 5.6 }),
      col: { torso: COAT, armU: COAT, armL: COAT, cuff: BUFF, hand: skin, legU: WHITE, legL: '#1a1a1c', foot: '#0c0c0c', neck: skin },
      mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' },
      torsoDetail(g, d, st, L) {
        R.poly(g, [[d.chest * 0.3, -L * 1.0], [d.chest * 0.95, -L * 0.96], [d.chest * 0.92, -L * 0.1], [d.chest * 0.45, -L * 0.1]], WHITE);
        R.poly(g, [[d.chest * 0.1, -L * 1.0], [d.chest * 0.42, -L * 1.0], [d.chest * 0.4, -L * 0.35], [d.chest * 0.12, -L * 0.4]], BUFF);
        for (let k = 0; k < 5; k++) R.ball(g, d.chest * 0.26, -L * (0.9 - k * 0.12), 0.9, '#c8ccd4');
        R.line(g, -d.back * 0.9, -L * 0.95, d.chest * 0.8, -L * 0.2, WHITE, 1.6);
      },
      skirt(g, d, J) { const h = J.hip, kn = J.LB.knee, b = d.back; R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.2, h[1] - 4], [kn[0] - b * 0.4, kn[1] - 10], [kn[0] - b * 1.2, kn[1] - 6]], '#18284e'); },
      frontHand(g, d, J, st) {
        // the Brown Bess: a long walnut stock with a dropped butt, a brass butt plate and trigger guard, the iron
        // barrel held by three bands, and the socket bayonet. Shouldered when marching, at the cheek when aiming.
        const w = J.AF.wr, a = PI / 2 - J.AF.a2 + (st.aim ? 0 : 0.15);
        g.save(); g.translate(w[0], w[1]); g.rotate(a);
        const wood = '#6a3c1a', dark = '#4a2810', iron = '#6e737c', brass = '#c8a040';
        g.fillStyle = wood; g.beginPath(); g.moveTo(-22, -1.6); g.lineTo(-4, -2.2); g.lineTo(30, -1.8); g.lineTo(30, 1.2); g.lineTo(-2, 2.4); g.lineTo(-10, 5.6); g.lineTo(-22, 6.4); g.closePath(); g.fill();
        g.fillStyle = dark; g.fillRect(-22, 3.8, 12, 1.2);
        g.fillStyle = brass; g.fillRect(-23.4, -1.6, 1.6, 8); g.fillRect(-4, 2.4, 6, 1);
        g.fillStyle = iron; g.fillRect(-6, -3.2, 50, 2.2); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-6, -3.2, 50, 0.6);
        for (const bx of [12, 24, 36]) { g.fillStyle = brass; g.fillRect(bx, -3.6, 1.2, 3.4); }
        g.fillStyle = '#3a3a40'; g.fillRect(-6, -4.4, 4, 1.6);
        g.fillStyle = '#d8dce4'; g.beginPath(); g.moveTo(44, -3); g.lineTo(46, -4.2); g.lineTo(62, -3.2); g.lineTo(46, -2.2); g.closePath(); g.fill();
        if (st.flash) { g.fillStyle = 'rgba(255,220,120,0.95)'; g.beginPath(); g.moveTo(44, -2.2); g.lineTo(58, -9); g.lineTo(62, -2); g.lineTo(58, 5); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,230,1)'; g.beginPath(); g.arc(46, -2, 3, 0, PI * 2); g.fill(); }
        g.restore();
      },
      head(g, st) {
        humanHead(g, st, {
          skin, chin: 1.4 + (i % 3) * 0.5, nose: 0.6 + (i % 2) * 0.7, eyeC: '#3a3a3a', browC: 'rgba(40,30,20,0.9)', cleanJaw: 1,
          back(g) { g.beginPath(); g.ellipse(-4, -15, 11, 11, 0, 0, PI * 2); fillLit(g, hair, -4, -15, 11, 0.15, -0.5); R.line(g, -11, -8, -13, 0, hair, 2.4); },
          front(g) {
            // the tricorn: a black felt hat cocked up on three sides, white tape on the brim edge
            g.fillStyle = '#121214'; g.beginPath(); g.moveTo(-14, -19); g.quadraticCurveTo(-4, -33, 15, -21); g.quadraticCurveTo(13, -18, 8, -19.5); g.quadraticCurveTo(0, -23, -9, -19); g.closePath(); g.fill();
            g.beginPath(); g.ellipse(-1, -24, 9, 6, 0, PI, 0); g.fill();
            R.line(g, -14, -19, 15, -21, 'rgba(236,230,214,0.85)', 0.7);
            g.fillStyle = '#141414'; g.beginPath(); g.arc(4, -26, 1.8, 0, PI * 2); g.fill();
          },
          mouth(g) { R.line(g, 8.4, -4.6, 11, -4.8, 'rgba(110,40,35,0.9)', 0.9); },
        });
      },
    };
    const kk = def.k * 1.14, dd = {}; for (const key in def.d) dd[key] = def.d[key] * kk; dd.k = kk; def.dk = dd;
    return def;
  }

  // ---------- GEORGE WASHINGTON: Continental Volley ----------
  // He draws his sword and raises it. A line of Continental soldiers marches in behind him, shoulders arms,
  // takes aim and fires on his signal. When the smoke clears the loser is down.
  S.washington = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let sword = 0, aim = 0, flash = false, smoke = 0, hh = 120;
    const N = 5, men = Array.from({ length: N }, (_, i) => ({ def: continentalDef(i), x: 0, in: 0, ph: i * 0.7 }));
    // the line forms up in front of him, between him and the loser, so he gives the order from behind his men.
    // Two ranks: the front rank kneels, the rear rank stands, so every musket shows.
    // a tight line: 18 apart, and squeezed further if he couldn't back up far enough, so the front
    // man's musket stays well short of the loser
    const home = i => { const room = Math.abs(V.x - A.x) - 80 * k, step = Math.min(18 * k, Math.max(8, (room - 30 * k) / (N - 1))); return A.x + A.face * (30 * k + i * step); };
    const kneel = i => i % 2 === 1;
    prop({ layer: 'front', draw(g) {
      men.forEach((m, i) => {
        if (m.in <= 0) return;
        const face = A.face, walk = m.in < 1 ? Math.sin(s.t * 9 + m.ph) : 0;
        const kn = aim > 0 && kneel(i);
        const pose = R.resolve(m.def.dk, aim > 0
          ? (kn ? P({ hyL: 0.3, lean: 0.1, head: 0.3, aF: [1.62 - aim * 0.05, 0.02], aB: [1.3, 0.9], fF: [16, 0], fB: [-10, 0] })
            : P({ hy: 6, lean: 0.12, head: 0.3, aF: [1.62 - aim * 0.05, 0.02], aB: [1.3, 0.9], fF: [14, 0], fB: [-14, 0] }))
          : P({ hy: 4 - Math.abs(walk) * 1.4, lean: 0.05, head: 0.05, aF: [0.25, 2.75], aB: [0.3, 0.2], fF: [12 * walk, -Math.max(0, walk) * 4], fB: [-12 * walk, -Math.max(0, -walk) * 4] }));
        const f = { def: m.def, d: m.def.dk, x: m.x, y: F, face, t: s.t, st: { aim: aim > 0, flash } };
        g.globalAlpha = Math.min(1, m.in);
        R.digi(g, f.x, f.y, gg => R.draw(gg, f, pose, {}), { box: [50, 20, 280, 310] });
        g.globalAlpha = 1;
      });
    } });
    // his sword, drawn and held high
    prop({ layer: 'front', draw(g) {
      if (!sword) return;
      const h = J(A, 'handFx'), e = J(A, 'elbowF'), a = Math.atan2(h[1] - e[1], h[0] - e[0]);
      g.save(); g.translate(h[0], h[1]); g.rotate(a);
      R.line(g, -3, 0, 2, 0, '#c8a040', 2.6); R.line(g, 2, -3, 2, 3, '#c8a040', 1.4); R.line(g, 2, 0, 30, 0, '#d8dce4', 1.6); R.line(g, 2, -0.5, 30, -0.5, 'rgba(255,255,255,0.7)', 0.4);
      g.restore();
    } });
    // the powder smoke rolling over the loser
    prop({ layer: 'front', draw(g) {
      if (smoke <= 0) return;
      for (let i = 0; i < 14; i++) { const x = lerp(home(0) + A.face * 50, V.x + A.face * 30, i / 13) + Math.sin(i * 7.1 + s.t) * 6, y = F - hh * (0.55 + Math.sin(i * 3.3) * 0.18) - s.t * 4;
        const r = 14 + (i % 4) * 5 + (1 - smoke) * 18, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(228,225,218,${0.6 * smoke})`); gr.addColorStop(1, 'rgba(228,225,218,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill(); }
    } });
    s.at(0.6, () => { sword = 1; api.sfx('slash'); });
    s.at(0.9, () => { api.sfx('thud'); api.bubble('FORM UP!', A.x + A.face * 50, F - 170, { size: 12, fill: 'white' }); });
    for (let i = 0; i < 6; i++) s.at(1.0 + i * 0.24, () => api.sfx('thud'));
    s.at(2.4, () => { aim = 0.01; api.sfx('clang'); api.bubble('MAKE READY... PRESENT...', A.x + A.face * 50, F - 170, { size: 10, life: 1.1, fill: 'white' }); });
    s.at(3.5, () => {
      api.bubble('FIRE!', A.x + A.face * 50, F - 175, { size: 16, life: 1.2, fill: 'gold' });
      flash = true; smoke = 1; api.sfx('boom'); api.sfx('shot'); api.sfx('big'); api.shake(12); api.flash();
      hh = api.hurtH(V);
      for (let i = 0; i < 9; i++) { const y = F - hh * (0.3 + Math.random() * 0.6); FX.spurt(V.x, y, -A.face * 0.4 + rnd(-0.3, 0.3), 1.2); FX.blood(V.x, y, 10, A.face, 1); }
      FX.burst(V.x, F - hh * 0.6, 8, ['chunk', 'bone', 'guts'], 1);
    });
    s.at(3.62, () => { flash = false; });
    s.at(4.3, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); api.shake(5); FX.blood(V.x, F - 4, 30, 0, 1.2); FX.drops(3); });
    s.at(5.1, () => api.bubble('DISMISSED.', A.x + A.face * 50, F - 170, { size: 13, life: 1.5, fill: 'gold' }));
    s.at(6.6, () => { s.done = true; sword = 0; });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 250 * k, dt, api, 260); return; }
      // the line marches in from offscreen behind him and takes its place in front of him
      men.forEach((m, i) => {
        const start = A.x - A.face * (200 + (N - i) * 40), u = Math.min(1, Math.max(0, (t - 0.9 - i * 0.12) / 1.3));
        m.x = lerp(start, home(i), ease(u)); m.in = t < 5.8 ? Math.max(0.001, u * 3) : Math.max(0, 1 - (t - 5.8) * 2);
      });
      if (aim > 0) aim = Math.min(1, aim + dt * 4);
      if (smoke > 0 && t > 3.6) smoke = Math.max(0, smoke - dt * 0.45);
      A.scriptPose = t < 3.5 ? P({ hy: 3, lean: -0.08, head: -0.12, aF: [2.85, 0.2], aB: [0.3, 0.2], fF: [10, 0], fB: [-10, 0] })
        : t < 4.2 ? P({ hy: 6, lean: 0.2, head: 0.05, aF: [1.55, 0.05], aB: [0.3, 0.2], fF: [14, 0], fB: [-12, 0] })
        : P({ hy: 3, lean: -0.05, head: -0.1, aF: [2.6, 2.55], aB: [0.2, 0.2], fF: [10, 0], fB: [-10, 0] });
      if (t < 4.3) { V.scriptPose = t < 3.5 ? PS.dizzy(V.t) : P({ hy: 6, lean: -0.45, head: -0.6, aF: [2.2 + Math.sin(t * 40) * 0.3, 0.4], aB: [2.0, 0.6], fF: [8, 0], fB: [-14, 0] }); V.ro.dx = t > 3.5 ? rnd(-2, 2) : 0; }
      else V.ro.dx = 0;
    };
  };

  // ---------- THOMAS JEFFERSON: Wall of Separation ----------
  // A brick wall slams through at the belt line. Top half goes one way, bottom half stays put.
  S.jefferson = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let f = null, pose = null, hh = 0, cutY = 0, cutX = 0, top = null, wall = null;
    const WW = 54, WH = 26;
    s.at(0.6, () => api.bubble('A WALL OF SEPARATION.', A.x, F - 160, { size: 11, life: 1.4, fill: 'white' }));
    s.at(1.0, () => {
      hh = api.hurtH(V); cutY = F - hh * 0.5; cutX = V.x;
      wall = prop({ layer: 'front', x: A.x - A.face * 260, y: cutY, vy: 0, landed: false, draw(g, p) {
        const x0 = p.x - WW / 2, y0 = p.y - WH / 2;
        g.fillStyle = '#7a2a1c'; g.fillRect(x0, y0, WW, WH);
        for (let r = 0; r < 4; r++) for (let c = -1; c < 7; c++) { const bx = x0 + c * 9 + (r % 2 ? 4.5 : 0), by = y0 + r * 6.5; if (bx < x0 - 4 || bx > x0 + WW - 4) continue; g.fillStyle = ['#9a3a24', '#8a3220', '#a8442a'][(r + c + 3) % 3]; g.fillRect(Math.max(x0, bx), by + 0.6, Math.min(8.2, x0 + WW - Math.max(x0, bx)), 5.4); }
        g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 1; g.strokeRect(x0, y0, WW, WH);
        g.fillStyle = 'rgba(255,220,180,0.15)'; g.fillRect(x0, y0, WW, 1.5);
      } });
      api.sfx('whoosh');
    });
    s.at(1.2, () => {
      api.sfx('big'); api.sfx('crunch'); api.sfx('splat'); api.shake(12); api.flash();
      f = still(V); pose = R.resolve(V.d, PS.dizzy(V.t)); V.hidden = true;
      top = prop({ layer: 'back', u: 0, fall: 0, draw(g, p) {
        // bottom half, still standing (then toppling)
        g.save(); g.translate(cutX, F); g.rotate(-A.face * p.fall * 1.45); g.translate(-cutX, -F);
        g.beginPath(); g.rect(cutX - 150, cutY, 300, 400); g.clip(); drawStill(g, f, pose);
        g.fillStyle = '#8a0010'; g.beginPath(); g.ellipse(cutX, cutY + 1, 11 * V.d.k, 3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#e8e0d0'; g.fillRect(cutX - 1.5, cutY - 0.5, 3, 2);
        g.restore();
        // top half, flying off and landing on its back
        const u = p.u, dx = A.face * (30 + u * 70), dy = lerp(0, F - cutY - 14, u) - Math.sin(u * PI) * 70;
        g.save(); g.translate(cutX + dx, cutY + dy); g.rotate(A.face * u * 1.55); g.translate(-cutX, -cutY);
        g.beginPath(); g.rect(cutX - 150, cutY - 400, 300, 400); g.clip(); drawStill(g, f, pose);
        g.fillStyle = '#8a0010'; g.beginPath(); g.ellipse(cutX, cutY - 1, 11 * V.d.k, 3, 0, 0, PI * 2); g.fill();
        g.fillStyle = '#c86070'; for (let i = 0; i < 3; i++) g.fillRect(cutX - 6 + i * 4, cutY - 1, 2.4, 3 + i);
        g.restore();
      } });
      FX.burst(cutX, cutY, 10, ['guts', 'chunk', 'kidney', 'liver', 'bone'], 1.2); FX.drops(3);
    });
    s.at(1.95, () => { api.sfx('thud'); FX.blood(cutX + A.face * 100, F - 6, 24, 0, 0.9); api.shake(5); });
    s.at(2.4, () => { wall.falling = true; });
    s.at(2.9, () => api.sfx('thud'));
    s.at(3.2, () => api.bubble('SEPARATED LIKE CHURCH AND STATE.', A.x, F - 160, { size: 10, life: 1.8, fill: 'gold' }));
    s.at(5.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 70 * k, dt, api, 120); return; }
      A.scriptPose = t < 1.0 ? P({ hy: 4, lean: -0.1, head: -0.15, aF: [2.7, 0.3], aB: [0.4, 0.3], fF: [12, 0], fB: [-12, 0] })
        : t < 2.0 ? P({ hy: 6, lean: 0.25, head: 0.1, aF: [1.6, 0.05], aB: [0.6, 0.6], fF: [14, 0], fB: [-14, 0] }) : PS.stance(A.t);
      if (!f) V.scriptPose = PS.dizzy(V.t);
      if (wall) {
        if (t < 1.2) wall.x = lerp(A.x - A.face * 260, cutX, (t - 1.0) / 0.2);
        else if (!wall.falling) wall.x = lerp(cutX, cutX + A.face * 26, (t - 1.2) / 0.3);
        else if (!wall.landed) { wall.vy += 1400 * dt; wall.y += wall.vy * dt; if (wall.y >= F - WH / 2) { wall.y = F - WH / 2; wall.landed = true; api.shake(6); FX.dust(wall.x, F, 16); } }
      }
      if (top) {
        top.u = ease((t - 1.2) / 0.75);
        top.fall = t < 2.6 ? 0 : ease((t - 2.6) / 0.5);
        if (t < 2.6 && Math.random() < 0.7) FX.spurt(cutX, cutY, rnd(-0.4, 0.4), 1.2);
        if (t > 3.1 && t < 3.2) FX.blood(cutX - A.face * 30, F - 4, 14, 0, 0.6);
      }
    };
  };

  // ---------- ANDREW JACKSON: Old Hickory ----------
  // The cane goes into the floor and erupts into a hickory tree. The branches find the loser.
  S.jackson = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let planted = false, grow = 0, treeX = 0, lift = 0;
    const branches = [[-0.9, 0.55, 46], [0.8, 0.45, 50], [-0.4, 0.75, 40], [0.5, 0.8, 38], [-1.2, 0.35, 34], [1.15, 0.6, 36], [0.1, 0.95, 44]];
    const spears = [[0.55, -0.35], [0.4, 0.4], [0.75, 0.15], [0.25, -0.1]];
    prop({ layer: 'back', draw(g) {
      if (!planted) return;
      if (grow <= 0) { R.line(g, treeX, F + 2, treeX - A.face * 4, F - 34, '#5a3a1e', 2.4); return; }
      const H = 190 * grow, w = 5 + grow * 9;
      // roots ripping up the floor
      for (let i = -3; i <= 3; i++) R.line(g, treeX, F, treeX + i * 14 * grow, F + 3, '#3a2410', 2.4);
      g.fillStyle = '#4a3018'; g.beginPath(); g.moveTo(treeX - w, F); g.quadraticCurveTo(treeX - w * 0.5, F - H * 0.5, treeX - 2, F - H); g.lineTo(treeX + 2, F - H); g.quadraticCurveTo(treeX + w * 0.5, F - H * 0.5, treeX + w, F); g.fill();
      g.strokeStyle = 'rgba(20,10,4,0.5)'; g.lineWidth = 0.8; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(treeX - w * 0.6 + i * w * 0.24, F); g.lineTo(treeX - 1 + i * 0.4, F - H * 0.9); g.stroke(); }
      for (const [a, at, len] of branches) {
        const by = F - H * at, L = len * grow, ex = treeX + Math.sin(a) * L, ey = by - Math.cos(a) * L * 0.8;
        R.line(g, treeX, by, ex, ey, '#4a3018', 3 * grow + 0.5);
        for (let i = 0; i < 4; i++) { const lx = lerp(treeX, ex, 0.4 + i * 0.18), ly = lerp(by, ey, 0.4 + i * 0.18); g.fillStyle = ['#3a5a1e', '#4a6a24', '#2e4a18'][i % 3]; g.beginPath(); g.ellipse(lx + 3, ly - 3, 5 * grow, 2.4 * grow, a, 0, PI * 2); g.fill(); }
      }
    } });
    // the spikes that come out through the body, drawn in front of it
    prop({ layer: 'front', draw(g) {
      if (grow < 0.55) return;
      const hh = api.hurtH(V), u = Math.min(1, (grow - 0.55) / 0.3);
      for (const [rel, dx] of spears) {
        const y = V.y - hh * rel, x0 = treeX + dx * 10, x1 = x0 + dx * 30 * u, y1 = y - 22 * u;
        R.line(g, x0, y + 10, x1, y1, '#4a3018', 2.6); R.line(g, x1 - 1, y1 + 4, x1, y1, '#8a0010', 2.2);
        if (u > 0.9 && Math.random() < 0.08) FX.blood(x1, y1 + 2, 1, dx, 0.3);
      }
    } });
    s.at(0.6, () => api.bubble('OLD HICKORY NEVER BENDS.', A.x, F - 165, { size: 11, life: 1.3, fill: 'white' }));
    s.at(1.15, () => { planted = true; treeX = V.x - A.face * 6; api.sfx('thud'); api.shake(6); FX.dust(treeX, F, 12); });
    s.at(1.4, () => api.sfx('creak'));
    s.at(1.8, () => { api.sfx('crunch'); api.sfx('big'); api.shake(10); api.flash(); });
    s.at(2.15, () => { api.sfx('splat'); api.sfx('scream'); FX.burst(V.x, V.y - api.hurtH(V) * 0.5, 8, ['guts', 'chunk', 'bone'], 1); FX.drops(3); });
    s.at(3.4, () => api.bubble('TOUGH AS HICKORY. YOU WERE NOT.', A.x, F - 120, { size: 10, life: 1.8, fill: 'gold' }));
    s.at(5.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 56 * k, dt, api, 120); return; }
      if (t < 1.15) A.scriptPose = P({ hy: 4, lean: -0.15, head: -0.15, aF: [2.9, 0.2], aB: [0.5, 0.4], fF: [12, 0], fB: [-12, 0] });
      else if (t < 1.8) A.scriptPose = P({ hy: 10, lean: 0.45, head: 0.2, aF: [1.0, 0.1], aB: [0.6, 0.5], fF: [14, 0], fB: [-14, 0] });
      else A.scriptPose = P({ hy: 3, lean: -0.15, head: -0.25, aF: [0.4, 0.2], aB: [0.3, 1.9], fF: [12, 0], fB: [-12, 0] });
      grow = t < 1.8 ? 0 : ease((t - 1.8) / 0.55);
      lift = t < 2.0 ? 0 : ease((t - 2.0) / 0.5) * 70;
      V.y = F - lift; V.ro.noShadow = lift > 4;
      V.scriptPose = t < 2.0 ? PS.dizzy(V.t) : P({ hy: 2, lean: -0.5, head: -0.9, aF: [-0.4, 0.4], aB: [0.6, 0.3], lF: [0.3, 0.6], lB: [-0.2, 0.7] });
      V.ro.dx = t > 2.0 && t < 2.6 ? rnd(-1.5, 1.5) : 0;
      if (t > 2.1 && Math.random() < 0.3) FX.blood(V.x + rnd(-6, 6), V.y - rnd(10, 60), 2, 0, 0.4);
    };
  };

  // ---------- ULYSSES S. GRANT: Let Us Have Peace ----------
  // His campaign slogan. He offers his hand like a gentleman, shakes, crushes, and pulls the whole arm off.
  S.grant = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, D = V.d, C = V.def.col;
    let arm = null, shaking = false, spurting = false;
    const armDraw = (g, x, y, rot) => {
      g.save(); g.translate(x, y); g.rotate(rot);
      R.seg(g, [0, 0], [D.upper, 0], D.shR * 0.9, D.elbowR, C.armU, 'cloth', { seed: 9 });
      R.seg(g, [D.upper, 0], [D.upper + D.fore * 0.9, 0], D.elbowR, D.wristR, C.armL || C.armU, 'cloth', { seed: 10 });
      R.ball(g, D.upper + D.fore * 0.9 + 2.4, 0, D.fist * 0.9, C.hand); R.ball(g, -1, 0, D.shR * 0.9, '#8a0010'); R.ball(g, -1.6, 0, D.shR * 0.4, '#e8e0d0');
      g.restore();
    };
    s.at(0.7, () => api.bubble('LET US HAVE PEACE.', A.x, F - 170, { size: 12, life: 1.4, fill: 'white' }));
    s.at(1.2, () => { shaking = true; api.sfx('punch'); });
    s.at(2.1, () => { shaking = false; api.sfx('crunch'); api.sfx('crunch'); api.shake(6); const h = J(V, 'handFx'); FX.blood(h[0], h[1], 10, 0, 0.6); FX.burst(h[0], h[1], 2, ['bone'], 0.5); });
    s.at(2.9, () => {
      api.sfx('splat'); api.sfx('big'); api.shake(12); api.flash(); spurting = true;
      V.ro.noArmF = true;
      const h = J(A, 'handFx');
      arm = prop({ layer: 'front', x: h[0], y: h[1], rot: 0, draw(g, p) { if (!p.gone) armDraw(g, p.x, p.y, p.rot); } });
      const sh = J(V, 'chest'); FX.burst(sh[0], sh[1] - 8, 6, ['chunk', 'bone', 'guts'], 1); FX.blood(sh[0], sh[1] - 8, 30, -A.face, 1.4);
    });
    // then he beats the loser to a pulp with it, four overhead swings, and tosses it away
    let blows = 0;
    for (let i = 0; i < 4; i++) s.at(3.75 + i * 0.42, () => {
      blows++; api.sfx('punch'); api.sfx('splat'); api.shake(5 + i * 2); const c = J(V, 'head');
      FX.blood(c[0], c[1], 18, A.face, 1.1); if (i > 0) FX.burst(c[0], c[1], 3, ['chunk', 'tooth', 'bone'], 0.9);
      if (i === 2) { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); FX.blood(V.x, F - 4, 26, 0, 1); }
    });
    s.at(5.5, () => { api.sfx('whoosh'); arm.toss = true; arm.vx = A.face * 260; arm.vy = -360; });
    s.at(6.1, () => { api.sfx('thud'); api.bubble('PEACE.', A.x, F - 170, { size: 14, life: 1.6, fill: 'gold' }); });
    s.at(7.4, () => { s.done = true; arm.gone = true; });
    s.tick = (t, dt) => {
      if (t < 0.7) { V.scriptPose = PS.stance(V.t); walkTo(A, V.x - A.face * 62 * k, dt, api, 110); return; }
      const pump = shaking ? Math.sin(t * 16) * 0.16 : 0;
      if (t < 2.9) {
        // a proper handshake: right hands out low between them, the other arm down at the side, a firm pump;
        // then the grip tightens and the loser buckles
        A.scriptPose = P({ hy: 3, lean: 0.06, head: 0.05, aF: [1.0 + pump, 0.55 - pump], aB: [0.12, 0.08], fF: [10, 0], fB: [-10, 0] });
        V.scriptPose = t < 2.1 ? P({ hy: 3, lean: 0.06, head: 0.05, aF: [1.0 + pump, 0.55 - pump], aB: [0.12, 0.08], fF: [10, 0], fB: [-10, 0] })
          : P({ hy: 12, lean: 0.55, head: 0.5, aF: [1.0, 0.5], aB: [0.6, 1.4], fF: [8, 0], fB: [-16, 0] });
        // the loser stands where the two hands meet
        const ha = J(A, 'handFx'), hv = J(V, 'handFx'); V.x += (ha[0] - hv[0]) * Math.min(1, dt * 10);
        V.ro.dx = t > 2.1 ? rnd(-1.2, 1.2) : 0;
        return;
      }
      V.ro.dx = 0;
      if (t < 3.6) { V.scriptPose = P({ hy: 8, lean: -0.3, head: -0.5, aF: [0.4, 0.3], aB: [2.4 + Math.sin(t * 30) * 0.3, 0.6], fF: [8, 0], fB: [-14, 0] }); if (spurting) { const c = J(V, 'chest'); FX.spurt(c[0] + A.face * 2, c[1] - 10, A.face * 0.3, 1.2); } }
      else if (blows < 3) { spurting = false; V.scriptPose = P({ hyL: 0.4 + blows * 0.08, lean: 0.4 + blows * 0.15, head: 0.6, aF: [0.5, 0.4], aB: [2.4, 0.6], fF: [10, 0], fB: [-12, 0] }); V.ro.dx = rnd(-1, 1); }
      else V.ro.dx = 0;
      if (arm.toss) { arm.vy += 1400 * dt; arm.x += arm.vx * dt; arm.y = Math.min(F - 4, arm.y + arm.vy * dt); arm.rot += dt * 14; if (arm.y >= F - 4) { arm.vx *= 0.9; arm.rot = 0.3; } A.scriptPose = PS.stance(A.t); return; }
      // he holds it up; then swings it down onto the loser, again and again
      let up = 1;
      if (t >= 3.6 && t < 5.4) { const ph = ((t - 3.6) % 0.42) / 0.42; up = ph < 0.55 ? ph / 0.55 : 1 - (ph - 0.55) / 0.45; up = 1 - up; }
      if (t >= 5.4) up = 0.6;
      // once the loser is down, the swings come down to the floor
      const low = blows >= 3 ? 1 : 0;
      A.scriptPose = P({ hy: 2 + (1 - up) * (6 + low * 8), lean: lerp(0.45 + low * 0.35, -0.1, up), head: lerp(0.3 + low * 0.3, -0.2, up), aF: [lerp(1.2 - low * 0.5, 2.9, up), 0.15], aB: [0.3, 0.2], fF: [12, 0], fB: [-10, 0] });
      // gripped by the wrist like a club: the loser's hand in Grant's fist, the bloody shoulder end out front
      const h = J(A, 'handFx'), e = J(A, 'elbowF'), dir = Math.atan2(h[1] - e[1], h[0] - e[0]), L = D.upper + D.fore * 0.9 + 2.4;
      arm.x = h[0] + Math.cos(dir) * L; arm.y = h[1] + Math.sin(dir) * L; arm.rot = dir + PI;
    };
  };

  // ---------- APPOMATTOX: Lee, beaten by Grant, surrenders his sword ----------
  // April 9, 1865. No blood. Lee straightens his uniform, offers the sword hilt first; Grant takes it.
  S.appomattox = (s, A, V, api) => {
    const PS = api.PS, F = api.FLOOR;
    let sword = null, sepia = 0;
    prop({ layer: 'back', draw(g) { if (sepia <= 0) return; g.fillStyle = `rgba(90,60,30,${0.32 * sepia})`; g.fillRect(api.cam - 40, -300, api.W + 80, F + 360); } });
    // the sword in its own frame: blade toward +x, guard at -6, grip from -6 to -13, pommel at -14
    const swordDraw = (g, x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); R.line(g, -6, 0, 34, 0, '#d8dce4', 1.8); R.line(g, -6, -0.5, 34, -0.5, 'rgba(255,255,255,0.6)', 0.5); R.line(g, -6, -4, -6, 4, '#c8a040', 1.6); R.line(g, -13, 0, -6, 0, '#3a2410', 2.4); R.ball(g, -14, 0, 1.5, '#c8a040'); g.restore(); };
    // put the point lx (along the blade) of the sword in a hand, at angle a
    const grip = (h, lx, a) => { sword.x = h[0] - Math.cos(a) * lx; sword.y = h[1] - Math.sin(a) * lx; sword.a = a; };
    const toLee = A.face > 0 ? 0 : PI;            // blade pointing from Grant toward Lee: so the hilt faces Grant
    s.at(0.4, () => { api.sfx('gong'); api.bubble('APPOMATTOX COURT HOUSE. APRIL 9, 1865.', (A.x + V.x) / 2, 40, { size: 9, life: 2.6, fill: 'white' }); });
    // Lee draws his own sword from the scabbard at his hip
    s.at(1.3, () => { sword = prop({ layer: 'front', x: 0, y: 0, a: 0, draw(g, p) { if (!p.gone) swordDraw(g, p.x, p.y, p.a); } }); api.sfx('slash'); });
    s.at(3.3, () => api.sfx('clang'));
    s.at(3.6, () => { api.sfx('ding'); });
    s.at(4.0, () => api.bubble('SURRENDER ACCEPTED.', A.x, F - 170, { size: 12, life: 1.8, fill: 'gold' }));
    s.at(6.4, () => { s.call = 'FORMALITY'; });
    s.tick = (t, dt) => {
      sepia = Math.min(1, t / 0.6);
      if (t < 0.9) { V.scriptPose = PS.stance(V.t); walkTo(A, V.x - A.face * 52 * A.d.k, dt, api, 90); return; }
      // Grant waits, reaches for the hilt, takes it and lowers it to his side
      const reach = t < 3.0 ? 0 : t < 3.5 ? (t - 3.0) / 0.5 : t < 4.2 ? 1 : Math.max(0, 1 - (t - 4.2) / 0.6);
      A.scriptPose = P({ hy: 2, lean: -0.04 + reach * 0.08, head: -0.05, aF: [lerp(0.3, 0.95, reach), lerp(0.15, 0.25, reach)], aB: [0.3, 0.2], fF: [9, 0], fB: [-9, 0] });
      // Lee: hand to the hip, draws, turns the blade and offers it across both hands, hilt first, head bowed
      if (t < 1.3) V.scriptPose = P({ hy: 4, lean: 0.05, head: 0.15, aF: [lerp(0.3, -0.25, (t - 0.9) / 0.4), lerp(0.2, 1.4, (t - 0.9) / 0.4)], aB: [0.3, 0.2], fF: [8, 0], fB: [-8, 0] });
      else if (t < 2.2) { const u = ease((t - 1.3) / 0.9); V.scriptPose = P({ hy: 4, lean: 0.05 + u * 0.08, head: 0.15 + u * 0.2, aF: [lerp(-0.25, 0.95, u), lerp(1.4, 0.3, u)], aB: [lerp(0.3, 0.85, u), lerp(0.2, 0.5, u)], fF: [8, 0], fB: [-8, 0] }); }
      else if (t < 4.6) V.scriptPose = P({ hy: 4, lean: 0.13, head: 0.38, aF: t < 3.6 ? [0.95, 0.3] : [lerp(0.95, 0.3, Math.min(1, (t - 3.6) / 0.4)), 0.3], aB: t < 3.6 ? [0.85, 0.5] : [0.3, 0.2], fF: [8, 0], fB: [-8, 0] });
      else if (!V.hidden) {
        // Lee turns and rides off, all the way out of the shot; the scene ends once he's gone
        V.face = A.face; walkTo(V, V.x + A.face * 400, dt, api, 120);
        if (V.x < api.cam - 60 || V.x > api.cam + api.W + 60) V.hidden = true;
      }
      if ((V.hidden && t > 6.4) || t > 12) { if (sword) sword.gone = true; s.done = true; }
      if (!sword) return;
      const hv = J(V, 'handFx'), ha = J(A, 'handFx');
      if (t < 2.2) {
        // out of the scabbard point first, then swung round so the hilt faces Grant
        const u = ease(Math.max(0, (t - 1.5) / 0.7)), a0 = Math.atan2(hv[1] - J(V, 'elbowF')[1], hv[0] - J(V, 'elbowF')[0]);
        grip(hv, -9, lerp(a0, toLee, u));
      } else if (t < 3.6) grip(hv, 6, toLee);              // Lee holds it by the blade near the guard; the grip sticks out toward Grant
      else {
        // in Grant's hand by the grip, then lowered point down at his side
        const u = ease(Math.max(0, Math.min(1, (t - 4.2) / 0.6)));
        grip(ha, -10, lerp(toLee, PI / 2, u));
      }
    };
  };

  // ---------- ROBERT E. LEE (boss): Sabre Salute ----------
  // Lightning cuts with the cavalry sabre, too fast to follow. A beat; then the loser falls apart in pieces
  // and Lee raises the blade in salute.
  S.lee = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let pieces = null, hh = 120, slash = [];
    A.st2.sabre = 1;
    // the cuts hang in the air as white streaks for a moment
    prop({ layer: 'front', draw(g) {
      for (const c of slash) { const a = Math.max(0, 1 - (s.t - c.t) / 0.5); if (a <= 0) continue; g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 1.6 * a + 0.4; g.beginPath(); g.moveTo(c.x0, c.y0); g.lineTo(c.x1, c.y1); g.stroke(); }
    } });
    const CUTS = 6;
    for (let i = 0; i < CUTS; i++) s.at(1.0 + i * 0.09, () => {
      hh = api.hurtH(V); api.sfx('slash'); api.shake(2);
      const y = F - hh * (0.15 + Math.random() * 0.8);
      slash.push({ t: s.t, x0: V.x - 26, y0: y + rnd(-14, 14), x1: V.x + 26, y1: y + rnd(-14, 14) });
    });
    s.at(1.7, () => api.bubble('...', V.x, F - 165, { size: 12, life: 0.8, fill: 'white' }));
    s.at(2.4, () => {
      // now the pieces let go: horizontal slices sliding apart and tumbling to the floor
      hh = api.hurtH(V); api.sfx('splat'); api.sfx('crunch'); api.shake(10); api.flash();
      const f = still(V), pose = R.resolve(V.d, PS.dizzy(0)); V.hidden = true;
      const cuts = [0, 0.22, 0.45, 0.63, 0.8, 1.15];
      pieces = cuts.slice(0, -1).map((c, i) => ({ y0: F - hh * cuts[i + 1], y1: F - hh * c, dx: 0, dy: 0, rot: 0, vx: rnd(-70, 70) * (i ? 1 : 0.2), vy: -rnd(20, 120) * (i ? 1 : 0), vr: rnd(-3, 3) * (i ? 1 : 0.2), rest: (i ? 0 : 1) }));
      prop({ layer: 'back', draw(g) {
        for (const p of pieces) {
          g.save(); const cy = (p.y0 + p.y1) / 2;
          g.translate(V.x + p.dx, cy + p.dy); g.rotate(p.rot); g.translate(-V.x, -cy);
          g.beginPath(); g.rect(V.x - 140, p.y0, 280, p.y1 - p.y0 + 0.5); g.clip();
          drawStill(g, f, pose);
          g.fillStyle = '#8a0010'; g.fillRect(V.x - 22, p.y1 - 1.4, 44, 2); g.fillRect(V.x - 22, p.y0 - 0.6, 44, 2);
          g.restore();
        }
      } });
      for (let i = 0; i < 5; i++) FX.spurt(V.x, F - hh * (0.2 + i * 0.17), rnd(-1, 1), 1.4);
      FX.burst(V.x, F - hh * 0.5, 10, ['guts', 'chunk', 'bone', 'kidney'], 1.1); FX.drops(4);
    });
    s.at(3.4, () => { api.sfx('clang'); api.bubble('THE SOUTH SALUTES YOU.', A.x, F - 175, { size: 10, life: 1.8, fill: 'gold' }); });
    s.at(5.2, () => { A.st2.sabre = 0; s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.9) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 58 * k, dt, api, 120); return; }
      if (t < 1.6) { const n = Math.floor((t - 1.0) / 0.09); A.scriptPose = n % 2 ? PS.chopUp : PS.chopDn; if (t < 1.0) A.scriptPose = PS.windup; V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 2.4) { A.scriptPose = P({ hy: 6, lean: 0.25, head: 0.1, aF: [1.3, 0.1], aB: [0.4, 0.3], fF: [16, 0], fB: [-14, 0] }); V.scriptPose = P({ hy: 6, lean: 0, head: 0, aF: [0.4, 0.3], aB: [0.3, 0.3], fF: [8, 0], fB: [-8, 0] }); return; }
      if (pieces) for (const p of pieces) { if (p.rest) continue; p.vy += 900 * dt; p.dx += p.vx * dt; p.dy += p.vy * dt; p.rot += p.vr * dt; const bottom = (p.y1 - p.y0) / 2; if ((p.y0 + p.y1) / 2 + p.dy + bottom > F) { p.dy = F - bottom - (p.y0 + p.y1) / 2; p.rest = 1; FX.blood(V.x + p.dx, F - 2, 6, 0, 0.5); api.sfx('thud'); } }
      // the sabre up in salute, hilt at the chin
      A.scriptPose = t < 3.3 ? PS.stance(A.t) : P({ hy: 2, lean: -0.06, head: -0.08, aF: [2.6, 2.4], aB: [0.3, 0.2], fF: [10, 0], fB: [-10, 0] });
    };
  };

  // ---------- GROVER CLEVELAND: Sheriff's Drop ----------
  // As sheriff of Erie County he pulled the lever himself. A gallows rises, the trap drops, the head stays up.
  S.cleveland = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let rise = 0, open = false, noose = false, popped = false, gx = 0, fallV = 0, headP = null;
    const PH = 40, beam = 150;
    s.at(0.6, () => api.bubble('BY ORDER OF THE SHERIFF OF ERIE COUNTY.', A.x, F - 160, { size: 9, life: 1.5, fill: 'white' }));
    s.at(0.9, () => { gx = V.x; api.sfx('creak'); api.shake(4); });
    s.at(1.9, () => { noose = true; api.sfx('whoosh'); });
    s.at(2.2, () => api.bubble('ANY LAST WORDS? NO? GOOD.', A.x, F - 150, { size: 10, life: 1.2, fill: 'gold' }));
    s.at(3.4, () => { open = true; api.sfx('clang'); api.sfx('thud'); });
    s.at(4.5, () => api.bubble('CASE CLOSED.', A.x, F - 150, { size: 13, life: 1.6, fill: 'gold' }));
    s.at(6.0, () => { s.done = true; });
    const ropeTop = () => F - (PH + beam) * rise;
    prop({ layer: 'back', draw(g) {
      if (rise <= 0) return;
      const top = F - PH * rise, bt = ropeTop();
      // platform, posts, crossbeam, brace
      for (const sx of [-36, 30]) { g.fillStyle = '#4a3420'; g.fillRect(gx + sx, bt, 6, F - bt); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(gx + sx + 4, bt, 2, F - bt); }
      g.fillStyle = '#5a3e24'; g.fillRect(gx - 40, bt - 6, 80, 7); R.line(g, gx + 30, bt + 18, gx + 12, bt, '#4a3420', 3);
      g.fillStyle = '#5a3e24'; g.fillRect(gx - 48, top, 96, 6); g.fillStyle = '#6e4c2c'; g.fillRect(gx - 48, top, 96, 1.5);
      for (let i = 0; i < 4; i++) { g.fillStyle = '#3a2814'; g.fillRect(gx - 44 + i * 26, top + 6, 3, F - top - 6); }
      // trap door
      g.fillStyle = '#1a1008'; g.fillRect(gx - 14, top, 28, 6);
      if (!open) { g.fillStyle = '#6a4828'; g.fillRect(gx - 14, top, 28, 6); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.strokeRect(gx - 14, top, 28, 6); }
      else { g.fillStyle = '#6a4828'; g.fillRect(gx - 14, top, 4, 24); g.fillRect(gx + 10, top, 4, 24); }
      // steps and the lever at the side, toward the sheriff
      const lx = gx - A.face * 46; g.fillStyle = '#3a2814'; g.fillRect(lx - 2, top - 2, 4, 6);
      R.line(g, lx, top, lx + (open ? -A.face * 12 : A.face * 10), top - 22, '#7a7e88', 2); R.ball(g, lx + (open ? -A.face * 12 : A.face * 10), top - 22, 2, '#2a2a2e');
      if (noose && !popped) { const n = J(V, 'neck'); R.line(g, gx, bt + 1, n[0], n[1] - 2, '#c8b080', 1.4); }
      if (popped && headP) { R.line(g, gx, bt + 1, headP.nx, headP.ny - 4, '#c8b080', 1.4); }
    } });
    prop({ layer: 'front', draw(g) {
      if (noose && !popped) { const n = J(V, 'neck'); g.strokeStyle = '#c8b080'; g.lineWidth = 2; g.beginPath(); g.ellipse(n[0], n[1], 6, 3, 0, 0, PI * 2); g.stroke(); for (let i = 0; i < 5; i++) R.line(g, n[0] - 3 + i * 1.5, n[1] - 4 - i * 2.4, n[0] - 3 + i * 1.5, n[1] - 6 - i * 2.4, '#a89060', 1.6); }
      if (popped && headP) { R.drawHeadAt(g, { def: V.def, d: V.d }, headP.x, headP.y, headP.falling ? headP.rot : Math.sin(s.t * 3) * 0.25, 1, { dead: true, t: 0 }); g.strokeStyle = '#c8b080'; g.lineWidth = 2; g.beginPath(); g.ellipse(headP.nx, headP.ny + 2, 6, 3, 0, 0, PI * 2); g.stroke(); }
    } });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 92 * k, dt, api, 120); return; }
      rise = t < 0.9 ? 0 : ease((t - 0.9) / 0.9);
      if (!open) { V.y = F - PH * rise; V.scriptPose = t > 1.9 ? P({ hy: 0, lean: 0, head: 0.15, aF: [0.1, 0.1], aB: [0.05, 0.1], fF: [3, 0], fB: [-3, 0] }) : PS.dizzy(V.t); V.ro.noShadow = rise > 0.1; }
      A.scriptPose = t < 3.2 ? PS.stance(A.t) : t < 3.7 ? P({ hy: 6, lean: 0.3, head: 0.1, aF: [1.5, 0.2], aB: [0.6, 0.6], fF: [12, 0], fB: [-12, 0] }) : P({ hy: 2, lean: -0.1, head: -0.15, aF: [0.3, 1.9], aB: [0.3, 1.9], fF: [10, 0], fB: [-10, 0] });
      if (open && !popped) {
        fallV += 1300 * dt; V.y += fallV * dt;
        if (V.y > F - PH + 26) {
          popped = true; const n = J(V, 'neck'); headP = { x: n[0], y: n[1] - 6, nx: n[0], ny: n[1] - 6, vy: 0, vx: 0, rot: 0, falling: false, t: 0 };
          V.ro.noHead = true; api.sfx('crunch'); api.sfx('splat'); api.shake(10); api.flash();
          FX.burst(n[0], n[1], 6, ['chunk', 'bone'], 0.8); FX.drops(2);
        }
      } else if (popped) {
        if (V.y < F) { fallV += 1300 * dt; V.y = Math.min(F, V.y + fallV * dt); if (V.y >= F) { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); FX.blood(V.x, F - 4, 20, 0, 0.8); } }
        if (t < 4.6 && Math.random() < 0.5) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], rnd(-0.5, 0.5), 1); }
        // a beat in the noose, then the head slips out too and drops to the floor; the empty noose keeps swinging
        if (headP) {
          headP.t += dt; headP.nx = gx + Math.sin(s.t * 3) * (headP.falling ? 3 : 0);
          if (!headP.falling && headP.t > 0.45) { headP.falling = true; headP.vx = rnd(-30, 30); api.sfx('whoosh'); }
          if (headP.falling && !headP.down) {
            headP.vy += 1300 * dt; headP.y += headP.vy * dt; headP.x += headP.vx * dt; headP.rot += headP.vx * 0.02 * dt + dt * 3;
            if (headP.y >= F - 8) { headP.y = F - 8; if (headP.vy > 260) { headP.vy *= -0.35; api.sfx('thud'); FX.blood(headP.x, F - 2, 10, 0, 0.6); } else { headP.down = true; headP.rot = 1.4; } }
          } else if (!headP.falling && Math.random() < 0.1) FX.blood(headP.x, headP.y + 6, 1, 0, 0.2);
        }
      }
    };
  };

  // ---------- WILLIAM HOWARD TAFT: Fore! ----------
  // The first golfing president pops the head off, tees it up and drives it off the screen.
  S.taft = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, D = A.d, fc = A.face;
    let head = null, tee = null, club = null, golf = false, spurting = false, fj = null, fp = null, gripW = null;
    const drawHead = (g, x, y, rot) => R.drawHeadAt(g, { def: V.def, d: V.d }, x, y, rot, 1, { dead: true, t: 0 });
    // ---- the swing, seen face-on like a golf broadcast. Target is toward the loser (fc). ----
    // geometry of the face-on body (matches the engine's drawFront)
    const geo = hy => { const Lg = (D.thigh + D.shin) * 0.96, hipY = -Lg + hy * k, sY = hipY - D.torso, shx = Math.max(D.shW, D.chest * 0.8); return { sY, shx, S: [0, sY + D.shR * 0.6 + 6 * k], Rh: (D.upper + D.fore) * 0.82 }; };
    // two-bone arm solve: shoulder to a hand target, elbows bent down and out; returns the [a0, a1] the rig wants
    const armTo = (sd, G, T) => {
      const s0 = [sd * G.shx * 0.95, G.sY + D.shR * 0.6], u = D.upper, f = D.fore;
      let dx = T[0] - s0[0], dy = T[1] - s0[1], dist = Math.hypot(dx, dy); const m = Math.min(u + f - 0.01, Math.max(Math.abs(u - f) + 0.01, dist));
      const phi = Math.atan2(dy, dx), al = Math.acos(Math.max(-1, Math.min(1, (u * u + m * m - f * f) / (2 * u * m))));
      const e1 = [s0[0] + Math.cos(phi + al) * u, s0[1] + Math.sin(phi + al) * u], e2 = [s0[0] + Math.cos(phi - al) * u, s0[1] + Math.sin(phi - al) * u];
      const el = e1[1] > e2[1] ? e1 : e2, Tm = [s0[0] + dx / dist * m, s0[1] + dy / dist * m];
      const a0 = Math.atan2((el[0] - s0[0]) * sd, el[1] - s0[1]), b = Math.atan2((Tm[0] - el[0]) * sd, Tm[1] - el[1]);
      return [a0, b - a0];
    };
    // keyframes: [time from T0, hand angle th (0 = hands straight down, + toward target), wrist cock, crouch, body sway, head tilt, trail heel lift]
    const T0 = 3.0, KF = [
      [0.00, 0.10, 0.00, 7, 0.00, 0.00, 0], // address
      [0.32, -0.95, -0.35, 7, -0.02, 0.00, 0], // takeaway
      [0.58, -2.25, -1.55, 6, -0.05, 0.05, 0], // top: hands over the back shoulder, club wrapped behind the head
      [0.66, -2.28, -1.6, 6, -0.05, 0.05, 0], // the pause at the top
      [0.75, -0.85, -1.35, 7, 0.00, 0.03, 0], // downswing with the wrists still cocked (lag)
      [0.79, 0.10, 0.00, 7, 0.02, 0.00, 0], // impact
      [0.87, 1.45, 0.55, 5, 0.05, -0.10, 2], // extension through
      [1.02, 2.45, 1.30, 3, 0.08, -0.30, 5], // high finish, belly out, watching it fly
    ];
    const swing = t => {
      const u = t - T0; let i = 0; while (i < KF.length - 2 && u > KF[i + 1][0]) i++;
      const A0 = KF[i], A1 = KF[i + 1], f = Math.max(0, Math.min(1, (u - A0[0]) / (A1[0] - A0[0]))), e = i === 3 || i === 4 || i === 5 ? f * f : ease(f);
      const v = j => A0[j] + (A1[j] - A0[j]) * e; return { th: v(1), ck: v(2), hy: v(3), sw: v(4), hd: v(5), heel: v(6), seg: i };
    };
    const poseAt = w => {
      const G = geo(w.hy), th = w.th * fc, H = [G.S[0] + Math.sin(th) * G.Rh, G.S[1] + Math.cos(th) * G.Rh];
      // the lead hand sits just above the trail hand on the grip
      const lead = fc, aL = armTo(-1, G, [H[0] + (lead < 0 ? 0 : 0), H[1] - (lead < 0 ? 2 : 0) * k]), aR = armTo(1, G, [H[0], H[1] - (lead > 0 ? 2 : 0) * k]);
      return { aL, aR, hy: w.hy, spread: 9, sway: w.sw * fc, head: w.hd * fc, liftL: fc > 0 ? w.heel : 0, liftR: fc < 0 ? w.heel : 0, jaw: 0, _club: th + w.ck * fc };
    };
    s.at(0.6, () => api.bubble('HOLD STILL. I PLAY TO A TWENTY.', A.x, F - 165, { size: 10, life: 1.2, fill: 'white' }));
    s.at(1.3, () => {
      api.sfx('crunch'); api.sfx('scream'); api.shake(8); api.flash(); V.ro.noHead = true; spurting = true;
      head = prop({ layer: 'front', x: 0, y: 0, rot: 0, vx: 0, vy: 0, st: 'hand', draw(g, p) { drawHead(g, p.x, p.y, p.rot); } });
      FX.burst(J(V, 'neck')[0], J(V, 'neck')[1], 6, ['chunk', 'bone'], 1);
    });
    s.at(1.8, () => { V.x += fc * 96; V.scriptPose = PS.down(V); V.snapPose = true; spurting = false; api.sfx('thud'); FX.blood(V.x, F - 6, 22, 0, 0.9); });
    s.at(2.4, () => {
      // turn to face the camera and take his stance; the ball goes where the club bottoms out
      golf = true; A.hidden = true;
      const w = { th: 0.10, ck: 0, hy: 7, sw: 0, hd: 0, heel: 0 }, G = geo(w.hy), th = w.th * fc, gx = A.x + G.S[0] + Math.sin(th) * G.Rh, gy = A.y + G.S[1] + Math.cos(th) * G.Rh;
      const L = (F - 5 - gy) / Math.cos(th);
      tee = prop({ layer: 'back', x: gx + Math.sin(th) * L, draw(g, p) { g.fillStyle = '#f0ece0'; g.fillRect(p.x - 0.8, F - 8, 1.6, 8); g.fillRect(p.x - 3, F - 9, 6, 1.4); } });
      club = { st: 'held', L, ang: th, x: 0, y: 0, rot: 0, vx: 0, vy: 0, spin: 0, trail: [] };
      api.sfx('whoosh');
    });
    s.at(2.6, () => { head.st = 'tee'; api.sfx('thud'); });
    s.at(T0 + 0.79, () => { head.st = 'fly'; head.vx = fc * 600; head.vy = -440; api.sfx('big'); api.sfx('clang'); api.shake(6); FX.blood(head.x, head.y - 10, 20, fc, 1.2); });
    s.at(T0 + 0.95, () => { api.bubble('FORE!', A.x, F - 185, { size: 24, life: 1.6, fill: 'gold' }); });
    // he admires the shot, then flips the driver away; it clatters down and stays on the floor
    s.at(4.9, () => { const [gx, gy] = gripW; club.st = 'free'; club.x = gx; club.y = gy; club.rot = club.ang; club.vx = -fc * 150; club.vy = -280; club.spin = -fc * 10; api.sfx('whoosh'); });
    s.at(5.75, () => { golf = false; A.hidden = false; A.scriptPose = PS.stance(A.t); head.draw = () => {}; });
    s.at(5.8, () => { s.done = true; });
    // the club: grip at the hands, persimmon driver head at the end
    const drawClub = (g, gx, gy, ang, L) => {
      const dx = Math.sin(ang), dy = Math.cos(ang), ex = gx + dx * L, ey = gy + dy * L;
      R.line(g, gx, gy, ex, ey, '#c8ccd4', 1.3); R.line(g, gx - dx * 3, gy - dy * 3, gx + dx * L * 0.18, gy + dy * L * 0.18, '#1a1a1a', 2.4);
      g.save(); g.translate(ex, ey); g.rotate(-ang); g.fillStyle = '#5a3418'; g.beginPath(); g.ellipse(fc * 2.5, 1, 5, 3.2, 0, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(255,220,170,0.35)'; g.fillRect(fc > 0 ? 0 : -5, -1.6, 5, 1); g.restore();
    };
    prop({ layer: 'back', draw(g) {
      if (!golf || !fp) return;
      const behind = club && club.st === 'held' && Math.cos(club.ang) < -0.2;
      if (behind) drawClub(g, gripW[0], gripW[1], club.ang, club.L);
      R.digi(g, A.x, A.y, gg => { fj = R.drawFront(gg, { def: A.def, d: A.d, x: A.x, y: A.y, t: A.t, st: A.st2 }, fp); }, { box: [20, 0, 340, 330] });
      if (fj) gripW = [(fj.handL[0] + fj.handR[0]) / 2, (fj.handL[1] + fj.handR[1]) / 2 + 2 * k];
      if (club && club.st === 'held' && !behind) {
        if (club.trail.length > 1) { g.strokeStyle = 'rgba(235,235,245,0.4)'; g.lineWidth = 3; g.beginPath(); club.trail.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
        drawClub(g, gripW[0], gripW[1], club.ang, club.L);
      }
    } });
    prop({ layer: 'back', draw(g) { if (club && club.st === 'free') drawClub(g, club.x, club.y, club.rot, club.L); } });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - fc * 30 * k, dt, api, 110); return; }
      if (t < 1.3) { A.scriptPose = P({ hy: 6, lean: 0.35, head: 0.1, aF: [1.75, 0.25], aB: [1.6, 0.3], fF: [15, 0], fB: [-15, 0] }); V.scriptPose = PS.dizzy(V.t); V.ro.dx = t > 0.9 ? rnd(-2, 2) : 0; return; }
      if (spurting) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], -fc * 0.3, 1.2); }
      if (t >= 5.75) { if (head.st === 'fly') { head.vy += 600 * dt; head.x += head.vx * dt; head.y += head.vy * dt; } return; }
      if (!golf) { const h = J(A, 'handFx'); head.x = h[0]; head.y = h[1] + 10; head.rot = Math.sin(t * 16) * 0.1; A.scriptPose = P({ hy: 4, lean: -0.1, head: -0.15, aF: [2.4, 0.3], aB: [0.6, 1.8], fF: [13, 0], fB: [-14, 0] }); return; }
      // body pose for this moment
      let w;
      if (t < 2.6) w = { th: 1.1, ck: 0.3, hy: 2, sw: 0, hd: 0, heel: 0 };           // still holding the head out, about to set it down
      else if (t < T0) { const wg = Math.sin((t - 2.6) * 14) * (t > 2.75 ? 1 : 0); w = { th: 0.10 + wg * 0.06, ck: wg * 0.15, hy: 7, sw: 0, hd: 0, heel: 0 }; } // waggle
      else if (club.st === 'held') w = swing(t);
      else w = { th: Math.max(0, 0.6 - (t - 4.9) * 2) + 0.1, ck: 0, hy: 0, sw: 0, hd: -0.1, heel: 0 };
      fp = poseAt(w);
      if (club.st === 'held') {
        club.ang = t < 2.6 ? fp._club : t < T0 ? club.ang + (fp._club - club.ang) * Math.min(1, dt * 20) : fp._club;
        if (t > T0 + 0.66 && t < T0 + 0.84 && gripW) { club.trail.push([gripW[0] + Math.sin(club.ang) * club.L, gripW[1] + Math.cos(club.ang) * club.L]); if (club.trail.length > 8) club.trail.shift(); } else club.trail.length = 0;
      } else {
        club.vy += 900 * dt; club.x += club.vx * dt; club.y += club.vy * dt; club.rot += club.spin * dt;
        if (club.y > F - 4) { club.y = F - 4; club.vy = 0; club.vx *= 0.4; club.spin = 0; club.rot = fc > 0 ? -PI / 2 : PI / 2; if (!club.landed) { club.landed = true; api.sfx('clang'); } }
      }
      if (head.st === 'hand' && gripW) { head.x = gripW[0] + fc * 6; head.y = gripW[1] + 8; }
      if (head.st === 'tee') { head.x = tee.x; head.y = F - 4; head.rot = 0; }
      if (head.st === 'fly') { head.vy += 600 * dt; head.x += head.vx * dt; head.y += head.vy * dt; head.rot += dt * 20; if (Math.random() < 0.8) FX.blood(head.x, head.y, 1, 0, 0.2); }
    };
  };

  // ---------- CALVIN COOLIDGE: Lamplight Oath ----------
  // Sworn in by his father by kerosene lamp. The lamp does the rest. Then he blows it out and goes to bed.
  S.coolidge = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let lamp = 1, flame = 1, burning = false, ash = 0, bed = 0, x0 = 0;
    const zz = [];
    prop({ layer: 'front', draw(g) {
      if (lamp) {
        const h = J(A, 'handFx'), x = h[0], y = h[1] - 2;
        g.fillStyle = '#8a6a2a'; g.beginPath(); g.ellipse(x, y + 4, 5, 3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#c8a050'; g.fillRect(x - 2, y - 1, 4, 3);
        g.fillStyle = 'rgba(220,235,240,0.45)'; g.beginPath(); g.moveTo(x - 2.4, y - 1); g.quadraticCurveTo(x - 4.4, y - 6, x - 1.6, y - 13); g.lineTo(x + 1.6, y - 13); g.quadraticCurveTo(x + 4.4, y - 6, x + 2.4, y - 1); g.fill();
        if (flame > 0) { const f = flame * (1 + Math.sin(s.t * 40) * 0.15); g.fillStyle = '#ffb030'; g.beginPath(); g.ellipse(x, y - 6, 1.4 * f, 3 * f, 0, 0, PI * 2); g.fill(); g.fillStyle = '#fff0b0'; g.beginPath(); g.ellipse(x, y - 5.6, 0.6 * f, 1.4 * f, 0, 0, PI * 2); g.fill(); glowAt(g, x, y - 6, 26 * f, 'rgba(255,200,110,0.35)'); }
      }
      if (ash > 0) { g.fillStyle = '#4a4848'; g.beginPath(); g.ellipse(x0, F, 8 + ash * 26, 3 + ash * 9, 0, PI, PI * 2); g.fill(); if (ash > 0.8) { g.save(); g.filter = 'brightness(0.42)'; R.skull(g, x0 + 6, F - 7, 6 * V.d.k * (V.def.skullK || 1), 0.3, V.def.skull); g.restore(); } }
      for (const z of zz) { g.globalAlpha = Math.max(0, 1 - z.t / 2); TXT.draw(g, 'Z', z.x + z.t * 10, z.y - z.t * 22, { size: 8 + z.t * 4, fill: 'white' }); g.globalAlpha = 1; }
    } });
    prop({ layer: 'back', draw(g) {
      if (bed <= 0) return;
      const bx = A.x, w = 104, a = bed, hd = -A.face;
      g.globalAlpha = a; g.fillStyle = '#3a2410'; g.fillRect(bx + hd * (w / 2 + 2) - 2.5, F - 40, 5, 40); g.fillRect(bx - hd * (w / 2 + 2) - 2.5, F - 28, 5, 28);
      g.fillStyle = '#e8e4d8'; g.fillRect(bx - w / 2, F - 24, w, 10); g.fillStyle = '#6a2a2a'; g.fillRect(hd > 0 ? bx - w / 2 : bx - w / 2 + 24, F - 25, w - 24, 11);
      g.fillStyle = '#f4f0e6'; g.beginPath(); g.ellipse(bx + hd * (w / 2 - 11), F - 27, 11, 4.5, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#4a2e16'; g.fillRect(bx - w / 2 - 4, F - 14, w + 8, 4); g.globalAlpha = 1;
    } });
    s.at(0.6, () => api.bubble('I DO SOLEMNLY SWEAR...', A.x, F - 160, { size: 11, life: 1.4, fill: 'white' }));
    s.at(1.4, () => {
      burning = true; V.ro.char = true; api.sfx('fire'); api.sfx('big'); api.sfx('scream'); api.shake(10); api.flash();
      const c = J(V, 'chest'), hh = api.hurtH(V); for (let i = 0; i < 140; i++) FX.fire(c[0] + rnd(-45, 45), V.y - rnd(0, hh * 1.4), 1, 2.2);
      FX.puff(c[0], c[1], 'rgba(255,170,60,0.8)', 20, 6);
    });
    s.at(3.2, () => { burning = false; V.ro.skeleton = true; V.ro.ash = true; api.sfx('fire'); });
    s.at(3.9, () => { V.hidden = true; x0 = V.x; api.sfx('crunch'); const hh = api.hurtH(V); for (let i = 0; i < 40; i++) FX.puff(V.x + rnd(-14, 14), F - rnd(0, hh), 'rgba(90,88,86,0.8)', 1, 2); });
    s.at(4.4, () => { api.sfx('whoosh'); const h = J(A, 'handFx'); FX.puff(h[0], h[1] - 8, 'rgba(230,230,235,0.6)', 4, 2); });
    s.at(4.9, () => { lamp = 0; api.sfx('thud'); });
    s.at(5.3, () => api.bubble('GOOD NIGHT.', A.x, F - 120, { size: 12, life: 1.6, fill: 'gold' }));
    s.at(7.1, () => { bed = -1; zz.length = 0; A.y = F; A.ro.noShadow = false; A.scriptPose = PS.stance(A.t); });
    s.at(7.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      for (const z of zz) z.t += dt;
      if (t >= 7.1) return;
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 44 * k, dt, api, 110); return; }
      if (t < 1.4) { A.scriptPose = P({ hy: 4, lean: 0.15, head: 0, aF: [1.5 + (t > 1.1 ? 0.6 : 0), 0.3], aB: [0.3, 0.2], fF: [12, 0], fB: [-12, 0] }); V.scriptPose = PS.dizzy(V.t); return; }
      if (t < 3.2) {
        A.scriptPose = P({ hy: 4, lean: 0, head: 0, aF: [1.3, 0.6], aB: [0.2, 0.1], fF: [12, 0], fB: [-12, 0] });
        V.scriptPose = P({ hy: 5, lean: Math.sin(t * 9) * 0.3, head: Math.sin(t * 13) * 0.5, aF: [2.6 + Math.sin(t * 17) * 0.5, 0.6], aB: [2.4 + Math.cos(t * 15) * 0.5, 0.6], fF: [8 + Math.sin(t * 11) * 5, 0], fB: [-10, 0] });
        V.ro.dx = Math.sin(t * 7) * 4;
        if (burning) for (const j of ['head', 'chest', 'belly', 'handF', 'kneeF', 'kneeB']) if (Math.random() < 0.7) { const p = J(V, j); FX.fire(p[0] + rnd(-4, 4), p[1], 1, 1.1); }
        return;
      }
      if (t < 3.9) { V.scriptPose = PS.down(V); ash = 0; }
      else ash = Math.min(1, (t - 3.9) / 0.4);
      // lamp to the lips, one breath, out
      if (t < 4.9) { A.scriptPose = P({ hy: 4, lean: 0, head: 0.1, aF: [1.9, 1.7], aB: [0.2, 0.1], fF: [12, 0], fB: [-12, 0] }); flame = t < 4.4 ? 1 : Math.max(0, 1 - (t - 4.4) / 0.12); return; }
      bed = Math.min(1, (t - 4.9) / 0.4);
      if (t > 5.3) { A.y = F - 30 + (A.d.thigh + A.d.shin) * 0.9; A.scriptPose = P({ rot: -PI / 2, hyA: 4, aF: [0.2, 1.6], aB: [0.1, 0.3], lF: [0.05, 0.05], lB: [0.0, 0.05], head: -0.2 }); A.ro.noShadow = true; if (Math.random() < dt * 1.4) zz.push({ x: A.x - A.face * 40, y: F - 44, t: 0 }); }
    };
  };
  const glowAt = (g, x, y, r, c) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill(); };

  // ---------- HARRY S. TRUMAN: Dewey Defeats Truman ----------
  // The early edition calls it for the loser: "<LOSER> DEFEATS TRUMAN." He reads it, crumples it, throws it away,
  // and beats the loser to a pulp. "That's not how I heard it."
  S.truman = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, who = (V.def.short || V.def.name || '').toUpperCase();
    let paper = 0, ball = null, n = 0, pulp = null, hh = 120;
    const page = (g, x, y, w, h) => {
      g.fillStyle = '#ece6d4'; g.fillRect(x - w / 2, y - h / 2, w, h); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 0.5; g.strokeRect(x - w / 2, y - h / 2, w, h);
      g.fillStyle = '#141414'; g.textAlign = 'center';
      g.font = `${Math.max(3, h * 0.08)}px Anton, Impact, sans-serif`; g.fillText('CHICAGO DAILY TRIBUNE', x, y - h * 0.36);
      const big = Math.max(4, Math.min(h * 0.19, w * 1.6 / Math.max(6, who.length + 8)));
      g.font = `${big}px Anton, Impact, sans-serif`; g.fillText(who + ' DEFEATS', x, y - h * 0.1); g.fillText('TRUMAN', x, y + h * 0.12); g.textAlign = 'left';
      g.fillStyle = 'rgba(40,40,40,0.5)'; for (let i = 0; i < 5; i++) g.fillRect(x - w * 0.42, y + h * 0.2 + i * h * 0.05, w * 0.84, h * 0.02);
    };
    // the paper, open in both hands
    prop({ layer: 'front', draw(g) {
      if (!paper) return;
      const a = J(A, 'handFx'), b = J(A, 'handBx'), x = (a[0] + b[0]) / 2, y = Math.min(a[1], b[1]) - 6;
      if (paper === 1) page(g, x + A.face * 26, y + 30, 92, 68);   // held out in front, below his face, big enough to read the headline
      else { const r = 7; g.fillStyle = '#e2dccb'; g.beginPath(); for (let i = 0; i < 9; i++) { const ang = i * PI * 2 / 9, rr2 = r * (0.75 + (i % 2) * 0.3); g.lineTo(x + Math.cos(ang) * rr2, y + Math.sin(ang) * rr2); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.5; g.stroke(); }
    } });
    s.at(0.6, () => { paper = 1; api.sfx('slash'); api.bubble('EXTRA! EXTRA!', A.x, F - 175, { size: 11, fill: 'white' }); });
    s.at(1.9, () => { paper = 2; api.sfx('crunch'); });
    s.at(5.3, () => api.bubble("THAT'S NOT HOW I HEARD IT.", A.x, F - 175, { size: 11, life: 2.0, fill: 'gold' }));
    s.at(2.3, () => {
      paper = 0; api.sfx('whoosh');
      const h = J(A, 'handFx');
      ball = prop({ layer: 'front', x: h[0], y: h[1], vx: -A.face * 160, vy: -260, draw(g, p) { g.fillStyle = '#e2dccb'; g.beginPath(); g.arc(p.x, p.y, 6, 0, PI * 2); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.5; g.stroke(); } });
    });
    // the beating: a flurry, faster and harder as it goes
    const HITS = 14;
    for (let i = 0; i < HITS; i++) s.at(2.8 + i * 0.13, () => {
      n = i + 1; hh = api.hurtH(V);
      api.sfx(i % 3 === 2 ? 'big' : 'punch'); if (i % 2) api.sfx('crunch'); api.shake(3 + i * 0.4);
      const y = F - hh * (0.55 + (i % 3) * 0.13); FX.blood(V.x - A.face * 4, y, 8 + i, A.face, 0.9); if (i % 3 === 2) FX.burst(V.x, y, 2, ['tooth', 'chunk'], 0.7);
    });
    s.at(2.8 + HITS * 0.13 + 0.1, () => {
      api.sfx('splat'); api.sfx('big'); api.shake(12); api.flash(); hh = api.hurtH(V);
      V.scriptPose = PS.down(V); V.snapPose = true;
      FX.burst(V.x, F - 10, 12, ['guts', 'chunk', 'bone', 'brain', 'tooth'], 1.2); FX.blood(V.x, F - 4, 40, 0, 1.4); FX.drops(4);
      pulp = prop({ layer: 'back', draw(g) { g.fillStyle = 'rgba(130,0,12,0.9)'; g.beginPath(); g.ellipse(V.x, F, 44, 5, 0, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(V.x + 26, F - 1, 10, 2.6, 0.2, 0, PI * 2); g.fill(); } });
    });
    s.at(7.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (ball) { ball.vy += 700 * dt; ball.x += ball.vx * dt; ball.y = Math.min(F - 6, ball.y + ball.vy * dt); if (ball.y >= F - 6) ball.vx *= 0.9; }
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 34 * k, dt, api, 110); return; }
      if (t < 2.3) { V.scriptPose = PS.dizzy(V.t); A.scriptPose = P({ hy: 4, lean: 0.05, head: t < 1.9 ? 0.25 : 0.05, aF: [1.5, 0.5], aB: [1.4, 0.6], fF: [12, 0], fB: [-12, 0] }); return; }
      if (t < 2.75) { A.scriptPose = P({ hy: 4, lean: -0.2, head: -0.1, aF: [2.6, 0.4], aB: [0.4, 0.3], fF: [12, 0], fB: [-12, 0] }); return; }
      if (V.state === 'script' && t < 2.8 + HITS * 0.13 + 0.1) {
        const ph = ((t - 2.8) % 0.13) / 0.13;
        A.scriptPose = (n % 2 ? PS.jab : PS.jab2); if (ph > 0.6) A.scriptPose = PS.stance(A.t);
        V.scriptPose = n % 2 ? PS.hitHigh : PS.hitLow; V.ro.dx = rnd(-1.5, 1.5);
        A.x = lerp(A.x, V.x - A.face * 30 * k, dt * 3);
        return;
      }
      V.ro.dx = 0;
      A.scriptPose = t < 5.2 ? PS.stance(A.t) : P({ hy: 3, lean: -0.05, head: -0.1, aF: [0.9, 2.5], aB: [0.9, 2.5], fF: [10, 0], fB: [-10, 0], jaw: 0.1 });
    };
  };
  // ---------- JOHN F. KENNEDY: Ask Not ----------
  S.jfk_heart = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let heart = null, spurting = false;
    s.at(0.6, () => api.bubble('ASK NOT WHAT YOUR COUNTRY CAN DO FOR YOU...', A.x, F - 165, { size: 9, life: 1.5, fill: 'white' }));
    s.at(1.3, () => { api.sfx('punch'); api.sfx('crunch'); api.shake(9); api.flash(); FX.burst(J(V, 'chest')[0], J(V, 'chest')[1], 6, ['chunk', 'bone'], 0.9); });
    s.at(1.7, () => { api.sfx('splat'); spurting = true; heart = prop({ layer: 'front', x: 0, y: 0, draw(g, p) { const b = 1 + Math.max(0, Math.sin(s.t * 14)) * 0.18; g.save(); g.translate(p.x, p.y); g.scale(b, b); g.fillStyle = '#8a0a14'; g.beginPath(); g.moveTo(0, 6); g.bezierCurveTo(-8, 0, -6, -7, -1.5, -5); g.bezierCurveTo(-0.5, -6, 0.5, -6, 1.5, -5); g.bezierCurveTo(6, -7, 8, 0, 0, 6); g.fill(); g.fillStyle = '#c8303a'; g.beginPath(); g.ellipse(-2.5, -2.5, 2, 1.4, -0.4, 0, PI * 2); g.fill(); R.line(g, 1, -5, 2.5, -9, '#6a0a10', 1.6); R.line(g, -1, -5, -2, -9, '#5a0a10', 1.4); g.restore(); } }); });
    s.at(2.3, () => { api.bubble('...ASK WHAT YOU CAN DO FOR YOUR COUNTRY.', A.x, F - 175, { size: 9, life: 1.8, fill: 'gold' }); });
    s.at(2.6, () => { V.scriptPose = PS.down(V); V.snapPose = true; spurting = false; api.sfx('thud'); FX.blood(V.x, F - 6, 24, 0, 1); });
    s.at(3.4, () => { api.sfx('squish'); FX.blood(heart.x, heart.y, 12, 0, 0.8); });
    s.at(4.6, () => { heart.draw = () => {}; });
    s.at(4.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 30 * k, dt, api, 110); return; }
      if (t < 1.7) { A.scriptPose = P({ hy: 6, lean: 0.35, head: 0.1, aF: [t > 1.2 ? 1.65 : 1.0, t > 1.2 ? 0.05 : 1.4], aB: [0.6, 1.6], fF: [15, 0], fB: [-15, 0] }); V.scriptPose = PS.dizzy(V.t); if (t > 1.3) V.ro.dx = rnd(-2, 2); return; }
      if (spurting) { const c = J(V, 'chest'); FX.spurt(c[0], c[1], A.face * -0.2, 1.2); V.scriptPose = PS.dizzy(V.t * 0.3); }
      A.scriptPose = P({ hy: 3, lean: -0.15, head: -0.2, aF: [2.85, 0.15], aB: [0.5, 1.9], fF: [12, 0], fB: [-12, 0], jaw: 0.2 });
      const h = J(A, 'handFx'); heart.x = h[0]; heart.y = h[1] - 4;
      if (t > 3.4) { heart.y += 2; }
      if (Math.random() < 0.3) FX.blood(heart.x, heart.y + 4, 1, 0, 0.2);
    };
  };

  // ---------- JOHN F. KENNEDY: We Choose the Moon ----------
  // Strapped to a rocket. Cut to the Moon. The flag goes in what's left.
  const rocket = (g, x, y, s = 1, fire = 0, t = 0) => {
    g.save(); g.translate(x, y); g.scale(s, s);
    if (fire > 0) { for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,${140 + i * 18},40,${0.75 - i * 0.1})`; g.beginPath(); g.ellipse(0, 10 + i * 9 * fire, 8 - i * 0.6 + Math.sin(t * 50 + i) * 1.4, 10 * fire, 0, 0, PI * 2); g.fill(); } }
    g.fillStyle = '#2a2a2e'; g.beginPath(); g.moveTo(-10, 6); g.lineTo(10, 6); g.lineTo(7, 0); g.lineTo(-7, 0); g.fill();
    for (const sd of [-1, 1]) { g.fillStyle = '#9a1a1a'; g.beginPath(); g.moveTo(sd * 8, -2); g.lineTo(sd * 15, 8); g.lineTo(sd * 8, 8); g.fill(); }
    const gr = g.createLinearGradient(-8, 0, 8, 0); gr.addColorStop(0, '#9a9a9e'); gr.addColorStop(0.45, '#f4f4f2'); gr.addColorStop(1, '#8a8a8e'); g.fillStyle = gr; g.fillRect(-8, -120, 16, 120);
    g.fillStyle = '#1a1a1e'; for (const y of [-30, -62, -92]) g.fillRect(-8, y, 16, 3);
    g.fillStyle = '#e8e8e4'; g.beginPath(); g.moveTo(-8, -120); g.quadraticCurveTo(0, -150, 8, -120); g.fill(); R.line(g, 0, -146, 0, -160, '#c8c8c8', 1.2);
    g.fillStyle = '#1a2a5a'; g.font = '6px Anton, Impact, sans-serif'; g.save(); g.translate(2, -60); g.rotate(-PI / 2); g.textAlign = 'center'; g.fillText('USA', 0, 0); g.restore();
    g.restore();
  };
  S.jfk_moon = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let rx = 0, ry = F, fire = 0, up = false, vy = 0, crash = -1;
    const stars = Array.from({ length: 90 }, () => [Math.random(), Math.random() * 0.7, Math.random()]);
    s.at(0.6, () => api.bubble('WE CHOOSE TO GO TO THE MOON.', A.x, F - 165, { size: 11, life: 1.5, fill: 'white' }));
    s.at(1.0, () => { rx = V.x + A.face * 18; prop({ layer: 'back', draw(g) { if (!up || ry > -200) rocket(g, rx, ry, 1, fire, s.t); } }); prop({ layer: 'front', draw(g) { if (ry < -200 || rx === 0) return; for (const rel of [0.3, 0.62]) { const y = V.y - api.hurtH(V) * rel; R.line(g, rx - A.face * 26, y, rx, y - 2, '#6a5a3a', 2); } } }); api.sfx('clang'); });
    s.at(1.9, () => { fire = 0.4; api.sfx('fire'); api.sfx('hiss'); });
    s.at(2.4, () => { api.bubble('NOT BECAUSE IT IS EASY...', A.x, F - 160, { size: 10, life: 1.2, fill: 'gold' }); });
    s.at(2.6, () => { up = true; fire = 1; api.sfx('big'); api.sfx('horn'); api.shake(10); });
    s.at(3.6, () => {
      FX.reset();
      api.scene((g, W, H) => {
        const t = s.t;
        g.fillStyle = '#020206'; g.fillRect(0, 0, W, H);
        for (const [x, y, b] of stars) { g.fillStyle = `rgba(255,255,255,${0.4 + b * 0.6})`; g.fillRect(x * W, y * H, 1.2, 1.2); }
        // Earth hanging in the black
        const ex = W * 0.82, ey = H * 0.2; g.fillStyle = '#2a5aa8'; g.beginPath(); g.arc(ex, ey, 20, 0, PI * 2); g.fill(); g.fillStyle = '#3a8a3a'; g.beginPath(); g.ellipse(ex - 5, ey - 3, 7, 9, 0.4, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(ex + 6, ey + 6, 8, 3, -0.3, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(0,0,0,0.55)'; g.beginPath(); g.arc(ex + 8, ey, 20, -PI / 2, PI / 2); g.fill();
        // the Moon's surface
        const sy = H * 0.72; g.fillStyle = '#8a8a8e'; g.beginPath(); g.moveTo(0, sy); for (let x = 0; x <= W; x += 20) g.lineTo(x, sy + Math.sin(x * 0.03) * 4); g.lineTo(W, H); g.lineTo(0, H); g.fill();
        g.fillStyle = '#6a6a6e'; for (const [cx, w] of [[0.15, 30], [0.4, 18], [0.75, 40], [0.9, 14]]) { g.beginPath(); g.ellipse(cx * W, sy + 26, w, w * 0.22, 0, 0, PI * 2); g.fill(); }
        const ix = W * 0.5, iy = sy + 6, ct = 4.6;
        if (t < ct) { const u = (t - 3.6) / (ct - 3.6), x = lerp(W * 0.1, ix, u), y = lerp(-80, iy, u); g.save(); g.translate(x, y); g.rotate(PI * 0.75); rocket(g, 0, 0, 0.5, 1, t); g.restore(); }
        else {
          const u = t - ct;
          g.fillStyle = '#4a4a4e'; g.beginPath(); g.ellipse(ix, iy + 4, 46, 9, 0, 0, PI * 2); g.fill();
          if (u < 0.9) { for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(255,${200 - i * 60},${80 - i * 30},${(1 - u / 0.9) * (0.9 - i * 0.2)})`; g.beginPath(); g.arc(ix, iy, 20 + u * 90 * (1 + i * 0.4), 0, PI * 2); g.fill(); } }
          // bones and a bit of red in the crater
          g.fillStyle = '#e8e0d0'; for (const [dx, dy, r] of [[-18, 2, 0.3], [12, 3, -0.4], [-4, 6, 1.2], [22, 1, 0.8]]) { g.save(); g.translate(ix + dx, iy + dy); g.rotate(r); g.fillRect(-5, -1, 10, 2); R.ball(g, -5, 0, 1.6, '#e8e0d0'); R.ball(g, 5, 0, 1.6, '#e8e0d0'); g.restore(); }
          g.fillStyle = 'rgba(120,0,10,0.8)'; g.beginPath(); g.ellipse(ix + 4, iy + 5, 18, 3, 0, 0, PI * 2); g.fill();
          R.skull(g, ix + 2, iy - 2, 6, 0.4, V.def.skull);
          if (u > 1.0) {
            const fu = Math.min(1, (u - 1.0) / 0.4), top = iy - 70 * fu;
            g.fillStyle = '#c8c8cc'; g.fillRect(ix - 8, top, 1.6, iy - top);
            if (fu >= 1) { for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#f0eee8' : '#9a1420'; g.fillRect(ix - 6.4, top + 2 + i * 3, 30, 3); } g.fillStyle = '#1e2a5a'; g.fillRect(ix - 6.4, top + 2, 13, 12); g.fillStyle = '#f0eee8'; for (let i = 0; i < 9; i++) g.fillRect(ix - 5 + (i % 3) * 4, top + 4 + ((i / 3) | 0) * 3.6, 0.9, 0.9); R.line(g, ix - 8, top + 2, ix + 24, top + 2, '#c8c8cc', 1); }
          }
        }
        FX.drawParts(g);
      });
    });
    s.at(4.6, () => { api.sfx('big'); api.sfx('crunch'); api.shake(14); api.flash(); });
    s.at(5.7, () => api.sfx('clang'));
        s.at(7.2, () => { api.scene(null); FX.reset(); V.hidden = true; A.scriptPose = PS.win(A.t); api.bubble('...BUT BECAUSE IT IS HARD.', A.x, F - 165, { size: 11, life: 1.6, fill: 'gold' }); });
    s.at(8.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 70 * k, dt, api, 120); return; }
      A.scriptPose = t < 2.6 ? PS.stance(A.t) : P({ hy: 3, lean: -0.2, head: -0.5, aF: [2.6, 0.4], aB: [0.4, 0.3], fF: [12, 0], fB: [-12, 0] });
      V.scriptPose = t < 1.0 ? PS.dizzy(V.t) : P({ hy: 0, lean: 0, head: 0.2 + Math.sin(t * 20) * 0.1, aF: [0.1, 0.1], aB: [0.05, 0.1], fF: [3, 0], fB: [-3, 0] });
      if (rx) V.x = rx - A.face * 16;
      if (fire && Math.random() < 0.7) FX.puff(rx + rnd(-14, 14), Math.min(F, ry + 8), 'rgba(220,220,225,0.6)', 1, 4);
      if (up && t < 3.6) { vy -= 900 * dt; ry += vy * dt; V.y = ry; V.ro.noShadow = true; api.shake(4); FX.fire(rx + rnd(-5, 5), ry + 10, 2, 1.2); }
    };
  };

  // ---------- JOHN F. KENNEDY: Bay of Pigs ----------
  // A drove of pigs storms the beach and devours the loser. "Well, that one worked."
  const pig = (g, x, y, dir, ph, bloody) => {
    g.save(); g.translate(x, y); g.scale(dir, 1);
    const leg = Math.sin(ph) * 3;
    g.strokeStyle = '#c87878'; g.lineWidth = 2.4; for (const [lx, o] of [[-8, leg], [-4, -leg], [5, leg], [9, -leg]]) { g.beginPath(); g.moveTo(lx, -6); g.lineTo(lx + o, 0); g.stroke(); }
    g.fillStyle = '#e8a0a0'; g.beginPath(); g.ellipse(0, -11, 14, 7.5, 0, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(255,230,230,0.4)'; g.beginPath(); g.ellipse(-1, -15, 10, 2.4, 0, 0, PI * 2); g.fill();
    g.fillStyle = '#e8a0a0'; g.beginPath(); g.ellipse(14, -12, 6.5, 5.5, 0, 0, PI * 2); g.fill();
    g.fillStyle = '#d88a8a'; g.beginPath(); g.ellipse(20, -11, 2.4, 3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#7a3a3a'; g.fillRect(20, -12.4, 0.9, 1.2); g.fillRect(20, -10.2, 0.9, 1.2);
    g.fillStyle = '#d88a8a'; g.beginPath(); g.moveTo(11, -16); g.lineTo(12.5, -22); g.lineTo(15, -16.6); g.fill();
    g.fillStyle = '#1a0a0a'; g.fillRect(16, -14.4, 1.2, 1.2);
    g.strokeStyle = '#d88a8a'; g.lineWidth = 1; g.beginPath(); g.arc(-15, -13, 2, 0, PI * 1.6); g.stroke();
    if (bloody) { g.fillStyle = 'rgba(140,0,14,0.85)'; g.beginPath(); g.ellipse(19, -9.6, 3.6, 2.4, 0, 0, PI * 2); g.fill(); g.fillRect(17, -8, 1, 3); }
    g.restore();
  };
  S.jfk_pigs = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let pigs = [];
    s.at(0.6, () => { api.bubble('OPERATION ZAPATA. GO.', A.x, F - 160, { size: 11, life: 1.3, fill: 'white' }); });
    s.at(1.0, () => {
      const L = api.cam - 30, Rr = api.cam + api.W + 30;
      pigs = Array.from({ length: 7 }, (_, i) => { const fromL = i % 2 === 0; return { x: fromL ? L - i * 22 : Rr + i * 22, y: F, dir: fromL ? 1 : -1, ph: rnd(0, 6), tx: V.x + (fromL ? -1 : 1) * rnd(10, 34), st: 'run', bloody: false, off: rnd(-3, 3) }; });
      prop({ layer: 'front', draw(g) { for (const p of pigs) pig(g, p.x, p.y + p.off, p.dir, p.ph, p.bloody); } });
      for (let i = 0; i < 4; i++) setTimeout(() => api.sfx('honk'), i * 120);
    });
    s.at(1.9, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); api.sfx('scream'); });
    s.at(3.6, () => { V.ro.skeleton = true; V.ro.gore = true; api.sfx('crunch'); FX.burst(V.x, F - 10, 8, ['guts', 'chunk', 'bone'], 0.8); for (const p of pigs) { p.st = 'leave'; p.dir = p.x < V.x ? -1 : 1; } });
    s.at(4.4, () => api.bubble('WELL, THAT ONE WORKED.', A.x, F - 160, { size: 12, life: 2.0, fill: 'gold' }));
    s.at(6.4, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 80 * k, dt, api, 120); return; }
      A.scriptPose = t < 4.4 ? P({ hy: 4, lean: 0, head: 0.1, aF: [0.6, 1.9], aB: [0.6, 1.9], fF: [12, 0], fB: [-12, 0] }) : P({ hy: 3, lean: -0.1, head: -0.2, aF: [1.3, 0.2], aB: [0.3, 0.2], fF: [12, 0], fB: [-12, 0], jaw: 0.2 });
      if (t < 1.9) { V.scriptPose = PS.dizzy(V.t); V.ro.dx = t > 1.5 ? rnd(-2, 2) : 0; }
      for (const p of pigs) {
        if (p.st === 'run') { const dx = p.tx - p.x; p.x += Math.sign(dx) * Math.min(Math.abs(dx), 300 * dt); p.ph += dt * 26; if (Math.abs(dx) < 2) p.st = 'eat'; }
        else if (p.st === 'eat') { p.y = F + Math.sin(t * 30 + p.off) * 1.5; p.ph += dt * 4; p.bloody = true; p.dir = p.x < V.x ? 1 : -1; if (Math.random() < 0.15) { FX.blood(p.x + p.dir * 18, F - 8, 3, p.dir, 0.6); api.sfx('gnaw'); } if (Math.random() < 0.03) FX.gib(pick(['chunk', 'bone', 'guts']), p.x + p.dir * 18, F - 10, rnd(-120, 120), rnd(-260, -100)); }
        else { p.x += p.dir * 340 * dt; p.ph += dt * 26; p.y = F; }
      }
    };
  };

  // ---------- LYNDON B. JOHNSON: All the Way ----------
  // One punch goes in the front and out the back, and comes back holding the spine.
  const spine = (g, x, y, a, n, k) => {
    g.save(); g.translate(x, y); g.rotate(a);
    for (let i = 0; i < n; i++) { const yy = i * 4.2 * k; g.fillStyle = '#e8e0cc'; g.fillRect(-2.6 * k, yy, 5.2 * k, 3.2 * k); g.fillStyle = '#c8bca4'; g.fillRect(2.4 * k, yy + 0.6 * k, 2.4 * k, 1.6 * k); g.fillStyle = 'rgba(150,0,16,0.7)'; g.fillRect(-2.6 * k, yy + 3.2 * k, 5.2 * k, 1 * k); }
    g.fillStyle = '#8a0010'; g.beginPath(); g.ellipse(0, n * 4.2 * k, 3.4 * k, 2.4 * k, 0, 0, PI * 2); g.fill();
    g.restore();
  };
  S.lbj = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let stage = 0, out = null;
    s.at(0.6, () => api.bubble("I'M GOING ALL THE WAY.", A.x, F - 175, { size: 11, life: 1.2, fill: 'white' }));
    s.at(1.3, () => { stage = 1; api.sfx('punch'); api.sfx('crunch'); api.sfx('splat'); api.shake(10); api.flash(); const c = J(V, 'chest'); FX.burst(c[0] + A.face * 14, c[1], 8, ['chunk', 'bone', 'guts'], 1); FX.drops(2); });
    s.at(2.4, () => { stage = 2; api.sfx('crunch'); api.sfx('splat'); api.shake(8); const c = J(V, 'chest'); FX.burst(c[0], c[1], 8, ['chunk', 'guts'], 1); out = { t: 0 }; });
    s.at(2.8, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); FX.blood(V.x, F - 6, 30, 0, 1); });
    s.at(3.2, () => api.bubble('ALL THE WAY WITH LBJ.', A.x, F - 175, { size: 12, life: 1.8, fill: 'gold' }));
    // he tosses the spine over his shoulder; it lands on the floor and stays there
    s.at(4.3, () => { const h = J(A, 'handFx'); out = { x: h[0], y: h[1] - 4, vx: -A.face * 110, vy: -240, rot: A.face * 0.15 + PI, landed: false }; stage = 3; api.sfx('whoosh'); });
    s.at(5.7, () => { if (out && !out.landed) { out.y = F - 4; out.rot = -PI / 2; out.landed = true; } s.done = true; });
    prop({ layer: 'front', draw(g) {
      const vk = V.d.k;
      if (stage === 1) {
        // the fist out the back, spine bent around it
        const c = J(V, 'chest'), bx = c[0] + A.face * 18 * vk, by = c[1] + 2;
        g.fillStyle = '#8a0010'; g.beginPath(); g.ellipse(bx, by, 5 * vk, 6 * vk, 0, 0, PI * 2); g.fill();
        spine(g, bx + A.face * 4, by - 12 * vk, A.face * 0.4, 6, vk * 0.9);
        RIG.ball(g, bx + A.face * 6, by, 4.4 * k, A.def.col.hand);
      }
      if (stage === 2) { const h = J(A, 'handFx'); spine(g, h[0], h[1] - 4, A.face * 0.15 + PI, 9, vk); }
      if (stage === 3 && out) spine(g, out.x, out.y, out.rot, 9, vk);
    } });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 28 * k, dt, api, 110); return; }
      if (t < 1.3) { A.scriptPose = P({ hy: 6, lean: -0.15, head: -0.1, aF: [0.6, 2.2], aB: [0.8, 1.2], fF: [14, 0], fB: [-15, 0] }); V.scriptPose = PS.dizzy(V.t); return; }
      if (stage === 1) { A.scriptPose = P({ hy: 8, lean: 0.4, head: 0.15, aF: [1.6, 0.0], aB: [0.6, 1.4], fF: [18, 0], fB: [-16, 0] }); V.scriptPose = P({ hy: 6, lean: 0.5, head: 0.6, aF: [0.8, 0.4], aB: [0.6, 0.4], fF: [8, 0], fB: [-8, 0] }); V.ro.dx = rnd(-1, 1); if (Math.random() < 0.6) { const c = J(V, 'chest'); FX.blood(c[0] + A.face * 20, c[1], 2, A.face, 0.6); } return; }
      if (stage === 3) {
        out.vy += 900 * dt; out.x += out.vx * dt; out.y += out.vy * dt;
        if (!out.landed) out.rot += -A.face * 9 * dt;
        if (out.y > F - 4) { out.y = F - 4; out.vx = 0; out.vy = 0; out.rot = -PI / 2; if (!out.landed) { out.landed = true; api.sfx('thud'); FX.blood(out.x, F - 3, 6, 0, 0.4); } }
        A.scriptPose = P({ hy: 3, lean: -0.1, head: -0.2, aF: [0.5, 0.3], aB: [0.5, 1.9], fF: [12, 0], fB: [-12, 0], jaw: 0.2 });
        return;
      }
      A.scriptPose = P({ hy: 3, lean: -0.15, head: -0.25, aF: [2.85, 0.15], aB: [0.5, 1.9], fF: [12, 0], fB: [-12, 0], jaw: 0.2 });
      if (t < 2.8) V.scriptPose = PS.dizzy(V.t * 0.3);
      if (Math.random() < 0.3) { const h = J(A, 'handFx'); FX.blood(h[0], h[1] - 4 + 36 * V.d.k, 1, 0, 0.2); }
    };
  };

  // ---------- RICHARD NIXON: The 18 1/2-Minute Gap ----------
  // The White House taping system rolls in behind the loser. Tape lashes out and wraps them up, the take-up
  // reel winds them in, round and round, and he presses ERASE. The counter stops at 18:30. Nothing left on the tape.
  S.nixon = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let mx = 0, my = 0, rolled = 0, wraps = 0, pull = 0, spin = 0, wound = 0, erase = 0, f = null, pose = null, hh = 120, count = 0;
    const MW = 92, MH = 66, RR = 17;
    // the machine: a grey Sony console on a rolling stand, two reels up top, VU meters, the counter
    const reel = (g, x, y, r, a, fill) => {
      g.fillStyle = '#1a1a1e'; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill();
      if (fill > 0) { g.fillStyle = `rgb(${60 + fill * 80},${30 - fill * 10},${20})`; g.beginPath(); g.arc(x, y, r * (0.4 + 0.55 * Math.min(1, fill)), 0, PI * 2); g.fill(); }
      g.strokeStyle = '#b8bcc6'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.stroke();
      for (let i = 0; i < 3; i++) { const q = a + i * PI * 2 / 3; g.fillStyle = '#c8ccd6'; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r * 0.85, q, q + 0.55); g.closePath(); g.fill(); }
      R.ball(g, x, y, 3, '#3a3a40');
    };
    prop({ layer: 'back', draw(g) {
      if (rolled <= 0) return;
      const x = mx, y = my, top = y - MH;
      g.fillStyle = '#2a2a2e'; g.fillRect(x - MW / 2 + 6, y - 6, 4, 6); g.fillRect(x + MW / 2 - 10, y - 6, 4, 6);
      R.ball(g, x - MW / 2 + 8, F - 3, 3, '#141416'); R.ball(g, x + MW / 2 - 8, F - 3, 3, '#141416');
      g.fillStyle = '#7e828c'; g.fillRect(x - MW / 2, top, MW, MH - 6); g.fillStyle = '#9a9ea8'; g.fillRect(x - MW / 2, top, MW, 3);
      g.fillStyle = '#5a5e66'; g.fillRect(x - MW / 2 + 4, top + 44, MW - 8, 14);
      // VU meters, the counter, the buttons
      for (const sd of [-1, 1]) { g.fillStyle = '#e8dca8'; g.fillRect(x + sd * 14 - 8, top + 46, 16, 9); R.line(g, x + sd * 14, top + 54, x + sd * 14 + Math.sin(s.t * (pull > 0 ? 20 : 2) + sd) * 6, top + 48, '#c01010', 0.8); }
      g.fillStyle = '#101010'; g.fillRect(x - 6, top + 46, 12, 7);
      const mm = Math.floor(count), ss = Math.floor((count % 1) * 60);
      g.fillStyle = '#ff5a3a'; g.font = '5px monospace'; g.textAlign = 'center'; g.fillText(mm + ':' + String(ss).padStart(2, '0'), x, top + 51.5); g.textAlign = 'left';
      ['#202020', '#202020', '#202020', erase > 0 ? '#ff2020' : '#802020'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x - 30 + i * 18 - 3, top + 59, 9, 4); });
      g.fillStyle = '#e8e4d8'; g.font = '3.2px sans-serif'; g.textAlign = 'center'; ['REW', 'PLAY', 'REC', 'ERASE'].forEach((w, i) => g.fillText(w, x - 30 + i * 18 + 1.5, top + 66)); g.textAlign = 'left';
      // the reels: supply on the loser's side, take-up on the far side
      reel(g, x - A.face * 22, top + 20, RR, -spin * 0.7, 0.6 - wound * 0.4);
      reel(g, x + A.face * 22, top + 20, RR, -spin, wound);
      R.line(g, x - A.face * 22, top + 20 + RR, x + A.face * 22, top + 20 + RR, '#3a2010', 1.2);
    } });
    // the tape from the supply reel out to the loser, wrapping them round
    prop({ layer: 'front', draw(g) {
      if (wraps <= 0 || !f) return;
      const rx = mx - A.face * 22, ry = my - MH + 20 - RR;
      if (pull <= 0) {
        R.line(g, rx, ry, V.x, F - hh * 0.6, '#4a2a12', 1.6);
        g.strokeStyle = '#4a2a12'; g.lineWidth = 2.2;
        for (let i = 0; i < Math.floor(wraps); i++) { const y = F - hh * (0.12 + i * 0.1); g.beginPath(); g.moveTo(V.x - 13 * V.d.k, y + 3); g.lineTo(V.x + 13 * V.d.k, y - 3); g.stroke(); }
      }
    } });
    // the loser, being wound in: shrinks and spins down into the take-up reel
    prop({ layer: 'front', draw(g) {
      if (pull <= 0 || pull >= 1 || !f) return;
      const tx = mx + A.face * 22, ty = my - MH + 20, x = lerp(V.x, tx, ease(pull)), y = lerp(F - hh * 0.5, ty, ease(pull)), sc = lerp(1, 0.12, pull);
      g.save(); g.translate(x, y); g.rotate(spin * 0.8); g.scale(sc, sc); g.translate(-f.x, -(F - hh * 0.5)); drawStill(g, f, pose); g.restore();
      R.line(g, tx, ty, x, y, '#4a2a12', 1.4);
    } });
    s.at(0.5, () => { api.bubble('LET ME MAKE ONE THING PERFECTLY CLEAR.', A.x, F - 170, { size: 9, life: 1.4, fill: 'white' }); });
    s.at(0.9, () => { api.sfx('whoosh'); hh = api.hurtH(V); mx = V.x + A.face * 92; my = F; });
    s.at(1.6, () => { api.sfx('clang'); api.bubble('RECORD.', mx, F - 100, { size: 10, life: 1, fill: 'white' }); });
    for (let i = 0; i < 6; i++) s.at(1.9 + i * 0.14, () => { wraps = i + 1; api.sfx('whoosh'); });
    s.at(1.85, () => { f = still(V); pose = R.resolve(V.d, P({ hy: 2, lean: 0, head: 0.2, aF: [0.15, 0.1], aB: [0.15, 0.1], fF: [5, 0], fB: [-5, 0] })); });
    s.at(3.0, () => { V.hidden = true; pull = 0.001; api.sfx('crunch'); api.shake(6); });
    for (let i = 0; i < 6; i++) s.at(3.2 + i * 0.22, () => { api.sfx('splat'); const x = mx + A.face * 22, y = my - MH + 20; FX.blood(x, y, 14, A.face, 1.2); if (i % 2) FX.burst(x, y, 2, ['chunk', 'bone'], 0.8); });
    s.at(4.6, () => { api.sfx('clang'); erase = 1; api.bubble('ERASE.', mx, F - 100, { size: 12, life: 1.2, fill: 'blood' }); api.flash(); });
    s.at(5.3, () => api.bubble('AN 18 1/2-MINUTE GAP.', A.x, F - 170, { size: 12, life: 2, fill: 'gold' }));
    s.at(7.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 60 * k, dt, api, 110); return; }
      rolled = t > 0.9 ? 1 : 0;
      if (t < 1.85) V.scriptPose = PS.dizzy(V.t); else if (t < 3.0) { V.scriptPose = pose; V.ro.dx = rnd(-1, 1); }
      if (pull > 0) { pull = Math.min(1, (t - 3.0) / 1.4); wound = pull; }
      if (t > 1.6 && t < 4.6) { spin += dt * (pull > 0 ? 22 : 8); count = Math.min(18.5, count + dt * 7); }
      if (t >= 4.6) count = 18.5;
      // he points at the machine for RECORD, the hands go behind the back while it winds, a finger on ERASE, then the double V
      A.scriptPose = t < 1.9 ? P({ hy: 4, lean: 0.15, head: 0.05, aF: [1.55, 0.1], aB: [0.4, 0.3], fF: [12, 0], fB: [-12, 0] })
        : t < 4.4 ? P({ hy: 3, lean: -0.05, head: -0.05, aF: [-0.4, 1.6], aB: [-0.3, 1.5], fF: [10, 0], fB: [-10, 0], jaw: 0.1 })
        : t < 5.2 ? P({ hy: 4, lean: 0.15, head: 0.05, aF: [1.55, 0.1], aB: [0.4, 0.3], fF: [12, 0], fB: [-12, 0] })
        : P({ hy: 3, lean: -0.1, head: -0.2, aF: [2.7, 0.1], aB: [2.6, 0.12], fF: [12, 0], fB: [-12, 0], jaw: 0.2 });
    };
  };

  // ---------- RONALD REAGAN: Tear Down This Wall ----------
  // "Mr. Gorbachev..." He tears the ribcage open like a wall coming down.
  S.reagan = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let ribs = 0, ribsOut = null;
    s.at(0.6, () => api.bubble('MR. GORBACHEV...', A.x, F - 170, { size: 12, life: 1.2, fill: 'white' }));
    s.at(1.3, () => { api.sfx('punch'); api.sfx('crunch'); api.shake(6); });
    s.at(1.9, () => { api.bubble('TEAR DOWN THIS WALL!', A.x, F - 175, { size: 14, life: 1.8, fill: 'gold' }); api.sfx('crunch'); api.sfx('splat'); api.sfx('scream'); api.shake(12); api.flash(); const c = J(V, 'chest'); FX.burst(c[0], c[1], 10, ['chunk', 'bone', 'guts', 'heart', 'lung'], 1.1); FX.drops(3); ribsOut = s.t; });
    s.at(3.2, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); FX.blood(V.x, F - 6, 30, 0, 1); });
    s.at(5.0, () => { s.done = true; });
    prop({ layer: 'front', draw(g) {
      if (!ribsOut || V.snapPose && s.t > 3.25) return;
      const c = J(V, 'chest'), vk = V.d.k, u = Math.min(1, (s.t - ribsOut) / 0.35);
      // the open cavity
      g.fillStyle = '#5a0008'; g.beginPath(); g.ellipse(c[0] + A.face * -6 * vk, c[1] + 4, 9 * vk, 12 * vk, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#8a0a14'; g.beginPath(); g.ellipse(c[0] + A.face * -6 * vk, c[1] + 2, 3.6 * vk * (1 + Math.max(0, Math.sin(s.t * 12)) * 0.2), 4 * vk, 0, 0, PI * 2); g.fill();
      // the two halves of the ribcage swung out like gates
      for (const sd of [-1, 1]) {
        g.save(); g.translate(c[0] - A.face * 6 * vk + sd * 8 * vk, c[1] - 6 * vk); g.rotate(sd * u * 1.3);
        g.strokeStyle = '#ece4d0'; g.lineWidth = 1.6 * vk; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-sd * 7 * vk, i * 4 * vk, 7 * vk, sd > 0 ? -0.4 : PI - 0.8, sd > 0 ? 0.8 : PI + 0.4); g.stroke(); }
        g.strokeStyle = 'rgba(140,0,14,0.8)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 18 * vk); g.stroke();
        g.restore();
      }
    } });
    s.tick = (t, dt) => {
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 28 * k, dt, api, 110); return; }
      if (t < 1.9) { A.scriptPose = P({ hy: 6, lean: 0.3, head: 0.1, aF: [1.6, 0.2], aB: [1.5, 0.3], fF: [15, 0], fB: [-15, 0] }); V.scriptPose = PS.dizzy(V.t); V.ro.dx = t > 1.3 ? rnd(-1.5, 1.5) : 0; return; }
      const u = Math.min(1, (t - 1.9) / 0.35);
      A.scriptPose = P({ hy: 8, lean: -0.1, head: -0.2, aF: [1.6 + u * 0.9, 0.2], aB: [1.5 + u * 0.8, 0.3], fF: [15, 0], fB: [-15, 0] });
      if (t < 3.2) { V.scriptPose = P({ hy: 6, lean: -0.3, head: -0.6, aF: [1.2 + Math.sin(t * 16) * 0.4, 0.4], aB: [1.0, 0.5], fF: [8, 0], fB: [-8, 0] }); V.ro.dx = rnd(-1, 1); if (Math.random() < 0.6) { const c = J(V, 'chest'); FX.spurt(c[0], c[1], rnd(-0.6, 0.6), 1.1); } }
      if (t > 3.6) A.scriptPose = PS.win(A.t);
    };
  };

  // ---------- JIMMY CARTER: Peanut Grinder ----------
  // Into the peanut mill. Out comes red peanut butter, spread on toast.
  S.carter = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let mill = 0, mx = 0, crank = 0, inMill = false, paste = 0, toast = 0, jar = 0, bite = 0;
    const HT = 96;
    prop({ layer: 'front', draw(g) {
      if (mill <= 0) return;
      const y0 = F + (1 - mill) * 140;
      g.save(); g.beginPath(); g.rect(mx - 80, -400, 160, F + 400); g.clip();
      // legs, body of the mill, hopper, crank, spout
      g.fillStyle = '#3a2a18'; g.fillRect(mx - 22, y0 - 30, 5, 30); g.fillRect(mx + 17, y0 - 30, 5, 30);
      g.fillStyle = '#6a2a1a'; g.fillRect(mx - 24, y0 - 64, 48, 36); g.fillStyle = '#8a3a22'; g.fillRect(mx - 24, y0 - 64, 48, 4);
      g.fillStyle = '#e8d8a0'; g.fillRect(mx - 16, y0 - 54, 32, 14); g.fillStyle = '#6a2a1a'; g.font = '6px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('PLAINS', mx, y0 - 47.6); g.font = '4px Anton, Impact, sans-serif'; g.fillText('PEANUT CO.', mx, y0 - 42.4); g.textAlign = 'left';
      g.fillStyle = '#7a7e88'; g.beginPath(); g.moveTo(mx - 40, y0 - HT); g.lineTo(mx + 40, y0 - HT); g.lineTo(mx + 14, y0 - 64); g.lineTo(mx - 14, y0 - 64); g.closePath(); g.fill();
      g.fillStyle = '#9a9ea8'; g.fillRect(mx - 40, y0 - HT - 3, 80, 4); g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.moveTo(mx + 10, y0 - HT); g.lineTo(mx + 40, y0 - HT); g.lineTo(mx + 14, y0 - 64); g.closePath(); g.fill();
      const cxk = mx - A.face * 26, cyk = y0 - 56, ca = crank;
      g.fillStyle = '#4a4e56'; g.beginPath(); g.arc(cxk, cyk, 3, 0, PI * 2); g.fill(); R.line(g, cxk, cyk, cxk + Math.cos(ca) * 12, cyk + Math.sin(ca) * 12, '#4a4e56', 2.2); R.line(g, cxk + Math.cos(ca) * 12, cyk + Math.sin(ca) * 12, cxk + Math.cos(ca) * 12 - A.face * 6, cyk + Math.sin(ca) * 12, '#8a6034', 2.6);
      const sx = mx - A.face * 24; g.fillStyle = '#4a4e56'; g.fillRect(sx - (A.face < 0 ? 0 : 10), y0 - 36, 10, 5);
      if (paste > 0) { g.fillStyle = '#8a1a14'; g.fillRect(sx - A.face * 6 - 2, y0 - 32, 4, 20); g.fillStyle = '#a82a1e'; g.fillRect(sx - A.face * 6 - 1, y0 - 32, 1.4, 20); }
      if (jar) { const jx = sx - A.face * 6; g.fillStyle = 'rgba(220,235,240,0.5)'; g.fillRect(jx - 7, F - 14, 14, 14); g.fillStyle = '#8a1a14'; g.fillRect(jx - 6, F - 1 - 12 * Math.min(1, jar), 12, 12 * Math.min(1, jar)); g.fillStyle = '#c8a040'; g.fillRect(jx - 7.5, F - 15, 15, 2.4); }
      g.restore();
    } });
    // the toast: in his hand while he spreads it, then up at his mouth for three big bites
    let eat = 0;
    prop({ layer: 'front', draw(g) {
      if (!toast) return;
      const h = J(A, 'handFx'), hd = J(A, 'head'), mouth = [hd[0] + A.face * 13 * k, hd[1] + 8 * k], u = Math.min(1, eat);
      const x = lerp(h[0] + A.face * 2, mouth[0] + A.face * 6, u), y = lerp(h[1] - 6, mouth[1], u);
      const sc = 1 + u * 0.6; g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(-x, -y); g.beginPath(); g.rect(x - 20, y - 20, 40, 40);
      // each bite takes a round bite out of the side toward his mouth
      for (let i = 0; i < bite; i++) g.arc(x - A.face * (8 - i * 4.4), y - 3 + (i % 2) * 3, 4.4, 0, PI * 2, true);
      g.clip('evenodd');
      g.fillStyle = '#c88a40'; g.beginPath(); g.moveTo(x - 7, y + 6); g.lineTo(x + 7, y + 6); g.lineTo(x + 7, y - 4); g.quadraticCurveTo(x + 7, y - 9, x, y - 8); g.quadraticCurveTo(x - 7, y - 9, x - 7, y - 4); g.closePath(); g.fill();
      g.fillStyle = '#e8b870'; g.fillRect(x - 5.6, y - 5, 11.2, 9.6);
      if (toast > 1) { g.fillStyle = '#8a1a14'; g.fillRect(x - 5, y - 4.4, 10 * Math.min(1, toast - 1), 8.4); g.fillStyle = '#a82a1e'; for (let i = 0; i < 3; i++) g.fillRect(x - 4 + i * 3, y - 3 + (i % 2) * 2, 2, 1); }
      g.restore();
      // a smear of it on his lips once he starts eating
      if (bite) { g.fillStyle = 'rgba(138,26,20,0.9)'; g.beginPath(); g.ellipse(mouth[0] - A.face * 2, mouth[1] - 1, 2.6, 1.2, 0, 0, PI * 2); g.fill(); }
    } });
    s.at(0.6, () => api.bubble('PLAINS, GEORGIA. FINEST PEANUTS IN THE WORLD.', A.x, F - 170, { size: 9, life: 1.5, fill: 'white' }));
    s.at(0.9, () => { mx = V.x + A.face * 50; api.sfx('creak'); api.shake(4); });
    s.at(1.8, () => { api.sfx('whoosh'); });
    s.at(2.3, () => { inMill = true; V.hidden = true; api.sfx('crunch'); api.sfx('scream'); api.shake(6); FX.blood(mx, F - HT, 20, 0, 1.2); });
    for (let i = 0; i < 6; i++) s.at(2.5 + i * 0.22, () => { api.sfx('crunch'); api.shake(3); if (Math.random() < 0.5) FX.gib(pick(['bone', 'tooth', 'chunk']), mx, F - HT, rnd(-80, 80), rnd(-200, -80)); });
    s.at(2.8, () => { paste = 1; jar = 0.01; api.sfx('slurp'); });
    s.at(4.0, () => { paste = 0; });
    s.at(4.2, () => { toast = 1; api.sfx('blip'); });
    s.at(4.6, () => api.sfx('squish'));
    for (let i = 0; i < 3; i++) s.at(5.5 + i * 0.6, () => { bite = i + 1; api.sfx('chomp'); api.sfx('crunch'); FX.blood(J(A, 'head')[0] + A.face * 14, J(A, 'head')[1] + 8, 3, A.face, 0.3); });
    s.at(6.0, () => api.bubble('MMM. CRUNCHY.', A.x, F - 170, { size: 13, life: 1.8, fill: 'gold' }));
    s.at(7.8, () => { toast = 0; mill = -1; });
    s.at(7.9, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (mill < 0) return;
      mill = t < 0.9 ? 0 : ease((t - 0.9) / 0.7);
      if (jar && paste) jar = Math.min(1, jar + dt * 0.8);
      if (t < 0.6) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 30 * k, dt, api, 110); return; }
      if (t < 1.8) { V.scriptPose = PS.dizzy(V.t); A.scriptPose = P({ hy: 8, lean: 0.4, head: 0.1, aF: [1.6, 0.4], aB: [1.5, 0.5], fF: [14, 0], fB: [-15, 0] }); return; }
      if (!inMill) {
        // up over his head and into the hopper
        const u = ease((t - 1.8) / 0.5);
        V.x = lerp(A.x + A.face * 20, mx, u); V.y = F - Math.sin(u * PI * 0.5) * (HT + 10) + u * u * 30; V.ro.noShadow = true;
        V.scriptPose = P({ rot: A.face * -0.9 * u, hyA: 0, aF: [2.6, 0.4], aB: [2.4, 0.5], lF: [0.3, 0.3], lB: [-0.2, 0.4], head: 0.4 });
        A.scriptPose = P({ hy: 4, lean: -0.1, head: -0.3, aF: [2.8, 0.2], aB: [2.7, 0.3], fF: [14, 0], fB: [-14, 0] });
        return;
      }
      if (t < 4.2) {
        // walk to the crank and turn it
        walkTo(A, mx - A.face * 56, dt, api, 120);
        if (Math.abs(A.x - (mx - A.face * 56)) < 2) { crank += dt * 9; A.scriptPose = P({ hy: 6, lean: 0.2, head: 0.1, aF: [1.7 + Math.sin(crank) * 0.35, 0.2 + Math.cos(crank) * 0.25], aB: [0.6, 1.2], fF: [13, 0], fB: [-13, 0] }); }
        else crank += dt * 3;
        return;
      }
      if (t < 5.2) { toast = t > 4.6 ? 1 + (t - 4.6) / 0.5 : 1; A.scriptPose = P({ hy: 4, lean: 0, head: 0.2, aF: [1.6, 1.0], aB: [1.4, 1.2], fF: [12, 0], fB: [-12, 0] }); return; }
      // up to the mouth, then he eats it, chewing between bites
      eat = Math.min(1, (t - 5.2) / 0.3);
      const chew = t > 5.5 ? Math.abs(Math.sin(t * 14)) * 0.5 : 0;
      A.scriptPose = P({ hy: 3, lean: -0.05, head: 0.08, aF: [1.2, 2.6], aB: [0.3, 0.2], fF: [12, 0], fB: [-12, 0], jaw: chew });
    };
  };

  // ---------- ABRAHAM LINCOLN: House Divided ----------
  // One stroke of a rail-splitter's maul, straight down the middle. Neither half can stand.
  S.lincoln = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, L = 40 * k;
    let maul = false, halves = null, cutX = V.x, hh = 120, T = 0;
    // where the maul's head is: raised behind him, swung onto the crown, then straight down the middle into the floor
    const head = (t, h) => {
      const up = [h[0] - A.face * 0.4 * L, h[1] - 0.92 * L];
      const top = [cutX, F - hh - 3], floor = [cutX, F - 3];
      if (t < 1.3) return up;
      if (t < 1.5) {
        const u = ease((t - 1.3) / 0.2), a0 = Math.atan2(up[1] - h[1], up[0] - h[0]), a1 = Math.atan2(top[1] - h[1], top[0] - h[0]);
        let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
        const a = a0 + da * u, len = lerp(L, Math.hypot(top[0] - h[0], top[1] - h[1]), u);
        return [h[0] + Math.cos(a) * len, h[1] + Math.sin(a) * len];
      }
      if (t < 1.7) { const u = ease((t - 1.5) / 0.2); return [cutX, lerp(top[1], floor[1], u)]; }
      if (t < 2.5) return floor;
      return [h[0] - A.face * 0.75 * L, h[1] - 0.6 * L];   // back on his shoulder
    };
    prop({ layer: 'front', draw(g) {
      if (!maul) return;
      const h = J(A, 'handFx'), H = head(T, h), a = Math.atan2(H[1] - h[1], H[0] - h[0]), len = Math.hypot(H[0] - h[0], H[1] - h[1]);
      g.save(); g.translate(h[0], h[1]); g.rotate(a);
      R.line(g, -9, 0, len, 0, '#6a4422', 2.6); R.line(g, -9, -0.8, len, -0.8, '#9a6a3a', 0.8);
      // the wedge: square poll behind the handle, the edge in front, facing the way the swing travels
      const sd = A.face;
      g.fillStyle = '#4a4e56'; g.beginPath(); g.moveTo(len - 4, -sd * 5); g.lineTo(len + 4, -sd * 5); g.lineTo(len + 3, sd * 7); g.lineTo(len, sd * 11); g.lineTo(len - 3, sd * 7); g.closePath(); g.fill();
      g.fillStyle = '#9aa0a8'; g.beginPath(); g.moveTo(len - 1, sd * 9); g.lineTo(len, sd * 11); g.lineTo(len + 1, sd * 9); g.fill();
      g.fillStyle = '#7a8088'; g.fillRect(len - 4, -sd * 5, 8, sd * 1.6);
      g.restore();
    } });
    s.at(0.5, () => { maul = true; api.sfx('whoosh'); api.bubble('A HOUSE DIVIDED AGAINST ITSELF...', A.x, F - 175, { size: 10, life: 1.05, fill: 'white' }); });
    s.at(1.3, () => api.sfx('whoosh'));
    s.at(1.5, () => {
      api.sfx('big'); api.sfx('crunch'); api.sfx('splat'); api.shake(12); api.flash();
      const f = still(V), pose = R.resolve(V.d, PS.dizzy(V.t));
      V.hidden = true;
      halves = prop({ layer: 'back', u: 0, cut: 0, draw(g, p) {
        for (const sd of [-1, 1]) {
          g.save();
          g.translate(cutX + sd * p.u * 12, F); g.rotate(sd * p.u * 1.1); g.translate(-cutX, -F);
          g.beginPath(); g.rect(sd < 0 ? cutX - 140 : cutX, -400, 140, 800); g.clip();
          drawStill(g, f, pose);
          // the cut, opening from the crown down as the blade passes
          const cy = F - hh * 1.05, ch = hh * 1.05 * p.cut;
          g.fillStyle = '#8a0010'; g.fillRect(cutX - 1.6, cy, 3.2, ch);
          if (p.cut > 0.3) { g.fillStyle = '#e0a0a8'; g.fillRect(cutX - 0.6, F - hh * 0.98, 1.2, hh * 0.18); }
          g.fillStyle = '#e8e0d0'; for (let i = 0; i < 6; i++) if (F - hh * (0.5 + i * 0.06) < cy + ch) g.fillRect(cutX - 0.8, F - hh * (0.5 + i * 0.06), 1.6, 1.2);
          g.restore();
        }
      } });
      FX.spurt(cutX, F - hh, 0, 1.6);
    });
    s.at(1.7, () => {
      api.sfx('thud'); api.shake(8);
      for (let i = 0; i < 4; i++) FX.spurt(cutX, F - hh * (0.3 + i * 0.2), (i % 2 ? 1 : -1), 1.4);
      FX.burst(cutX, F - hh * 0.5, 10, ['guts', 'chunk', 'brain', 'bone', 'kidney'], 1.2); FX.drops(4);
    });
    s.at(2.3, () => api.bubble('...CANNOT STAND.', A.x, F - 175, { size: 12, life: 1.9, fill: 'gold' }));
    s.at(2.8, () => { api.sfx('thud'); FX.blood(cutX, F - 6, 30, 0, 1); api.shake(4); });
    // he lets the maul drop out of sight before the fatality ends, so it never hangs in the air after
    s.at(4.2, () => { maul = false; api.sfx('thud'); });
    s.at(4.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      T = t;
      if (t < 0.5) { hh = api.hurtH(V); cutX = V.x; V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 60 * k, dt, api, 120); return; }
      if (t < 1.3) A.scriptPose = P({ hy: 4, lean: -0.2, head: -0.2, aF: [2.95, 0.35], aB: [2.85, 0.45], fF: [14, 0], fB: [-15, 0] });
      else if (t < 1.5) A.scriptPose = P({ hy: 6, lean: 0.25, head: 0.1, aF: [2.0, 0.2], aB: [1.9, 0.3], fF: [16, 0], fB: [-16, 0] });
      else if (t < 2.5) A.scriptPose = P({ hy: 16, lean: 0.62, head: 0.35, aF: [1.25, 0.05], aB: [1.15, 0.15], fF: [18, 0], fB: [-16, 0] });
      else A.scriptPose = PS.stance(A.t);
      if (t < 1.5) V.scriptPose = PS.dizzy(V.t);
      if (halves) {
        halves.cut = Math.min(1, (t - 1.5) / 0.2);
        const u = ease((t - 1.72) / 1.0); halves.u = Math.max(0, u);
        if (u > 0 && u < 1 && Math.random() < 0.6) FX.blood(cutX + rnd(-10, 10), F - rnd(10, 90), 2, rnd(-1, 1), 0.6);
      }
    };
  };

  // ---------- JOHN ADAMS: Midnight Judges ----------
  // The stage goes dark, the clock strikes twelve, and the judges he appointed on his last night in
  // office file in and gavel the loser flat.
  S.adams = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let night = 0, clock = 0, sq = 1, flatV = null, hh = 120;
    const judges = [-1, 1, -1, 1].map((sd, i) => ({ sd, off: i < 2 ? 28 : 54, x: 0, hit: 0, t0: 2.2 + i * 0.28, in: 0 }));
    // the night falls over the stage behind everyone, a moonlit clock at the top
    prop({ layer: 'back', draw(g) {
      if (night <= 0) return;
      g.fillStyle = `rgba(6,8,24,${0.72 * night})`; g.fillRect(api.cam - 40, -300, api.W + 80, F + 360);
      const cx = api.cam + api.W / 2, cy = 44, r = 18;
      g.globalAlpha = night; R.ball(g, cx, cy, r + 3, '#8a6a2a'); R.ball(g, cx, cy, r, '#f0e8cc');
      g.fillStyle = '#2a1a0a'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.fillRect(cx + Math.cos(a) * (r - 3) - 0.8, cy + Math.sin(a) * (r - 3) - 0.8, 1.6, 1.6); }
      const hA = -PI / 2 - (1 - clock) * 0.9, mA = -PI / 2 - (1 - clock) * PI * 1.6;
      R.line(g, cx, cy, cx + Math.cos(hA) * 9, cy + Math.sin(hA) * 9, '#1a1008', 2); R.line(g, cx, cy, cx + Math.cos(mA) * 14, cy + Math.sin(mA) * 14, '#1a1008', 1.3);
      g.globalAlpha = 1;
    } });
    // the judges: built like fighters so they're real people, in black robes with white bands, gavels in hand
    const jdefs = judges.map((j, i) => judgeDef(i));
    prop({ layer: 'front', draw(g) {
      judges.forEach((j, i) => {
        if (j.in <= 0) return;
        const def = jdefs[i], face = Math.sign(V.x - j.x) || 1, h = j.hit;
        const pose = R.resolve(def.dk, P({ hy: 2 + h * 6, lean: -0.1 + h * 0.45, head: -0.1 + h * 0.25, aF: [lerp(2.95, 1.05, h), lerp(0.5, 0.15, h)], aB: [0.45, 0.35], fF: [7, 0], fB: [-7, 0] }));
        const f = { def, d: def.dk, x: j.x, y: F, face, t: s.t, st: { gavel: 1 } };
        g.globalAlpha = Math.min(1, j.in);
        R.digi(g, f.x, f.y, gg => R.draw(gg, f, pose, {}), { box: [50, 20, 280, 310] });
        g.globalAlpha = 1;
      });
    } });
    s.at(0.5, () => { api.bubble('MIDNIGHT APPOINTMENTS.', A.x, F - 170, { size: 11, fill: 'white' }); api.sfx('whoosh'); });
    for (const at of [1.0, 1.35, 1.7]) s.at(at, () => api.sfx('gong'));
    s.at(2.1, () => {
      hh = api.hurtH(V);
      const f = still(V), pose = R.resolve(V.d, PS.dizzy(V.t)); V.hidden = true;
      flatV = prop({ layer: 'back', draw(g) { g.save(); g.translate(V.x, F); g.scale(1 + (1 - sq) * 0.7, sq); g.translate(-V.x, -F); drawStill(g, f, pose); g.restore(); if (sq < 0.95) { g.fillStyle = 'rgba(130,0,12,0.9)'; g.beginPath(); g.ellipse(V.x, F - 2, 26 * (1.4 - sq), 4, 0, 0, PI * 2); g.fill(); } } });
    });
    judges.forEach(j => s.at(j.t0 + 0.12, () => { api.sfx('clang'); api.sfx('crunch'); api.shake(7); sq = Math.max(0.12, sq - 0.22); FX.blood(V.x + rnd(-10, 10), F - hh * sq, 12, rnd(-1, 1), 1); if (sq < 0.5) FX.burst(V.x, F - 8, 3, ['chunk', 'bone', 'guts'], 0.8); }));
    s.at(3.6, () => { api.sfx('splat'); api.shake(10); sq = 0.06; FX.burst(V.x, F - 6, 8, ['guts', 'chunk', 'brain', 'bone'], 1); FX.drops(3); });
    s.at(3.9, () => api.bubble('CONFIRMED.', V.x, F - 150, { size: 12, life: 1.4, fill: 'white' }));
    s.at(4.6, () => api.bubble('GOOD NIGHT.', A.x, F - 170, { size: 12, life: 1.6, fill: 'gold' }));
    s.at(6.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 104 * k, dt, api, 130); return; }
      V.scriptPose = PS.dizzy(V.t);
      night = Math.min(1, (t - 0.5) / 0.4) * (t > 5.2 ? Math.max(0, 1 - (t - 5.2) / 0.6) : 1);
      clock = Math.min(1, (t - 0.6) / 1.0);
      A.scriptPose = t > 1.0 && t < 4.4 ? P({ hy: 2, lean: -0.05, head: -0.1, aF: [1.0, 2.5], aB: [1.0, 2.5], fF: [8, 0], fB: [-8, 0] }) : PS.stance(A.t);
      for (const j of judges) {
        // they file in from the far side and the near side of the loser
        const home = V.x + j.sd * j.off, start = V.x + j.sd * 220;
        const u = ease(Math.min(1, Math.max(0, (t - 1.2 - j.off * 0.005) / 0.8)));
        j.x = lerp(start, home, u); j.in = t < 5.0 ? u * 1.4 : Math.max(0, 1 - (t - 5.0) / 0.5);
        j.hit = t < j.t0 - 0.2 ? 0 : t < j.t0 + 0.12 ? ease((t - (j.t0 - 0.2)) / 0.32) : t < 3.45 ? Math.max(0.2, 1 - (t - j.t0 - 0.12) * 2.5) : t < 3.6 ? ease((t - 3.45) / 0.15) : Math.max(0, 1 - (t - 3.6) * 2);
      }
    };
  };

  // ---------- WILLIAM HENRY HARRISON: Keep the Ball Rolling ----------
  // A giant Whig campaign ball from the 1840 race, painted TIPPECANOE AND TYLER TOO, drops in. He puts his
  // shoulder to it and rolls it right over the loser, who goes round and round on it until it rolls away.
  S.harrison = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, sd = A.face, BR = 46;
    let bx = 0, by = -200, vy = 0, rot = 0, rolling = false, speed = 0, flat = null, landed = false;
    // the loser, rolled flat into the floor: a squashed figure in a spreading pool
    prop({ layer: 'back', draw(g) {
      if (!flat) return;
      const u = Math.min(1, flat.t * 3);
      g.fillStyle = 'rgba(120,0,10,0.92)'; g.beginPath(); g.ellipse(flat.x, F, 30 + u * 22, 4 + u * 3, 0, 0, PI * 2); g.fill();
      g.save(); g.translate(flat.x - flat.sd * 60, F - 2); g.scale(0.9, 0.2); g.rotate(PI / 2 * flat.sd); drawStill(g, flat.f, flat.pose); g.restore();
      g.fillStyle = 'rgba(150,0,14,0.6)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(flat.x + (i - 2.5) * 13, F - 1, 4, 1.6, 0, 0, PI * 2); g.fill(); }
    } });
    prop({ layer: 'front', draw(g) {
      if (by < -150) return;
      g.save(); g.translate(bx, by);
      const gr = g.createRadialGradient(-BR * 0.35, -BR * 0.4, 4, 0, 0, BR); gr.addColorStop(0, '#f4ead0'); gr.addColorStop(0.7, '#d8c49a'); gr.addColorStop(1, '#9a8458'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, BR, 0, PI * 2); g.fill();
      g.save(); g.beginPath(); g.arc(0, 0, BR, 0, PI * 2); g.clip(); g.rotate(rot);
      // painted bands, stars and the slogan, turning as it rolls
      for (const [y, c] of [[-20, '#b81c28'], [-14, '#f0ece4'], [14, '#f0ece4'], [20, '#1e2a6a']]) { g.fillStyle = c; g.fillRect(-BR, y - 3, BR * 2, 6); }
      g.fillStyle = '#1e2a6a'; for (let i = 0; i < 6; i++) { const a = i * PI / 3; const x = Math.cos(a) * 34, y2 = Math.sin(a) * 34; g.beginPath(); for (let k2 = 0; k2 < 10; k2++) { const b = -PI / 2 + k2 * PI / 5, r = k2 % 2 ? 1.6 : 4; g.lineTo(x + Math.cos(b) * r, y2 + Math.sin(b) * r); } g.closePath(); g.fill(); }
      g.fillStyle = '#5a1a14'; g.font = '9px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('TIPPECANOE', 0, -2); g.font = '7px Anton, Impact, sans-serif'; g.fillText('AND TYLER TOO', 0, 8); g.textAlign = 'left';
      g.strokeStyle = 'rgba(90,60,30,0.35)'; g.lineWidth = 0.8; for (const r of [-0.6, 0.6]) { g.beginPath(); g.ellipse(0, 0, BR * Math.abs(r), BR, 0, 0, PI * 2); g.stroke(); }
      g.restore();
      g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(-BR * 0.4, -BR * 0.45, BR * 0.25, BR * 0.14, -0.5, 0, PI * 2); g.fill();
      g.restore();
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(bx, F + 2, BR * 0.8, 4, 0, 0, PI * 2); g.fill();
    } });
    s.at(0.4, () => { bx = A.x + sd * 44 * k + sd * BR; by = -120; vy = 200; api.sfx('whoosh'); });
    s.at(1.0, () => api.bubble('KEEP THE BALL ROLLING!', A.x, F - 175, { size: 11, fill: 'white' }));
    s.at(1.5, () => { rolling = true; api.sfx('big'); });
    s.at(4.2, () => api.bubble('TIPPECANOE AND TYLER TOO!', A.x, F - 175, { size: 11, life: 1.8, fill: 'gold' }));
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.4) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - sd * 190 * k, dt, api, 140); return; }
      if (!landed && by > -150) { vy += 1600 * dt; by += vy * dt; if (by >= F - BR) { by = F - BR; landed = true; api.sfx('thud'); api.shake(9); FX.dust(bx, F, 22); } }
      if (!flat) V.scriptPose = PS.dizzy(V.t); else flat.t += dt;
      // he leans into it and shoves, then lets it go
      if (t > 1.1 && t < 2.3) { A.scriptPose = P({ hy: 12, lean: 0.6, head: 0.25, aF: [1.5, 0.1], aB: [1.4, 0.15], fF: [16, 0], fB: [-18, 0] }); A.x = bx - sd * (BR + 16 * k); }
      else A.scriptPose = PS.stance(A.t);
      if (rolling) {
        speed = Math.min(300, speed + dt * 420); bx += sd * speed * dt; rot += sd * speed / BR * dt;
        // it rolls right over them and leaves them flat on the floor
        if (!flat && (bx - V.x) * sd >= -BR * 0.2) {
          flat = { x: V.x, sd, t: 0, f: Object.assign(still(V), { x: 0, y: 0 }), pose: R.resolve(V.d, PS.stance(0)) };
          V.hidden = true; api.sfx('crunch'); api.sfx('splat'); api.shake(12); FX.burst(V.x, F - 10, 6, ['chunk', 'guts', 'bone'], 0.7); FX.blood(V.x, F - 6, 30, sd, 1.2);
        }
        if (flat && flat.t < 0.6 && Math.random() < 0.4) FX.blood(bx - sd * BR * 0.6, F - 4, 3, -sd, 0.5);
      }
    };
  };

  // ---------- DWIGHT D. EISENHOWER: Interstate ----------
  // A steamroller paves the loser into the road, a fresh yellow line is painted down the middle,
  // and a green exit sign goes up with their name on it.
  S.ike = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let rx = 0, roller = null, flat = null, road = null, paint = 0, sign = 0;
    const far = A.face;   // the roller comes from beyond the loser
    s.at(0.6, () => { api.bubble('PAVE IT.', A.x, F - 170, { size: 12, fill: 'white' }); });
    s.at(0.9, () => {
      rx = V.x + far * 300;
      roller = prop({ layer: 'front', draw(g) {
        const x = rx, dir = far, R0 = 24;
        g.save(); g.translate(x, F); g.scale(dir, 1);
        // body and cab behind the drum
        g.fillStyle = '#e8b020'; g.fillRect(6, -40, 52, 26); g.fillStyle = '#c8901a'; g.fillRect(6, -18, 52, 4);
        g.fillStyle = '#2a2a2e'; g.fillRect(22, -66, 30, 4); g.fillStyle = '#e8b020'; g.fillRect(24, -62, 3, 22); g.fillRect(48, -62, 3, 22);
        g.fillStyle = '#3a3a3e'; g.fillRect(14, -54, 4, 14); g.fillStyle = 'rgba(40,40,40,0.6)'; g.beginPath(); g.arc(16, -58, 3, 0, PI * 2); g.fill();
        R.ball(g, 46, -12, 12, '#1a1a1e'); R.ball(g, 46, -12, 5, '#8a8a8e');
        // the drum
        const gr = g.createLinearGradient(0, -R0 * 2, 0, 0); gr.addColorStop(0, '#9a9ea6'); gr.addColorStop(0.5, '#d8dce4'); gr.addColorStop(1, '#5a5e66'); g.fillStyle = gr;
        g.beginPath(); g.arc(-8, -R0, R0, 0, PI * 2); g.fill(); g.fillStyle = '#e8b020'; g.fillRect(-12, -R0 - 4, 22, 8);
        g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 1; const sp = rx * 0.25; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-8 - R0, -R0 + Math.sin(sp + i * 2) * R0 * 0.9); g.lineTo(-8 + R0, -R0 + Math.sin(sp + i * 2) * R0 * 0.9); g.stroke(); }
        g.restore();
      } });
    });
    s.at(1.62, () => {
      const f = still(V), pose = R.resolve(V.d, PS.dizzy(V.t)); V.hidden = true; api.sfx('crunch'); api.sfx('splat'); api.shake(14); api.flash();
      FX.burst(V.x, F - 10, 10, ['guts', 'chunk', 'bone', 'brain'], 1.1); FX.drops(4);
      for (let i = 0; i < 6; i++) FX.spurt(V.x + rnd(-20, 20), F - 4, rnd(-1, 1), 1.2);
      flat = prop({ layer: 'back', draw(g) { g.save(); g.translate(V.x, F); g.scale(1.7, 0.08); g.translate(-V.x, -F); drawStill(g, f, pose); g.restore(); g.fillStyle = 'rgba(130,0,12,0.85)'; g.beginPath(); g.ellipse(V.x, F - 1, 46, 4, 0, 0, PI * 2); g.fill(); } });
    });
    for (const at of [1.0, 1.25, 1.5, 2.2, 2.5]) s.at(at, () => { api.sfx('thud'); api.shake(3); });
    s.at(2.9, () => {
      api.sfx('splat');
      road = prop({ layer: 'back', draw(g) {
        const x0 = V.x - 70, x1 = V.x + 70;
        g.fillStyle = '#222226'; g.fillRect(x0, F - 6, x1 - x0, 12); g.fillStyle = '#3a3a40'; g.fillRect(x0, F - 6, x1 - x0, 1.6);
        g.fillStyle = 'rgba(130,0,12,0.5)'; g.fillRect(V.x - 40, F - 6, 6, 1.4); g.fillRect(V.x + 22, F - 6, 4, 1.4);
        // the yellow line, painted from one end to the other
        g.fillStyle = '#e8c030'; const end = lerp(x0, x1, paint); for (let x = x0 + 4; x < end; x += 18) g.fillRect(x, F - 1, Math.min(10, end - x), 2);
        if (sign > 0) {
          const sy = F - 6 - 70 * ease(Math.min(1, sign)), sx = V.x + 50;
          g.fillStyle = '#6a6e74'; g.fillRect(sx - 1.6, sy + 20, 3.2, F - 6 - sy - 20);
          g.fillStyle = '#f0f0f0'; g.fillRect(sx - 31, sy - 1, 62, 24); g.fillStyle = '#0a6a3a'; g.fillRect(sx - 30, sy, 60, 22);
          g.fillStyle = '#f0f0f0'; g.fillRect(sx + 6, sy - 9, 24, 9); g.fillStyle = '#0a6a3a'; g.fillRect(sx + 7, sy - 8, 22, 7);
          g.fillStyle = '#f0f0f0'; g.font = '6px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('EXIT 56', sx + 18, sy - 2.4);
          g.font = '8px Anton, Impact, sans-serif'; g.fillText(V.def.short + ' AVE', sx, sy + 14); g.textAlign = 'left';
        }
      } });
    });
    s.at(3.9, () => api.sfx('ding'));
    s.at(4.6, () => api.bubble('SMOOTH RIDE.', A.x, F - 170, { size: 12, life: 1.6, fill: 'gold' }));
    s.at(6.0, () => { s.done = true; if (roller) roller.dead = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 120 * k, dt, api, 110); return; }
      if (!V.hidden) V.scriptPose = PS.dizzy(V.t);
      A.scriptPose = t > 0.55 && t < 1.2 ? P({ hy: 0, lean: -0.05, head: -0.05, aF: [2.5, 1.9], aB: [0.3, 0.2], fF: [6, 0], fB: [-6, 0] }) : PS.stance(A.t);
      // in over the loser, stopping short of Ike, then back out the way it came
      if (roller) rx = t < 1.9 ? lerp(V.x + far * 300, V.x - far * 46, ease((t - 0.9) / 1.0)) : lerp(V.x - far * 46, V.x + far * 340, Math.min(1, (t - 2.0) / 1.0) ** 2);
      if (Math.random() < 0.3 && roller && t < 3) FX.puff(rx - far * 16, F - 60, 'rgba(60,60,60,0.5)', 1, 2);
      if (flat && t > 2.9) flat.dead = true;
      paint = Math.min(1, Math.max(0, (t - 3.0) / 0.7));
      sign = Math.max(0, (t - 3.8) / 0.35);
    };
  };

  // ---------- GEORGE H. W. BUSH: No New Chutes ----------
  // Read my lips. He grabs the loser and they rocket out of sight. Only one parachute opens.
  S.bush = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let chute = 0, hh = 120, vy = 0, splat = null, plane = -1, landed = false;
    // the jump plane crosses high overhead
    prop({ layer: 'back', draw(g) {
      if (plane < 0 || plane > 1) return;
      const x = api.cam - 40 + plane * (api.W + 80), y = 34;
      g.fillStyle = '#3a4048'; g.fillRect(x - 22, y - 3, 44, 7); g.beginPath(); g.moveTo(x + 22, y - 3); g.lineTo(x + 30, y + 1); g.lineTo(x + 22, y + 4); g.fill();
      g.fillRect(x - 6, y - 1, 12, 2); g.fillRect(x - 4, y - 12, 8, 26); g.beginPath(); g.moveTo(x - 22, y - 3); g.lineTo(x - 26, y - 11); g.lineTo(x - 18, y - 3); g.fill();
    } });
    // the parachute: a round canopy of red and white gores with a blue crown, scalloped hem, lines to the risers
    prop({ layer: 'back', draw(g) {
      if (chute <= 0) return;
      const sc = A.ro.scale || 1, H0 = api.hurtH(A) * sc, x = A.x, w = 74 * sc, hgt = 44 * sc, yb = A.y - H0 - 16 * sc, shY = A.y - H0 * 0.74;
      if (landed) {
        // collapsed on the ground behind him
        const u = chute, cx = x - A.face * 50, ww = 84 * (1.2 - u * 0.2);
        g.fillStyle = '#b81c28'; g.beginPath(); g.moveTo(cx - ww, F); g.quadraticCurveTo(cx - ww * 0.4, F - 18 * u - 4, cx, F - 8 * u - 2); g.quadraticCurveTo(cx + ww * 0.5, F - 20 * u - 4, cx + ww, F); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.moveTo(cx - ww * 0.3, F); g.quadraticCurveTo(cx - ww * 0.1, F - 14 * u - 3, cx + ww * 0.2, F); g.fill();
        g.strokeStyle = 'rgba(60,60,60,0.6)'; g.lineWidth = 0.5; for (const d0 of [-0.6, 0, 0.6]) { g.beginPath(); g.moveTo(cx + d0 * ww, F - 2); g.lineTo(x, F - 70); g.stroke(); }
        return;
      }
      // suspension lines first, from the hem to the shoulders
      g.strokeStyle = 'rgba(30,30,30,0.85)'; g.lineWidth = 0.9;
      for (let i = 0; i <= 8; i++) { const hx = x - w + i * w / 4; g.beginPath(); g.moveTo(hx, yb); g.lineTo(x + (i < 4 ? -5 : i > 4 ? 5 : 0) * sc, shY); g.stroke(); }
      // the dome, in gores
      g.save(); g.beginPath(); g.moveTo(x - w, yb); g.bezierCurveTo(x - w, yb - hgt * 1.3, x + w, yb - hgt * 1.3, x + w, yb);
      for (let i = 8; i > 0; i--) { const x1 = x - w + (i - 1) * w / 4, xm = x - w + (i - 0.5) * w / 4; g.quadraticCurveTo(xm, yb - 4 * sc, x1, yb); }
      g.closePath(); g.clip();
      for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e8202c'; g.beginPath(); g.moveTo(x, yb - hgt * 1.05); g.lineTo(x - w * 1.2 + i * w * 0.3, yb + 2); g.lineTo(x - w * 1.2 + (i + 1) * w * 0.3, yb + 2); g.closePath(); g.fill(); }
      g.fillStyle = '#1e3a8a'; g.beginPath(); g.ellipse(x, yb - hgt * 0.98, w * 0.42, hgt * 0.3, 0, 0, PI * 2); g.fill();
      for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5 - PI / 2; g.fillStyle = '#f2eee6'; g.fillRect(x + Math.cos(a) * w * 0.24 - 1, yb - hgt * 0.98 + Math.sin(a) * hgt * 0.15 - 1, 2, 2); }
      const sh2 = g.createLinearGradient(x - w, 0, x + w, 0); sh2.addColorStop(0, 'rgba(255,255,255,0.18)'); sh2.addColorStop(0.5, 'rgba(0,0,0,0)'); sh2.addColorStop(1, 'rgba(0,0,0,0.35)'); g.fillStyle = sh2; g.fillRect(x - w, yb - hgt * 1.5, w * 2, hgt * 1.6);
      g.restore();
      // a dark hem line so the canopy pops against any sky
      g.strokeStyle = '#5a0a10'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - w, yb); g.bezierCurveTo(x - w, yb - hgt * 1.3, x + w, yb - hgt * 1.3, x + w, yb); g.stroke();
      g.fillStyle = 'rgba(0,0,0,0.3)'; for (let i = 0; i < 8; i++) { const xm = x - w + (i + 0.5) * w / 4; g.beginPath(); g.ellipse(xm, yb - 1.5 * sc, w / 8, 2 * sc, 0, 0, PI); g.fill(); }
    } });
    s.at(0.5, () => { A.st2.young = 1; api.bubble('READ MY LIPS...', A.x, F - 175, { size: 11, fill: 'white' }); });
    s.at(0.9, () => { api.sfx('whoosh'); api.sfx('big'); api.shake(6); FX.dust(A.x, F, 20); hh = api.hurtH(V); A.ro.noShadow = true; V.ro.noShadow = true; });
    s.at(1.6, () => { plane = 0; api.sfx('horn'); });
    s.at(2.6, () => { V.y = -260; vy = 200; api.sfx('whoosh'); });
    // then Bush, full size, drifting down out of the sky right on top of what's left
    s.at(3.3, () => { A.y = 20; A.x = V.x - A.face * 22 * k; chute = 1; api.sfx('whoosh'); });
    s.at(6.6, () => { A.st2.young = 0; s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 34 * k, dt, api, 110); return; }
      if (plane >= 0 && plane <= 1) plane += dt / 1.4;
      if (t < 0.9) { V.scriptPose = PS.dizzy(V.t); A.scriptPose = P({ hy: 8, lean: 0.25, head: 0.1, aF: [1.6, 0.4], aB: [1.5, 0.5], fF: [10, 0], fB: [-10, 0] }); return; }
      if (t < 2.6) {
        // straight up and out of sight together
        const u = t - 0.9, y = F - u * u * 900;
        A.y = Math.max(-400, y); V.y = Math.max(-400, y - 10); V.x = A.x + A.face * 26 * k;
        A.scriptPose = P({ hy: 2, lean: 0.1, head: -0.3, aF: [1.6, 0.3], aB: [1.5, 0.4], fF: [4, -6], fB: [-4, -4] }); V.scriptPose = PS.dizzy(V.t);
        return;
      }
      // the loser comes down first, flailing, no canopy
      if (!splat) {
        vy += 1300 * dt; V.y = Math.min(F, V.y + vy * dt); V.scriptPose = P({ hy: 0, lean: -0.3, head: -0.4, aF: [2.8 + Math.sin(t * 30) * 0.4, 0.3], aB: [2.6 - Math.sin(t * 30) * 0.4, 0.3], fF: [8, -10 + Math.sin(t * 24) * 6], fB: [-8, -6 - Math.sin(t * 24) * 6] });
        if (V.y >= F) {
          V.hidden = true; api.sfx('splat'); api.sfx('crunch'); api.sfx('big'); api.shake(16); api.flash();
          FX.burst(V.x, F - 10, 16, ['guts', 'chunk', 'brain', 'bone', 'kidney', 'heart'], 1.6); FX.drops(6); for (let i = 0; i < 8; i++) FX.spurt(V.x, F - 4, rnd(-1.2, 1.2), 1.6); FX.blood(V.x, F - 2, 50, 0, 1.6);
          splat = prop({ layer: 'back', draw(g) { g.fillStyle = 'rgba(130,0,12,0.9)'; g.beginPath(); g.ellipse(V.x, F, 40, 5, 0, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(V.x - 20, F - 1, 12, 3, 0.2, 0, PI * 2); g.fill(); } });
          api.bubble("HE DIDN'T PACK A CHUTE.", A.x, 60, { size: 10, life: 1.5, fill: 'white' });
        }
      }
      // and Bush floats down under the canopy, waving
      if (t >= 3.3 && !landed) {
        A.y = Math.min(F, A.y + Math.max(55, 150 * (F - A.y) / 200) * dt);   // drifting, slowing as he comes in
        A.scriptPose = P({ hy: 0, lean: 0, head: -0.1, aF: [2.9, 0.2], aB: [2.4 + Math.sin(t * 6) * 0.3, 0.3], fF: [4, -2], fB: [-4, -2] });
        if (A.y >= F) { landed = true; A.ro.noShadow = false; api.sfx('thud'); api.sfx('squish'); api.shake(5); FX.dust(A.x, F, 12); FX.blood(A.x, F - 2, 14, 0, 0.8); }
      }
      if (landed) {
        A.y = F; const lt = t;
        A.scriptPose = P({ hy: 0, lean: 0, head: 0.08, aF: [1.35, 2.6], aB: [0.25, 0.8], fF: [6, 0], fB: [-6, -7], jaw: 0.1 });
        if (!s.said) { s.said = 1; api.bubble('NO NEW CHUTES.', A.x, F - 175, { size: 13, life: 1.8, fill: 'gold' }); }
        chute = Math.max(0.15, chute - dt * 1.2);
      }
    };
  };

  // ---------- JAMES MADISON: Checks and Balances ----------
  // A giant scale comes down. The loser stands in one pan; Madison drops the Constitution in the other.
  S.madison = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, sd = A.face;
    let drop = -260, tilt = 0, doc = 0, docX = 0, docY = 0, vy = 0, flown = false, landed = false, sc0 = null;
    const PA = () => V.x0, PB = () => V.x0 - sd * 64, PV = () => V.x0 - sd * 32;
    prop({ layer: 'back', draw(g) {
      if (drop <= -259) return;
      const px = PV(), py = F - 124 + drop, L = 32, ax = px + sd * L * Math.cos(tilt), ay = py + L * Math.sin(tilt) * sd * -1, bx = px - sd * L * Math.cos(tilt), by = py - L * Math.sin(tilt) * sd * -1;
      // the post and the base
      g.fillStyle = '#b8902c'; g.fillRect(px - 3, py, 6, F - py); g.fillStyle = '#e8c860'; g.fillRect(px - 1, py, 2, F - py); g.fillStyle = '#b8902c'; g.fillRect(px - 16, F - 6, 32, 6); R.ball(g, px, py - 6, 5, '#e8c860');
      R.line(g, ax, ay, bx, by, '#c8a040', 4); R.line(g, ax, ay - 1.4, bx, by - 1.4, '#f0d880', 1);
      // chains and pans; pan A carries the loser, pan B the Constitution
      for (const [x, y] of [[ax, ay], [bx, by]]) { const pyy = y + 98; R.line(g, x, y, x - 14, pyy, '#a8882c', 0.8); R.line(g, x, y, x + 14, pyy, '#a8882c', 0.8); g.fillStyle = '#c8a040'; g.beginPath(); g.ellipse(x, pyy, 20, 4, 0, 0, PI); g.fill(); g.fillStyle = '#f0d880'; g.fillRect(x - 20, pyy - 1, 40, 1.6); }
      s.panA = ay + 98; s.panB = by + 98; s.panBx = bx;
    } });
    // the Constitution, rolled up as tall as he is
    prop({ layer: 'front', draw(g) {
      if (!doc) return;
      g.save(); g.translate(docX, docY); g.rotate(PI / 2); g.fillStyle = '#ecdfba'; g.fillRect(-24, -8, 48, 16); g.fillStyle = '#c8b890'; g.fillRect(-24, -8, 4, 16); g.fillRect(20, -8, 4, 16); g.fillStyle = '#8a1a1a'; g.fillRect(-2, -8.6, 4, 17.2); g.restore();
    } });
    s.at(0.5, () => { V.x0 = V.x; api.sfx('whoosh'); api.bubble('CHECKS...', A.x + sd * 20, F - 150, { size: 12, fill: 'white' }); });
    s.at(1.15, () => { api.sfx('clang'); api.shake(5); });
    s.at(1.4, () => { doc = 1; api.sfx('whoosh'); });
    s.at(2.2, () => { api.sfx('thud'); api.sfx('clang'); api.shake(10); });
    s.at(2.3, () => { flown = true; vy = -1150; api.sfx('big'); V.ro.noShadow = true; });
    s.at(3.5, () => { V.y = -200; vy = 300; });
    s.at(4.4, () => api.bubble('...AND BALANCES.', A.x, F - 150, { size: 12, life: 1.6, fill: 'gold' }));
    s.at(6.0, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - sd * 175, dt, api, 260); return; }
      drop = Math.min(0, -260 + ease(Math.min(1, (t - 0.5) / 0.65)) * 260);
      // the loser rides in pan A once it's down
      if (!flown) { V.scriptPose = PS.dizzy(V.t); if (t > 1.15) { V.y = Math.min(F, (s.panA || F) - 2); V.ro.noShadow = true; } }
      // Madison lifts the scroll and drops it in pan B
      // Madison, well back from the scale, heaves the scroll up and over in an arc into pan B
      if (t >= 1.4 && t < 2.2) { const h = J(A, 'handFx'), u = Math.max(0, (t - 1.75) / 0.45), tx = s.panBx || PB(), ty = (s.panB || F) - 24;
        docX = lerp(h[0], tx, u); docY = lerp(h[1] - 26, ty, u) - Math.sin(u * PI) * 60;
        A.scriptPose = u <= 0 ? P({ hy: 2, lean: -0.15, head: -0.15, aF: [2.9, 0.3], aB: [2.8, 0.4], fF: [8, 0], fB: [-8, 0] }) : P({ hy: 4, lean: 0.25, head: 0, aF: [1.9, 0.2], aB: [1.8, 0.3], fF: [12, 0], fB: [-8, 0] }); }
      else if (t >= 2.2) { docX = s.panBx || PB(); docY = (s.panB || F) - 24; A.scriptPose = PS.stance(A.t); }
      tilt = t < 2.2 ? 0 : ease(Math.min(1, (t - 2.2) / 0.12)) * 0.55;   // pan B (the Constitution) drops, pan A (the loser) flies up
      if (flown && !landed) {
        vy += 1500 * dt; V.y += vy * dt; V.scriptPose = P({ hy: 0, lean: -0.3, head: -0.4, aF: [2.8 + Math.sin(t * 30) * 0.4, 0.3], aB: [2.6, 0.3], fF: [8, -10], fB: [-8, -6] });
        if (t > 3.5 && V.y >= F) {
          landed = true; V.y = F; V.hidden = true; api.sfx('splat'); api.sfx('crunch'); api.shake(14); api.flash();
          FX.burst(V.x, F - 10, 14, ['guts', 'chunk', 'brain', 'bone', 'kidney'], 1.4); FX.drops(5); FX.blood(V.x, F - 2, 40, 0, 1.4);
          prop({ layer: 'back', draw(g) { g.fillStyle = 'rgba(130,0,12,0.9)'; g.beginPath(); g.ellipse(V.x, F, 34, 5, 0, 0, PI * 2); g.fill(); } });
        }
      }
    };
  };

  // ---------- WOODROW WILSON: Fleeced ----------
  // The White House flock tramples the loser flat; then he shears them down to the bone and bags it
  // all up for the Red Cross.
  S.wilson = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, sd = A.face;
    let shears = 0, sack = 0, snip = 0;
    const flock = Array.from({ length: 6 }, (_, i) => ({ x: 0, y: F - 24 - (i % 2) * 5, d: i * 0.2, hit: false }));
    const sheep = (g, x, y, f, t) => {
      g.save(); g.translate(x, y); g.scale(f * 1.8, 1.8); const st = Math.sin(t * 26);
      g.fillStyle = '#2a2420'; for (const lx of [-8, -4, 4, 8]) g.fillRect(lx + st * (lx > 0 ? 1.4 : -1.4), 4, 2, 9);
      g.fillStyle = '#eeeae0'; for (const [cx, cy, r] of [[-8, -1, 6], [-2, -3, 7], [5, -1, 6], [-4, 3, 6], [3, 3, 6]]) { g.beginPath(); g.arc(cx, cy, r, 0, PI * 2); g.fill(); }
      g.fillStyle = '#2a2420'; g.beginPath(); g.ellipse(13, -2, 4.4, 3.4, 0.2, 0, PI * 2); g.fill(); g.restore();
    };
    prop({ layer: 'front', draw(g) {
      for (const sp of flock) if (sp.x) sheep(g, sp.x, sp.y, sd, s.t + sp.d);
      if (shears) {
        const h = J(A, 'handFx'), o = Math.abs(Math.sin(snip * 18)) * 0.5;
        g.save(); g.translate(h[0], h[1]); g.scale(sd, 1); g.rotate(0.9);
        for (const a of [-o, o]) { g.save(); g.rotate(a); g.fillStyle = '#c8ccd4'; g.beginPath(); g.moveTo(0, -1.4); g.lineTo(26, -0.6); g.lineTo(26, 0.6); g.lineTo(0, 1.4); g.fill(); g.restore(); }
        g.strokeStyle = '#2a2a2e'; g.lineWidth = 1.6; g.beginPath(); g.arc(-4, -3, 3, 0, PI * 2); g.stroke(); g.beginPath(); g.arc(-4, 3, 3, 0, PI * 2); g.stroke(); g.restore();
      }
      if (sack) {
        const h = J(A, 'handBx'); g.fillStyle = '#c8b48a'; g.beginPath(); g.moveTo(h[0] - 10, h[1] + 4); g.quadraticCurveTo(h[0] - 14, h[1] + 30, h[0], h[1] + 32); g.quadraticCurveTo(h[0] + 14, h[1] + 30, h[0] + 10, h[1] + 4); g.closePath(); g.fill();
        g.fillStyle = '#c8202a'; g.fillRect(h[0] - 2, h[1] + 12, 4, 12); g.fillRect(h[0] - 6, h[1] + 16, 12, 4); g.fillStyle = '#7a6a48'; g.fillRect(h[0] - 6, h[1] + 2, 12, 3);
      }
    } });
    s.at(0.5, () => { api.sfx('chirp'); });
    s.at(3.9, () => { V.ro.skeleton = true; api.sfx('crunch'); FX.burst(V.x, F - 10, 8, ['guts', 'chunk'], 0.8); });
    s.at(4.4, () => { shears = 0; sack = 1; api.sfx('ding'); });
    s.at(6.2, () => { sack = 0; s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - sd * 70 * k, dt, api, 110); return; }
      // the flock charges in from behind Wilson and straight over the loser
      for (const sp of flock) {
        const u = t - 0.7 - sp.d; sp.x = u < 0 ? 0 : A.x - sd * 140 + sd * u * 300;
        if (!sp.hit && u > 0 && (sp.x - V.x) * sd > -6) { sp.hit = true; api.sfx('thud'); api.shake(4); FX.blood(V.x, F - 20, 10, sd, 0.9); if (V.state !== 'down') { V.scriptPose = PS.down(V); V.snapPose = true; } }
      }
      if (t < 1.3) V.scriptPose = PS.dizzy(V.t);
      if (t < 1.0) { A.scriptPose = P({ hy: 0, lean: -0.05, head: -0.1, aF: [2.6, 0.3], aB: [0.3, 0.2], fF: [6, 0], fB: [-6, 0] }); return; }
      if (t < 2.4) { A.scriptPose = PS.stance(A.t); return; }
      if (t < 2.9) { walkTo(A, V.x - sd * 22 * k, dt, api, 120); return; }
      if (t < 4.4) {
        shears = 1; snip += dt;
        A.scriptPose = P({ hy: 16, lean: 0.7, head: 0.5, aF: [1.0 + Math.sin(t * 14) * 0.3, 0.4], aB: [0.9, 0.6], fF: [10, 0], fB: [-12, 0] });
        if (Math.random() < 0.5) FX.puff(V.x + rnd(-20, 20), F - rnd(4, 18), 'rgba(250,250,245,0.95)', 1, 4);
        if (Math.random() < 0.2) { api.sfx('slash'); FX.blood(V.x + rnd(-14, 14), F - 8, 4, rnd(-1, 1), 0.8); }
        return;
      }
      A.scriptPose = P({ hy: 0, lean: -0.05, head: -0.05, aF: [0.3, 0.2], aB: [2.2, 1.0], fF: [6, 0], fB: [-6, 0] });
    };
  };

  // ---------- HERBERT HOOVER: Hoover Dam ----------
  // A dam rises behind the loser. Hoover spins the wheel, the spillway opens, and the flood takes
  // everything but the shoes.
  S.hoover = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, sd = A.face;
    let rise = 0, wheel = 0, flood = 0, shoes = null, swept = false, sx = 0, dx = 0;
    const DW = 250, BW = 120, DH = 172;
    prop({ layer: 'back', draw(g) {
      if (rise <= 0) return;
      const x = dx, top = F - DH * rise, h = F - top;
      g.save(); g.beginPath(); g.rect(x - 400, -400, 800, F + 400); g.clip();
      // the canyon walls of Black Canyon on either side, banded rock
      for (const sd of [-1, 1]) {
        g.fillStyle = sd < 0 ? '#7a4a30' : '#6a3e28';
        g.beginPath(); g.moveTo(x + sd * BW / 2, F); g.lineTo(x + sd * DW / 2, top); g.lineTo(x + sd * (DW / 2 + 18), top - 40 * rise); g.lineTo(x + sd * (DW / 2 + 90), top - 60 * rise); g.lineTo(x + sd * (DW / 2 + 110), F); g.closePath(); g.fill();
        g.fillStyle = 'rgba(0,0,0,0.18)'; for (let k2 = 0; k2 < 7; k2++) { const yy = top - 40 * rise + k2 * (h + 40) / 7; g.fillRect(Math.min(x + sd * BW / 2, x + sd * (DW / 2 + 100)), yy, 120, 2); }
        g.fillStyle = sd < 0 ? 'rgba(255,200,150,0.12)' : 'rgba(0,0,0,0.15)'; g.beginPath(); g.moveTo(x + sd * BW / 2, F); g.lineTo(x + sd * DW / 2, top); g.lineTo(x + sd * (DW / 2 + 18), top - 40 * rise); g.lineTo(x + sd * (DW / 2 + 30), F); g.closePath(); g.fill();
      }
      // the arched concrete face: wide at the crest, narrowing into the canyon, curved lift lines
      const fg = g.createLinearGradient(x - DW / 2, 0, x + DW / 2, 0); fg.addColorStop(0, '#9a948a'); fg.addColorStop(0.45, '#e2dccf'); fg.addColorStop(1, '#8a857b');
      g.fillStyle = fg; g.beginPath(); g.moveTo(x - BW / 2, F); g.lineTo(x - DW / 2, top); g.quadraticCurveTo(x, top + 10, x + DW / 2, top); g.lineTo(x + BW / 2, F); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(80,74,64,0.28)'; g.lineWidth = 0.8;
      for (let k2 = 1; k2 < 10; k2++) { const u = k2 / 10, yy = top + h * u, hw = lerp(DW / 2, BW / 2, u); g.beginPath(); g.moveTo(x - hw, yy); g.quadraticCurveTo(x, yy + 10 - u * 4, x + hw, yy); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(x - 20, top + 6); g.quadraticCurveTo(x, top + 14, x + 26, top + 6); g.lineTo(x + 14, F); g.lineTo(x - 10, F); g.closePath(); g.fill();
      // the crest road with its parapet and the Art Deco towers
      g.fillStyle = '#c8c0b0'; g.beginPath(); g.moveTo(x - DW / 2 - 4, top - 3); g.quadraticCurveTo(x, top + 7, x + DW / 2 + 4, top - 3); g.lineTo(x + DW / 2 + 4, top + 1); g.quadraticCurveTo(x, top + 11, x - DW / 2 - 4, top + 1); g.closePath(); g.fill();
      for (const tx of [-70, -24, 24, 70]) { const ty = top + 3.5 + (1 - (tx / (DW / 2)) ** 2) * 4.5; g.fillStyle = '#d8d2c4'; g.fillRect(x + tx - 5, ty - 18, 10, 18); g.fillStyle = '#b8b0a0'; g.fillRect(x + tx - 6, ty - 20, 12, 3); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let f2 = -3; f2 <= 3; f2 += 2) g.fillRect(x + tx + f2, ty - 16, 0.8, 14); }
      // the U-shaped powerhouse at the foot
      for (const sd of [-1, 1]) { const px = x + sd * (BW / 2 - 6); g.fillStyle = '#d0c8b8'; g.fillRect(Math.min(px, px + sd * 46), F - 26, 46, 26); g.fillStyle = '#b8b0a0'; g.fillRect(Math.min(px, px + sd * 46), F - 28, 46, 3); g.fillStyle = 'rgba(40,40,50,0.6)'; for (let wv = 0; wv < 5; wv++) g.fillRect(Math.min(px, px + sd * 46) + 4 + wv * 8.4, F - 20, 4, 10); }
      g.fillStyle = '#c8c0b0'; g.fillRect(x - BW / 2 + 6, F - 12, BW - 12, 12);
      // the outlet openings the flood comes out of
      for (const gx of [-30, 0, 30]) { g.fillStyle = flood > 0 ? '#1a1a1e' : '#5a564e'; g.beginPath(); g.ellipse(x + gx, top + h * 0.5, 7, 9, 0, 0, PI * 2); g.fill(); }
      g.restore();
    } });
    // the valve wheel and the flood
    prop({ layer: 'front', draw(g) {
      if (s.wheelAt) {
        const wx = s.wheelAt ? s.wheelAt[0] : A.x + sd * 30 * k, wy = s.wheelAt ? s.wheelAt[1] : F - 60 * k;
        g.fillStyle = '#4a4a52'; g.fillRect(wx - 3, wy, 6, F - wy); g.fillStyle = '#6a6a72'; g.fillRect(wx - 1, wy, 2, F - wy);
        g.save(); g.translate(wx, wy); g.rotate(wheel); g.strokeStyle = '#b82020'; g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, 11, 0, PI * 2); g.stroke();
        for (let i = 0; i < 4; i++) { g.rotate(PI / 4); R.line(g, -11, 0, 11, 0, '#b82020', 1.6); } R.ball(g, 0, 0, 2.6, '#8a1a1a'); g.restore();
      }
      if (flood > 0) {
        const top = F - DH * 0.5 - 9, x0 = dx - 50, x1 = api.cam + api.W + 40, x2 = api.cam - 40, depth = 70 * flood;
        // three jets out of the gates, then a wall of water across the floor
        for (const gx of [-30, 0, 30]) { const wg = g.createLinearGradient(0, top, 0, F); wg.addColorStop(0, 'rgba(200,230,255,0.95)'); wg.addColorStop(1, 'rgba(90,150,210,0.9)'); g.fillStyle = wg; g.beginPath(); g.moveTo(dx + gx - 7, top); g.lineTo(dx + gx + 7, top); g.quadraticCurveTo(dx + gx + 10 - sd * 30, F - 30, dx + gx + 12 - sd * 60, F); g.lineTo(dx + gx - 12 - sd * 50, F); g.quadraticCurveTo(dx + gx - 10 - sd * 20, F - 30, dx + gx - 7, top); g.fill(); }
        const fg = g.createLinearGradient(0, F - depth, 0, F); fg.addColorStop(0, 'rgba(170,210,240,0.92)'); fg.addColorStop(1, 'rgba(40,90,150,0.95)'); g.fillStyle = fg;
        g.beginPath(); g.moveTo(x2, F); for (let x = x2; x <= x1; x += 8) g.lineTo(x, F - depth + Math.sin(x * 0.08 + s.t * 10) * 4); g.lineTo(x1, F); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1.2; g.beginPath(); for (let x = x2; x <= x1; x += 8) g.lineTo(x, F - depth + Math.sin(x * 0.08 + s.t * 10) * 4 + 1); g.stroke();
      }
    } });
    s.at(0.5, () => { dx = V.x + sd * 60; api.bubble('OPEN THE SPILLWAY.', A.x, F - 165, { size: 12, fill: 'white' }); });
    for (const at of [0.6, 0.9, 1.2]) s.at(at, () => { api.sfx('thud'); api.shake(6); });
    s.at(1.5, () => api.sfx('creak'));
    s.at(2.2, () => {
      api.sfx('splat'); api.sfx('big'); api.shake(12); swept = true; sx = V.x;
      shoes = prop({ layer: 'back', draw(g) { for (const o of [-6, 5]) { g.fillStyle = '#141414'; g.beginPath(); g.ellipse(sx + o, F - 2, 6, 3, 0, PI, 0); g.fill(); g.fillRect(sx + o - 6, F - 2, 12, 2); } } });
      for (let i = 0; i < 30; i++) FX.puff(V.x + rnd(-30, 30), F - rnd(10, 60), 'rgba(230,245,255,0.9)', 1, 4);
    });
    s.at(4.6, () => api.bubble("THAT'S MY DAM.", A.x, F - 165, { size: 12, life: 1.6, fill: 'gold' }));
    s.at(6.2, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.5) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - sd * 120 * k, dt, api, 110); return; }
      rise = ease(Math.min(1, (t - 0.5) / 0.8));
      // both hands on the rim of the wheel, turning it
      if (t > 1.2 && t < 2.4) {
        if (t > 1.4) wheel += dt * 5;
        A.scriptPose = P({ hy: 4, lean: 0.12, head: 0.1, aF: [1.3 + Math.sin(wheel * 3) * 0.04, 0.35], aB: [1.27 - Math.sin(wheel * 3) * 0.04, 0.38], fF: [10, 0], fB: [-10, 0] });
        // hands on the top of the rim, working it round
        const hf = J(A, 'handFx'), hb = J(A, 'handBx'); if (!s.wheelAt && t > 1.3) s.wheelAt = [hf[0] - sd * 3, hf[1] + 10.5];   // the hub just under his hands: both grip the top of the rim
      }
      else A.scriptPose = PS.stance(A.t);
      flood = t < 2.2 ? 0 : t < 3.6 ? Math.min(1, (t - 2.2) / 0.25) : Math.max(0, 1 - (t - 3.6) / 0.8);
      if (!swept) V.scriptPose = PS.dizzy(V.t);
      else if (!V.hidden) {
        V.x += sd * 300 * dt; V.y = F - 30 - Math.abs(Math.sin(t * 6)) * 12; V.ro.noShadow = true; V.ro.noFeet = true;
        V.scriptPose = P({ rot: sd * t * 6, hy: 0, aF: [2.6, 0.3], aB: [2.4, 0.3], fF: [8, -6], fB: [-8, -4] });
        if (Math.random() < 0.3) FX.blood(V.x, V.y - 20, 3, sd, 0.6);
        if ((V.x - (api.cam + api.W / 2)) * sd > api.W / 2 + 60) V.hidden = true;
      }
    };
  };

  // ---------- GERALD FORD: Airstair Tumble ----------
  // At the top of Air Force One's stairs he waves, slips, and drops like a sack of potatoes, belly flopping
  // flat onto the loser. He's fine. Against Nixon, he pardons him instead.
  S.ford = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR, sd = A.face;
    if (V.def.id === 'nixon') {
      // a full, free and absolute pardon: a handshake, then the paper. The banner calls it a PARDONALITY.
      let paper = 0;
      prop({ layer: 'front', draw(g) {
        if (!paper) return;
        const h = paper === 1 ? J(A, 'handFx') : J(V, 'handFx');
        g.fillStyle = '#f2ead2'; g.fillRect(h[0] - 8, h[1] - 14, 16, 20); g.fillStyle = '#2a1a0a'; g.font = '4px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('PARDON', h[0], h[1] - 8); g.textAlign = 'left';
        g.fillStyle = 'rgba(40,40,40,0.4)'; for (let i = 0; i < 3; i++) g.fillRect(h[0] - 6, h[1] - 5 + i * 3, 12, 0.6); g.fillStyle = '#c8a040'; g.beginPath(); g.arc(h[0] + 4, h[1] + 3, 2, 0, PI * 2); g.fill();
      } });
      s.at(0.8, () => { api.sfx('punch'); api.bubble('NO HARD FEELINGS, DICK.', (A.x + V.x) / 2, F - 175, { size: 10, life: 1.4, fill: 'white' }); });
      s.at(2.2, () => { paper = 1; api.sfx('slash'); api.bubble('A FULL, FREE AND ABSOLUTE PARDON.', A.x, F - 175, { size: 10, life: 1.4, fill: 'white' }); });
      s.at(3.0, () => { paper = 2; api.sfx('ding'); });
      s.at(3.4, () => api.bubble('I AM NOT A CROOK!', V.x, F - 175, { size: 11, life: 1.6, fill: 'gold' }));
      s.at(6.4, () => { V.hidden = true; s.call = 'PARDONALITY'; s.done = true; });
      s.tick = (t, dt) => {
        if (t < 0.7) { V.scriptPose = PS.stance(V.t); walkTo(A, V.x - sd * 62 * k, dt, api, 110); return; }
        const shake = t > 0.8 && t < 2.0 ? Math.sin(t * 16) * 0.16 : 0;
        // the handshake (right hands low between them, a firm pump), then Ford holds out the pardon and Nixon takes it
        if (t < 2.0) { A.scriptPose = P({ hy: 2, lean: 0.06, head: 0.05, aF: [1.0 + shake, 0.55 - shake], aB: [0.12, 0.08], fF: [9, 0], fB: [-9, 0] }); V.scriptPose = P({ hy: 2, lean: 0.06, head: 0.05, aF: [1.0 + shake, 0.55 - shake], aB: [0.12, 0.08], fF: [9, 0], fB: [-9, 0] });
          const ha = J(A, 'handFx'), hv = J(V, 'handFx'); V.x += (ha[0] - hv[0]) * Math.min(1, dt * 10); return; }
        A.scriptPose = t < 3.0 ? P({ hy: 2, lean: 0.12, head: 0.05, aF: [1.5, 0.1], aB: [0.3, 0.2], fF: [9, 0], fB: [-9, 0] }) : PS.stance(A.t);
        if (t < 3.0) V.scriptPose = P({ hy: 2, lean: 0.05, head: 0.1, aF: [lerp(0.3, 1.4, Math.min(1, (t - 2.4) / 0.5)), 0.15], aB: [0.3, 0.2], fF: [8, 0], fB: [-8, 0] });
        else if (t < 4.4) V.scriptPose = P({ hy: 0, lean: 0, head: -0.05, aF: [2.55, 0.12], aB: [2.55, 0.12], fF: [5, 0], fB: [-5, 0] });
        else { V.face = sd; walkTo(V, V.x + sd * 400, dt, api, 120); }
      };
      return;
    }
    let stairs = 0, flat = null, tumbling = false;
    const H0 = 52, bx = () => V.x - sd * 26, tx = () => V.x - sd * 106;
    prop({ layer: 'back', draw(g) {
      if (stairs <= 0) return;
      g.globalAlpha = Math.min(1, stairs);
      const b = bx(), tp = tx(), n = 8;
      // the truck under the platform
      g.fillStyle = '#e8e8ec'; g.fillRect(Math.min(tp, tp - sd * 46), F - H0 - 4, 46, 8); g.fillStyle = '#1e3a8a'; g.fillRect(Math.min(tp, tp - sd * 46), F - H0 + 2, 46, 2);
      g.fillStyle = '#d8d8dc'; g.fillRect(Math.min(tp, tp - sd * 46) + 4, F - 30, 40, 18); R.ball(g, tp - sd * 8, F - 8, 7, '#1a1a1e'); R.ball(g, tp - sd * 38, F - 8, 7, '#1a1a1e');
      R.line(g, tp - sd * 23, F - H0, tp - sd * 23, F - 30, '#8a8a90', 3);
      // the steps
      for (let i = 0; i < n; i++) { const x0 = lerp(b, tp, i / n), x1 = lerp(b, tp, (i + 1) / n), y = F - H0 * (i + 1) / n; g.fillStyle = '#c8c8cc'; g.fillRect(Math.min(x0, x1), y, Math.abs(x1 - x0) + 0.5, 3); g.fillStyle = '#8a8a90'; g.fillRect(Math.min(x0, x1), y + 3, Math.abs(x1 - x0), F - y - 3 > 0 ? 1 : 0); }
      g.fillStyle = 'rgba(200,200,204,0.5)'; g.beginPath(); g.moveTo(b, F); g.lineTo(tp, F - H0); g.lineTo(tp, F - H0 + 8); g.lineTo(b + sd * 2, F); g.fill();
      // handrails
      R.line(g, b, F - 26, tp, F - H0 - 26, '#e8e8ec', 1.6); R.line(g, tp, F - H0 - 26, tp - sd * 46, F - H0 - 26, '#e8e8ec', 1.6);
      for (let i = 0; i <= 4; i++) { const x = lerp(b, tp, i / 4), y = F - H0 * i / 4; R.line(g, x, y, x, y - 26, '#c8c8cc', 0.8); }
      g.globalAlpha = 1;
    } });
    s.at(0.3, () => { api.sfx('whoosh'); api.flash(); stairs = 0.01; A.x = tx() - sd * 18; A.y = F - H0; A.face = sd; A.ro.noShadow = true; });
    s.at(1.6, () => { api.sfx('squeak'); });
    s.at(2.35, () => {
      tumbling = false; api.sfx('splat'); api.sfx('crunch'); api.sfx('big'); api.shake(14); api.flash();
      const f = still(V), pose = R.resolve(V.d, PS.dizzy(V.t)); V.hidden = true;
      FX.burst(V.x, F - 10, 12, ['guts', 'chunk', 'bone', 'brain'], 1.2); FX.drops(4); FX.blood(V.x, F - 2, 40, 0, 1.4);
      flat = prop({ layer: 'back', draw(g) { g.save(); g.translate(V.x, F); g.scale(1.6, 0.1); g.translate(-V.x, -F); drawStill(g, f, pose); g.restore(); g.fillStyle = 'rgba(130,0,12,0.85)'; g.beginPath(); g.ellipse(V.x, F - 1, 40, 4, 0, 0, PI * 2); g.fill(); } });
    });
    s.at(3.8, () => { A.ro.noShadow = false; });
    s.at(5.6, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.3) { V.scriptPose = PS.dizzy(V.t); return; }
      stairs = Math.min(1, stairs + dt * 4);
      V.scriptPose = PS.dizzy(V.t);
      if (t < 1.6) { A.y = F - H0; A.scriptPose = P({ hy: 0, lean: -0.05, head: -0.1, aF: [2.7, 0.2 + Math.sin(t * 10) * 0.35], aB: [0.3, 0.2], fF: [6, 0], fB: [-6, 0] }); return; }
      if (t < 1.75) { A.y = F - H0; A.scriptPose = P({ hy: 0, lean: 0.4, head: 0.3, aF: [2.2, 0.4], aB: [2.4, 0.4], fF: [14, -6], fB: [-4, 0] }); return; }
      if (t < 2.35) {
        // off the edge, stiff as a board, tipping face first, straight down onto the loser
        const u = Math.min(1, (t - 1.75) / 0.6);
        A.x = lerp(tx() - sd * 18, V.x, ease(u)); A.y = lerp(F - H0 - 10, F - 26, u * u) - Math.sin(u * PI) * 24;
        A.scriptPose = P({ rot: u * PI / 2, piv: 2, hy: 0, lean: 0, head: 0.2, aF: [0.4, 0.2], aB: [0.3, 0.2], fF: [6, -2], fB: [-6, -2] });
        return;
      }
      // spread flat on top of what's left, a moment of stillness, then up he gets
      if (t < 3.5) { A.x = V.x; A.y = F - 4; A.scriptPose = Object.assign({}, PS.downFace(A), { aF: [2.9, 0.1], aB: [2.7, 0.2] }); return; }
      A.y = F; A.scriptPose = t > 3.8 ? P({ hy: 0, lean: 0, head: 0.05, aF: [1.35, 2.6], aB: [0.3, 0.2], fF: [6, 0], fB: [-6, 0] }) : PS.stance(A.t);
    };
  };

  // ---------- TEDDY ROOSEVELT: Mounted Trophy ----------
  // He tears the head off, stuffs it and hangs it on the wall beside a bull moose.
  S.teddy = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    let head = null, plaque = null, spurting = false;
    const drawHead = (g, x, y, rot) => R.drawHeadAt(g, { def: V.def, d: V.d }, x, y, rot, 1, { dead: true, t: 0 });
    s.at(0.7, () => { api.sfx('punch'); api.bubble('HOLD STILL.', A.x, F - 165, { size: 11, fill: 'white' }); });
    s.at(1.5, () => {
      api.sfx('crunch'); api.sfx('scream'); api.shake(8); api.flash();
      V.ro.noHead = true; spurting = true;
      head = prop({ layer: 'front', x: 0, y: 0, rot: 0, mounted: false, draw(g, p) { if (!p.mounted) drawHead(g, p.x, p.y, p.rot); } });
      FX.burst(J(V, 'neck')[0], J(V, 'neck')[1], 6, ['chunk', 'bone'], 1);
    });
    s.at(2.0, () => { V.scriptPose = PS.down(V); V.snapPose = true; api.sfx('thud'); spurting = false; FX.blood(V.x, F - 6, 24, 0, 0.9); });
    s.at(2.1, () => {
      const px = A.x + A.face * 26 * k, py = F - 156;
      plaque = prop({ layer: 'back', x: px, y: py, on: false, draw(g, p) {
        // the moose: a full shoulder mount on a carved walnut shield. The long Roman-nosed face with the heavy
        // overhanging muzzle, glass eyes, big ears, the bell of skin under the chin, and the wide palmate
        // antlers with their tines, all on a brass-plated plaque
        const mx = p.x - A.face * 52, my = p.y;
        g.fillStyle = '#4a2a12'; g.beginPath(); g.moveTo(mx - 16, my - 16); g.quadraticCurveTo(mx, my - 22, mx + 16, my - 16); g.lineTo(mx + 14, my + 14); g.quadraticCurveTo(mx, my + 26, mx - 14, my + 14); g.closePath(); g.fill();
        g.strokeStyle = '#c8a040'; g.lineWidth = 0.8; g.stroke(); g.fillStyle = 'rgba(255,220,170,0.12)'; g.fillRect(mx - 13, my - 16, 4, 28);
        // the antlers: broad flat palms sweeping out and up, each edged with points
        for (const sd of [-1, 1]) {
          g.fillStyle = '#d8c09a'; g.beginPath(); g.moveTo(mx + sd * 6, my - 10); g.quadraticCurveTo(mx + sd * 14, my - 14, mx + sd * 20, my - 12); g.quadraticCurveTo(mx + sd * 34, my - 16, mx + sd * 38, my - 30);
          g.lineTo(mx + sd * 26, my - 34); g.quadraticCurveTo(mx + sd * 18, my - 22, mx + sd * 8, my - 14); g.closePath(); g.fill();
          g.fillStyle = 'rgba(120,90,50,0.35)'; g.beginPath(); g.moveTo(mx + sd * 12, my - 14); g.quadraticCurveTo(mx + sd * 22, my - 18, mx + sd * 30, my - 26); g.lineTo(mx + sd * 26, my - 28); g.quadraticCurveTo(mx + sd * 20, my - 18, mx + sd * 12, my - 15); g.fill();
          for (let i = 0; i < 6; i++) { const u = i / 5, bx = mx + sd * (26 + u * 12), by = my - 34 + u * 4; R.line(g, bx, by, bx + sd * (1 + u * 2), by - 5 - (i % 2) * 2, '#d8c09a', 1.6); }
          R.line(g, mx + sd * 20, my - 12, mx + sd * 22, my - 7, '#d8c09a', 1.4);
        }
        // ears, then the head: dark brown, lighter on the long nose, the muzzle drooping over the lip
        for (const sd of [-1, 1]) { g.fillStyle = '#3a2210'; g.beginPath(); g.ellipse(mx + sd * 9, my - 8, 5, 2.4, sd * -0.4, 0, PI * 2); g.fill(); }
        g.fillStyle = '#4a2c14'; g.beginPath(); g.moveTo(mx - 7, my - 12); g.quadraticCurveTo(mx, my - 15, mx + 7, my - 12); g.quadraticCurveTo(mx + 8, my + 2, mx + 6, my + 14); g.quadraticCurveTo(mx, my + 18, mx - 6, my + 14); g.quadraticCurveTo(mx - 8, my + 2, mx - 7, my - 12); g.fill();
        g.fillStyle = '#6a4424'; g.beginPath(); g.ellipse(mx, my + 2, 3, 9, 0, 0, PI * 2); g.fill();
        g.fillStyle = '#3a200e'; g.beginPath(); g.ellipse(mx, my + 15, 7.6, 5, 0, 0, PI * 2); g.fill();
        g.fillStyle = '#140a04'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(mx + sd * 3, my + 15, 1.6, 2.2, sd * 0.3, 0, PI * 2); g.fill(); }
        // the bell under the chin
        g.fillStyle = '#2e1a0a'; g.beginPath(); g.moveTo(mx - 3, my + 18); g.quadraticCurveTo(mx - 4, my + 28, mx, my + 30); g.quadraticCurveTo(mx + 4, my + 28, mx + 3, my + 18); g.fill();
        // glass eyes with a glint
        for (const sd of [-1, 1]) { g.fillStyle = '#0a0604'; g.beginPath(); g.ellipse(mx + sd * 6, my - 4, 1.7, 1.4, 0, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(mx + sd * 6 - 0.6, my - 4.8, 0.8, 0.8); }
        g.fillStyle = '#c8a040'; g.fillRect(mx - 8, my + 19, 16, 4); g.fillStyle = '#3a2410'; g.font = '2.8px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('BULL MOOSE', mx, my + 22); g.textAlign = 'left';
        // the new trophy
        g.fillStyle = '#5a3a1a'; g.beginPath(); g.moveTo(p.x - 13, p.y - 10); g.lineTo(p.x + 13, p.y - 10); g.lineTo(p.x + 10, p.y + 18); g.lineTo(p.x - 10, p.y + 18); g.closePath(); g.fill();
        g.strokeStyle = '#c8a040'; g.lineWidth = 1; g.stroke();
        g.fillStyle = '#c8a040'; g.fillRect(p.x - 7, p.y + 12, 14, 4); g.fillStyle = '#3a2410'; g.font = '3px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('TROPHY', p.x, p.y + 15.2); g.textAlign = 'left';
        if (p.on) drawHead(g, p.x, p.y + 8, 0);
      } });
      api.sfx('thud');
    });
    s.at(3.0, () => { plaque.on = true; head.mounted = true; api.sfx('clang'); api.shake(4); FX.blood(plaque.x, plaque.y + 14, 6, 0, 0.4); });
    s.at(3.4, () => { api.bubble('BULLY!', A.x, F - 170, { size: 16, fill: 'gold' }); });
    s.at(4.8, () => { s.done = true; });
    s.tick = (t, dt) => {
      if (t < 0.7) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 30 * k, dt, api, 120); return; }
      if (t < 1.5) { A.scriptPose = P({ hy: 6, lean: 0.35, head: 0.1, aF: [1.75, 0.25], aB: [1.6, 0.3], fF: [15, 0], fB: [-15, 0] }); V.ro.dx = (t > 0.9) ? rnd(-2, 2) : 0; V.scriptPose = PS.dizzy(V.t); return; }
      if (spurting) { const n = J(V, 'neck'); FX.spurt(n[0], n[1], -A.face * 0.3, 1.2); V.ro.dx = rnd(-1, 1); }
      if (t < 2.2) { A.scriptPose = P({ hy: 4, lean: -0.25, head: -0.25, aF: [2.9, 0.3], aB: [0.6, 1.8], fF: [13, 0], fB: [-14, 0] }); const h = J(A, 'handFx'); head.x = h[0]; head.y = h[1] + 10; head.rot = Math.sin(t * 20) * 0.1; return; }
      if (t < 3.0) { const u = ease((t - 2.2) / 0.8), h = J(A, 'handFx'); head.x = lerp(h[0], plaque.x, u); head.y = lerp(h[1] + 10, plaque.y + 8, u) - Math.sin(u * PI) * 30; head.rot = u * PI * 2; A.scriptPose = P({ hy: 4, lean: 0.2, aF: [2.3, 0.2], aB: [0.6, 1.8], fF: [14, 0], fB: [-14, 0] }); return; }
      A.scriptPose = P({ hy: 3, lean: -0.15, head: -0.2, aF: [3.05, 0.1], aB: [0.5, 1.9], fF: [12, 0], fB: [-12, 0] });
    };
  };

  // ---------- FDR: New Deal ----------
  // Sliced into a deck of thin cards, shuffled, and dealt across the floor.
  S.fdr = (s, A, V, api) => {
    const PS = api.PS, k = A.d.k, F = api.FLOOR;
    const N = 26, cards = [];
    let deck = null, slashes = 0, hh = 0;
    const tint = (V.def.col && V.def.col.torso) || '#8a6a4a';
    s.at(0.5, () => api.bubble('I PLEDGE YOU A NEW DEAL.', A.x, F - 140, { size: 11, life: 1.4, fill: 'white' }));
    for (const [i, at] of [[1, 1.0], [2, 1.18], [3, 1.34]]) s.at(at, () => { slashes = i; api.sfx('slash'); api.shake(3); FX.blood(V.x, F - api.hurtH(V) * (0.25 + i * 0.2), 10, -A.face, 0.8); });
    s.at(1.55, () => {
      hh = api.hurtH(V); V.hidden = true; api.sfx('splat'); api.flash(); api.shake(7);
      FX.burst(V.x, F - hh * 0.5, 6, ['chunk', 'guts'], 1);
      for (let i = 0; i < N; i++) cards.push({ x: V.x + rnd(-8, 8), y: F - hh * (i / N), x0: V.x + rnd(-8, 8), y0: F - hh * (i / N), rot: rnd(-0.4, 0.4), st: 'fall' });
      deck = prop({ layer: 'front', draw(g) {
        for (const c of cards) { g.save(); g.translate(c.x, c.y); g.rotate(c.rot); g.fillStyle = '#f2eee2'; g.fillRect(-3.5, -5, 7, 10); g.fillStyle = tint; g.fillRect(-3.5, -1, 7, 2); g.fillStyle = '#9a000c'; g.fillRect(-3.5, -5, 2 + (c.x0 % 3), 10); g.fillRect(-1, -2, 3, 3); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 0.4; g.strokeRect(-3.5, -5, 7, 10); g.restore(); }
      } });
    });
    s.at(4.7, () => api.bubble('EVERYBODY GETS A CARD.', A.x, F - 140, { size: 11, life: 1.6, fill: 'gold' }));
    s.at(5.8, () => { s.done = true; });
    let dealt = 0;
    s.tick = (t, dt) => {
      if (t < 0.7) { V.scriptPose = PS.dizzy(V.t); walkTo(A, V.x - A.face * 46 * k, dt, api, 100); return; }
      const hF = J(A, 'handFx'), hB = J(A, 'handBx');
      if (t < 1.55) {
        A.scriptPose = P({ hy: 4, lean: 0.3, head: 0.1, aF: [slashes % 2 ? 2.4 : 1.2, 0.1], aB: [1.2, 0.8], fF: [12, 0], fB: [-12, 0] });
        V.scriptPose = PS.dizzy(V.t); V.ro.dx = slashes ? rnd(-1.5, 1.5) : 0;
        return;
      }
      A.scriptPose = P({ hy: 4, lean: 0.15, head: 0.15, aF: [1.5, 0.7], aB: [1.4, 0.9], fF: [12, 0], fB: [-12, 0] });
      cards.forEach((c, i) => {
        if (t < 2.1) { const u = ease((t - 1.55) / 0.5 + i * 0.004); c.x = lerp(c.x0, V.x, u); c.y = lerp(c.y0, F - 2 - i * 0.6, u); c.rot = lerp(c.rot, 0, u); }
        else if (t < 2.5) { const u = ease((t - 2.1) / 0.4); c.x = lerp(V.x, hF[0], u); c.y = lerp(F - 2 - i * 0.6, hF[1] - i * 0.3, u) - Math.sin(u * PI) * 30; }
        else if (t < 3.4) { const ph = ((t - 2.5) * 6 + i / N) % 1, a = i % 2 ? [hF, hB] : [hB, hF]; c.x = lerp(a[0][0], a[1][0], ph); c.y = lerp(a[0][1], a[1][1], ph) - Math.sin(ph * PI) * 14; c.rot = ph * 0.6; }
        else if (c.st !== 'dealt') { c.x = hF[0]; c.y = hF[1] - i * 0.3; c.rot = 0; }
      });
      if (t > 2.5 && t < 3.4 && Math.random() < 0.3) api.sfx('gnaw');
      if (t >= 3.4) {
        const want = Math.min(N, Math.floor((t - 3.4) / 0.045));
        while (dealt < want) { const c = cards[N - 1 - dealt]; c.st = 'dealt'; c.tx = A.x + A.face * (30 + dealt * 11); c.t0 = t; dealt++; api.sfx('slash'); }
        for (const c of cards) if (c.st === 'dealt') { const u = ease((t - c.t0) / 0.25); c.x = lerp(hF[0], c.tx, u); c.y = lerp(hF[1], F - 1.5, u) - Math.sin(u * PI) * 16; c.rot = u * 1.57 * (c.tx > A.x ? 1 : -1) + (u >= 1 ? 0 : 0); if (u >= 1 && !c.landed) { c.landed = true; FX.blood(c.x, F - 2, 3, 0, 0.3); } }
      }
    };
  };

  return S;
}, { noCenter: [] });
