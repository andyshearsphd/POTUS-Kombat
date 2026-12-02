// POTUS Kombat: the bosses (Liberty Bell Golem, Benedict Arnold in both coats, King George III) and the
// cameo people who walk on or pop in (John Muir, Barack Obama, Warren G. Harding). Loaded before js/fighters.js,
// which puts them on the roster.
'use strict';
const BOSSKIT = (() => {
  const { R, PI, sh, dims, fillLit, strokes, curls, humanHead, humanFront } = KIT;
  const buttons = (g, x, y0, n, gap, c = '#d8b048', r = 1.1) => { for (let i = 0; i < n; i++) R.ball(g, x, y0 + i * gap, r, c); };
  const SHIRT = '#ece8de', GOLD = '#d8b048', LACE = '#f4f0e6';
  const FRONT = {}, PORTRAIT = {};
  const deadMouth = g => { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.8, 1.2, 5); };

  // =====================================================================================
  // THE LIBERTY BELL GOLEM (sub-boss): the bell itself up on stubby bronze legs, with bronze arms, the
  // elm yoke for a head and two furnace-glow eyes. The crack runs up the front. Very slow, very hard to hurt.
  // =====================================================================================
  const BR = '#7e5a2c', BRD = '#4a3018', BRL = '#b88a48', PAT = 'rgba(90,150,120,0.22)';
  // the bell's outline in its own frame: axis up, origin at the lip's centre, h tall, lip r wide
  function bellPath(g, r, h) {
    g.beginPath();
    g.moveTo(-r * 0.42, -h);
    g.quadraticCurveTo(0, -h - r * 0.16, r * 0.42, -h);
    g.bezierCurveTo(r * 0.6, -h * 0.85, r * 0.55, -h * 0.4, r * 0.78, -h * 0.12);
    g.quadraticCurveTo(r * 0.98, -h * 0.02, r, 0);
    g.lineTo(-r, 0);
    g.quadraticCurveTo(-r * 0.98, -h * 0.02, -r * 0.78, -h * 0.12);
    g.bezierCurveTo(-r * 0.55, -h * 0.4, -r * 0.6, -h * 0.85, -r * 0.42, -h);
    g.closePath();
  }
  function bellBody(g, r, h, crackSide, dead) {
    bellPath(g, r, h);
    const gr = g.createLinearGradient(-r, 0, r, 0); gr.addColorStop(0, sh(BR, -0.45)); gr.addColorStop(0.35, BR); gr.addColorStop(0.62, BRL); gr.addColorStop(0.8, BR); gr.addColorStop(1, sh(BR, -0.35));
    g.fillStyle = gr; g.fill();
    g.save(); g.clip();
    // verdigris streaks and the hammered texture
    R.srand(77); g.fillStyle = PAT; for (let i = 0; i < 9; i++) { const x = (R.rr() - 0.5) * r * 1.6; g.fillRect(x, -h, 1.4 + R.rr() * 2, h * (0.4 + R.rr() * 0.6)); }
    g.fillStyle = 'rgba(255,240,200,0.08)'; for (let i = 0; i < 40; i++) g.fillRect((R.rr() - 0.5) * r * 1.8, -R.rr() * h, 1, 1);
    // raised bands: two at the shoulder, one above the lip, and the inscription between the top bands
    for (const y of [-h * 0.86, -h * 0.74, -h * 0.1]) { g.fillStyle = 'rgba(255,230,170,0.35)'; g.fillRect(-r, y, r * 2, 1.2); g.fillStyle = 'rgba(40,25,10,0.45)'; g.fillRect(-r, y + 1.2, r * 2, 1); }
    g.fillStyle = 'rgba(50,30,12,0.75)'; g.font = `bold ${Math.max(2.4, h * 0.055)}px serif`; g.textAlign = 'center'; g.fillText('PROCLAIM LIBERTY', 0, -h * 0.78); g.textAlign = 'left';
    // the crack: a jagged black seam from the lip up the face
    const cx = crackSide * r * 0.28;
    g.strokeStyle = '#140c04'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx, 0);
    [[0.08, -0.08], [-0.04, -0.17], [0.06, -0.27], [-0.02, -0.36], [0.05, -0.46], [0.01, -0.55]].forEach(([dx, dy]) => g.lineTo(cx + dx * r, dy * h)); g.stroke();
    g.strokeStyle = 'rgba(255,220,160,0.35)'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(cx + 1, 0); g.lineTo(cx + 0.08 * r + 1, -0.08 * h); g.stroke();
    if (dead) { g.strokeStyle = '#140c04'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-r * 0.3, -h * 0.5); g.lineTo(r * 0.1, -h * 0.65); g.lineTo(-r * 0.2, -h * 0.9); g.stroke(); }
    g.restore();
    g.strokeStyle = 'rgba(30,18,6,0.6)'; g.lineWidth = 0.8; bellPath(g, r, h); g.stroke();
    // the lip, a thick rolled rim
    g.fillStyle = sh(BR, -0.25); g.fillRect(-r * 1.02, -2.4, r * 2.04, 2.8);
  }
  // the head: the elm yoke the bell hangs from, iron straps, and the furnace glow behind two slits
  function yoke(g, st, front) {
    const w = front ? 13 : 15, x0 = front ? -w : -w * 0.7;
    g.fillStyle = '#4a3018'; g.fillRect(x0, -15, w * (front ? 2 : 1.85), 11);
    g.fillStyle = '#5e3e20'; g.fillRect(x0, -15, w * (front ? 2 : 1.85), 2.2);
    g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 4; i++) g.fillRect(x0 + 2 + i * 7, -12, 5, 0.6);
    g.fillStyle = '#2a2a2e'; for (const x of front ? [-9, 7] : [-6, 12]) g.fillRect(x, -16, 2.4, 13);
    // the crown loops of the bell under the yoke
    g.strokeStyle = sh(BR, -0.1); g.lineWidth = 2.2; g.beginPath(); g.arc(front ? 0 : 3, -2, 4, PI, 0); g.stroke();
    const glow = st.dead ? 'rgba(40,20,10,0.9)' : `rgba(255,${150 + Math.sin((st.t || 0) * 6) * 40},40,1)`;
    const eyes = front ? [-5, 5] : [9];
    for (const x of eyes) { g.fillStyle = glow; g.fillRect(x - 2, -11.4, 4, 2.2); if (!st.dead) { g.fillStyle = 'rgba(255,140,30,0.25)'; g.beginPath(); g.arc(x, -10.4, 4.5, 0, PI * 2); g.fill(); } }
    g.fillStyle = st.dead ? '#1a0c04' : 'rgba(255,120,30,0.8)'; g.fillRect(front ? -4 : 6, -6.6, 8, 0.9 + (st.jaw || 0) * 3);
  }
  const golem = {
    id: 'golem', name: 'LIBERTY BELL GOLEM', short: 'THE BELL', him: 'IT', k: 1.14, term: 'SUB-BOSS', boss: true,
    bio: 'Cast in 1752, cracked on the first ring. Two thousand pounds of bronze, and it has been waiting for you.',
    arena: 'bellchamber', tune: 0,
    // beaten, it doesn't take a fatality: it cracks the rest of the way and falls to pieces
    death: 'golem_death', noMatrix: true,
    d: dims({ thigh: 21, shin: 19, torso: 44, neck: 2, upper: 21, fore: 20, hipW: 15, shW: 21, chest: 20, belly: 20, back: 20, thighR: 9.4, kneeR: 7, ankleR: 6, shR: 8.4, elbowR: 6.4, wristR: 5.2, fist: 6.6, footL: 15, footH: 5.4, shOff: 4 }),
    col: { torso: BR, armU: BR, armL: BR, hand: sh(BR, 0.1), legU: sh(BR, -0.1), legL: sh(BR, -0.1), foot: BRD, neck: BR },
    mat: { torso: 'metal', armU: 'metal', armL: 'metal', legU: 'metal', legL: 'metal', neck: 'metal' },
    stats: { speed: 0.74, power: 1.06, weight: 1.7, armor: 0.85 },
    cpuLvl: 0.4, skullK: 0.01,
    bodyDraw(g, d, J, st) {
      const h = J.hip, s = J.sh, a = Math.atan2(s[0] - h[0], h[1] - s[1]);
      g.save(); g.translate(h[0], h[1] + d.thigh * 0.45); g.rotate(a * 0.6);
      bellBody(g, d.belly * 1.42, d.torso + d.thigh * 0.45 + 10, 1, st.dead);
      g.restore();
    },
    head(g, st) { g.save(); g.translate(-2, 4); g.scale(1.5, 1.5); yoke(g, st, false); g.restore(); },
    sp1: { kind: 'proj', name: 'LET FREEDOM RING', proj: { kind: 'peal' } },
    sp2: { kind: 'leap', name: 'CRACKED', mod: { dmg: 15, quake: 1 } },
    sp3: { kind: 'swing', name: 'THE CLAPPER', mod: { dmg: 14, fx: 'knock', vy: -420, vx: 300, box: [0, 70, 20, 110], t: [0.26, 0.12, 0.34], sfx: 'clang' } },
    fatals: [{ id: 'golem', name: 'LET FREEDOM RING' }],
  };
  FRONT.golem = {
    body(g, d, G, st) {
      for (const sd of [-1, 1]) { R.seg(g, [sd * G.hx, G.hipY], [sd * (G.hx + 4), -d.footH], d.thighR, d.ankleR, sh(BR, -0.1), 'metal', { seed: 60 + sd }); g.fillStyle = BRD; g.beginPath(); g.ellipse(sd * (G.hx + 5), -d.footH * 0.3, d.ankleR * 1.6, d.footH * 0.8, 0, 0, PI * 2); g.fill(); }
      g.save(); g.translate(0, G.hipY + d.thigh * 0.45); bellBody(g, d.belly * 1.42, d.torso + d.thigh * 0.45 + 10, 1, st.dead); g.restore();
    },
    head(g, st) { g.save(); g.translate(0, 4); g.scale(1.5, 1.5); yoke(g, st, true); g.restore(); },
  };
  PORTRAIT.golem = [0.5, 0.7, 0.7];

  // =====================================================================================
  // BENEDICT ARNOLD (third boss): a Continental major general at Saratoga, blue coat with buff facings, gold
  // epaulettes, bicorne with a black cockade, hair powdered and tied back. Halfway through the fight he
  // changes sides and comes back as a British brigadier in scarlet, harder than before.
  // =====================================================================================
  const SK_BA = '#e6b49a', BHAIR = '#d6d0c4', CBLUE = '#1e3266', CBUFF = '#d8c48e', RED = '#b01a1a', RBLUE = '#1a2a5a';
  function arnoldDef(british) {
    const coat = british ? RED : CBLUE, face = british ? RBLUE : CBUFF, lace = british ? '#e8c860' : GOLD, vest = british ? '#efe9da' : CBUFF;
    return {
      id: british ? 'arnold_red' : 'arnold', name: 'BENEDICT ARNOLD', short: 'ARNOLD', him: 'HIM', k: 1.0, term: british ? 'BRIGADIER GENERAL, BRITISH ARMY' : 'HERO OF SARATOGA', boss: true,
      bio: 'Hero of Saratoga. Shot in the same leg twice for his country. Then he sold West Point to the British.',
      arena: 'valleyforge', tune: 0, plainFinish: true,
      d: dims({ shW: 15.5, chest: 15.5, belly: 11.5, back: 11, thighR: 7.4, shR: 5.9 }),
      col: { torso: coat, armU: coat, armL: coat, cuff: face, hand: SK_BA, legU: vest, legL: '#18181c', foot: '#0c0c0e', neck: SK_BA },
      mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'suit' },
      stats: british ? { speed: 1.06, power: 1.04, weight: 1.0, frail: 0.88 } : { speed: 1.04, power: 1.0, weight: 1.0, frail: 0.9 },
      cpuLvl: british ? 0.56 : 0.5,
      turn: british ? null : { hp: 50, into: 'arnold_red', word: 'TURNCOAT!' },
      torsoDetail(g, d, st, L) {
        // facings down the front, the waistcoat, a row of gilt buttons, the sash
        R.poly(g, [[d.chest * 0.32, -L * 1.0], [d.chest * 0.96, -L * 0.97], [d.chest * 0.94, -L * 0.08], [d.chest * 0.46, -L * 0.08]], vest);
        R.poly(g, [[d.chest * 0.08, -L * 1.0], [d.chest * 0.4, -L * 1.0], [d.chest * 0.38, -L * 0.36], [d.chest * 0.1, -L * 0.42]], face);
        buttons(g, d.chest * 0.25, -L * 0.92, 6, L * 0.1, lace, 0.95);
        buttons(g, d.chest * 0.8, -L * 0.85, 6, L * 0.12, british ? '#c8b070' : '#a89060', 0.7);
        R.line(g, -d.back * 0.9, -L * 0.98, d.chest * 0.9, -L * 0.25, british ? '#c81c2c' : '#e6ddc6', 2);
        // the epaulette on the near shoulder
        g.fillStyle = lace; g.beginPath(); g.ellipse(d.chest * 0.1, -L * 1.02, 6, 2.2, 0, 0, PI * 2); g.fill();
        for (let i = -5; i <= 5; i += 2) R.line(g, d.chest * 0.1 + i, -L * 1.0, d.chest * 0.1 + i * 1.1, -L * 0.94, lace, 0.6);
        // the neck stock
        R.poly(g, [[d.chest * 0.5, -L * 1.05], [d.chest * 0.95, -L * 1.0], [d.chest * 0.82, -L * 0.92]], LACE);
      },
      skirt(g, d, J) {
        const h = J.hip, kn = J.LB.knee, b = d.back;
        R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.15, h[1] - 4], [kn[0] - b * 0.4, kn[1] - 6], [kn[0] - b * 1.3, kn[1] - 2]], sh(coat, -0.1));
        R.line(g, h[0] - b * 0.5, h[1] - 3, kn[0] - b * 1.2, kn[1] - 3, face, 1.4);
        // the sword hangs at the hip
        R.line(g, h[0] - b * 0.3, h[1] - 4, h[0] - b * 1.6, h[1] + 30, '#1a1a1e', 2.2);
      },
      frontHand(g, d, J, st) {
        if (st.move !== 'swing' && !st.torch) return;
        const w = J.AF.wr, a = PI / 2 - J.AF.a2;
        g.save(); g.translate(w[0], w[1]); g.rotate(a);
        if (st.torch) { R.line(g, -4, 0, 18, 0, '#5a3418', 2.4); g.fillStyle = 'rgba(255,150,40,0.95)'; g.beginPath(); g.ellipse(21, 0, 4 + Math.sin((st.t || 0) * 30), 3, 0, 0, PI * 2); g.fill(); }
        else { R.line(g, -3, 0, 3, 0, '#3a2410', 2.4); g.strokeStyle = lace; g.lineWidth = 1.1; g.beginPath(); g.arc(1, 2, 3.4, PI, PI * 2.2); g.stroke(); R.line(g, 3, 0, 36, -3, '#d8dce4', 1.8); }
        g.restore();
      },
      head(g, st) {
        humanHead(g, st, {
          skin: SK_BA, chin: 2.6, nose: 2.2, eyeC: '#3a4a6a', browC: 'rgba(60,45,35,0.95)', cleanJaw: 1,
          back(g) { g.beginPath(); g.ellipse(-3, -16, 12, 11.5, 0, 0, PI * 2); fillLit(g, BHAIR, -3, -16, 12, 0.2, -0.45); R.line(g, -10, -9, -12, 0, BHAIR, 2.8); R.poly(g, [[-10.4, -7], [-13.4, -9], [-13, -4.6]], '#141414'); },
          front(g) {
            // the bicorne, worn athwart, with the cockade: black for the Continentals, black with a red loop for the King
            g.fillStyle = '#121214'; g.beginPath(); g.moveTo(-15, -22); g.quadraticCurveTo(-2, -38, 15, -22); g.quadraticCurveTo(0, -26, -15, -22); g.fill();
            R.line(g, -15, -22, 15, -22, lace, 0.9);
            g.fillStyle = british ? '#c81c2c' : '#0a0a0a'; g.beginPath(); g.arc(4, -29, 2.6, 0, PI * 2); g.fill(); R.ball(g, 4, -29, 0.9, lace);
            for (const y of [-14.5, -10.5]) { g.beginPath(); g.ellipse(-2.4, y, 3.2, 1.6, 0, 0, PI * 2); fillLit(g, '#e8e4da', -2, y, 4, 0.2, -0.4); }
          },
          mouth(g) { if (st.dead) return deadMouth(g); R.line(g, 8.6, -4.9, 11.2, -5.4, 'rgba(100,30,25,0.9)', 0.9); },
        });
      },
      sp1: { kind: 'rush', name: 'SARATOGA CHARGE', mod: { dmg: british ? 11 : 10, speed: 400 } },
      sp2: british ? { kind: 'proj', name: 'NEW LONDON TORCH', proj: { kind: 'torch' } } : { kind: 'proj', name: 'WEST POINT PLANS', proj: { kind: 'plans' } },
      sp3: { kind: 'sneak', name: 'SWITCH SIDES', mod: { dmg: british ? 10 : 9, steal: 0 } },
      fatals: [{ id: 'arnold', name: 'TURNCOAT' }],
    };
  }
  const arnold = arnoldDef(false), arnoldRed = arnoldDef(true);
  for (const [def, coat, face, vest, lace] of [[arnold, CBLUE, CBUFF, CBUFF, GOLD], [arnoldRed, RED, RBLUE, '#efe9da', '#e8c860']]) {
    FRONT[def.id] = {
      detail: (g, d, G) => {
        R.poly(g, [[-G.shx * 0.5, G.sY], [G.shx * 0.5, G.sY], [G.shx * 0.42, G.hipY], [-G.shx * 0.42, G.hipY]], vest);
        for (const sd of [-1, 1]) { R.poly(g, [[sd * G.shx * 0.5, G.sY], [sd * G.shx * 0.78, G.sY + 2], [sd * G.shx * 0.6, G.hipY - 4], [sd * G.shx * 0.46, G.hipY - 4]], face); buttons(g, sd * G.shx * 0.62, G.sY + 6, 5, 5.5, lace, 1); }
        R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 8]], LACE);
        for (const sd of [-1, 1]) { g.fillStyle = lace; g.beginPath(); g.ellipse(sd * G.shx * 0.9, G.sY + 1, 5, 2.4, 0, 0, PI * 2); g.fill(); }
      },
      skirt: (g, d, G) => R.poly(g, [[-G.hx * 2.2, G.hipY - 4], [G.hx * 2.2, G.hipY - 4], [G.hx * 2.5, G.hipY + 14 * G.k], [-G.hx * 2.5, G.hipY + 14 * G.k]], sh(coat, -0.1)),
      head(g, st) {
        humanFront(g, st, { skin: SK_BA, w: 8.6, chin: 2.4, eyeC: '#3a4a6a', browC: 'rgba(60,45,35,0.95)',
          back(g) { g.beginPath(); g.ellipse(0, -17, 12.4, 11, 0, 0, PI * 2); fillLit(g, BHAIR, 0, -17, 12, 0.2, -0.45); },
          front(g, jaw) {
            for (const sd of [-1, 1]) for (const y of [-15, -10.5]) { g.beginPath(); g.ellipse(sd * 10, y, 2.6, 2, 0, 0, PI * 2); fillLit(g, '#ece8e0', sd * 10, y, 3, 0.2, -0.4); }
            g.fillStyle = '#121214'; g.beginPath(); g.moveTo(-17, -22); g.quadraticCurveTo(0, -36, 17, -22); g.quadraticCurveTo(0, -27, -17, -22); g.fill(); R.line(g, -17, -22, 17, -22, lace, 0.9);
            g.fillStyle = def.id === 'arnold' ? '#0a0a0a' : '#c81c2c'; g.beginPath(); g.arc(0, -28, 2.6, 0, PI * 2); g.fill();
            if (!st.dead) R.line(g, -2.6, -4, 2.6, -4, 'rgba(100,30,25,0.9)', 0.9);
          }, mouth() {} });
      },
    };
    PORTRAIT[def.id] = [0.5, 0.92, 0.84];
  }

  // =====================================================================================
  // KING GEORGE III (final boss): the coronation robes, crimson velvet lined and caped with ermine, the
  // Garter star on the breast, a powdered wig, the Imperial State Crown and the sceptre.
  // =====================================================================================
  const SK_G3 = '#ecc2a6', CRIM = '#8c1020', ERM = '#f2efe8';
  const ermine = (g, x0, y0, w, h, n) => { g.fillStyle = ERM; g.fillRect(x0, y0, w, h); g.fillStyle = '#141414'; R.srand(31); for (let i = 0; i < n; i++) { const x = x0 + R.rr() * w, y = y0 + R.rr() * h; g.beginPath(); g.moveTo(x, y - 1.6); g.lineTo(x + 0.7, y + 0.6); g.lineTo(x - 0.7, y + 0.6); g.fill(); } };
  function crown(g, x, y, s, front) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = '#a01020'; g.beginPath(); g.ellipse(0, -7, 8, 7, 0, PI, 0); g.fill();
    g.fillStyle = GOLD; g.fillRect(-9, -3, 18, 3.6);
    for (const xx of [-6, 0, 6]) { g.beginPath(); g.moveTo(xx - 2, -3); g.quadraticCurveTo(xx, -13, xx + 2, -3); g.fill(); }
    R.line(g, 0, -14, 0, -18, GOLD, 1.4); R.line(g, -2, -16, 2, -16, GOLD, 1.4);
    ermine(g, -9.6, -1.4, 19.2, 3.2, 6);
    R.ball(g, 0, -1.6, 1.2, '#2050c0'); R.ball(g, -5, -1.6, 0.9, '#c01020'); R.ball(g, 5, -1.6, 0.9, '#20a050');
    g.restore();
  }
  const george = {
    id: 'george', name: 'KING GEORGE III', short: 'THE KING', him: 'HIM', k: 1.03, term: 'BY THE GRACE OF GOD, KING', boss: true,
    bio: 'Sixty years on the throne, and he lost the colonies on his watch. He would like them back now.',
    arena: 'rotunda', tune: 5, plainFinish: true,
    d: dims({ shW: 16, chest: 16.5, belly: 14, back: 12.5, thighR: 7.8, shR: 6 }),
    col: { torso: CRIM, armU: CRIM, armL: CRIM, cuff: ERM, hand: SK_G3, legU: '#f2ecdc', legL: '#f4f0e6', foot: '#1a1010', neck: SK_G3 },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'cloth', legL: 'cloth' },
    stats: { speed: 1.0, power: 1.06, weight: 1.0, frail: 0.82 },
    cpuLvl: 0.64,
    torsoDetail(g, d, st, L) {
      // the ermine cape over the shoulders, the gold coat beneath, the Garter star and the blue sash
      R.poly(g, [[d.chest * 0.3, -L * 0.82], [d.chest * 0.98, -L * 0.8], [d.chest * 0.96, -L * 0.05], [d.chest * 0.42, -L * 0.05]], '#d8b858');
      buttons(g, d.chest * 0.78, -L * 0.74, 6, L * 0.11, '#f0d878', 0.8);
      R.line(g, -d.back * 0.9, -L * 0.95, d.chest * 0.85, -L * 0.18, '#2a5ab0', 3);
      g.fillStyle = '#e8e8f0'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, r = i % 2 ? 2 : 4.4; g.lineTo(d.chest * 0.5 + Math.cos(a) * r, -L * 0.55 + Math.sin(a) * r); } g.fill(); R.ball(g, d.chest * 0.5, -L * 0.55, 1.4, '#c01020');
      ermine(g, -d.back * 1.1, -L * 1.06, d.back * 1.1 + d.chest * 1.02, L * 0.26, 18);
      R.poly(g, [[d.chest * 0.55, -L * 1.06], [d.chest * 1.0, -L * 1.0], [d.chest * 0.85, -L * 0.88]], LACE);
    },
    // the long crimson robe falling behind him to the floor, edged in ermine
    skirt(g, d, J) {
      const h = J.hip, a = J.LB.ank, b = d.back;
      R.poly(g, [[h[0] - b * 1.1, h[1] - 14], [h[0] - b * 0.1, h[1] - 6], [a[0] - b * 1.4, a[1] - 2], [a[0] - b * 3.4, a[1]]], sh(CRIM, -0.12));
      R.line(g, h[0] - b * 0.15, h[1] - 6, a[0] - b * 1.4, a[1] - 2, ERM, 2.2);
    },
    frontHand(g, d, J, st) {
      // the sceptre with the cross, held at all times
      const w = J.AF.wr, a = PI / 2 - J.AF.a2 - (st.move ? 0 : 1.2);
      g.save(); g.translate(w[0], w[1]); g.rotate(a);
      R.line(g, -8, 0, 26, 0, GOLD, 2); R.ball(g, 28, 0, 2.4, '#c8a040'); R.line(g, 30, 0, 35, 0, GOLD, 1.2); R.line(g, 33, -2, 33, 2, GOLD, 1.2); R.ball(g, -9, 0, 1.6, GOLD);
      g.restore();
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_G3, chin: 2.8, nose: 2.0, eyeC: '#4a6a9a', browC: 'rgba(170,160,150,0.9)',
        back(g) { g.beginPath(); g.ellipse(-3, -15.5, 12.5, 12, 0, 0, PI * 2); fillLit(g, '#e2ded6', -3, -16, 13, 0.2, -0.45); g.save(); g.clip(); strokes(g, -3, -16, 12, 11, 90, 41, PI + 0.2, 4, 0.16, 0.3); g.restore(); R.line(g, -10, -8, -12.4, 2, '#dcd8d0', 3); },
        front(g) {
          for (const y of [-15, -10.6]) { g.beginPath(); g.ellipse(-2.2, y, 3.8, 1.8, 0, 0, PI * 2); fillLit(g, '#f0ece4', -1.6, y, 4.4, 0.2, -0.4); }
          g.fillStyle = 'rgba(200,90,90,0.2)'; g.beginPath(); g.ellipse(7, -6, 3, 2.4, 0, 0, PI * 2); g.fill();
          if (!st.noCrown) crown(g, 1, -23, 0.95);
        },
        mouth(g) { if (st.dead) return deadMouth(g); R.line(g, 8.4, -4.6, 11.2, -5, 'rgba(120,40,40,0.9)', 1); },
      });
    },
    sp1: { kind: 'proj', name: 'THE STAMP ACT', proj: { kind: 'stamp' } },
    sp2: { kind: 'proj', name: 'TEA TAX', proj: { kind: 'tea' }, ai: [0, 220] },
    sp3: { kind: 'cgrab', name: 'TAXATION WITHOUT REPRESENTATION', mod: { hold: 'drain', dmg: 10, word: 'TAXED!' } },
    fatals: [{ id: 'george', name: 'THE STAMP ACT' }],
  };
  FRONT.george = {
    behind: (g, d, G) => { R.poly(g, [[-G.shx * 1.2, G.sY + 2], [G.shx * 1.2, G.sY + 2], [G.shx * 1.9, -1], [-G.shx * 1.9, -1]], sh(CRIM, -0.15)); for (const sd of [-1, 1]) R.line(g, sd * G.shx * 1.2, G.sY + 2, sd * G.shx * 1.9, -1, ERM, 2.4); },
    detail: (g, d, G) => {
      R.poly(g, [[-G.shx * 0.5, G.sY], [G.shx * 0.5, G.sY], [G.shx * 0.42, G.hipY], [-G.shx * 0.42, G.hipY]], '#d8b858'); buttons(g, 0, G.sY + 10, 6, 4.5, '#f0d878', 0.8);
      R.line(g, -G.shx * 0.9, G.sY + 2, G.shx * 0.7, G.hipY - 2, '#2a5ab0', 3);
      g.fillStyle = '#e8e8f0'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, r = i % 2 ? 2 : 4.4; g.lineTo(-G.shx * 0.45 + Math.cos(a) * r, G.sY + 16 + Math.sin(a) * r); } g.fill(); R.ball(g, -G.shx * 0.45, G.sY + 16, 1.4, '#c01020');
      ermine(g, -G.shx * 1.05, G.sY - 2, G.shx * 2.1, 9, 20);
      R.poly(g, [[-4, G.sY + 6], [4, G.sY + 6], [0, G.sY + 13]], LACE);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_G3, w: 9.2, chin: 2.6, eyeC: '#4a6a9a', browC: 'rgba(170,160,150,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 13, 11.5, 0, 0, PI * 2); fillLit(g, '#e2ded6', 0, -17, 13, 0.2, -0.45); },
        front(g, jaw) {
          for (const sd of [-1, 1]) for (const y of [-15, -10.5]) { g.beginPath(); g.ellipse(sd * 10.4, y, 2.8, 2, 0, 0, PI * 2); fillLit(g, '#f0ece4', sd * 10, y, 3, 0.2, -0.4); }
          g.fillStyle = 'rgba(200,90,90,0.2)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 6, -6, 3, 2.2, 0, 0, PI * 2); g.fill(); }
          if (!st.dead) R.line(g, -2.6, -4, 2.6, -4, 'rgba(120,40,40,0.9)', 1);
          crown(g, 0, -23, 1.05, true);
        }, mouth() {} });
    },
  };
  PORTRAIT.george = [0.5, 0.98, 0.78];

  // =====================================================================================
  // Cameos. JOHN MUIR, who walks on in Yosemite: the long white beard, a battered hat, a worn coat and a
  // walking stick. BARACK OBAMA and WARREN G. HARDING pop in with a line.
  // =====================================================================================
  const SK_JM = '#e2b294', MCOAT = '#5a4a36';
  const muir = {
    id: 'muir', name: 'JOHN MUIR', short: 'MUIR', him: 'HIM', k: 0.99, term: 'FATHER OF THE NATIONAL PARKS',
    bio: 'The mountains are calling.',
    d: dims({ shW: 14, chest: 14, belly: 10.5, back: 10.5, thighR: 6.6, shR: 5.2 }),
    col: { torso: MCOAT, armU: MCOAT, armL: MCOAT, cuff: '#4a3a28', hand: SK_JM, legU: '#4e4436', legL: '#4e4436', foot: '#2a1a10', neck: SK_JM },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' },
    stats: { speed: 1, power: 1, weight: 1 },
    torsoDetail(g, d, st, L) { buttons(g, d.chest * 0.6, -L * 0.8, 4, L * 0.16, '#2a2018', 0.9); R.poly(g, [[d.chest * 0.4, -L * 1.0], [d.chest * 0.9, -L * 0.98], [d.chest * 0.6, -L * 0.75]], '#d8d0b8'); },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_JM, chin: 1, nose: 1.6, eyeC: '#4a6a8a', browC: 'rgba(200,196,190,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -15, 11.5, 11, 0, 0, PI * 2); fillLit(g, '#d8d4cc', -3, -15, 12, 0.2, -0.45); },
        front(g) {
          // the slouch hat
          g.fillStyle = '#4a3e30'; g.beginPath(); g.ellipse(1, -22, 16, 3.4, -0.05, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(0, -26, 9, 6.4, 0, PI, 0); g.fill();
        },
        beard(g) {
          g.beginPath(); g.moveTo(-2, -12); g.quadraticCurveTo(-5, 4, 2, 14); g.quadraticCurveTo(8, 18, 13, 8); g.quadraticCurveTo(13.5, 0, 12.6, -5); g.quadraticCurveTo(11, -8, 8, -7.6); g.quadraticCurveTo(4, -8, 2, -11); g.closePath();
          fillLit(g, '#e8e4dc', 5, 2, 12, 0.18, -0.4); g.save(); g.clip(); strokes(g, 5, 2, 10, 12, 80, 61, 1.6, 3, 0.15, 0.2); g.restore();
        },
        mouth() {},
      });
    },
    fatals: [],
  };
  const SK_BO = '#9a6a4a', SK_WH = '#e6b89a';
  const obama = {
    id: 'obama', name: 'BARACK OBAMA', short: 'OBAMA', him: 'HIM', k: 1.04, term: '', d: dims({}), col: { torso: '#20242c', hand: SK_BO, neck: SK_BO }, stats: { speed: 1, power: 1, weight: 1 }, fatals: [],
    head(g, st) {
      humanHead(g, st, {
        skin: SK_BO, chin: 1.6, nose: 1.0, eyeC: '#2a1a10', browC: 'rgba(30,24,20,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16.5, 11, 10.5, 0, 0, PI * 2); fillLit(g, '#3a3634', -3, -17, 11, 0.12, -0.5); g.save(); g.clip(); curls(g, -3, -17, 10, 9, 60, 71, '#2a2624', '#5a5654'); g.restore(); },
        front(g) { g.beginPath(); g.moveTo(-6, -11); g.bezierCurveTo(-8, -22, -2, -26.5, 4, -26); g.bezierCurveTo(8, -25.5, 10, -23, 9.6, -21.4); g.quadraticCurveTo(4, -22, 0, -20); g.quadraticCurveTo(-2.6, -16, -3, -11); g.closePath(); fillLit(g, '#3a3634', 2, -22, 9, 0.12, -0.5); g.save(); g.clip(); curls(g, 2, -22, 8, 5, 30, 72, '#2a2624', '#6a6664'); g.restore(); },
        mouth(g) { g.fillStyle = '#f4f0e8'; g.beginPath(); g.moveTo(7.6, -5.4); g.quadraticCurveTo(10.4, -2.6, 12.4, -5.6); g.closePath(); g.fill(); R.line(g, 7.6, -5.4, 12.4, -5.6, 'rgba(90,30,25,0.8)', 0.6); },
      });
    },
  };
  const harding = {
    id: 'harding', name: 'WARREN G. HARDING', short: 'HARDING', him: 'HIM', k: 1.04, term: '', d: dims({}), col: { torso: '#20242c', hand: SK_WH, neck: SK_WH }, stats: { speed: 1, power: 1, weight: 1 }, fatals: [],
    head(g, st) {
      humanHead(g, st, {
        skin: SK_WH, chin: 2.6, nose: 1.4, eyeC: '#3a3a4a', browC: 'rgba(40,36,34,0.95)',
        back(g) { g.beginPath(); g.ellipse(-3, -16, 11.5, 11, 0, 0, PI * 2); fillLit(g, '#c8c6c4', -3, -16, 12, 0.18, -0.45); },
        front(g) { g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-9.6, -21, -4, -27.5, 2, -27.4); g.bezierCurveTo(7, -27.2, 10, -25, 9.4, -22.6); g.quadraticCurveTo(4, -23.6, 0, -21.6); g.quadraticCurveTo(-3, -16, -3.2, -9); g.closePath(); fillLit(g, '#d4d2d0', 1, -23, 10, 0.18, -0.45); R.line(g, -6, -9, -6.4, -6, '#2a2a2e', 0.6); },
        mouth(g) { R.line(g, 8.4, -4.8, 11.6, -5.1, 'rgba(110,40,35,0.9)', 0.9); },
      });
    },
  };
  // JOE BIDEN, for the pop-in when the CPU blows its fatality: the white hair combed back, the aviators, the grin
  const SK_JB = '#eab89a';
  const biden = {
    id: 'biden', name: 'JOE BIDEN', short: 'BIDEN', him: 'HIM', k: 1.0, term: '', d: dims({}), col: { torso: '#1e2436', hand: SK_JB, neck: SK_JB }, stats: { speed: 1, power: 1, weight: 1 }, fatals: [],
    head(g, st) {
      humanHead(g, st, {
        skin: SK_JB, chin: 2.2, nose: 1.4, eyeC: '#4a6a9a', browC: 'rgba(220,216,210,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3.4, -15.5, 11, 10.5, 0, 0, PI * 2); fillLit(g, '#ecebe8', -3, -16, 11, 0.12, -0.4); },
        front(g) {
          // thin white hair swept straight back off a high forehead
          g.beginPath(); g.moveTo(-8, -10); g.bezierCurveTo(-9.6, -22, -3, -27, 3, -26.2); g.quadraticCurveTo(5.6, -25.4, 5, -23.6); g.quadraticCurveTo(0, -23.8, -3, -21); g.quadraticCurveTo(-4.6, -16, -4.4, -10); g.closePath();
          fillLit(g, '#f2f1ee', -1, -20, 9, 0.15, -0.4); g.strokeStyle = 'rgba(160,160,165,0.6)'; g.lineWidth = 0.4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(3 - i * 2.4, -25 + i * 0.6); g.quadraticCurveTo(-4 - i * 1.5, -22 + i, -6 - i * 0.6, -12); g.stroke(); }
          // the aviators: gold wire frame, a dark teardrop lens, the arm back to the ear
          g.fillStyle = 'rgba(20,30,40,0.92)'; g.beginPath(); g.moveTo(5, -14.4); g.quadraticCurveTo(12.6, -15.4, 12.4, -12.6); g.quadraticCurveTo(12, -9, 8.6, -9.4); g.quadraticCurveTo(5, -10, 5, -14.4); g.fill();
          g.strokeStyle = '#d8b048'; g.lineWidth = 0.7; g.stroke(); R.line(g, 5, -13.6, -1.6, -12.6, '#d8b048', 0.7);
          g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(9.4, -13.6, 1.6, 0.8);
        },
        // the big grin, teeth showing
        mouth(g) { g.fillStyle = '#f6f4ee'; g.beginPath(); g.moveTo(7.4, -5.6); g.quadraticCurveTo(10.6, -2.4, 12.8, -5.8); g.closePath(); g.fill(); R.line(g, 7.4, -5.6, 12.8, -5.8, 'rgba(120,40,35,0.8)', 0.6); },
      });
    },
  };
  return { golem, arnold, arnoldRed, george, muir, obama, harding, biden, FRONT, PORTRAIT, bellBody, crown };
})();
