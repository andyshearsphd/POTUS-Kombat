// POTUS Kombat: the roster (bodies, outfits, heads, moves, stats)
'use strict';
const ROSTER = (() => {
  const { R, PI, sh, dims, lit, fillLit, strokes, curls, eye, brow, humanHead, eyesF, humanFront, vNeck, belt } = KIT;

  // ---------- shared bits ----------
  const GOLD = '#c8a040', BRASS = '#d8b048', SHIRT = '#ece8de', BLACK = '#141418';
  const buttons = (g, x, y0, n, gap, c = BRASS, r = 1.1) => { for (let i = 0; i < n; i++) R.ball(g, x, y0 + i * gap, r, c); };
  // a weapon held in the front hand, pointing along the forearm
  function held(g, J, len, draw) {
    const A = J.AF, dx = A.wr[0] - A.el[0], dy = A.wr[1] - A.el[1], a = Math.atan2(dy, dx);
    g.save(); g.translate(A.wr[0], A.wr[1]); g.rotate(a); draw(g, len); g.restore();
  }
  // pince-nez glasses in profile and head on
  function pinceNez(g, gold) {
    g.strokeStyle = gold ? GOLD : '#1a1a1a'; g.lineWidth = 0.7;
    g.beginPath(); g.ellipse(9.4, -12.2, 2.3, 1.9, 0, 0, PI * 2); g.stroke(); g.beginPath(); g.ellipse(4.9, -12.3, 1.8, 1.7, 0, 0, PI * 2); g.stroke();
    g.fillStyle = 'rgba(200,225,255,0.18)'; g.beginPath(); g.ellipse(9.4, -12.2, 2.1, 1.7, 0, 0, PI * 2); g.fill();
    g.strokeStyle = gold ? 'rgba(200,160,64,0.8)' : 'rgba(30,30,30,0.7)'; g.lineWidth = 0.4; g.beginPath(); g.moveTo(6.8, -12); g.quadraticCurveTo(2, -4, -1.5, -9); g.stroke();
  }
  function pinceNezF(g, gold) {
    g.strokeStyle = gold ? GOLD : '#1a1a1a'; g.lineWidth = 0.7;
    for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 3.4, -12.6, 2.3, 1.9, 0, 0, PI * 2); g.stroke(); }
    R.line(g, -1.1, -12.8, 1.1, -12.8, gold ? GOLD : '#1a1a1a', 0.6);
  }

  // =====================================================================================
  // GEORGE WASHINGTON: the black velvet suit he wore to his second inauguration: lace jabot, cut-steel
  // buttons, black breeches, white silk stockings, dress sword, powdered hair tied back
  // =====================================================================================
  const NAVY = '#1c3466', BUFF = '#d6be86', SK_W = '#e8c0a2', VELV = '#201c22', STEEL = '#c8ccd6', LACE = '#f4f0e6';
  const washington = {
    id: 'washington', name: 'GEORGE WASHINGTON', short: 'WASHINGTON', him: 'HIM', k: 1.068, term: '1789 TO 1797',
    bio: 'First in war, first in peace, first to put you in the ground.',
    d: dims({ shW: 16, chest: 16, belly: 12, back: 11.5, thighR: 7.6, shR: 6 }),
    col: { torso: VELV, armU: VELV, armL: VELV, cuff: LACE, hand: SK_W, legU: VELV, legL: '#ece8de', foot: BLACK, neck: SK_W },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'cloth' },
    stats: { speed: 1.0, power: 1.06, weight: 1.06 },
    torsoDetail(g, d, st, L) {
      // velvet waistcoat with cut-steel buttons, coat edge with more steel buttons, a cascade of lace at the throat
      R.poly(g, [[d.chest * 0.3, -L * 0.98], [d.chest * 0.95, -L * 0.95], [d.chest * 0.95, -L * 0.05], [d.chest * 0.4, -L * 0.05]], '#2c262e');
      buttons(g, d.chest * 0.84, -L * 0.82, 7, L * 0.11, STEEL, 0.8);
      buttons(g, d.chest * 0.32, -L * 0.9, 5, L * 0.15, STEEL, 1);
      g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.ellipse(d.chest * 0.2, -L * 0.6, 4, L * 0.3, 0, 0, PI * 2); g.fill();
      R.poly(g, [[d.chest * 0.55, -L * 1.05], [d.chest * 1.0, -L * 1.0], [d.chest * 0.88, -L * 0.86], [d.chest * 0.62, -L * 0.88]], LACE);
      for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? LACE : '#e2ddd0'; g.beginPath(); g.ellipse(d.chest * (0.86 + (i % 2) * 0.06), -L * (0.88 - i * 0.05), 3, 2, 0, 0, PI * 2); g.fill(); }
      // dress sword hilt at the hip
      R.line(g, -d.back * 0.4, -L * 0.12, -d.back * 0.9, -L * 0.3, STEEL, 1.6); R.ball(g, -d.back * 0.95, -L * 0.32, 1.4, STEEL);
      R.line(g, -d.back * 1.0, -L * 0.15, d.chest * 0.2, -L * 0.15, 'rgba(255,255,255,0.06)', 1);
    },
    // coat tails behind the hips
    skirt(g, d, J) {
      const h = J.hip, kn = J.LB.knee, b = d.back;
      R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.2, h[1] - 4], [kn[0] - b * 0.4, kn[1] - 6], [kn[0] - b * 1.3, kn[1] - 2]], sh(VELV, -0.1));
      R.line(g, h[0] - b * 0.6, h[1] - 2, kn[0] - b * 1.6, kn[1] + 8, '#3a3a42', 1.6);
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'swing') return;
      // the cherry-tree hatchet
      // a real hatchet: a long wooden handle and a broad steel head, big enough to read mid-swing
      held(g, J, 34, (g, L) => {
        R.line(g, -6, 0, L, 0, '#3a2410', 4.6); R.line(g, -6, 0, L, 0, '#7a4e26', 3.2); R.line(g, -4, -0.8, L - 2, -0.8, 'rgba(255,220,170,0.35)', 0.8);
        g.fillStyle = '#5a5e66'; g.beginPath(); g.moveTo(L - 8, 2.5); g.lineTo(L + 2, 2.5); g.quadraticCurveTo(L + 10, -6, L + 6, -17); g.lineTo(L - 7, -8); g.closePath(); g.fill();
        g.fillStyle = '#c4c8d0'; g.beginPath(); g.moveTo(L - 6, 1.2); g.lineTo(L + 1, 1.2); g.quadraticCurveTo(L + 8, -6, L + 4.6, -15); g.lineTo(L - 5.5, -7.5); g.closePath(); g.fill();
        g.strokeStyle = '#f2f4f8'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(L + 2.6, 1); g.quadraticCurveTo(L + 9, -6, L + 5.4, -16); g.stroke();
      });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_W, chin: 2, nose: 1.5, eyeC: '#5a6a8a', browC: 'rgba(150,140,130,0.9)', cleanJaw: 1,
        back(g) {
          g.beginPath(); g.ellipse(-3, -16, 13.5, 13, 0, 0, PI * 2); fillLit(g, '#d8d4cc', -3, -16, 14, 0.2, -0.45);
          g.save(); g.clip(); strokes(g, -3, -16, 13, 12, 120, 7, PI + 0.2, 4, 0.18, 0.3); g.restore();
          // the queue, tied with a black ribbon
          R.line(g, -10, -9, -12.5, 1, '#d2cec4', 3.2); R.line(g, -10, -9, -12.5, 1, 'rgba(0,0,0,0.15)', 0.8);
          R.poly(g, [[-10.6, -7], [-14, -9.5], [-13.4, -4.6]], '#141414'); R.poly(g, [[-10.6, -7], [-7.6, -9.6], [-8, -4.6]], '#141414');
        },
        front(g) {
          g.beginPath(); g.moveTo(-7, -8); g.bezierCurveTo(-10.5, -20, -4, -29.5, 3, -29.5); g.bezierCurveTo(9.5, -29.5, 12.5, -26, 11.6, -21.5);
          g.quadraticCurveTo(8, -23, 4.5, -22.5); g.quadraticCurveTo(0.5, -21.5, -2, -17); g.quadraticCurveTo(-3.2, -12, -3, -8); g.closePath();
          fillLit(g, '#ece8e0', 2, -23, 12, 0.22, -0.45);
          g.save(); g.clip(); strokes(g, 2, -23, 11, 7, 90, 9, PI + 0.1, 4, 0.16, 0.3); g.restore();
          // the side rolls over the ear
          for (const y of [-15, -10.8]) { g.beginPath(); g.ellipse(-2.2, y, 3.6, 1.7, 0, 0, PI * 2); fillLit(g, '#f0ece4', -1.5, y, 4.4, 0.2, -0.4); g.strokeStyle = 'rgba(80,70,60,0.35)'; g.lineWidth = 0.5; g.stroke(); }
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.8, 1.2, 5); return; }
          R.line(g, 8.8, -4.9, 11.4, -5.3, 'rgba(90,30,25,0.9)', 0.9);
        },
      });
    },
    sp1: { kind: 'proj', name: 'SILVER DOLLAR SKIP', proj: { kind: 'dollar' } },
    sp2: { kind: 'swing', name: 'CHERRY TREE CHOP', mod: { style: 'chop', dmg: 13, fx: 'launch', vy: -720, vx: 170, spin: 1, box: [0, 60, 46, 130] } },
    fatals: [{ id: 'washington', name: 'CONTINENTAL VOLLEY' }],
  };

  // =====================================================================================
  // ABRAHAM LINCOLN: black frock coat, bow tie, chin beard, stovepipe hat
  // =====================================================================================
  const SK_L = '#d2a07c', LBLK = '#17171b';
  const lincoln = {
    id: 'lincoln', name: 'ABRAHAM LINCOLN', short: 'LINCOLN', him: 'HIM', k: 1.036, term: '1861 TO 1865', throw: 'hip',
    bio: 'Rail splitter, wrestler, lawyer. A house divided cannot stand. Neither can you.',
    d: dims({ thigh: 30, shin: 30, torso: 36, upper: 22, fore: 21, hipW: 10, shW: 14, chest: 13.5, belly: 10, back: 10, thighR: 6.2, kneeR: 4.4, ankleR: 3.2, shR: 5.2 }),
    col: { torso: LBLK, armU: LBLK, armL: LBLK, cuff: SHIRT, hand: SK_L, legU: '#1e1e24', legL: '#1e1e24', foot: '#0c0c0e', neck: SK_L },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' }, bicep: 0.12, calf: 0.15,
    stats: { speed: 1.02, power: 1.02, weight: 1.0 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.1, -L * 1.03], [d.chest * 0.9, -L * 1.03], [d.chest * 0.55, -L * 0.55]], SHIRT);
      R.poly(g, [[d.chest * 0.42, -L * 0.98], [d.chest * 0.9, -L * 1.03], [d.chest * 0.88, -L * 0.93]], BLACK);
      g.fillStyle = BLACK; g.beginPath(); g.ellipse(d.chest * 0.66, -L * 0.97, 3.2, 1.6, 0, 0, PI * 2); g.fill();
      R.poly(g, [[d.chest * 0.08, -L * 1.03], [d.chest * 0.48, -L * 0.52], [d.chest * 0.22, -L * 0.7]], '#26262c');
      R.poly(g, [[d.chest * 0.92, -L * 1.03], [d.chest * 0.6, -L * 0.48], [d.chest * 0.98, -L * 0.72]], '#26262c');
      buttons(g, d.chest * 0.62, -L * 0.42, 3, L * 0.1, '#2a2a30', 0.9);
      R.line(g, d.chest * 0.75, -L * 0.6, d.chest * 0.98, -L * 0.52, GOLD, 0.6);
    },
    // frock coat skirts down past the hips
    skirt(g, d, J) {
      const h = J.hip, kF = J.LF.knee, kB = J.LB.knee;
      const mid = [(kF[0] + kB[0]) / 2, (kF[1] + kB[1]) / 2], w = d.hipW;
      R.poly(g, [[h[0] - w * 1.15, h[1] - 8], [h[0] + w * 1.15, h[1] - 8], [mid[0] + w * 1.4 + (kF[0] - kB[0]) * 0.3, h[1] + (mid[1] - h[1]) * 0.75], [mid[0] - w * 1.5, h[1] + (mid[1] - h[1]) * 0.8]], '#1c1c22');
      R.line(g, mid[0] - w * 1.5, h[1] + (mid[1] - h[1]) * 0.8, h[0] - w * 1.15, h[1] - 8, 'rgba(255,255,255,0.06)', 1);
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_L, chin: 3.8, nose: 2.1, eyeC: '#4a4038', browC: 'rgba(20,14,8,1)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3.6, -14.5, 11, 11.5, 0, 0, PI * 2); fillLit(g, '#1c140c', -3.6, -15, 11, 0.12, -0.6); g.save(); g.clip(); strokes(g, -3.6, -15, 11, 11, 90, 4, PI * 0.6, 4, 0.35, 0.1); g.restore();
          // unruly ends over the collar
          g.fillStyle = '#1c140c'; for (const [x, y] of [[-12, -6], [-10.5, -3], [-8, -1.5]]) { g.beginPath(); g.ellipse(x, y, 2.4, 3.2, 0.4, 0, PI * 2); g.fill(); } },
        front(g) {
          // the long, lined face: deep-set eyes under a heavy brow, high cheekbones over hollow cheeks,
          // the deep line from nose to mouth, and the mole on the cheek
          g.fillStyle = 'rgba(60,25,10,0.32)'; g.beginPath(); g.ellipse(7.4, -12.4, 3.4, 1.9, 0, 0, PI * 2); g.fill();
          R.line(g, 4.4, -14.8, 10.8, -14.6, 'rgba(20,14,8,0.95)', 1.5);
          g.fillStyle = 'rgba(255,225,195,0.22)'; g.beginPath(); g.ellipse(7.2, -9.2, 3.2, 1.5, -0.2, 0, PI * 2); g.fill();
          g.fillStyle = 'rgba(70,30,15,0.18)'; g.beginPath(); g.ellipse(5.6, -5.2, 3, 2.6, 0, 0, PI * 2); g.fill();
          R.line(g, 11.6, -8.6, 10.2, -5.2, 'rgba(90,40,20,0.55)', 0.7);
          g.fillStyle = '#5a2e1e'; g.beginPath(); g.arc(9.2, -5.4, 0.75, 0, PI * 2); g.fill();
          // dark hair at the temple, under the hat
          g.fillStyle = '#1c140c'; g.beginPath(); g.moveTo(-2, -9.5); g.quadraticCurveTo(-3.6, -16, -1.6, -20); g.lineTo(3.4, -20); g.quadraticCurveTo(1.4, -16.5, 1, -9.5); g.closePath(); g.fill();
          if (st.noHat) return;
          // the stovepipe: sits down on the head just above the brow, crown a touch wider at the top, silk band at the base
          const by = -19.6;
          g.fillStyle = '#0a0a0e'; g.beginPath(); g.moveTo(-12.4, by + 0.6); g.quadraticCurveTo(1.6, by + 3.2, 15.6, by - 0.4); g.quadraticCurveTo(16.6, by - 2.4, 15, by - 2.6); g.quadraticCurveTo(1.6, by - 1, -11.6, by - 1.8); g.quadraticCurveTo(-13.4, by - 1.4, -12.4, by + 0.6); g.fill();
          g.beginPath(); g.moveTo(-8.6, by - 1.4); g.lineTo(-9.8, by - 26); g.quadraticCurveTo(1.6, by - 28, 13, by - 26.4); g.lineTo(12, by - 1.6); g.closePath();
          const gr = g.createLinearGradient(-9.8, 0, 13, 0); gr.addColorStop(0, '#050507'); gr.addColorStop(0.5, '#22222a'); gr.addColorStop(0.68, '#3a3a46'); gr.addColorStop(1, '#0a0a0e'); g.fillStyle = gr; g.fill();
          g.fillStyle = '#030304'; g.beginPath(); g.moveTo(-8.7, by - 2); g.lineTo(-8.9, by - 6.4); g.lineTo(12.2, by - 6.4); g.lineTo(12, by - 2); g.fill();
          g.fillStyle = 'rgba(255,255,255,0.09)'; g.fillRect(5.6, by - 25, 1.3, 18);
          g.fillStyle = '#111116'; g.beginPath(); g.ellipse(1.6, by - 26.4, 11.4, 1.8, 0, 0, PI * 2); g.fill();
        },
        beard(g) {
          // the chin curtain along the jaw, no mustache
          g.beginPath(); g.moveTo(-1.6, -9); g.quadraticCurveTo(-2.8, 0, 2.6, 5.8); g.quadraticCurveTo(8.8, 9.8, 12.6, 4.4); g.quadraticCurveTo(12.4, 1.8, 11.4, 0.4);
          g.quadraticCurveTo(8.2, 3.8, 5, 2.4); g.quadraticCurveTo(2, -1.6, 1.4, -9); g.closePath();
          fillLit(g, '#1c140c', 3, -1, 9, 0.12, -0.6); g.save(); g.clip(); strokes(g, 3, -1, 9, 8, 100, 5, 1.6, 2, 0.4, 0.12); g.restore();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -3.6, 1.4, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -2.8, 1.2, 5); return; }
          R.line(g, 9, -3.8, 11.6, -4, 'rgba(90,30,25,0.85)', 0.9);
        },
      });
    },
    sp1: { kind: 'proj', name: 'RAIL SPLITTER', proj: { kind: 'rail' } },
    sp3: { kind: 'proj', name: 'STOVEPIPE BOOMERANG', proj: { kind: 'stovepipe' } },
    fatals: [{ id: 'lincoln', name: 'HOUSE DIVIDED' }],
  };

  // =====================================================================================
  // THEODORE ROOSEVELT: African safari khakis with patch pockets and cartridge loops, pith helmet, pince-nez, mustache
  // =====================================================================================
  const KHAKI = '#b8a272', SK_T = '#e2ae8c';
  const teddy = {
    id: 'teddy', name: 'TEDDY ROOSEVELT', short: 'TEDDY', him: 'HIM', k: 1.017, term: '1901 TO 1909', throw: 'shoulder',
    bio: 'Speaks softly. Carries a big stick. Has never once spoken softly.',
    d: dims({ shW: 17, chest: 18, belly: 14, back: 13, thighR: 8, kneeR: 5.4, shR: 6.6, elbowR: 4.4, upper: 19, fore: 18 }),
    col: { torso: KHAKI, armU: KHAKI, armL: KHAKI, hand: SK_T, legU: '#8a7650', legL: '#5a3a1e', foot: '#2a1a0e', neck: SK_T },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' }, bicep: 0.35,
    stats: { speed: 0.98, power: 1.1, weight: 1.1 },
    torsoDetail(g, d, st, L) {
      // open safari collar, four patch pockets with flaps, cartridge loops, the leather belt
      R.poly(g, [[d.chest * 0.3, -L * 1.03], [d.chest * 0.82, -L * 1.03], [d.chest * 0.58, -L * 0.84]], SK_T);
      R.poly(g, [[d.chest * 0.16, -L * 1.06], [d.chest * 0.5, -L * 0.86], [d.chest * 0.32, -L * 0.98]], sh(KHAKI, 0.15));
      R.poly(g, [[d.chest * 0.96, -L * 1.06], [d.chest * 0.66, -L * 0.86], [d.chest * 0.86, -L * 0.98]], sh(KHAKI, 0.15));
      buttons(g, d.chest * 0.62, -L * 0.78, 5, L * 0.14, '#6a5a3a', 0.9);
      g.strokeStyle = 'rgba(70,55,30,0.55)'; g.lineWidth = 0.7;
      for (const [px, py, w, h] of [[0.68, 0.78, 6, 6], [0.68, 0.36, 6.4, 7]]) { g.strokeRect(d.chest * px, -L * py, w, h); g.strokeRect(d.chest * px, -L * py, w, 2); }
      g.fillStyle = '#c8a040'; for (let i = 0; i < 5; i++) g.fillRect(d.chest * 0.18 + i * 1.6, -L * 0.72, 1, 3);
      g.fillStyle = '#5a3e1e'; g.fillRect(-d.back * 1.2, -4, d.back * 1.2 + d.chest * 1.2, 4); g.fillStyle = BRASS; g.fillRect(d.chest * 0.75, -4.2, 3, 4);
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'swing') return;
      // the big stick
      held(g, J, 30, (g, L) => {
        R.line(g, -5, 0, L, 0, '#5a3a1a', 3.6); R.line(g, -5, -0.8, L, -0.8, 'rgba(255,220,180,0.15)', 1);
        for (let i = 0; i < 4; i++) R.ball(g, 4 + i * 7, i % 2 ? 1.6 : -1.6, 1.4, '#4a2e12');
        R.ball(g, L + 1, 0, 3.4, '#4a2e14');
      });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_T, chin: 1.2, nose: 0.4, eyeC: '#3a4a6a', browC: 'rgba(90,58,32,0.95)',
        back(g) { g.beginPath(); g.ellipse(-3, -17, 11.5, 11, 0, 0, PI * 2); fillLit(g, '#5a3a20', -3, -17, 12, 0.14, -0.55); g.save(); g.clip(); strokes(g, -3, -17, 11, 10, 70, 6, PI, 3, 0.3, 0.12); g.restore(); },
        front(g) {
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -5, -27.5, 2.5, -27.5); g.bezierCurveTo(8.5, -27.5, 11.5, -25, 11, -21.5);
          g.quadraticCurveTo(7, -22.2, 3.5, -21.6); g.quadraticCurveTo(-1, -20.5, -2.6, -16); g.quadraticCurveTo(-3.4, -12, -3.2, -9); g.closePath();
          fillLit(g, '#6a4426', 2, -22, 10, 0.16, -0.55); g.save(); g.clip(); strokes(g, 2, -22, 10, 6, 60, 8, PI + 0.3, 3, 0.3, 0.12); g.restore();
          pinceNez(g, true);
          if (!st.noHat) pithHelmetSide(g);
          if (st.move === 'rush') {
            // the ghost of a bull moose rides along on his head
            g.save(); g.globalAlpha = 0.55; g.strokeStyle = '#e8dcc0'; g.lineWidth = 2.2; g.lineCap = 'round';
            for (const sd of [-1, 1]) { const bx = 2 + sd * 4; g.beginPath(); g.moveTo(bx, -26); g.quadraticCurveTo(bx + 10, -34, bx + 18, -30); g.stroke(); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(bx + 6 + i * 3.5, -31 - i * 0.5); g.lineTo(bx + 8 + i * 3.5, -38 - (i % 2) * 2); g.stroke(); } }
            g.restore();
          }
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.2, -4.4, 1.6, 1.4, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.6, -3.6, 1.2, 5); }
          else { g.fillStyle = '#2a0606'; g.fillRect(8.4, -5.6, 3.8, 2); g.fillStyle = '#f2ecda'; g.fillRect(8.6, -5.6, 3.4, 1.3); g.fillStyle = 'rgba(60,40,30,0.5)'; for (let i = 0; i < 4; i++) g.fillRect(8.9 + i * 0.85, -5.6, 0.2, 1.3); }
          // the mustache
          g.beginPath(); g.moveTo(7.2, -7.8); g.quadraticCurveTo(10.5, -8.9, 13.4, -7.2); g.quadraticCurveTo(13.6, -5.4, 12.2, -5.0); g.quadraticCurveTo(10, -6.2, 7.6, -5.6); g.closePath();
          fillLit(g, '#6e4626', 10, -7, 4, 0.12, -0.5); g.save(); g.clip(); strokes(g, 10, -6.6, 3.5, 1.5, 24, 3, 1.4, 1.4, 0.35, 0.12); g.restore();
        },
      });
    },
    sp1: { kind: 'swing', name: 'BIG STICK', mod: { dmg: 15, vx: 380, vy: -400, t: [0.24, 0.1, 0.3], sfx: 'whoosh' } },
    sp2: { kind: 'rush', name: 'BULL MOOSE CHARGE', mod: { dmg: 13, speed: 380 } },
    fatals: [{ id: 'teddy', name: 'MOUNTED TROPHY' }],
  };

  // =====================================================================================
  // FRANKLIN D. ROOSEVELT: navy suit, naval cape and fedora (as at Yalta), pince-nez, cigarette holder, armored chair
  // =====================================================================================
  const SUITN = '#28324a', SK_F = '#e2b498';
  const fdr = {
    id: 'fdr', name: 'FRANKLIN D. ROOSEVELT', short: 'FDR', him: 'HIM', k: 1.076, term: '1933 TO 1945', throw: 'spin',
    chair: { metal: '#6a6e78', plate: '#3c4250', tire: '#18181a' },
    bio: 'Four terms, one armored chair, zero fear. The only thing you have to fear is him.',
    d: dims({ shW: 17, chest: 17, belly: 12.5, back: 12, shR: 6.6, elbowR: 4.6, wristR: 3.4, upper: 20, fore: 19, thighR: 5.8, kneeR: 4.2, ankleR: 3 }),
    col: { torso: SUITN, armU: SUITN, armL: SUITN, cuff: SHIRT, hand: SK_F, legU: SUITN, legL: SUITN, foot: BLACK, neck: SK_F },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' }, bicep: 0.4,
    stats: { speed: 0.96, power: 1.1, weight: 1.15 },
    // the naval cape hangs behind the shoulders
    behind(g, d, J) {
      const s = J.sh, h = J.hip;
      R.poly(g, [[s[0] - d.back * 0.5, s[1] - 3], [s[0] - d.back * 2.0, h[1] + 4], [h[0] + d.back * 0.2, h[1] + 2], [s[0] + d.chest * 0.2, s[1]]], '#161c2a');
      R.line(g, s[0] - d.back * 2.0, h[1] + 4, h[0] + d.back * 0.2, h[1] + 2, 'rgba(255,255,255,0.08)', 1);
    },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.12, -L * 1.03], [d.chest * 0.88, -L * 1.03], [d.chest * 0.55, -L * 0.55]], SHIRT);
      R.poly(g, [[d.chest * 0.48, -L * 0.98], [d.chest * 0.66, -L * 0.98], [d.chest * 0.62, -L * 0.5], [d.chest * 0.54, -L * 0.45], [d.chest * 0.46, -L * 0.52]], '#6a1a24');
      g.fillStyle = 'rgba(255,255,255,0.18)'; for (let i = 0; i < 5; i++) g.fillRect(d.chest * 0.48, -L * 0.92 + i * 4.5, 2.5, 0.7);
      R.poly(g, [[d.chest * 0.1, -L * 1.03], [d.chest * 0.46, -L * 0.48], [d.chest * 0.22, -L * 0.72]], '#323c56');
      R.poly(g, [[d.chest * 0.9, -L * 1.03], [d.chest * 0.62, -L * 0.45], [d.chest * 0.98, -L * 0.74]], '#323c56');
      g.fillStyle = SHIRT; g.fillRect(-d.back * 0.2, -L * 0.78, 4, 1.6);
      // cape clasp chain across the chest
      R.line(g, -d.back * 0.6, -L * 0.94, d.chest * 0.25, -L * 0.9, GOLD, 0.8);
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'flurry') return;
      // Four Freedoms Spin: the cane whips round and round
      const A = J.AF.wr, a = (st.mt || 0) * 38;
      g.save(); g.globalAlpha = 0.35; g.strokeStyle = '#e8e0c8'; g.lineWidth = 1.4;
      for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(J.sh[0], J.sh[1] + 8, 26 + i * 6, a + i, a + i + 2.2); g.stroke(); }
      g.restore();
      R.line(g, A[0], A[1], A[0] + Math.cos(a) * 28, A[1] + Math.sin(a) * 28, '#2a1a10', 2.2);
      R.ball(g, A[0] + Math.cos(a) * 28, A[1] + Math.sin(a) * 28, 1.8, GOLD);
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_F, chin: 2.8, nose: 0.8, eyeC: '#3a4a6a', browC: 'rgba(90,80,70,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 11.5, 11, 0, 0, PI * 2); fillLit(g, '#7a7470', -3, -16, 12, 0.18, -0.5); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 70, 5, PI + 0.2, 4, 0.25, 0.25); g.restore(); },
        front(g) {
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -5, -27.5, 1.5, -27.8); g.bezierCurveTo(5.5, -27.8, 7, -26.2, 6.2, -24.5);
          g.quadraticCurveTo(2.5, -23, -0.5, -20.5); g.quadraticCurveTo(-2.8, -15.5, -3, -9); g.closePath();
          fillLit(g, '#8a847e', 0, -22, 9, 0.2, -0.45); g.save(); g.clip(); strokes(g, 0, -22, 9, 6, 50, 9, PI + 0.2, 4, 0.2, 0.25); g.restore();
          pinceNez(g, false);
          if (!st.noHat) fedoraSide(g, '#4a4a4e');
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.6, 1.4, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          // big grin, then the jaunty cigarette holder tilted up
          g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(7, -5.8); g.quadraticCurveTo(9.8, -2.6, 12.2, -5.6); g.quadraticCurveTo(9.6, -5, 7, -5.8); g.fill();
          g.fillStyle = '#f2ecda'; g.fillRect(7.8, -5.6, 3.6, 1.2);
          R.line(g, 11, -5.2, 21, -12.5, '#141414', 1.1);
          R.line(g, 21, -12.5, 24.2, -14.6, '#f4f0e6', 1.3);
          R.ball(g, 24.6, -14.9, 0.9, '#ff5a20');
        },
      });
    },
    sp1: { kind: 'proj', name: 'ALPHABET SOUP', proj: { kind: 'letters' } },
    sp2: { kind: 'flurry', name: 'FOUR FREEDOMS SPIN', mod: { dmg: 2.6, t: [0.08, 0.8, 0.26] } },
    sp3: { kind: 'proj', name: 'CIGARETTE HOLDER EMBER', proj: { kind: 'ember' } },
    fatals: [{ id: 'fdr', name: 'NEW DEAL' }],
  };

  // =====================================================================================
  // THOMAS JEFFERSON: brown coat, red waistcoat, white cravat, sandy-red hair going gray, tied back
  // =====================================================================================
  const SK_J = '#e8b89a', JCOAT = '#4a3424', JVEST = '#8a2a1e', JHAIR = '#b88a6a';
  const jefferson = {
    id: 'jefferson', name: 'THOMAS JEFFERSON', short: 'JEFFERSON', him: 'HIM', k: 1.048, term: '1801 TO 1809',
    bio: 'Wrote that all men are created equal. Then he bought half a continent to fight in.',
    d: dims({ thigh: 29, shin: 28, torso: 35, shW: 14.5, chest: 14.5, belly: 11, back: 10.5, thighR: 6.8, shR: 5.4 }),
    col: { torso: JCOAT, armU: JCOAT, armL: JCOAT, cuff: SHIRT, hand: SK_J, legU: '#5a4430', legL: '#e8e2d4', foot: BLACK, neck: SK_J },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' },
    stats: { speed: 1.04, power: 0.98, weight: 0.98 },
    torsoDetail(g, d, st, L) {
      // red waistcoat under open lapels, white cravat
      R.poly(g, [[d.chest * 0.2, -L * 1.0], [d.chest * 0.9, -L * 0.98], [d.chest * 0.92, -L * 0.1], [d.chest * 0.3, -L * 0.1]], JVEST);
      buttons(g, d.chest * 0.62, -L * 0.82, 6, L * 0.12, '#d8c8a0', 0.8);
      R.poly(g, [[d.chest * 0.05, -L * 1.02], [d.chest * 0.4, -L * 0.98], [d.chest * 0.32, -L * 0.4], [d.chest * 0.1, -L * 0.5]], sh(JCOAT, 0.12));
      R.poly(g, [[d.chest * 0.45, -L * 1.06], [d.chest * 1.0, -L * 1.02], [d.chest * 0.88, -L * 0.82], [d.chest * 0.6, -L * 0.84]], SHIRT);
      R.poly(g, [[d.chest * 0.62, -L * 0.86], [d.chest * 0.84, -L * 0.84], [d.chest * 0.76, -L * 0.7]], '#f4f0e6');
      R.line(g, -d.back * 1.0, -L * 0.12, d.chest * 0.2, -L * 0.12, 'rgba(0,0,0,0.3)', 1);
    },
    skirt(g, d, J) {
      const h = J.hip, kn = J.LB.knee, b = d.back;
      R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.2, h[1] - 4], [kn[0] - b * 0.3, kn[1] - 8], [kn[0] - b * 1.2, kn[1] - 4]], sh(JCOAT, -0.15));
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'cgrab') return;
      // the deed to Louisiana, unrolled at arm's length
      held(g, J, 6, (g, L) => {
        g.fillStyle = '#e8dcb8'; g.fillRect(L - 2, -9, 12, 18); g.fillStyle = 'rgba(90,60,30,0.5)'; for (let i = 0; i < 5; i++) g.fillRect(L, -6 + i * 3, 8, 0.6);
        g.fillStyle = '#c8b48a'; g.fillRect(L - 3, -10, 14, 2.4); g.fillRect(L - 3, 8, 14, 2.4);
      });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_J, chin: 2.2, nose: 1.1, eyeC: '#6a7a6a', browC: 'rgba(150,100,70,0.9)', cleanJaw: 1,
        back(g) {
          g.beginPath(); g.ellipse(-3, -16, 13, 12.5, 0, 0, PI * 2); fillLit(g, JHAIR, -3, -16, 13, 0.2, -0.5);
          g.save(); g.clip(); strokes(g, -3, -16, 12, 11, 110, 11, PI + 0.3, 4, 0.22, 0.25); g.restore();
          R.line(g, -10, -9, -12, 0, sh(JHAIR, -0.1), 3); R.poly(g, [[-10.4, -7], [-13.6, -9.4], [-13, -4.8]], '#141414');
        },
        front(g) {
          g.beginPath(); g.moveTo(-7, -8); g.bezierCurveTo(-10.5, -20, -4, -29, 3, -29); g.bezierCurveTo(9, -29, 12, -25.5, 11.2, -21.5);
          g.quadraticCurveTo(7.5, -23.5, 4, -22.5); g.quadraticCurveTo(0, -21, -2.4, -16); g.quadraticCurveTo(-3.2, -12, -3, -8); g.closePath();
          fillLit(g, sh(JHAIR, 0.06), 2, -23, 12, 0.22, -0.45);
          g.save(); g.clip(); strokes(g, 2, -23, 11, 7, 90, 12, PI + 0.1, 4, 0.2, 0.3); g.restore();
          g.fillStyle = 'rgba(200,170,150,0.35)'; for (let i = 0; i < 6; i++) g.fillRect(-1 + i * 1.6, -26 + (i % 2), 1, 3);
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.6, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.8, 1.2, 5); return; }
          g.strokeStyle = 'rgba(100,35,30,0.9)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(8.6, -5.2); g.quadraticCurveTo(10, -4.6, 11.4, -5.4); g.stroke();
        },
      });
    },
    sp1: { kind: 'cgrab', name: 'LOUISIANA PURCHASE', mod: { hold: 'pull', range: 230, dmg: 12 } },
    sp2: { kind: 'proj', name: 'POLYGRAPH DOUBLE', proj: { kind: 'polygraph' } },
    fatals: [{ id: 'jefferson', name: 'WALL OF SEPARATION' }],
  };

  // =====================================================================================
  // ANDREW JACKSON: his general's uniform from the Battle of New Orleans: navy coat, high gold-embroidered
  // collar, gold epaulettes, white breeches, tall boots, the upswept white hair, hickory cane
  // =====================================================================================
  const SK_A = '#e0b496', JKBLK = '#1a1a20', JKHAIR = '#ece8e0', JGEN = '#1c2848';
  const cane = (g, L) => { R.line(g, -6, 0, L, 0, '#5a3a1e', 2.2); R.line(g, -6, -0.6, L, -0.6, 'rgba(255,220,170,0.18)', 0.8); for (let i = 0; i < 4; i++) R.ball(g, 2 + i * 6.5, i % 2 ? 1 : -1, 1.1, '#3a2410'); g.fillStyle = '#c8a040'; g.fillRect(-8, -1.8, 3, 3.6); };
  const jackson = {
    id: 'jackson', name: 'ANDREW JACKSON', short: 'JACKSON', him: 'HIM', k: 1.019, term: '1829 TO 1837',
    bio: 'Fought over a hundred duels, by his own count. Took a bullet to the chest and kept the bullet.',
    d: dims({ thigh: 29, shin: 29, torso: 35, shW: 14, chest: 13.5, belly: 10, back: 10, thighR: 6.2, kneeR: 4.4, shR: 5.2, elbowR: 3.6 }),
    col: { torso: JGEN, armU: JGEN, armL: JGEN, cuff: GOLD, hand: SK_A, legU: '#e8e4d8', legL: '#121214', foot: '#0c0c0e', neck: SHIRT },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'suit' },
    stats: { speed: 1.06, power: 1.04, weight: 0.92 },
    torsoDetail(g, d, st, L) {
      // high standing collar worked in gold, white stock, buff lapel facing, two rows of gilt buttons, gold epaulette
      R.poly(g, [[d.chest * 0.1, -L * 1.1], [d.chest * 0.9, -L * 1.08], [d.chest * 0.85, -L * 0.96], [d.chest * 0.15, -L * 0.98]], JGEN);
      g.strokeStyle = GOLD; g.lineWidth = 1; g.strokeRect(d.chest * 0.15, -L * 1.08, d.chest * 0.7, L * 0.1);
      for (let i = 0; i < 4; i++) R.ball(g, d.chest * (0.25 + i * 0.18), -L * 1.03, 0.9, '#e8c860');
      R.poly(g, [[d.chest * 0.55, -L * 0.98], [d.chest * 0.95, -L * 0.96], [d.chest * 0.78, -L * 0.86]], SHIRT);
      R.poly(g, [[d.chest * 0.3, -L * 0.96], [d.chest * 0.62, -L * 0.94], [d.chest * 0.62, -L * 0.3], [d.chest * 0.38, -L * 0.36]], '#d8c89a');
      buttons(g, d.chest * 0.32, -L * 0.86, 5, L * 0.12); buttons(g, d.chest * 0.66, -L * 0.86, 5, L * 0.12);
      g.fillStyle = GOLD; g.beginPath(); g.ellipse(-d.back * 0.1, -L * 1.0, 7, 2.6, 0, 0, PI * 2); g.fill();
      for (let i = 0; i < 7; i++) R.line(g, -d.back * 0.1 - 6 + i * 2, -L * 0.99, -d.back * 0.1 - 6.5 + i * 2.1, -L * 0.86, '#e0b850', 0.8);
    },
    skirt(g, d, J) {
      const h = J.hip, kn = J.LB.knee, b = d.back;
      R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.2, h[1] - 4], [kn[0] - b * 0.3, kn[1] - 4], [kn[0] - b * 1.3, kn[1]]], sh(JGEN, -0.12));
      R.line(g, kn[0] - b * 1.3, kn[1], kn[0] - b * 0.3, kn[1] - 4, '#d8c89a', 1.2);
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'flurry') return;
      // Hickory Cane Beatdown: the cane cracks down again and again
      const A = J.AF, a = Math.atan2(A.wr[1] - A.el[1], A.wr[0] - A.el[0]) + Math.sin((st.mt || 0) * 46) * 0.9 - 0.4;
      g.save(); g.translate(A.wr[0], A.wr[1]); g.rotate(a); cane(g, 30); g.restore();
      g.save(); g.globalAlpha = 0.3; g.strokeStyle = '#f0e8d0'; g.lineWidth = 1.2; g.beginPath(); g.arc(A.wr[0], A.wr[1], 28, a - 0.9, a + 0.2); g.stroke(); g.restore();
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_A, chin: 3.2, nose: 1.8, eyeC: '#4a6a8a', browC: 'rgba(200,195,185,0.95)',
        back(g) { g.beginPath(); g.ellipse(-3, -17, 12.5, 12, 0, 0, PI * 2); fillLit(g, JKHAIR, -3, -17, 13, 0.18, -0.45); g.save(); g.clip(); strokes(g, -3, -17, 12, 11, 100, 21, PI * 1.3, 5, 0.2, 0.3); g.restore(); },
        front(g) {
          // the famous upswept shock, standing straight up off the forehead
          const wind = st.wind || 0;
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-11, -20, -9, -30, -4 + wind, -36);
          g.quadraticCurveTo(2 + wind, -38, 7 + wind, -33); g.quadraticCurveTo(11, -28, 10.6, -22.5);
          g.quadraticCurveTo(7, -24, 4, -23); g.quadraticCurveTo(0.5, -21.5, -2, -17); g.quadraticCurveTo(-3.2, -12, -3, -9); g.closePath();
          fillLit(g, JKHAIR, 1, -27, 13, 0.22, -0.4);
          g.save(); g.clip(); strokes(g, 1, -28, 10, 9, 110, 22, -PI * 0.55, 6, 0.18, 0.35); g.restore();
          // the dueling scar across the brow
          R.line(g, 3.5, -19.5, 7.5, -17.6, 'rgba(150,60,50,0.55)', 0.7);
          g.fillStyle = 'rgba(60,20,10,0.25)'; g.beginPath(); g.ellipse(5.4, -6.2, 3.2, 3, 0, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          // the grim downturned line
          g.strokeStyle = 'rgba(90,30,25,0.95)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(8.6, -4.4); g.quadraticCurveTo(10, -5.4, 11.4, -4.6); g.stroke();
        },
      });
    },
    sp1: { kind: 'flurry', name: 'HICKORY CANE BEATDOWN', mod: { dmg: 2.8, t: [0.07, 0.7, 0.24] }, ai: [0, 80] },
    sp2: { kind: 'cgrab', name: 'SPOILS SYSTEM', mod: { hold: 'drain', dmg: 13 } },
    fatals: [{ id: 'jackson', name: 'OLD HICKORY' }],
  };


  function pithHelmetSide(g) {
    // sun helmet: the dome comes down over the whole skull, long brim front and back, a band, a vent on top
    const c = '#e2d6b2';
    g.beginPath(); g.moveTo(-15.4, -19.6); g.quadraticCurveTo(-16.4, -37.6, -2, -38.4); g.quadraticCurveTo(12.4, -37.6, 11.6, -19.6); g.closePath();
    const gr = g.createLinearGradient(-16, 0, 12, 0); gr.addColorStop(0, sh(c, -0.25)); gr.addColorStop(0.6, c); gr.addColorStop(1, sh(c, -0.2)); g.fillStyle = gr; g.fill();
    g.fillStyle = '#8a7650'; g.fillRect(-15.6, -23.8, 27.4, 2.6); R.ball(g, -2, -38.6, 1.5, sh(c, -0.1));
    g.beginPath(); g.ellipse(-1.6, -19.8, 20.4, 3, -0.05, 0, PI * 2); g.fillStyle = sh(c, -0.12); g.fill(); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(-8, -21.4, 16, 0.7);
  }

  function pithHelmetFront(g) {
    const c = '#e2d6b2';
    g.beginPath(); g.ellipse(0, -20.4, 17.8, 3.6, 0, 0, PI * 2); g.fillStyle = sh(c, -0.12); g.fill();
    g.beginPath(); g.moveTo(-12.8, -20.4); g.quadraticCurveTo(-13.6, -38, 0, -39); g.quadraticCurveTo(13.6, -38, 12.8, -20.4); g.closePath();
    const gr = g.createLinearGradient(-13, 0, 13, 0); gr.addColorStop(0, sh(c, -0.25)); gr.addColorStop(0.5, c); gr.addColorStop(1, sh(c, -0.25)); g.fillStyle = gr; g.fill();
    g.fillStyle = '#8a7650'; g.fillRect(-13, -24.4, 26, 2.6); R.ball(g, 0, -39.2, 1.5, sh(c, -0.1));
  }

  function fedoraSide(g, c) {
    // the crown sits down over the whole skull; the brim snaps down in front
    g.beginPath(); g.moveTo(-14.8, -20); g.lineTo(-13.8, -31.8); g.quadraticCurveTo(-6.4, -36.2, -1.2, -33.8); g.quadraticCurveTo(4, -36.6, 9.6, -32); g.lineTo(10.6, -20); g.closePath();
    const gr = g.createLinearGradient(-15, 0, 11, 0); gr.addColorStop(0, sh(c, -0.3)); gr.addColorStop(0.6, c); gr.addColorStop(1, sh(c, -0.25)); g.fillStyle = gr; g.fill();
    R.line(g, -3, -34.6, 1.6, -32.8, 'rgba(0,0,0,0.3)', 0.8);
    g.fillStyle = '#141414'; g.fillRect(-14.6, -23.6, 25, 2.8);
    g.beginPath(); g.moveTo(-19.6, -21.8); g.quadraticCurveTo(-2, -23.4, 17.4, -19.2); g.quadraticCurveTo(16.8, -17.4, -2, -19.4); g.quadraticCurveTo(-17.6, -19.6, -19.6, -21.8); g.closePath(); g.fillStyle = sh(c, -0.14); g.fill();
  }

  function fedoraFront(g, c) {
    g.beginPath(); g.moveTo(-19.4, -21.4); g.quadraticCurveTo(0, -24.6, 19.4, -21.4); g.quadraticCurveTo(18.4, -18.6, 0, -20); g.quadraticCurveTo(-18.4, -18.6, -19.4, -21.4); g.closePath(); g.fillStyle = sh(c, -0.14); g.fill();
    g.beginPath(); g.moveTo(-12, -21); g.lineTo(-11.4, -33); g.quadraticCurveTo(-5.6, -36.8, 0, -33.6); g.quadraticCurveTo(5.6, -36.8, 11.4, -33); g.lineTo(12, -21); g.closePath();
    const gr = g.createLinearGradient(-12, 0, 12, 0); gr.addColorStop(0, sh(c, -0.3)); gr.addColorStop(0.5, c); gr.addColorStop(1, sh(c, -0.3)); g.fillStyle = gr; g.fill();
    g.fillStyle = '#141414'; g.fillRect(-11.8, -24.6, 23.6, 2.8);
  }

  // a loud Hawaiian print: hibiscus, plumeria and palm leaves on teal
  function aloha(g, x0, y0, w, h) {
    let sd = 7; const rn = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < w * h / 26; i++) {
      const x = x0 + rn() * w, y = y0 + rn() * h, kind = rn();
      if (kind < 0.35) { g.fillStyle = '#2a6a3a'; g.beginPath(); g.ellipse(x, y, 3.4, 1.2, rn() * 3, 0, PI * 2); g.fill(); }
      else if (kind < 0.7) { g.fillStyle = rn() < 0.5 ? '#e8506a' : '#f08a3a'; for (let p = 0; p < 5; p++) { const a = p * PI * 0.4; g.beginPath(); g.ellipse(x + Math.cos(a) * 1.4, y + Math.sin(a) * 1.4, 1.5, 1, a, 0, PI * 2); g.fill(); } g.fillStyle = '#f8e060'; g.fillRect(x - 0.4, y - 0.4, 0.8, 0.8); }
      else { g.fillStyle = '#f4f0e6'; for (let p = 0; p < 5; p++) { const a = p * PI * 0.4; g.beginPath(); g.ellipse(x + Math.cos(a) * 1, y + Math.sin(a) * 1, 1.1, 0.7, a, 0, PI * 2); g.fill(); } g.fillStyle = '#f8d040'; g.fillRect(x - 0.3, y - 0.3, 0.6, 0.6); }
    }
  }
  // ---- hats: side-view painters work in head space (face toward +x, crown near y -28) ----
  function cowboyHatSide(g, c) {
    // a cattleman Stetson in profile: the crown pinched and sloping down at the front, a crease dipping along
    // the top; the near side of the brim curls up in the middle and the front tip dips a little
    g.beginPath(); g.moveTo(-14.6, -21); g.lineTo(-13.8, -35.4); g.quadraticCurveTo(-11.2, -40.6, -6, -40);
    g.quadraticCurveTo(-2.4, -37.4, 1, -38.8); g.quadraticCurveTo(6.2, -38.8, 9.8, -32.6); g.lineTo(10.6, -21); g.closePath();
    const gr = g.createLinearGradient(-15, 0, 11, 0); gr.addColorStop(0, sh(c, -0.3)); gr.addColorStop(0.55, c); gr.addColorStop(0.8, sh(c, 0.06)); gr.addColorStop(1, sh(c, -0.2)); g.fillStyle = gr; g.fill();
    // the pinch dent at the front and the crease along the top
    g.fillStyle = 'rgba(0,0,0,0.16)'; g.beginPath(); g.moveTo(4.6, -37.6); g.quadraticCurveTo(7.6, -33, 6.8, -29); g.quadraticCurveTo(8.8, -32, 9.6, -32.8); g.quadraticCurveTo(7.2, -36.8, 4.6, -37.6); g.closePath(); g.fill();
    R.line(g, -9, -39.2, 3.4, -38.2, 'rgba(0,0,0,0.22)', 0.8);
    g.fillStyle = '#3a2a1a'; g.fillRect(-14.2, -30.4, 24.4, 2.8);
    // the brim: flat underneath, the curled side rising in the middle, the back tip up a touch, the front tip down
    g.beginPath(); g.moveTo(-23.8, -24.4); g.quadraticCurveTo(-4, -18.8, 21, -21.6);
    g.quadraticCurveTo(12.4, -22.6, 6.6, -26.8); g.quadraticCurveTo(-3, -31, -12.6, -27.8); g.quadraticCurveTo(-18.6, -25.8, -23.8, -24.4); g.closePath();
    g.fillStyle = sh(c, -0.1); g.fill();
    g.strokeStyle = sh(c, 0.14); g.lineWidth = 0.8; g.beginPath(); g.moveTo(19.8, -21.8); g.quadraticCurveTo(12.4, -22.8, 6.6, -26.6); g.quadraticCurveTo(-3, -30.6, -12.6, -27.6); g.quadraticCurveTo(-18.6, -25.6, -23, -24.4); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-23.2, -24); g.quadraticCurveTo(-4, -18.6, 20.6, -21.4); g.stroke();
  }

  function cowboyHatFront(g, c) {
    g.beginPath(); g.moveTo(-22.4, -24.4); g.quadraticCurveTo(-18, -18.2, 0, -18.8); g.quadraticCurveTo(18, -18.2, 22.4, -24.4); g.quadraticCurveTo(18, -20.4, 0, -21); g.quadraticCurveTo(-18, -20.4, -22.4, -24.4); g.closePath(); g.fillStyle = sh(c, -0.14); g.fill();
    g.beginPath(); g.moveTo(-12.2, -20.4); g.lineTo(-11.6, -33.6); g.quadraticCurveTo(-5.6, -38, 0, -34.4); g.quadraticCurveTo(5.6, -38, 11.6, -33.6); g.lineTo(12.2, -20.4); g.closePath();
    const gr = g.createLinearGradient(-12, 0, 12, 0); gr.addColorStop(0, sh(c, -0.25)); gr.addColorStop(0.5, c); gr.addColorStop(1, sh(c, -0.25)); g.fillStyle = gr; g.fill();
    R.line(g, 0, -34.4, 0, -29.6, 'rgba(0,0,0,0.25)', 0.9); g.fillStyle = '#3a2a1a'; g.fillRect(-12, -23.8, 24, 2.6);
  }

  function slouchHatSide(g) {
    // Grant's black felt slouch hat: rounded crown, gold cord with acorn tassels, wide soft brim
    g.beginPath(); g.moveTo(-6.6, -23.4); g.quadraticCurveTo(-7.6, -35.4, 2.4, -36.4); g.quadraticCurveTo(12.4, -35.6, 11.6, -23.4); g.closePath();
    const gr = g.createLinearGradient(-7, 0, 12, 0); gr.addColorStop(0, '#060608'); gr.addColorStop(0.55, '#24242a'); gr.addColorStop(1, '#0a0a0c'); g.fillStyle = gr; g.fill();
    g.fillStyle = GOLD; g.fillRect(-6.6, -26.6, 18.2, 1.6); R.ball(g, 11.6, -24.8, 1.1, GOLD); R.ball(g, 12.4, -23.4, 1.1, GOLD);
    g.beginPath(); g.moveTo(-14.6, -22); g.quadraticCurveTo(2.5, -27.4, 19.4, -21.6); g.quadraticCurveTo(19.6, -19.4, 17.6, -19.8); g.quadraticCurveTo(2.5, -24.6, -13.4, -19.6); g.quadraticCurveTo(-15.6, -20, -14.6, -22); g.closePath();
    g.fillStyle = '#121216'; g.fill(); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(0, -24.6, 10, 0.7);
  }
  function slouchHatFront(g) {
    g.beginPath(); g.moveTo(-20, -23.4); g.quadraticCurveTo(0, -29, 20, -23.4); g.quadraticCurveTo(21, -20.6, 18, -20.8); g.quadraticCurveTo(0, -25, -18, -20.8); g.quadraticCurveTo(-21, -20.6, -20, -23.4); g.closePath(); g.fillStyle = '#121216'; g.fill();
    g.beginPath(); g.moveTo(-9.6, -24.6); g.quadraticCurveTo(-10.4, -37, 0, -37.6); g.quadraticCurveTo(10.4, -37, 9.6, -24.6); g.closePath();
    const gr = g.createLinearGradient(-10, 0, 10, 0); gr.addColorStop(0, '#060608'); gr.addColorStop(0.5, '#26262c'); gr.addColorStop(1, '#060608'); g.fillStyle = gr; g.fill();
    g.fillStyle = GOLD; g.fillRect(-9.8, -27.6, 19.6, 1.6); R.ball(g, -2, -25.6, 1.1, GOLD); R.ball(g, 2, -25.6, 1.1, GOLD);
  }
  // =====================================================================================
  // ULYSSES S. GRANT: Civil War field uniform: rumpled Union frock coat, three-star straps, slouch hat, sword, cigar
  // =====================================================================================
  const SK_G = '#d8a684', UBLUE = '#1e2a48', GBEARD = '#5a3a22';
  const grant = {
    id: 'grant', name: 'ULYSSES S. GRANT', short: 'GRANT', him: 'HIM', k: 0.988, term: '1869 TO 1877',
    bio: 'Unconditional Surrender Grant. Twenty cigars a day and not one retreat.',
    d: dims({ shW: 16, chest: 16, belly: 13, back: 12, thighR: 7.4, shR: 6, upper: 19, fore: 18 }),
    col: { torso: UBLUE, armU: UBLUE, armL: UBLUE, cuff: '#2a3658', hand: SK_G, legU: '#2a3450', legL: '#141414', foot: '#0c0c0c', neck: SK_G },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'suit' },
    stats: { speed: 0.98, power: 1.08, weight: 1.06 },
    torsoDetail(g, d, st, L) {
      // double row of brass buttons, half unbuttoned at the top, shoulder strap with stars
      R.poly(g, [[d.chest * 0.25, -L * 1.03], [d.chest * 0.85, -L * 1.03], [d.chest * 0.55, -L * 0.82]], '#e8e2d4');
      R.poly(g, [[d.chest * 0.55, -L * 0.82], [d.chest * 0.95, -L * 0.96], [d.chest * 0.85, -L * 0.7]], sh(UBLUE, 0.15));
      buttons(g, d.chest * 0.42, -L * 0.74, 6, L * 0.11); buttons(g, d.chest * 0.82, -L * 0.7, 6, L * 0.11);
      g.fillStyle = '#141c34'; g.fillRect(-d.back * 0.5, -L * 1.02, 11, 4.5); g.strokeStyle = GOLD; g.lineWidth = 0.8; g.strokeRect(-d.back * 0.5, -L * 1.02, 11, 4.5);
      g.fillStyle = '#e8d070'; for (let i = 0; i < 3; i++) g.fillRect(-d.back * 0.5 + 2 + i * 3.2, -L * 1.02 + 1.6, 1.3, 1.3);
      // rumples
      g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 0.8; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-d.back * 0.6 + i * 5, -L * 0.5 + i * 3); g.quadraticCurveTo(-d.back * 0.3 + i * 5, -L * 0.42 + i * 3, -d.back * 0.1 + i * 5, -L * 0.48 + i * 3); g.stroke(); }
      g.fillStyle = '#c8a040'; g.fillRect(-d.back * 1.1, -4, d.back * 1.1 + d.chest * 1.1, 2.4);
    },
    skirt(g, d, J) {
      const h = J.hip, kF = J.LF.knee, kB = J.LB.knee, mid = [(kF[0] + kB[0]) / 2, (kF[1] + kB[1]) / 2], w = d.hipW;
      R.poly(g, [[h[0] - w * 1.2, h[1] - 6], [h[0] + w * 1.2, h[1] - 6], [mid[0] + w * 1.3 + (kF[0] - kB[0]) * 0.25, h[1] + (mid[1] - h[1]) * 0.7], [mid[0] - w * 1.4, h[1] + (mid[1] - h[1]) * 0.75]], sh(UBLUE, -0.1));
      // officer's sword in its scabbard, slung from the belt and trailing behind
      const sx = h[0] - w * 0.6, sy = h[1] - 4;
      R.line(g, sx, sy, sx - 20 * d.k, sy + 34 * d.k, '#2a2a2e', 2.4); R.line(g, sx, sy, sx - 20 * d.k, sy + 34 * d.k, 'rgba(255,255,255,0.15)', 0.6);
      g.fillStyle = BRASS; g.fillRect(sx - 20 * d.k - 1.6, sy + 34 * d.k - 1, 3.2, 3); R.line(g, sx + 1, sy - 1, sx + 5, sy - 8, '#c8a040', 1.6); R.ball(g, sx + 5, sy - 8.4, 1.4, BRASS);
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_G, chin: 1.6, nose: 0.9, eyeC: '#4a5a7a', browC: 'rgba(70,45,25,0.95)',
        back(g) { g.beginPath(); g.ellipse(-3, -16, 11.5, 11, 0, 0, PI * 2); fillLit(g, GBEARD, -3, -16, 12, 0.15, -0.55); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 80, 31, PI, 4, 0.3, 0.12); g.restore(); },
        front(g) {
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -5, -27.5, 2, -27.5); g.bezierCurveTo(8, -27.5, 11, -25, 10.6, -21.5);
          g.quadraticCurveTo(6.5, -23, 2.5, -22); g.quadraticCurveTo(-1.5, -20.5, -2.8, -15.5); g.quadraticCurveTo(-3.4, -12, -3.2, -9); g.closePath();
          fillLit(g, GBEARD, 2, -22, 10, 0.15, -0.55); g.save(); g.clip(); strokes(g, 2, -22, 10, 6, 60, 32, PI + 0.3, 3, 0.3, 0.12); g.restore();
          if (!st.noHat) slouchHatSide(g);
        },
        beard(g) {
          // short, full beard and mustache
          g.beginPath(); g.moveTo(-1.6, -10); g.quadraticCurveTo(-3, 0, 3, 4.2); g.quadraticCurveTo(9, 6.4, 12, 1.4); g.quadraticCurveTo(12.6, -2, 12.2, -4.2);
          g.quadraticCurveTo(13.2, -6.4, 12.4, -7.6); g.quadraticCurveTo(10, -8.6, 7.6, -7.4); g.quadraticCurveTo(5, -7, 3, -9); g.quadraticCurveTo(1, -9.6, -1.6, -10); g.closePath();
          fillLit(g, GBEARD, 5, -2, 9, 0.12, -0.55); g.save(); g.clip(); strokes(g, 5, -2, 9, 7, 90, 33, 1.6, 2, 0.35, 0.12); g.restore();
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.4, 1.2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          // the cigar
          R.line(g, 10.6, -5, 17.4, -4.2, '#5a3418', 1.8); R.line(g, 10.6, -5.5, 17.4, -4.7, 'rgba(255,200,140,0.2)', 0.5); R.ball(g, 17.8, -4.2, 0.9, '#ff6a20');
        },
        mouth() {},
      });
    },
    sp1: { kind: 'proj', name: 'VICKSBURG BARRAGE', proj: { kind: 'mortar' } },
    sp2: { kind: 'cloud', name: 'CIGAR CLOUD', mod: { dmg: 6 } },
    fatals: [{ id: 'grant', name: 'LET US HAVE PEACE' }],
  };

  // =====================================================================================
  // GROVER CLEVELAND: big man in a black frock coat, gold watch chain, walrus mustache
  // =====================================================================================
  const SK_C = '#e8b29a', CHAIR = '#6a5a4a';
  const cleveland = {
    id: 'cleveland', name: 'GROVER CLEVELAND', short: 'CLEVELAND', him: 'HIM', k: 1.032, term: '1885 TO 1889, 1893 TO 1897',
    bio: 'Big Steve. Twenty-two and twenty-four. Vetoed everything, including your face.',
    d: dims({ shW: 17.5, chest: 17.5, belly: 18, back: 13.5, hipW: 12.5, thighR: 8.6, kneeR: 5.6, shR: 6.6, elbowR: 4.6, wristR: 3.5, upper: 19, fore: 18 }),
    col: { torso: '#18181e', armU: '#18181e', armL: '#18181e', cuff: SHIRT, hand: SK_C, legU: '#2a2a30', legL: '#2a2a30', foot: '#0c0c0e', neck: SK_C },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' }, bicep: 0.3,
    stats: { speed: 0.92, power: 1.12, weight: 1.22 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.12, -L * 1.03], [d.chest * 0.88, -L * 1.03], [d.chest * 0.55, -L * 0.62]], SHIRT);
      g.fillStyle = BLACK; g.beginPath(); g.ellipse(d.chest * 0.62, -L * 0.98, 3, 1.5, 0, 0, PI * 2); g.fill();
      // black waistcoat over the belly, with the gold watch chain
      R.poly(g, [[d.chest * 0.2, -L * 0.75], [d.chest * 0.95, -L * 0.8], [d.belly * 1.02, -L * 0.3], [d.chest * 0.9, -L * 0.02], [d.chest * 0.3, -L * 0.02]], '#24242c');
      buttons(g, d.chest * 0.8, -L * 0.62, 4, L * 0.13, '#3a3a44', 0.9);
      g.strokeStyle = GOLD; g.lineWidth = 0.8; g.beginPath(); g.moveTo(d.chest * 0.82, -L * 0.36); g.quadraticCurveTo(d.chest * 0.5, -L * 0.24, d.chest * 0.25, -L * 0.34); g.stroke(); R.ball(g, d.chest * 0.25, -L * 0.34, 1.4, GOLD);
      R.poly(g, [[d.chest * 0.08, -L * 1.03], [d.chest * 0.42, -L * 0.55], [d.chest * 0.2, -L * 0.72]], '#2a2a32');
    },
    skirt(g, d, J) {
      const h = J.hip, kn = J.LB.knee, b = d.back;
      R.poly(g, [[h[0] - b * 1.0, h[1] - 6], [h[0] - b * 0.2, h[1] - 4], [kn[0] - b * 0.3, kn[1] - 6], [kn[0] - b * 1.2, kn[1] - 2]], '#121218');
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_C, chin: 3.6, nose: 0.8, eyeC: '#4a5a6a', browC: 'rgba(80,65,50,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -15, 12, 11, 0, 0, PI * 2); fillLit(g, CHAIR, -3, -15, 12, 0.18, -0.5); g.save(); g.clip(); strokes(g, -3, -15, 11, 10, 60, 41, PI, 3, 0.3, 0.14); g.restore(); },
        front(g) {
          // thin hair combed across the dome, heavy jowls
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-9.5, -18, -6, -25.5, 1, -26); g.bezierCurveTo(5, -26.2, 7.5, -25, 7.8, -23.4);
          g.quadraticCurveTo(4, -23.8, 0.5, -22.6); g.quadraticCurveTo(-2.4, -18, -3, -9); g.closePath(); fillLit(g, CHAIR, 0, -21, 9, 0.18, -0.5);
          g.fillStyle = 'rgba(80,30,20,0.2)'; g.beginPath(); g.ellipse(6, -1, 5.5, 3, 0.2, 0, PI * 2); g.fill();
          g.fillStyle = 'rgba(255,220,200,0.12)'; g.beginPath(); g.ellipse(4, -24, 5, 2, 0, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.2, 1.2, 5); }
          // the walrus mustache, hiding the mouth
          g.beginPath(); g.moveTo(6.8, -8); g.quadraticCurveTo(10.6, -9.2, 13.6, -7.4); g.quadraticCurveTo(14.4, -4.4, 12.8, -3); g.quadraticCurveTo(10.6, -4.6, 8, -4); g.quadraticCurveTo(6.4, -5, 6.8, -8); g.closePath();
          fillLit(g, '#6a5644', 10, -6, 5, 0.14, -0.5); g.save(); g.clip(); strokes(g, 10, -6, 4, 2.5, 30, 42, 1.4, 1.8, 0.35, 0.15); g.restore();
        },
      });
    },
    sp1: { kind: 'proj', name: 'GOLD STANDARD', proj: { kind: 'goldbar' } },
    sp2: { kind: 'sneak', name: 'NONCONSECUTIVE', mod: { dmg: 12, steal: 0 } },
    fatals: [{ id: 'cleveland', name: "SHERIFF'S DROP" }],
  };

  // =====================================================================================
  // WILLIAM HOWARD TAFT: the biggest president, three-piece suit, upturned handlebar mustache
  // =====================================================================================
  const SK_TF = '#eab8a0', TSUIT = '#3a3a44', TVEST = '#5a5a66';
  const taft = {
    id: 'taft', name: 'WILLIAM HOWARD TAFT', short: 'TAFT', him: 'HIM', k: 1.048, term: '1909 TO 1913',
    bio: 'President, then Chief Justice. Three hundred and forty pounds of settled law.',
    d: dims({ shW: 18.5, chest: 19, belly: 22, back: 15, hipW: 13.5, thighR: 9.4, kneeR: 6, ankleR: 3.8, shR: 7, elbowR: 4.8, wristR: 3.6, upper: 19, fore: 18, neck: 4 }),
    col: { torso: TSUIT, armU: TSUIT, armL: TSUIT, cuff: SHIRT, hand: SK_TF, legU: TSUIT, legL: TSUIT, foot: '#0c0c0e', neck: SK_TF },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' }, bicep: 0.2,
    stats: { speed: 0.86, power: 1.16, weight: 1.32 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.12, -L * 1.03], [d.chest * 0.88, -L * 1.03], [d.chest * 0.55, -L * 0.68]], SHIRT);
      R.poly(g, [[d.chest * 0.42, -L * 0.98], [d.chest * 0.68, -L * 0.98], [d.chest * 0.6, -L * 0.72], [d.chest * 0.52, -L * 0.7]], '#2a3a5a');
      // grey waistcoat straining over the belly, buttons barely holding, watch chain
      R.poly(g, [[d.chest * 0.25, -L * 0.72], [d.chest * 0.95, -L * 0.8], [d.belly * 1.0, -L * 0.3], [d.chest * 0.95, -L * 0.0], [d.chest * 0.3, -L * 0.0]], TVEST);
      buttons(g, d.chest * 0.92, -L * 0.62, 5, L * 0.12, '#2a2a30', 1);
      g.strokeStyle = GOLD; g.lineWidth = 0.8; g.beginPath(); g.moveTo(d.belly * 0.95, -L * 0.3); g.quadraticCurveTo(d.chest * 0.55, -L * 0.18, d.chest * 0.3, -L * 0.28); g.stroke();
      R.poly(g, [[d.chest * 0.08, -L * 1.03], [d.chest * 0.42, -L * 0.6], [d.chest * 0.2, -L * 0.75]], '#44444e');
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_TF, chin: 4.2, nose: 0.6, eyeC: '#3a4a5a', browC: 'rgba(80,60,40,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -15, 12.5, 11.5, 0, 0, PI * 2); fillLit(g, '#4a3626', -3, -15, 12, 0.18, -0.5); g.save(); g.clip(); strokes(g, -3, -15, 12, 10, 50, 51, PI, 3, 0.3, 0.14); g.restore(); },
        front(g) {
          // short hair, high forehead, round full cheeks and a double chin
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-9.5, -18, -6, -25.5, 0.5, -26); g.bezierCurveTo(3.5, -26.2, 5, -25.4, 4.6, -24); g.quadraticCurveTo(1, -23, -1.6, -19); g.quadraticCurveTo(-3, -14, -3, -9); g.closePath(); fillLit(g, '#4a3626', 0, -21, 9, 0.18, -0.5);
          g.fillStyle = 'rgba(200,90,80,0.18)'; g.beginPath(); g.ellipse(6.5, -7, 3.6, 2.8, 0, 0, PI * 2); g.fill();
          g.fillStyle = 'rgba(80,30,20,0.22)'; g.beginPath(); g.ellipse(6, 2.4, 6, 2.4, 0.15, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.2, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.4, 1.2, 5); }
          // the handlebar mustache, ends turned up
          g.beginPath(); g.moveTo(7, -7.6); g.quadraticCurveTo(10.4, -8.8, 13, -7.6); g.quadraticCurveTo(15.6, -7.2, 16.4, -9.6); g.quadraticCurveTo(16.4, -6.2, 13.4, -5.4); g.quadraticCurveTo(10.6, -5.8, 8, -5.2); g.quadraticCurveTo(6.6, -5.8, 7, -7.6); g.closePath();
          fillLit(g, '#5a4230', 11, -7, 5, 0.14, -0.5); g.save(); g.clip(); strokes(g, 11, -7, 4.5, 1.8, 26, 52, 0.1, 2, 0.35, 0.15); g.restore();
        },
      });
    },
    sp1: { kind: 'leap', name: 'PRESIDENTIAL SLAM', mod: { dmg: 15, quake: 1 } },
    sp2: { kind: 'proj', name: 'ORDER IN THE COURT', proj: { kind: 'gavel' } },
    fatals: [{ id: 'taft', name: 'FORE!' }],
  };

  // =====================================================================================
  // CALVIN COOLIDGE: lean and buttoned up in a grey suit, pursed lips, Rebecca the raccoon in his coat
  // =====================================================================================
  const SK_CC = '#ecc0a4', CSUIT = '#4a525e', CHAIRC = '#8a6040';
  const coolidge = {
    id: 'coolidge', name: 'CALVIN COOLIDGE', short: 'COOLIDGE', him: 'HIM', k: 1.017, term: '1923 TO 1929',
    bio: 'Silent Cal. Says nothing. Does nothing. Will still beat you.',
    d: dims({ shW: 14, chest: 13.5, belly: 10.5, back: 10, thighR: 6.6, kneeR: 4.6, shR: 5.2 }),
    col: { torso: CSUIT, armU: CSUIT, armL: CSUIT, cuff: SHIRT, hand: SK_CC, legU: CSUIT, legL: CSUIT, foot: '#1a1410', neck: SK_CC },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' },
    stats: { speed: 1.0, power: 1.0, weight: 0.96 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.15, -L * 1.03], [d.chest * 0.85, -L * 1.03], [d.chest * 0.55, -L * 0.7]], SHIRT);
      R.poly(g, [[d.chest * 0.46, -L * 0.98], [d.chest * 0.64, -L * 0.98], [d.chest * 0.6, -L * 0.62], [d.chest * 0.52, -L * 0.58], [d.chest * 0.44, -L * 0.64]], '#3a2a3a');
      R.poly(g, [[d.chest * 0.1, -L * 1.03], [d.chest * 0.45, -L * 0.62], [d.chest * 0.22, -L * 0.76]], sh(CSUIT, 0.12));
      R.poly(g, [[d.chest * 0.9, -L * 1.03], [d.chest * 0.62, -L * 0.58], [d.chest * 0.98, -L * 0.76]], sh(CSUIT, 0.12));
      buttons(g, d.chest * 0.62, -L * 0.48, 3, L * 0.12, '#2a2e36', 0.9);
      // Rebecca's striped tail hanging out from under the coat
      for (let i = 0; i < 5; i++) R.ball(g, -d.back * 0.9 - i * 0.6, -L * 0.1 + i * 3, 2.2, i % 2 ? '#2a2420' : '#8a8078');
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_CC, chin: 2.6, nose: 2.2, eyeC: '#5a6a7a', browC: 'rgba(130,90,60,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 11.5, 11, 0, 0, PI * 2); fillLit(g, CHAIRC, -3, -16, 12, 0.18, -0.5); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 60, 61, PI + 0.2, 3, 0.28, 0.16); g.restore(); },
        front(g) {
          // thin hair parted and plastered flat
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -5, -27, 2, -27.2); g.bezierCurveTo(7, -27.2, 10, -25.4, 10, -22.6); g.quadraticCurveTo(5, -24, 1, -22.6); g.quadraticCurveTo(-2.4, -18, -3, -9); g.closePath();
          fillLit(g, CHAIRC, 1, -22, 10, 0.2, -0.5); g.save(); g.clip(); strokes(g, 1, -23, 9, 5, 50, 62, 0.05, 6, 0.25, 0.2); g.restore();
          R.line(g, 0, -27, 5, -25.6, 'rgba(255,230,200,0.3)', 0.6);
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.6, -4.6, 1.4, 1.2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(10, -3.8, 1.2, 5); return; }
          // the famous thin, pursed, silent mouth
          R.line(g, 9.2, -5, 11.6, -5.2, 'rgba(110,40,35,0.95)', 0.6); g.fillStyle = 'rgba(90,30,20,0.25)'; g.fillRect(9.2, -4.4, 2.2, 0.6);
        },
      });
    },
    sp1: { kind: 'proj', name: 'REBECCA THE RACCOON', proj: { kind: 'raccoon' } },
    sp2: { kind: 'blow', name: 'KEEP COOL', mod: { fx: 'slow', dmg: 5, slowT: 2.6, sfx: 'hiss' } },
    fatals: [{ id: 'coolidge', name: 'LAMPLIGHT OATH' }],
  };

  // =====================================================================================
  // HARRY S. TRUMAN: Key West vacation clothes: a loud Hawaiian shirt, cream slacks, white shoes, round glasses, the grin
  // =====================================================================================
  const SK_HT = '#e6b498', HSUIT = '#565a64', HAW = '#1e7a8a';
  const signDraw = (g, x, y, a, s = 1) => {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
    g.fillStyle = '#3a2412'; g.fillRect(-14, -6, 28, 12); g.fillStyle = '#5a3a1e'; g.fillRect(-14, -6, 28, 2);
    g.fillStyle = '#e8d8a8'; g.fillRect(-12, -4, 24, 8); g.fillStyle = '#2a1a0a'; g.font = '3.4px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('THE BUCK', 0, -0.6); g.fillText('STOPS HERE!', 0, 3); g.textAlign = 'left';
    g.restore();
  };
  const truman = {
    id: 'truman', name: 'HARRY S. TRUMAN', short: 'TRUMAN', him: 'HIM', k: 1.003, term: '1945 TO 1953',
    bio: 'Haberdasher from Missouri. He did not give them hell. He told the truth and they thought it was hell.',
    d: dims({ shW: 15.5, chest: 15.5, belly: 12, back: 11.5 }),
    col: { torso: HAW, armU: HAW, armL: SK_HT, cuff: SK_HT, hand: SK_HT, legU: '#e4dcc4', legL: '#e4dcc4', foot: '#f0ece4', neck: SK_HT },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'skin', legU: 'cloth', legL: 'cloth' },
    stats: { speed: 1.04, power: 1.04, weight: 1.0 },
    torsoDetail(g, d, st, L) {
      // the print, an open camp collar, coconut buttons, worn untucked
      aloha(g, -d.back * 1.3, -L * 1.05, d.back * 1.3 + d.chest * 1.3, L * 1.12);
      R.poly(g, [[d.chest * 0.3, -L * 1.03], [d.chest * 0.82, -L * 1.03], [d.chest * 0.58, -L * 0.8]], SK_HT);
      R.poly(g, [[d.chest * 0.14, -L * 1.06], [d.chest * 0.52, -L * 0.82], [d.chest * 0.3, -L * 0.98]], sh(HAW, 0.15));
      R.poly(g, [[d.chest * 0.96, -L * 1.06], [d.chest * 0.66, -L * 0.82], [d.chest * 0.86, -L * 0.98]], sh(HAW, 0.15));
      buttons(g, d.chest * 0.62, -L * 0.7, 4, L * 0.16, '#8a6a3a', 0.9);
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'parry') return;
      const A = J.AF; signDraw(g, A.wr[0] + 6, A.wr[1] - 2, -0.1);
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_HT, chin: 1.8, nose: 0.8, eyeC: '#4a5a6a', browC: 'rgba(120,110,100,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 11.5, 11, 0, 0, PI * 2); fillLit(g, '#8a8680', -3, -16, 12, 0.2, -0.5); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 60, 71, PI + 0.1, 4, 0.25, 0.2); g.restore(); },
        front(g) {
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -5, -27, 2, -27); g.bezierCurveTo(7, -27, 9.6, -25.4, 9.2, -23); g.quadraticCurveTo(4, -23.6, 0, -22); g.quadraticCurveTo(-2.6, -18, -3, -9); g.closePath();
          fillLit(g, '#9a968e', 1, -22, 10, 0.22, -0.45); g.save(); g.clip(); strokes(g, 1, -23, 9, 5, 50, 72, PI + 0.05, 6, 0.2, 0.25); g.restore();
          // round wire-rimmed glasses
          g.strokeStyle = '#2a2a2a'; g.lineWidth = 0.8; g.beginPath(); g.arc(9.2, -12.2, 2.5, 0, PI * 2); g.stroke(); g.beginPath(); g.arc(4.6, -12.3, 2.1, 0, PI * 2); g.stroke();
          g.fillStyle = 'rgba(210,230,255,0.22)'; g.beginPath(); g.arc(9.2, -12.2, 2.3, 0, PI * 2); g.fill();
          R.line(g, 6.7, -12.4, 7, -12.4, '#2a2a2a', 0.6); R.line(g, 2.6, -12.4, -1.5, -11.6, '#2a2a2a', 0.6);
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(7.6, -5.8); g.quadraticCurveTo(10, -3.4, 12, -5.8); g.quadraticCurveTo(10, -5.2, 7.6, -5.8); g.fill(); g.fillStyle = '#f2ecda'; g.fillRect(8.3, -5.7, 3.2, 1);
        },
      });
    },
    sp1: { kind: 'parry', name: 'THE BUCK STOPS HERE', mod: { word: 'THE BUCK STOPS HERE!' } },
    sp2: { kind: 'rise', name: "GIVE 'EM HELL", mod: { fire: true, dmg: 14 } },
    fatals: [{ id: 'truman', name: 'DEWEY DEFEATS TRUMAN' }, { id: 'truman_nuke', name: 'MUSHROOM CLOUD (85% HEALTH OR MORE)' }],
  };

  // =====================================================================================
  // JOHN F. KENNEDY: Hyannis Port sailing clothes: blue oxford shirt, sleeves rolled, khakis, boat shoes, sunglasses
  // =====================================================================================
  const SK_JK = '#e2aa86', JSUIT = '#1e2638', JHAIRK = '#6a4428', OXF = '#b8cce4';
  const jfk = {
    id: 'jfk', name: 'JOHN F. KENNEDY', short: 'JFK', him: 'HIM', k: 1.043, term: '1961 TO 1963',
    bio: 'Ask not what your country can do for you. Ask what he can do to you.',
    d: dims({ thigh: 28, shin: 27, shW: 15.5, chest: 15, belly: 11, back: 11, thighR: 7, shR: 5.6 }),
    col: { torso: OXF, armU: OXF, armL: SK_JK, cuff: sh(OXF, -0.05), hand: SK_JK, legU: '#c8b890', legL: '#c8b890', foot: '#6a4428', neck: SK_JK },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'skin', legU: 'cloth', legL: 'cloth' },
    stats: { speed: 1.08, power: 1.0, weight: 0.98 },
    torsoDetail(g, d, st, L) {
      // open button-down collar, placket, chest pocket, a woven belt
      R.poly(g, [[d.chest * 0.3, -L * 1.03], [d.chest * 0.82, -L * 1.03], [d.chest * 0.58, -L * 0.82]], SK_JK);
      R.poly(g, [[d.chest * 0.16, -L * 1.06], [d.chest * 0.5, -L * 0.84], [d.chest * 0.32, -L * 0.98]], sh(OXF, 0.12));
      R.poly(g, [[d.chest * 0.96, -L * 1.06], [d.chest * 0.66, -L * 0.84], [d.chest * 0.86, -L * 0.98]], sh(OXF, 0.12));
      R.line(g, d.chest * 0.6, -L * 0.8, d.chest * 0.6, -L * 0.04, 'rgba(60,80,110,0.4)', 0.8); buttons(g, d.chest * 0.6, -L * 0.72, 4, L * 0.16, '#f4f2ee', 0.7);
      g.strokeStyle = 'rgba(60,80,110,0.45)'; g.lineWidth = 0.7; g.strokeRect(d.chest * 0.72, -L * 0.74, 5, 5.4);
      g.strokeStyle = 'rgba(60,80,110,0.25)'; g.lineWidth = 0.4; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-d.back + i * 4, -L); g.lineTo(-d.back + i * 4, 0); g.stroke(); }
      g.fillStyle = '#2a3a6a'; g.fillRect(-d.back * 1.2, -4, d.back * 1.2 + d.chest * 1.2, 3.6); g.fillStyle = '#a82a2a'; for (let i = 0; i < 6; i++) g.fillRect(-d.back + i * 5, -3.2, 2.4, 2);
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_JK, chin: 1.6, nose: 0.6, eyeC: '#4a6a7a', browC: 'rgba(90,60,35,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -17, 12, 11.5, 0, 0, PI * 2); fillLit(g, JHAIRK, -3, -17, 12, 0.18, -0.5); g.save(); g.clip(); strokes(g, -3, -17, 12, 11, 90, 81, PI + 0.3, 5, 0.28, 0.18); g.restore(); },
        front(g) {
          // the full swept-over hair with the high side part
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10.5, -21, -6, -30, 2, -30.4); g.bezierCurveTo(9, -30.6, 13, -27, 12, -22.6); g.quadraticCurveTo(8.6, -24.6, 5, -23.4); g.quadraticCurveTo(1.4, -22.4, -1.4, -18); g.quadraticCurveTo(-3, -13, -3, -9); g.closePath();
          fillLit(g, JHAIRK, 2, -25, 11, 0.24, -0.45); g.save(); g.clip(); strokes(g, 2, -26, 10, 5, 80, 82, 0.15, 7, 0.25, 0.25); g.restore();
          R.line(g, -2, -29, 6, -28.4, 'rgba(255,220,180,0.25)', 0.8);
          if (!st.dead) { // wayfarer sunglasses
            g.fillStyle = '#121216'; g.beginPath(); g.moveTo(6.8, -14.2); g.lineTo(12.4, -14.4); g.lineTo(11.8, -10.8); g.lineTo(7.4, -10.6); g.closePath(); g.fill(); g.beginPath(); g.moveTo(3.2, -14); g.lineTo(5.6, -14.1); g.lineTo(5.4, -11); g.lineTo(3.6, -11); g.fill();
            R.line(g, 3.2, -13.6, -1.6, -12.6, '#121216', 0.9); g.fillStyle = 'rgba(160,190,230,0.35)'; g.fillRect(8, -13.6, 2, 1); }
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          // the wide grin
          g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(7, -5.8); g.quadraticCurveTo(10, -2.8, 12.4, -5.8); g.quadraticCurveTo(10, -5, 7, -5.8); g.fill(); g.fillStyle = '#f6f2e6'; g.fillRect(7.8, -5.7, 4, 1.2);
        },
      });
    },
    sp1: { kind: 'proj', name: 'HYANNIS SPIRAL', proj: { kind: 'football' } },
    sp2: { kind: 'rise', name: 'MOON SHOT UPPERCUT', mod: { fire: true, dmg: 13 } },
    fatals: [{ id: 'jfk_heart', name: 'ASK NOT' }, { id: 'jfk_moon', name: 'WE CHOOSE THE MOON' }, { id: 'jfk_pigs', name: 'BAY OF PIGS' }],
  };

  // =====================================================================================
  // LYNDON B. JOHNSON: six foot four in ranch khakis and a Stetson, big ears, long nose, slicked grey hair
  // =====================================================================================
  const SK_LB = '#dca88a', LSUIT = '#2c2e36', LHAIR = '#8a8680', RKH = '#b8a47a';
  const lbj = {
    id: 'lbj', name: 'LYNDON B. JOHNSON', short: 'LBJ', him: 'HIM', k: 1.02, term: '1963 TO 1969',
    bio: 'Gets so close you can count his fillings. By the time he lets go, you have voted for it.',
    d: dims({ thigh: 30, shin: 30, torso: 37, shW: 16.5, chest: 16, belly: 13.5, back: 12, thighR: 7.2, shR: 6, upper: 21, fore: 20 }),
    col: { torso: RKH, armU: RKH, armL: RKH, cuff: sh(RKH, -0.08), hand: SK_LB, legU: sh(RKH, -0.06), legL: sh(RKH, -0.06), foot: '#5a3418', neck: SK_LB },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' },
    stats: { speed: 0.98, power: 1.1, weight: 1.12 },
    torsoDetail(g, d, st, L) {
      // open-collared work shirt, two flap pockets, belt with a ranch buckle
      R.poly(g, [[d.chest * 0.3, -L * 1.03], [d.chest * 0.82, -L * 1.03], [d.chest * 0.58, -L * 0.84]], SK_LB);
      R.poly(g, [[d.chest * 0.16, -L * 1.06], [d.chest * 0.5, -L * 0.86], [d.chest * 0.32, -L * 0.98]], sh(RKH, 0.14));
      R.poly(g, [[d.chest * 0.96, -L * 1.06], [d.chest * 0.66, -L * 0.86], [d.chest * 0.86, -L * 0.98]], sh(RKH, 0.14));
      buttons(g, d.chest * 0.6, -L * 0.76, 5, L * 0.14, '#6a5a3a', 0.8);
      g.strokeStyle = 'rgba(70,55,30,0.5)'; g.lineWidth = 0.7; g.strokeRect(d.chest * 0.7, -L * 0.74, 6, 6); g.strokeRect(d.chest * 0.7, -L * 0.74, 6, 2);
      g.fillStyle = '#4a2e16'; g.fillRect(-d.back * 1.2, -5, d.back * 1.2 + d.chest * 1.2, 4.4); g.fillStyle = '#c8ccd4'; g.fillRect(d.chest * 0.58, -6, 6, 6.4); g.fillStyle = GOLD; g.fillRect(d.chest * 0.58 + 2, -4, 2, 2.4);
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_LB, chin: 3, nose: 2.6, eyeC: '#3a3a3a', browC: 'rgba(60,55,50,0.95)',
        back(g) { g.beginPath(); g.ellipse(-3, -16, 12, 11.5, 0, 0, PI * 2); fillLit(g, LHAIR, -3, -16, 12, 0.2, -0.5); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 70, 91, PI + 0.15, 6, 0.25, 0.22); g.restore(); },
        front(g) {
          // slicked straight back from a high forehead, and those ears
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -5, -27.5, 1, -27.6); g.bezierCurveTo(5, -27.6, 7, -26.6, 6.6, -25.2); g.quadraticCurveTo(2, -24.4, -1, -21.6); g.quadraticCurveTo(-3, -16, -3, -9); g.closePath();
          fillLit(g, LHAIR, 0, -22, 9, 0.22, -0.45); g.save(); g.clip(); strokes(g, 0, -23, 8, 5, 50, 92, PI + 0.05, 7, 0.22, 0.25); g.restore();
          g.beginPath(); g.ellipse(-1.6, -10.6, 3.4, 5.2, 0.15, 0, PI * 2); fillLit(g, sh(SK_LB, -0.06), -1.6, -10.6, 5); g.fillStyle = 'rgba(70,25,15,0.4)'; g.beginPath(); g.ellipse(-1.2, -10.4, 1.6, 3, 0.15, 0, PI * 2); g.fill();
          g.fillStyle = 'rgba(70,25,15,0.25)'; g.beginPath(); g.ellipse(5, -3.6, 3.4, 4.4, 0, 0, PI * 2); g.fill();
          R.line(g, 6.6, -16.2, 9.6, -16.4, 'rgba(70,25,15,0.35)', 0.5);
          if (!st.noHat) cowboyHatSide(g, '#c8b48a');
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.2, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.4, 1.2, 5); return; }
          g.strokeStyle = 'rgba(90,30,25,0.95)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(8.4, -4.6); g.quadraticCurveTo(10, -5.4, 11.4, -4.4); g.stroke();
        },
      });
    },
    sp1: { kind: 'cgrab', name: 'THE JOHNSON TREATMENT', mod: { hold: 'stun', dmg: 12, range: 52 } },
    sp2: { kind: 'cgrab', name: 'BEAGLE LIFT', mod: { hold: 'shake', dmg: 13 } },
    fatals: [{ id: 'lbj', name: 'ALL THE WAY' }],
  };

  // =====================================================================================
  // RICHARD NIXON: dark navy suit, the ski-slope nose, heavy brows, jowls and five o'clock shadow
  // =====================================================================================
  const SK_RN = '#dcaa8c', NSUIT = '#1c2236', NHAIR = '#2a2018';
  const tapeWhip = (g, L, mt) => {
    // the reel in the fist, the tape lashing out in a long curl
    // the tape: a wide brown ribbon with a shine, curling while cocked, snapping out straight on the strike
    const out = mt > 0.17, n = 16, wav = out ? 0.6 : 3;
    const pts = []; for (let i = 0; i <= n; i++) pts.push([6 + i * L / n, Math.sin(i * 0.8 + mt * 36) * (i * 0.08) * wav * (out ? 1 : 2) + (out ? 0 : i * 0.9)]);
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const [w, c] of [[4.2, '#1e1206'], [3, '#5a3416'], [1, 'rgba(230,190,130,0.6)']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts) g.lineTo(p[0], p[1]); g.stroke(); }
    if (out && mt < 0.33) { g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 1.4; for (const d of [-5, 0, 5]) { g.beginPath(); g.moveTo(pts[n][0] + 3, pts[n][1] + d); g.lineTo(pts[n][0] + 10, pts[n][1] + d * 1.6); g.stroke(); } }
    // the reel, bigger, with its spokes turning
    g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(0, 0, 7.5, 0, PI * 2); g.fill(); g.fillStyle = '#5a3416'; g.beginPath(); g.arc(0, 0, 5.4, 0, PI * 2); g.fill(); g.fillStyle = '#c8c8cc'; g.beginPath(); g.arc(0, 0, 2.6, 0, PI * 2); g.fill();
    g.fillStyle = '#2a2a30'; for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3 + mt * 30; g.beginPath(); g.arc(Math.cos(a) * 4, Math.sin(a) * 4, 1.4, 0, PI * 2); g.fill(); }
  };
  const nixon = {
    id: 'nixon', name: 'RICHARD NIXON', short: 'NIXON', him: 'HIM', k: 1.039, term: '1969 TO 1974',
    bio: 'Recorded everything. Erased eighteen and a half minutes. Do not ask what happened in them.',
    d: dims({ shW: 15.5, chest: 15.5, belly: 12, back: 11.5 }),
    col: { torso: NSUIT, armU: NSUIT, armL: NSUIT, cuff: SHIRT, hand: SK_RN, legU: NSUIT, legL: NSUIT, foot: '#0c0c0e', neck: SK_RN },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' },
    stats: { speed: 1.0, power: 1.04, weight: 1.02 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.15, -L * 1.03], [d.chest * 0.85, -L * 1.03], [d.chest * 0.55, -L * 0.62]], SHIRT);
      R.poly(g, [[d.chest * 0.48, -L * 0.98], [d.chest * 0.64, -L * 0.98], [d.chest * 0.62, -L * 0.56], [d.chest * 0.56, -L * 0.52], [d.chest * 0.5, -L * 0.56]], '#1a2a4a');
      g.fillStyle = 'rgba(200,40,40,0.5)'; for (let i = 0; i < 4; i++) g.fillRect(d.chest * 0.5, -L * 0.9 + i * 5, 2.4, 0.8);
      R.poly(g, [[d.chest * 0.1, -L * 1.03], [d.chest * 0.46, -L * 0.52], [d.chest * 0.22, -L * 0.76]], sh(NSUIT, 0.14));
      R.poly(g, [[d.chest * 0.9, -L * 1.03], [d.chest * 0.64, -L * 0.5], [d.chest * 0.98, -L * 0.76]], sh(NSUIT, 0.14));
      g.fillStyle = '#e8e8ec'; g.fillRect(d.chest * 0.8, -L * 0.88, 2.6, 1.6); g.fillStyle = '#c8202a'; g.fillRect(d.chest * 0.8, -L * 0.88, 2.6, 0.6);
      buttons(g, d.chest * 0.64, -L * 0.42, 2, L * 0.14, '#14182a', 0.9);
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'swing') return;
      held(g, J, 62, (g, L) => tapeWhip(g, (st.mt || 0) > 0.17 ? L : L * 0.45, st.mt || 0));
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_RN, chin: 2.4, nose: 3.2, eyeC: '#2a2018', browC: 'rgba(30,20,12,0.98)',
        back(g) { g.beginPath(); g.ellipse(-3, -16, 11.5, 11, 0, 0, PI * 2); fillLit(g, NHAIR, -3, -16, 12, 0.15, -0.55); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 70, 101, PI + 0.3, 5, 0.3, 0.14); g.restore(); },
        front(g) {
          // receding hairline with the widow's peak, combed back in waves
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -6, -28, 0, -28.2); g.bezierCurveTo(4, -28.2, 6.4, -27, 6, -25.4); g.quadraticCurveTo(3, -24, 1.6, -22.4); g.quadraticCurveTo(0, -23.6, -1.4, -21); g.quadraticCurveTo(-3.2, -15, -3, -9); g.closePath();
          fillLit(g, NHAIR, 0, -22, 9, 0.18, -0.55); g.save(); g.clip(); strokes(g, 0, -23, 8, 5, 50, 102, PI + 0.1, 6, 0.3, 0.16); g.restore();
          // heavy brows, jowls and the shadow
          R.line(g, 7, -14.8, 11, -14.4, '#1a120a', 1.6); R.line(g, 3.2, -14.8, 6, -15, '#1a120a', 1.3);
          g.fillStyle = 'rgba(40,40,60,0.18)'; g.beginPath(); g.ellipse(6.5, -1, 6, 4.6, 0, 0, PI * 2); g.fill();
          const jw = st.jowl || 0;
          g.beginPath(); g.ellipse(5.4 + jw * 0.3, 0.6, 4.6, 3.2, 0.3, 0, PI * 2); fillLit(g, sh(SK_RN, -0.04), 5.4, 0.6, 4.6, 0.15, -0.5);
          g.fillStyle = 'rgba(40,40,60,0.2)'; g.beginPath(); g.ellipse(5.4, 1.4, 4, 2.4, 0.3, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          g.strokeStyle = 'rgba(90,30,25,0.95)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(8.2, -4.4); g.quadraticCurveTo(10, -5.6, 11.6, -4.6); g.stroke();
        },
      });
    },
    sp1: { kind: 'swing', name: 'TAPE REEL WHIP', mod: { style: 'whip', dmg: 12, box: [0, 70, 56, 130], fx: 'stun', stun: 0.5, sfx: 'whoosh' } },
    sp2: { kind: 'proj', name: 'WHITE HOUSE BOWLING', proj: { kind: 'bowling' } },
    fatals: [{ id: 'nixon', name: 'THE 18 1/2-MINUTE GAP' }],
    yieldTo: { ford: 'ford' },   // any fatality Ford lands on Nixon is the pardon (Ford's script handles Nixon)
  };

  // =====================================================================================
  // RONALD REAGAN: ranch clothes from Rancho del Cielo: denim western shirt, jeans, big buckle, boots, white cowboy hat
  // =====================================================================================
  const SK_RR = '#e4a888', RDEN = '#6a8ab8', RJEAN = '#2a3c64', RHAIR = '#3a2414', RHAT = '#f2eee4';
  const reagan = {
    id: 'reagan', name: 'RONALD REAGAN', short: 'REAGAN', him: 'HIM', k: 1.061, term: '1981 TO 1989',
    bio: 'Hollywood leading man. Took a bullet and cracked jokes in surgery. Your move.',
    d: dims({ shW: 16.5, chest: 16.5, belly: 12, back: 12, thighR: 7.4, shR: 6.2 }),
    col: { torso: RDEN, armU: RDEN, armL: RDEN, cuff: sh(RDEN, -0.1), hand: SK_RR, legU: RJEAN, legL: RJEAN, foot: '#6a3a1a', neck: SK_RR },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' }, bicep: 0.3,
    stats: { speed: 1.0, power: 1.06, weight: 1.04 },
    torsoDetail(g, d, st, L) {
      // open collar, pointed western yoke, pearl snaps, snap-flap pockets, tooled belt with a big silver buckle
      R.poly(g, [[d.chest * 0.3, -L * 1.03], [d.chest * 0.82, -L * 1.03], [d.chest * 0.58, -L * 0.84]], SK_RR);
      R.poly(g, [[d.chest * 0.18, -L * 1.05], [d.chest * 0.52, -L * 0.88], [d.chest * 0.34, -L * 0.98]], sh(RDEN, 0.18));
      R.poly(g, [[d.chest * 0.94, -L * 1.05], [d.chest * 0.64, -L * 0.88], [d.chest * 0.84, -L * 0.98]], sh(RDEN, 0.18));
      g.strokeStyle = sh(RDEN, -0.3); g.lineWidth = 0.9; g.beginPath(); g.moveTo(-d.back * 0.9, -L * 0.8); g.lineTo(d.chest * 0.2, -L * 0.8); g.lineTo(d.chest * 0.5, -L * 0.7); g.lineTo(d.chest * 0.95, -L * 0.8); g.stroke();
      g.strokeStyle = 'rgba(230,230,240,0.35)'; g.lineWidth = 0.4; g.stroke();
      buttons(g, d.chest * 0.6, -L * 0.74, 5, L * 0.13, '#f4f0ea', 0.9);
      g.strokeStyle = sh(RDEN, -0.3); g.lineWidth = 0.7; g.beginPath(); g.moveTo(d.chest * 0.66, -L * 0.66); g.lineTo(d.chest * 0.98, -L * 0.66); g.lineTo(d.chest * 0.82, -L * 0.58); g.closePath(); g.stroke();
      R.ball(g, d.chest * 0.82, -L * 0.6, 0.7, '#f4f0ea');
      g.fillStyle = '#5a3418'; g.fillRect(-d.back * 1.2, -5, d.back * 1.2 + d.chest * 1.2, 5); g.fillStyle = 'rgba(255,220,170,0.25)'; for (let i = 0; i < 8; i++) g.fillRect(-d.back + i * 3.6, -3.4, 1.6, 1.6);
      g.fillStyle = '#c8ccd4'; g.fillRect(d.chest * 0.6, -6.4, 6.4, 7.4); g.fillStyle = '#e8ecf4'; g.fillRect(d.chest * 0.6 + 1, -5.4, 4.4, 5.4); g.fillStyle = GOLD; g.fillRect(d.chest * 0.6 + 2.4, -4, 1.6, 2.4);
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_RR, chin: 2, nose: 0.8, eyeC: '#3a4a6a', browC: 'rgba(60,35,20,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -17, 12, 11.5, 0, 0, PI * 2); fillLit(g, RHAIR, -3, -17, 12, 0.2, -0.5); g.save(); g.clip(); strokes(g, -3, -17, 11, 10, 70, 111, PI + 0.2, 6, 0.25, 0.2); g.restore(); },
        front(g) {
          // the pompadour, mostly under the hat now
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10.5, -21, -6, -29, 2, -29.4); g.bezierCurveTo(9, -29.6, 12.6, -26.6, 11.4, -22.6); g.quadraticCurveTo(8, -23.8, 4, -22.8); g.quadraticCurveTo(0, -21.6, -2, -17); g.quadraticCurveTo(-3, -13, -3, -9); g.closePath();
          fillLit(g, RHAIR, 3, -25, 11, 0.26, -0.45); g.save(); g.clip(); strokes(g, 3, -26, 9, 4, 60, 112, 0.1, 7, 0.22, 0.3); g.restore();
          g.fillStyle = 'rgba(220,80,70,0.22)'; g.beginPath(); g.ellipse(6.4, -6.6, 3.4, 2.6, 0, 0, PI * 2); g.fill();
          if (!st.noHat) cowboyHatSide(g, RHAT);
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(7.6, -5.6); g.quadraticCurveTo(10, -3.6, 12, -5.8); g.quadraticCurveTo(10, -5, 7.6, -5.6); g.fill(); g.fillStyle = '#f4f0e4'; g.fillRect(8.2, -5.6, 3.4, 1);
        },
      });
    },
    sp1: { kind: 'proj', name: 'STAR WARS LASER', proj: { kind: 'laser' } },
    sp2: { kind: 'proj', name: 'JELLY BEAN SPRAY', proj: { kind: 'jellybeans' }, ai: [0, 140] },
    fatals: [{ id: 'reagan', name: 'TEAR DOWN THIS WALL' }],
  };

  // =====================================================================================
  // JIMMY CARTER: the beige cardigan from his 1977 fireside talk, white shirt and tie, grey slacks, sandy hair, the big grin
  // =====================================================================================
  const SK_JC = '#e6b090', DENIM = '#4a6a9a', KHK = '#b8a47a', JCHAIR = '#b89a6a', CARD = '#c8ac80';
  const hammer = (g, L) => { R.line(g, -4, 0, L, 0, '#8a6034', 2.2); g.fillStyle = '#5a5e66'; g.fillRect(L - 2, -6, 4, 9); g.beginPath(); g.moveTo(L - 2, -6); g.quadraticCurveTo(L - 9, -7, L - 12, -2); g.lineTo(L - 9, -3); g.quadraticCurveTo(L - 6, -5, L - 2, -4); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(L + 1, -6, 1, 9); };
  const carter = {
    id: 'carter', name: 'JIMMY CARTER', short: 'CARTER', him: 'HIM', k: 1.01, term: '1977 TO 1981',
    bio: 'Peanut farmer from Plains, Georgia. Builds houses. Will also build you a coffin.',
    d: dims({ shW: 15, chest: 15, belly: 11, back: 11 }),
    col: { torso: CARD, armU: CARD, armL: CARD, cuff: SHIRT, hand: SK_JC, legU: '#5a5a62', legL: '#5a5a62', foot: '#2a1e14', neck: SK_JC },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' },
    stats: { speed: 1.06, power: 0.98, weight: 0.98 },
    torsoDetail(g, d, st, L) {
      // the cardigan's deep V over a white shirt and tie, its buttons, pockets and knit texture
      R.poly(g, [[d.chest * 0.18, -L * 1.03], [d.chest * 0.92, -L * 1.03], [d.chest * 0.6, -L * 0.42]], SHIRT);
      R.poly(g, [[d.chest * 0.52, -L * 0.98], [d.chest * 0.66, -L * 0.98], [d.chest * 0.64, -L * 0.5], [d.chest * 0.59, -L * 0.46], [d.chest * 0.54, -L * 0.5]], '#2a3a5a');
      R.poly(g, [[d.chest * 0.4, -L * 1.03], [d.chest * 0.8, -L * 1.03], [d.chest * 0.6, -L * 0.94]], SHIRT);
      R.line(g, d.chest * 0.18, -L * 1.03, d.chest * 0.6, -L * 0.42, sh(CARD, -0.18), 2.2); R.line(g, d.chest * 0.92, -L * 1.03, d.chest * 0.6, -L * 0.42, sh(CARD, -0.18), 2.2);
      buttons(g, d.chest * 0.62, -L * 0.36, 3, L * 0.12, '#6a5030', 1);
      g.strokeStyle = 'rgba(90,70,40,0.25)'; g.lineWidth = 0.5; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(-d.back + i * 3.2, -L * 0.9); g.lineTo(-d.back + i * 3.2, 0); g.stroke(); }
      g.strokeStyle = 'rgba(90,70,40,0.45)'; g.lineWidth = 0.7; g.strokeRect(d.chest * 0.7, -L * 0.3, 6, 5);
      g.fillStyle = sh(CARD, -0.1); g.fillRect(-d.back * 1.2, -4, d.back * 1.2 + d.chest * 1.2, 4); g.fillStyle = 'rgba(90,70,40,0.3)'; for (let i = 0; i < 14; i++) g.fillRect(-d.back * 1.2 + i * 2.4, -4, 0.6, 4);
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'flurry') return;
      // Habitat Hammer: three big nail-driving blows
      const A = J.AF, a = Math.atan2(A.wr[1] - A.el[1], A.wr[0] - A.el[0]) - 0.5 + Math.abs(Math.sin((st.mt || 0) * 22)) * 1.2;
      g.save(); g.translate(A.wr[0], A.wr[1]); g.rotate(a); hammer(g, 20); g.restore();
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_JC, chin: 1.6, nose: 1.2, eyeC: '#4a6a8a', browC: 'rgba(130,100,60,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 12, 11.5, 0, 0, PI * 2); fillLit(g, JCHAIR, -3, -16, 12, 0.2, -0.5); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 70, 121, PI + 0.4, 5, 0.22, 0.25); g.restore(); },
        front(g) {
          // feathered sandy hair over the brow
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10.5, -20, -6, -28.6, 2, -28.8); g.bezierCurveTo(8, -29, 11.4, -26.4, 11, -22.4); g.quadraticCurveTo(8, -21.6, 5, -21.8); g.quadraticCurveTo(1, -21.6, -1.6, -17.6); g.quadraticCurveTo(-3, -13, -3, -9); g.closePath();
          fillLit(g, JCHAIR, 2, -24, 11, 0.24, -0.45); g.save(); g.clip(); strokes(g, 2, -25, 9, 4, 60, 122, 0.4, 7, 0.2, 0.3); g.restore();
          g.fillStyle = 'rgba(200,90,70,0.15)'; g.beginPath(); g.ellipse(6.4, -6.4, 3.2, 2.4, 0, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          // the famous toothy grin
          g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(6.6, -6); g.quadraticCurveTo(10, -2.2, 12.6, -6); g.quadraticCurveTo(10, -5.2, 6.6, -6); g.fill();
          g.fillStyle = '#fbf8ee'; g.beginPath(); g.moveTo(7, -5.9); g.quadraticCurveTo(10, -3.4, 12.2, -5.9); g.quadraticCurveTo(10, -5.3, 7, -5.9); g.fill();
          g.fillStyle = 'rgba(120,100,80,0.4)'; for (let i = 0; i < 5; i++) g.fillRect(7.8 + i * 0.9, -5.8, 0.2, 1.6);
        },
      });
    },
    sp1: { kind: 'proj', name: 'PEANUT BARRAGE', proj: { kind: 'peanuts' } },
    sp2: { kind: 'flurry', name: 'HABITAT HAMMER', mod: { dmg: 4.4, t: [0.08, 0.5, 0.26] }, ai: [0, 80] },
    fatals: [{ id: 'carter', name: 'PEANUT GRINDER' }],
  };

  // =====================================================================================
  // JOHN ADAMS: short and stout, bald crown with powdered side hair and a queue, dark brown
  // coat and waistcoat, white cravat, breeches and white stockings
  // =====================================================================================
  const SK_AD = '#e8b49a', ACOAT = '#3a2a20', AVEST = '#6a4c32', AHAIR = '#bcb6ac';
  const adams = {
    id: 'adams', name: 'JOHN ADAMS', short: 'ADAMS', him: 'HIM', k: 0.974, term: '1797 TO 1801',
    bio: 'He defended the redcoats of the Boston Massacre in court. He will not be defending you.',
    d: dims({ shW: 16.5, chest: 17, belly: 17, back: 12.5, hipW: 12, thighR: 8.4, shR: 6.4 }),
    col: { torso: ACOAT, armU: ACOAT, armL: ACOAT, cuff: LACE, hand: SK_AD, legU: ACOAT, legL: '#ece8de', foot: BLACK, neck: SK_AD },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'cloth' }, bicep: 0.15,
    stats: { speed: 0.94, power: 1.1, weight: 1.16 },
    torsoDetail(g, d, st, L) {
      // the waistcoat over the round belly, brass buttons, the coat's edge, a white cravat at the throat
      R.poly(g, [[d.chest * 0.25, -L * 0.96], [d.chest * 0.95, -L * 0.92], [d.belly * 1.02, -L * 0.4], [d.chest * 0.9, -L * 0.02], [d.chest * 0.3, -L * 0.02]], AVEST);
      buttons(g, d.chest * 0.88, -L * 0.8, 6, L * 0.12, BRASS, 0.9);
      R.line(g, d.chest * 0.28, -L * 0.98, d.chest * 0.3, -L * 0.02, sh(ACOAT, -0.3), 1.2);
      R.poly(g, [[d.chest * 0.5, -L * 1.05], [d.chest * 1.0, -L * 1.0], [d.chest * 0.9, -L * 0.84], [d.chest * 0.6, -L * 0.86]], LACE);
      g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.ellipse(d.chest * 0.5, -L * 0.45, 5, L * 0.28, 0, 0, PI * 2); g.fill();
    },
    skirt(g, d, J) {
      const h = J.hip, kn = J.LB.knee, b = d.back;
      R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.2, h[1] - 4], [kn[0] - b * 0.4, kn[1] - 10], [kn[0] - b * 1.2, kn[1] - 6]], sh(ACOAT, -0.12));
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'cgrab') return;
      // the Sedition Act, rolled up and ready to stuff in a mouth
      held(g, J, 12, (g, L) => { g.fillStyle = '#ece0bc'; g.fillRect(L - 8, -3, 14, 6); g.fillStyle = '#c8b890'; g.fillRect(L - 8, -3, 2, 6); g.fillRect(L + 4, -3, 2, 6); g.fillStyle = '#8a1a1a'; g.fillRect(L - 1, -3.4, 1.4, 6.8); });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_AD, chin: 3.6, nose: 1.0, eyeC: '#4a4a5a', browC: 'rgba(120,110,100,0.95)', cleanJaw: 1,
        back(g) {
          // powdered hair round the back and sides only, the crown bald; the queue in a black ribbon
          g.beginPath(); g.ellipse(-6.5, -11, 8, 8.5, 0, 0, PI * 2); fillLit(g, AHAIR, -6, -12, 9, 0.2, -0.45);
          g.save(); g.clip(); strokes(g, -6, -11, 8, 8, 70, 13, PI + 0.3, 3, 0.18, 0.3); g.restore();
          R.line(g, -12, -8, -14, 1, '#d2cec4', 3); R.poly(g, [[-12.6, -6], [-15.6, -8.5], [-15, -3.8]], '#141414'); R.poly(g, [[-12.6, -6], [-9.8, -8.6], [-10, -3.8]], '#141414');
        },
        front(g) {
          // the tufts over the ear, a thin fringe across the shiny crown
          for (const [y, w] of [[-14.5, 3.2], [-10.2, 2.8]]) { g.beginPath(); g.ellipse(-3, y, w, 2, -0.2, 0, PI * 2); fillLit(g, '#c8c2b8', -2.6, y, w + 1, 0.18, -0.4); g.strokeStyle = 'rgba(80,70,60,0.3)'; g.lineWidth = 0.5; g.stroke(); }
          g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(1, -25, 4, 1.6, -0.2, 0, PI * 2); g.fill();
          g.fillStyle = 'rgba(200,90,80,0.22)'; g.beginPath(); g.ellipse(6.6, -7, 3.6, 2.8, 0, 0, PI * 2); g.fill();
          g.fillStyle = 'rgba(80,30,20,0.24)'; g.beginPath(); g.ellipse(5.6, 2.6, 6.4, 2.6, 0.15, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.2, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.6, -3.6, 1.2, 5); return; }
          // the famous scowl: a small mouth turned down at the corner
          R.line(g, 8.2, -4.2, 11, -4.8, 'rgba(110,40,35,0.95)', 0.9); R.line(g, 8.2, -4.2, 7.6, -3.4, 'rgba(110,40,35,0.7)', 0.7);
        },
      });
    },
    sp1: { kind: 'proj', name: 'OLD IRONSIDES BROADSIDE', proj: { kind: 'cannonball' } },
    sp2: { kind: 'cgrab', name: 'SEDITION ACT', mod: { hold: 'stun', silence: 3.5, word: 'SEDITION! NO SPECIALS', dmg: 9 } },
    fatals: [{ id: 'adams', name: 'MIDNIGHT JUDGES' }],
  };

  // =====================================================================================
  // WILLIAM HENRY HARRISON: the hero of Tippecanoe and the Thames in his War of 1812 general's
  // uniform: dark blue coat with gold epaulettes and buttons, high collar, buff sash, white breeches, tall boots
  // =====================================================================================
  const SK_WH = '#e2b09a', WHCOAT = '#1c2a4c', WHHAIR = '#a8a49c';
  const harrison = {
    id: 'harrison', name: 'WILLIAM HENRY HARRISON', short: 'HARRISON', him: 'HIM', k: 0.989, term: '1841',
    bio: 'The hero of Tippecanoe. Rode a giant rolling campaign ball into office, then served thirty-one days. Hits hard. Does not last long.',
    d: dims({ shW: 15.5, chest: 15, belly: 11.5, back: 11, thighR: 7, shR: 5.6 }),
    col: { torso: WHCOAT, armU: WHCOAT, armL: WHCOAT, cuff: GOLD, hand: SK_WH, legU: '#ece6d4', legL: '#141418', foot: BLACK, neck: '#f0ece4' },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'cloth', legL: 'suit', neck: 'cloth' },
    stats: { speed: 0.96, power: 1.12, weight: 1.0, frail: 1.15 },
    torsoDetail(g, d, st, L) {
      // the high gold-laced collar, two rows of gilt buttons, the sash, an epaulette on the shoulder
      R.poly(g, [[d.chest * 0.2, -L * 1.08], [d.chest * 0.9, -L * 1.06], [d.chest * 0.86, -L * 0.96], [d.chest * 0.3, -L * 0.96]], sh(WHCOAT, -0.1));
      g.strokeStyle = GOLD; g.lineWidth = 0.8; g.beginPath(); g.moveTo(d.chest * 0.24, -L * 1.0); g.lineTo(d.chest * 0.88, -L * 1.0); g.stroke();
      buttons(g, d.chest * 0.5, -L * 0.86, 6, L * 0.12, BRASS, 1); buttons(g, d.chest * 0.84, -L * 0.86, 6, L * 0.12, BRASS, 1);
      g.fillStyle = '#d6be86'; g.fillRect(-d.back * 1.1, -L * 0.2, d.back * 1.1 + d.chest * 1.15, L * 0.1); R.poly(g, [[-d.back * 0.9, -L * 0.15], [-d.back * 1.2, L * 0.15], [-d.back * 0.7, L * 0.15]], '#d6be86');
      g.fillStyle = GOLD; g.beginPath(); g.ellipse(-d.back * 0.1, -L * 1.0, 6, 2.6, 0.1, 0, PI * 2); g.fill();
      g.strokeStyle = '#e8c860'; g.lineWidth = 0.8; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-d.back * 0.1 - 5 + i * 2, -L * 0.98); g.lineTo(-d.back * 0.1 - 5.4 + i * 2, -L * 0.86); g.stroke(); }
    },
    skirt(g, d, J) {
      const h = J.hip, kn = J.LB.knee, b = d.back;
      R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.1, h[1] - 4], [kn[0] - b * 0.2, kn[1] - 10], [kn[0] - b * 1.1, kn[1] - 8]], sh(WHCOAT, -0.1));
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_WH, chin: 2.8, nose: 1.8, eyeC: '#4a5a6a', browC: 'rgba(130,125,118,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 11.5, 11.5, 0, 0, PI * 2); fillLit(g, WHHAIR, -3, -16, 12, 0.2, -0.5); g.save(); g.clip(); strokes(g, -3, -16, 11, 11, 70, 33, 0.4, 4, 0.22, 0.2); g.restore(); },
        front(g) {
          // grey hair brushed forward over the temples
          g.beginPath(); g.moveTo(-7, -8); g.bezierCurveTo(-10, -20, -4, -28.6, 3, -28.6); g.bezierCurveTo(8, -28.6, 10.6, -26, 10.6, -22.4); g.quadraticCurveTo(8, -23.6, 6.6, -21); g.quadraticCurveTo(4.6, -22.6, 2.6, -20); g.quadraticCurveTo(-1.4, -17, -3, -8); g.closePath();
          fillLit(g, '#b8b4ac', 2, -23, 11, 0.22, -0.45); g.save(); g.clip(); strokes(g, 2, -23, 10, 6, 60, 34, 0.3, 5, 0.2, 0.25); g.restore();
          g.fillStyle = 'rgba(70,30,15,0.18)'; g.beginPath(); g.ellipse(5.6, -6.6, 2.6, 3.4, 0, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          R.line(g, 8.4, -4.6, 11.4, -4.6, 'rgba(110,40,35,0.9)', 0.8);
        },
      });
    },
    sp1: { kind: 'proj', name: 'HARD CIDER KEG', proj: { kind: 'keg' } },
    sp2: { kind: 'proj', name: 'HARD CIDER BARREL', proj: { kind: 'cider' } },
    fatals: [{ id: 'harrison', name: 'KEEP THE BALL ROLLING' }],
  };

  // =====================================================================================
  // DWIGHT D. EISENHOWER: the waist-length wool "Ike jacket" in olive drab, five-star insignia,
  // ribbons, khaki shirt and tie; bald with a fringe and the famous grin
  // =====================================================================================
  const SK_IK = '#e8b296', OD = '#5e5a3c', ODK = '#4a4630', IKHAIR = '#a89878';
  const fiveStars = (g, x, y, r) => { for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * PI * 2 / 5; star(g, x + Math.cos(a) * r, y + Math.sin(a) * r, 1.4, '#e8d070'); } };
  function star(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
  const ike = {
    id: 'ike', name: 'DWIGHT D. EISENHOWER', short: 'IKE', him: 'HIM', k: 1.025, term: '1953 TO 1961',
    bio: 'Supreme Allied Commander. Planned the largest invasion in history. Planning yours took less time.',
    d: dims({ shW: 16, chest: 15.5, belly: 12, back: 11.5, thighR: 7.4, shR: 5.8 }),
    col: { torso: OD, armU: OD, armL: OD, cuff: OD, hand: SK_IK, legU: ODK, legL: ODK, foot: '#3a2416', neck: SK_IK },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'cloth' },
    stats: { speed: 1.0, power: 1.06, weight: 1.04 },
    torsoDetail(g, d, st, L) {
      // khaki shirt collar and tie, the jacket's flapped chest pocket, ribbons, the fitted waistband
      R.poly(g, [[d.chest * 0.3, -L * 1.03], [d.chest * 0.85, -L * 1.03], [d.chest * 0.6, -L * 0.82]], '#b8a47a');
      R.poly(g, [[d.chest * 0.52, -L * 1.0], [d.chest * 0.66, -L * 1.0], [d.chest * 0.62, -L * 0.8], [d.chest * 0.56, -L * 0.8]], '#7a6a48');
      R.poly(g, [[d.chest * 0.12, -L * 1.06], [d.chest * 0.5, -L * 0.8], [d.chest * 0.3, -L * 0.98]], sh(OD, 0.12));
      R.poly(g, [[d.chest * 0.96, -L * 1.06], [d.chest * 0.7, -L * 0.8], [d.chest * 0.88, -L * 0.98]], sh(OD, 0.12));
      g.strokeStyle = 'rgba(30,28,16,0.55)'; g.lineWidth = 0.7; g.strokeRect(d.chest * 0.62, -L * 0.7, 6, 6); g.beginPath(); g.moveTo(d.chest * 0.62, -L * 0.7 + 2.2); g.lineTo(d.chest * 0.62 + 6, -L * 0.7 + 2.2); g.stroke();
      const rib = ['#a8202a', '#2a4a8a', '#e8c040', '#3a7a4a', '#e8e4dc', '#7a2a6a'];
      for (let i = 0; i < 6; i++) { g.fillStyle = rib[i]; g.fillRect(d.chest * 0.1 + (i % 3) * 2.6, -L * 0.74 + ((i / 3) | 0) * 1.8, 2.4, 1.6); }
      g.fillStyle = sh(OD, -0.2); g.fillRect(-d.back * 1.1, -L * 0.12, d.back * 1.1 + d.chest * 1.1, L * 0.12); buttons(g, d.chest * 0.8, -L * 0.06, 1, 0, BRASS, 1.1);
      fiveStars(g, -d.back * 0.2, -L * 0.95, 2.6);
    },
    frontHand(g, d, J, st) {
      if (st.move === 'rush') {
        // the Interstate unrolls under him as he charges: blacktop, a dashed yellow line
        g.fillStyle = '#2a2a2e'; g.fillRect(-120, -4, 136, 7); g.fillStyle = '#c8c4b8'; g.fillRect(-120, -4, 136, 0.8); g.fillRect(-120, 2.4, 136, 0.8);
        const o = ((st.mt || 0) * 400) % 20; g.fillStyle = '#e8c030'; for (let x = -120 + o; x < 16; x += 20) g.fillRect(x, -0.6, 10, 1.4);
        // the red, white and blue shield sign
        g.fillStyle = '#1e3a8a'; g.beginPath(); g.moveTo(-100, -26); g.lineTo(-86, -26); g.lineTo(-86, -16); g.quadraticCurveTo(-93, -10, -100, -16); g.closePath(); g.fill(); g.fillStyle = '#b82020'; g.fillRect(-100, -26, 14, 3); g.fillStyle = '#fff'; g.font = '5px Anton, Impact, sans-serif'; g.fillText('56', -97, -16.5); g.fillStyle = '#8a8a8a'; g.fillRect(-93.6, -10, 1.2, 10);
      }
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_IK, chin: 1.8, nose: 0.9, eyeC: '#3a5a8a', browC: 'rgba(170,140,100,0.9)', cleanJaw: 1,
        back(g) { g.save(); g.beginPath(); g.rect(-20, -16, 30, 20); g.clip(); g.beginPath(); g.ellipse(-4, -13, 10.5, 8.5, 0, 0, PI * 2); fillLit(g, IKHAIR, -4, -13, 10, 0.22, -0.45); g.restore(); },
        front(g) {
          // the fringe above the ear under the steel helmet: an M1 with five stars painted on the front
          g.beginPath(); g.ellipse(-3.4, -13.4, 3.4, 2.4, -0.3, 0, PI * 2); fillLit(g, '#a89878', -3, -13.4, 4, 0.18, -0.4);
          if (!st.noHat) {
            g.beginPath(); g.moveTo(-14, -15.5); g.bezierCurveTo(-14, -31, 12, -34, 13.4, -18); g.quadraticCurveTo(14.6, -16.4, 13, -15.6); g.quadraticCurveTo(0, -17.6, -14, -15.5); g.closePath(); fillLit(g, '#55553a', 0, -26, 14, 0.2, -0.5);
            g.strokeStyle = '#3a3a26'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-14.6, -15.2); g.quadraticCurveTo(0, -17.8, 14, -15.4); g.stroke();
            for (let i = 0; i < 5; i++) star(g, 2.4 + i * 1.9, -25.6 + Math.abs(i - 2) * 0.5, 1.15, '#e8d070');
            R.line(g, -3, -15, 2, -2, 'rgba(60,50,30,0.7)', 0.7);
          }
          if (st.noHat) { g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.ellipse(1.6, -25, 5, 2, -0.15, 0, PI * 2); g.fill(); }
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          // the grin
          g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(6.8, -6); g.quadraticCurveTo(10, -2.4, 12.6, -6.2); g.quadraticCurveTo(10, -5.2, 6.8, -6); g.fill(); g.fillStyle = '#f6f2e6'; g.fillRect(7.6, -6, 4.6, 1.3);
          R.line(g, 6.2, -7.4, 6.8, -5.4, 'rgba(120,50,35,0.5)', 0.6);
        },
      });
    },
    sp1: { kind: 'proj', name: 'FIVE-STAR STRIKE', proj: { kind: 'fivestar' } },
    sp2: { kind: 'rush', name: 'INTERSTATE CHARGE', mod: { dmg: 12, speed: 390 } },
    fatals: [{ id: 'ike', name: 'INTERSTATE' }],
  };

  // =====================================================================================
  // GEORGE H. W. BUSH: tall and lean in a plain grey suit, white shirt, navy tie; grey hair with a side part
  // =====================================================================================
  const SK_GB = '#e4b298', GSUIT = '#62666e', GBHAIR = '#c4c0b8', GTIE = '#1e2a5a';
  const bush = {
    id: 'bush', name: 'GEORGE H. W. BUSH', short: 'BUSH', him: 'HIM', k: 1.041, term: '1989 TO 1993',
    bio: 'Navy pilot at twenty, shot down and fished out of the Pacific. Skydiving at ninety.',
    d: dims({ thigh: 29, shin: 28, shW: 15.5, chest: 14.5, belly: 11, back: 11, thighR: 6.8, shR: 5.4 }),
    col: { torso: GSUIT, armU: GSUIT, armL: GSUIT, cuff: SHIRT, hand: SK_GB, legU: GSUIT, legL: GSUIT, foot: '#121214', neck: SK_GB },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' },
    stats: { speed: 1.06, power: 1.0, weight: 1.0 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.12, -L * 1.03], [d.chest * 0.88, -L * 1.03], [d.chest * 0.55, -L * 0.62]], SHIRT);
      R.poly(g, [[d.chest * 0.46, -L * 0.98], [d.chest * 0.64, -L * 0.98], [d.chest * 0.62, -L * 0.6], [d.chest * 0.54, -L * 0.58]], GTIE);
      g.fillStyle = 'rgba(200,40,50,0.7)'; for (let i = 0; i < 4; i++) g.fillRect(d.chest * 0.48, -L * (0.92 - i * 0.08), d.chest * 0.14, 0.8);
      R.poly(g, [[d.chest * 0.06, -L * 1.03], [d.chest * 0.44, -L * 0.6], [d.chest * 0.2, -L * 0.78]], sh(GSUIT, 0.14));
      buttons(g, d.chest * 0.6, -L * 0.48, 2, L * 0.16, '#3a3c42', 1);
      g.strokeStyle = 'rgba(30,30,36,0.4)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(d.chest * 0.2, -L * 0.3); g.lineTo(d.chest * 0.7, -L * 0.3); g.stroke();
      R.poly(g, [[d.chest * 0.72, -L * 0.84], [d.chest * 0.86, -L * 0.84], [d.chest * 0.84, -L * 0.78]], '#e8e4dc');
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'blow') return;
      // READ MY LIPS: a giant pair of lips shouting, rings of sound rolling out
      const x = 24, y = -d.thigh - d.shin - d.torso * 0.6, m = st.mt || 0;
      g.fillStyle = '#c82a3a'; g.beginPath(); g.moveTo(x - 10, y); g.quadraticCurveTo(x - 5, y - 9, x, y - 5); g.quadraticCurveTo(x + 5, y - 9, x + 10, y); g.quadraticCurveTo(x, y + 10, x - 10, y); g.fill();
      g.fillStyle = '#2a0606'; g.beginPath(); g.ellipse(x, y + 0.6, 7, 2.6 + Math.sin(m * 40) * 1.2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#f6f2e6'; g.fillRect(x - 5, y - 1.6, 10, 1.2);
      for (let i = 0; i < 3; i++) { const r = 8 + ((m * 90 + i * 12) % 36); g.strokeStyle = `rgba(255,240,200,${0.7 * (1 - r / 44)})`; g.lineWidth = 1.6; g.beginPath(); g.arc(x + 6, y, r, -0.8, 0.8); g.stroke(); }
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_GB, chin: 2.6, nose: 1.2, eyeC: '#4a6a8a', browC: 'rgba(150,145,138,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16.5, 11.5, 11, 0, 0, PI * 2); fillLit(g, st.young ? '#8a8379' : GBHAIR, -3, -17, 12, 0.2, -0.5); g.save(); g.clip(); strokes(g, -3, -17, 11, 10, 70, 47, PI + 0.2, 4, 0.2, 0.2); g.restore(); },
        front(g) {
          // side part, the hair swept over and back
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -21, -6, -29.6, 2, -29.6); g.bezierCurveTo(8, -29.6, 11.4, -27, 10.6, -23); g.quadraticCurveTo(7, -24.6, 3.6, -23.6); g.quadraticCurveTo(0, -22, -2, -17.4); g.quadraticCurveTo(-3, -13, -3, -9); g.closePath();
          fillLit(g, st.young ? '#8a8379' : GBHAIR, 2, -25, 11, 0.24, -0.45); g.save(); g.clip(); strokes(g, 2, -25, 10, 5, 70, 48, 0.15, 6, 0.22, 0.22); g.restore();
          R.line(g, -1, -28.4, 5, -28.6, 'rgba(80,76,70,0.5)', 0.6);
          g.fillStyle = 'rgba(80,40,25,0.2)'; g.beginPath(); g.ellipse(6, -6, 2.4, 3.6, 0, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          g.strokeStyle = 'rgba(110,40,35,0.9)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(7.8, -5); g.quadraticCurveTo(10, -3.6, 12, -5.2); g.stroke();
        },
      });
    },
    sp1: { kind: 'proj', name: 'TORPEDO RUN', proj: { kind: 'torpedo' } },
    sp2: { kind: 'blow', name: 'READ MY LIPS', mod: { fx: 'knock', dmg: 11, vy: -400, vx: 340, t: [0.16, 0.3, 0.3] } },
    fatals: [{ id: 'bush', name: 'NO NEW CHUTES' }],
  };

  // =====================================================================================
  // JAMES MADISON: five foot four, all in black as he always dressed: black coat, breeches and
  // stockings, buckled shoes, a white cravat; powdered hair combed forward to a point
  // =====================================================================================
  const SK_MD = '#e6b49c', MBLK = '#18181c', MHAIR = '#cfcac0';
  const madison = {
    id: 'madison', name: 'JAMES MADISON', short: 'MADISON', him: 'HIM', k: 0.93, term: '1809 TO 1817',
    bio: 'Father of the Constitution, five foot four and about a hundred pounds. Your high kicks go right over his head.',
    d: dims({ shW: 14, chest: 13.5, belly: 10, back: 10.5, thighR: 6.4, shR: 5 }),
    col: { torso: MBLK, armU: MBLK, armL: MBLK, cuff: LACE, hand: SK_MD, legU: MBLK, legL: '#222228', foot: BLACK, neck: SK_MD },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'cloth' },
    stats: { speed: 1.16, power: 0.92, weight: 0.85 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.3, -L * 0.98], [d.chest * 0.95, -L * 0.95], [d.chest * 0.95, -L * 0.05], [d.chest * 0.4, -L * 0.05]], '#26262c');
      buttons(g, d.chest * 0.86, -L * 0.82, 6, L * 0.12, '#3a3a42', 0.8);
      R.poly(g, [[d.chest * 0.55, -L * 1.05], [d.chest * 1.0, -L * 1.0], [d.chest * 0.9, -L * 0.84], [d.chest * 0.62, -L * 0.86]], LACE);
      g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.ellipse(d.chest * 0.2, -L * 0.6, 4, L * 0.3, 0, 0, PI * 2); g.fill();
    },
    skirt(g, d, J) {
      const h = J.hip, kn = J.LB.knee, b = d.back;
      R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.2, h[1] - 4], [kn[0] - b * 0.4, kn[1] - 6], [kn[0] - b * 1.3, kn[1] - 2]], sh(MBLK, -0.1));
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_MD, chin: 1.6, nose: 1.1, eyeC: '#4a5a7a', browC: 'rgba(150,140,130,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 12, 12, 0, 0, PI * 2); fillLit(g, MHAIR, -3, -16, 13, 0.2, -0.45); g.save(); g.clip(); strokes(g, -3, -16, 12, 11, 90, 61, 0.5, 4, 0.18, 0.3); g.restore(); },
        front(g) {
          // combed forward from the crown into a point on the forehead, a roll over the ear
          g.beginPath(); g.moveTo(-7, -8); g.bezierCurveTo(-10, -20, -4, -29, 3, -29); g.bezierCurveTo(8.6, -29, 10.6, -26, 9.6, -21.4); g.lineTo(6.4, -19.6); g.lineTo(5, -22); g.quadraticCurveTo(1, -21, -2, -17); g.quadraticCurveTo(-3.2, -12, -3, -8); g.closePath();
          fillLit(g, '#e2ded6', 2, -23, 12, 0.22, -0.45); g.save(); g.clip(); strokes(g, 2, -23, 11, 7, 80, 62, 0.4, 4, 0.16, 0.3); g.restore();
          g.beginPath(); g.ellipse(-2.4, -12.6, 3.4, 1.7, 0, 0, PI * 2); fillLit(g, '#e6e2da', -2, -12.6, 4, 0.2, -0.4);
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.2, -4.6, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.6, -3.8, 1.2, 5); return; }
          R.line(g, 8.6, -4.8, 11, -5, 'rgba(110,40,35,0.9)', 0.8);
        },
      });
    },
    sp1: { kind: 'flurry', name: 'BILL OF RIGHTS', mod: { dmg: 2.4, t: [0.06, 0.62, 0.24] }, ai: [0, 80] },
    sp2: { kind: 'proj', name: "DOLLEY'S RESCUE", proj: { kind: 'dolley' } },
    fatals: [{ id: 'madison', name: 'CHECKS AND BALANCES' }],
  };

  // =====================================================================================
  // WOODROW WILSON: the professor. Long face, long jaw, pince-nez, a dark three-piece suit with
  // a stiff wing collar
  // =====================================================================================
  const SK_WW = '#e4b49c', WSUIT = '#22242c', WWHAIR = '#7a6e62';
  const wilson = {
    id: 'wilson', name: 'WOODROW WILSON', short: 'WILSON', him: 'HIM', k: 1.032, term: '1913 TO 1921',
    bio: 'President of Princeton, then of the country. Grazed sheep on the White House lawn. Will graze you.',
    d: dims({ shW: 15, chest: 14.5, belly: 11, back: 11, thighR: 6.8, shR: 5.4 }),
    col: { torso: WSUIT, armU: WSUIT, armL: WSUIT, cuff: SHIRT, hand: SK_WW, legU: WSUIT, legL: WSUIT, foot: BLACK, neck: SHIRT },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit', neck: 'cloth' },
    stats: { speed: 1.0, power: 1.0, weight: 1.0 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.12, -L * 1.03], [d.chest * 0.88, -L * 1.03], [d.chest * 0.55, -L * 0.66]], SHIRT);
      R.poly(g, [[d.chest * 0.48, -L * 1.0], [d.chest * 0.66, -L * 1.0], [d.chest * 0.62, -L * 0.64], [d.chest * 0.54, -L * 0.62]], '#3a2a3a');
      R.poly(g, [[d.chest * 0.3, -L * 0.72], [d.chest * 0.95, -L * 0.76], [d.chest * 0.95, -L * 0.04], [d.chest * 0.32, -L * 0.04]], '#2e3038');
      buttons(g, d.chest * 0.88, -L * 0.6, 5, L * 0.12, '#141418', 0.9);
      R.poly(g, [[d.chest * 0.06, -L * 1.03], [d.chest * 0.44, -L * 0.62], [d.chest * 0.2, -L * 0.8]], sh(WSUIT, 0.14));
      g.strokeStyle = GOLD; g.lineWidth = 0.7; g.beginPath(); g.moveTo(d.chest * 0.9, -L * 0.3); g.quadraticCurveTo(d.chest * 0.6, -L * 0.2, d.chest * 0.4, -L * 0.3); g.stroke();
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_WW, chin: 3.2, nose: 1.4, eyeC: '#4a5a6a', browC: 'rgba(90,80,70,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16.5, 11.5, 11, 0, 0, PI * 2); fillLit(g, WWHAIR, -3, -16.5, 12, 0.18, -0.5); g.save(); g.clip(); strokes(g, -3, -17, 11, 10, 60, 77, PI + 0.2, 3, 0.25, 0.18); g.restore(); },
        front(g) {
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -21, -5, -28.6, 2, -28.6); g.bezierCurveTo(7, -28.6, 9.6, -26.6, 9.2, -24); g.quadraticCurveTo(5, -24.4, 1.6, -22.6); g.quadraticCurveTo(-1.8, -19, -3, -9); g.closePath();
          fillLit(g, WWHAIR, 1, -24, 10, 0.2, -0.5); g.save(); g.clip(); strokes(g, 1, -25, 9, 5, 50, 78, PI + 0.05, 5, 0.22, 0.22); g.restore();
          pinceNez(g, false);
          g.fillStyle = 'rgba(70,30,15,0.16)'; g.beginPath(); g.ellipse(6, -5.6, 2.4, 3.8, 0, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.2, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.4, 1.2, 5); return; }
          R.line(g, 8.4, -4.4, 11.6, -4.6, 'rgba(110,40,35,0.9)', 0.8);
        },
      });
    },
    sp1: { kind: 'proj', name: 'FOURTEEN POINTS', proj: { kind: 'points' } },
    sp2: { kind: 'proj', name: 'LAWN FLOCK', proj: { kind: 'sheep' } },
    fatals: [{ id: 'wilson', name: 'FLEECED' }],
  };

  // =====================================================================================
  // HERBERT HOOVER: the engineer. Round face, hair parted in the middle and slicked, a tall stiff
  // collar and a double-breasted grey suit
  // =====================================================================================
  const SK_HV = '#e8b8a0', HVSUIT = '#4a4e58', HVHAIR = '#3a2c20';
  const hoover = {
    id: 'hoover', name: 'HERBERT HOOVER', short: 'HOOVER', him: 'HIM', k: 1.039, term: '1929 TO 1933',
    bio: 'Mining engineer. Fed Belgium through a world war. Promised a chicken in every pot. Delivered it to your head.',
    d: dims({ shW: 16, chest: 16, belly: 14, back: 12, thighR: 7.4, shR: 5.8 }),
    col: { torso: HVSUIT, armU: HVSUIT, armL: HVSUIT, cuff: SHIRT, hand: SK_HV, legU: HVSUIT, legL: HVSUIT, foot: BLACK, neck: SHIRT },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit', neck: 'cloth' },
    stats: { speed: 0.96, power: 1.08, weight: 1.12 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.2, -L * 1.03], [d.chest * 0.82, -L * 1.03], [d.chest * 0.52, -L * 0.74]], SHIRT);
      R.poly(g, [[d.chest * 0.44, -L * 1.0], [d.chest * 0.6, -L * 1.0], [d.chest * 0.56, -L * 0.74], [d.chest * 0.5, -L * 0.72]], '#5a2a2a');
      // the double-breasted front: a wide overlap, two columns of buttons
      R.poly(g, [[d.chest * 0.08, -L * 1.03], [d.chest * 0.46, -L * 0.7], [d.chest * 0.22, -L * 0.82]], sh(HVSUIT, 0.14));
      R.line(g, d.chest * 0.46, -L * 0.7, d.chest * 0.92, -L * 0.1, sh(HVSUIT, -0.35), 0.9);
      buttons(g, d.chest * 0.58, -L * 0.52, 3, L * 0.16, '#24262c', 1); buttons(g, d.chest * 0.84, -L * 0.52, 3, L * 0.16, '#24262c', 1);
    },
    frontHand(g, d, J, st) {
      if (st.move !== 'rise') return;
      // the mining engineer's pick
      held(g, J, 22, (g, L) => { R.line(g, -4, 0, L, 0, '#7a5a34', 2.2); g.fillStyle = '#6a6e76'; g.beginPath(); g.moveTo(L - 2, -1); g.quadraticCurveTo(L + 4, -12, L + 12, -14); g.quadraticCurveTo(L + 5, -8, L + 2, 1); g.quadraticCurveTo(L + 4, 10, L - 4, 14); g.quadraticCurveTo(L + 1, 8, L - 2, 1); g.fill(); });
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_HV, chin: 2.6, nose: 0.7, eyeC: '#3a4a5a', browC: 'rgba(60,45,30,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 12, 11, 0, 0, PI * 2); fillLit(g, HVHAIR, -3, -16, 12, 0.15, -0.5); g.save(); g.clip(); strokes(g, -3, -16, 12, 10, 60, 91, PI, 3, 0.25, 0.15); g.restore(); },
        front(g) {
          // slicked flat and parted in the middle
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-9.8, -20, -5, -27.6, 2, -27.6); g.bezierCurveTo(6.6, -27.6, 9, -26, 8.8, -23.6); g.quadraticCurveTo(4.6, -24.6, 1.6, -22.8); g.quadraticCurveTo(-2, -19, -3, -9); g.closePath();
          fillLit(g, HVHAIR, 1, -24, 10, 0.18, -0.5); g.save(); g.clip(); strokes(g, 1, -25, 9, 5, 50, 92, PI + 0.05, 6, 0.2, 0.25); g.restore();
          R.line(g, 3, -27.6, 4.6, -24.4, 'rgba(230,200,180,0.5)', 0.6);
          g.fillStyle = 'rgba(200,90,80,0.18)'; g.beginPath(); g.ellipse(6.6, -7, 3.6, 2.8, 0, 0, PI * 2); g.fill();
          g.fillStyle = 'rgba(80,30,20,0.2)'; g.beginPath(); g.ellipse(5.6, 2.2, 6, 2.2, 0.15, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.2, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.6, -3.6, 1.2, 5); return; }
          R.line(g, 8.2, -4.4, 11, -4.6, 'rgba(110,40,35,0.9)', 0.9);
        },
      });
    },
    sp1: { kind: 'proj', name: 'A CHICKEN IN EVERY POT', proj: { kind: 'pot' } },
    sp2: { kind: 'rise', name: "ENGINEER'S PICK", mod: { dmg: 13 } },
    fatals: [{ id: 'hoover', name: 'HOOVER DAM' }],
  };

  // =====================================================================================
  // GERALD FORD: the old Michigan center in a navy suit; broad face, big jaw, sandy hair going thin
  // =====================================================================================
  const SK_GF = '#e6b094', FSUIT = '#1e2a44', FHAIR = '#b89a72';
  const ford = {
    id: 'ford', name: 'GERALD FORD', short: 'FORD', him: 'HIM', k: 1.047, term: '1974 TO 1977',
    bio: 'All-star center at Michigan. Took more falls in public than any president. Gets up every time.',
    // built like the center he was: broad shoulders, thick neck and arms, heavy legs (same height)
    d: dims({ shW: 19.5, chest: 18.5, belly: 13.5, back: 13.5, thighR: 9, kneeR: 5.6, ankleR: 3.9, shR: 7.2, elbowR: 4.8, wristR: 3.7, fist: 4.6, hipW: 12.5 }),
    bicep: 0.38,
    col: { torso: FSUIT, armU: FSUIT, armL: FSUIT, cuff: SHIRT, hand: SK_GF, legU: FSUIT, legL: FSUIT, foot: '#121214', neck: SK_GF },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' },
    stats: { speed: 1.0, power: 1.08, weight: 1.08 },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.12, -L * 1.03], [d.chest * 0.88, -L * 1.03], [d.chest * 0.55, -L * 0.62]], '#c8d8ec');
      R.poly(g, [[d.chest * 0.46, -L * 0.98], [d.chest * 0.64, -L * 0.98], [d.chest * 0.62, -L * 0.6], [d.chest * 0.54, -L * 0.58]], '#8a1a24');
      R.poly(g, [[d.chest * 0.06, -L * 1.03], [d.chest * 0.44, -L * 0.6], [d.chest * 0.2, -L * 0.78]], sh(FSUIT, 0.14));
      buttons(g, d.chest * 0.6, -L * 0.48, 2, L * 0.16, '#141a28', 1);
      R.ball(g, d.chest * 0.2, -L * 0.82, 1.2, '#c8102e');
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_GF, chin: 2.8, nose: 1.0, eyeC: '#3a5a7a', browC: 'rgba(140,110,80,0.9)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3.5, -15.5, 11.5, 10.5, 0, 0, PI * 2); fillLit(g, FHAIR, -3.5, -16, 12, 0.2, -0.5); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 60, 101, PI + 0.2, 4, 0.22, 0.2); g.restore(); },
        front(g) {
          // receding at the temples, combed straight back
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -5, -28, 1, -28); g.bezierCurveTo(5, -28, 7, -27, 6.6, -25.4); g.quadraticCurveTo(2.6, -25, 0, -22); g.quadraticCurveTo(-2.6, -17, -3, -9); g.closePath();
          fillLit(g, FHAIR, 0, -24, 10, 0.22, -0.45); g.save(); g.clip(); strokes(g, 0, -25, 9, 5, 50, 102, PI + 0.05, 5, 0.22, 0.22); g.restore();
          g.fillStyle = 'rgba(80,30,20,0.18)'; g.beginPath(); g.ellipse(6, 2.4, 6.4, 2.4, 0.15, 0, PI * 2); g.fill();
        },
        mouth(g) {
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.5, 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); return; }
          g.strokeStyle = 'rgba(110,40,35,0.9)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(7.8, -5); g.quadraticCurveTo(10, -3.8, 12, -5); g.stroke();
        },
      });
    },
    sp1: { kind: 'rush', name: 'WOLVERINE BLOCK', mod: { dmg: 12, speed: 360 } },
    sp2: { kind: 'slide', name: 'PRATFALL', mod: { dmg: 10 } },
    fatals: [{ id: 'ford', name: 'AIRSTAIR TUMBLE' }],
  };

  // chronological, so the select grid reads in eras: founders, Civil War to WWI, the 1920s to the 60s, 1963 to 1993
  // =====================================================================================
  // ROBERT E. LEE (boss): Confederate grey frock coat with a general's three stars on the collar, buff sash,
  // cavalry sabre, white hair and close white beard. Bareheaded, like the portraits.
  // =====================================================================================
  const SK_RL = '#dca486', CGREY = '#7c8088', LWHITE = '#e6e2dc', BUFFS = '#d8c48e';
  const lee = {
    id: 'lee', name: 'ROBERT E. LEE', short: 'LEE', him: 'HIM', k: 1.025, term: 'ARMY OF NORTHERN VIRGINIA', boss: true,
    bio: 'Commanded the Army of Northern Virginia. Fought the Union for four years and lost.',
    arena: 'gettysburg', tune: 4,
    // FINISH HIM as usual; if Grant lands any fatality, Lee surrenders his sword instead (Appomattox)
    plainFinish: true, yieldTo: { grant: 'appomattox' },
    d: dims({ shW: 15.5, chest: 15.5, belly: 12, back: 11.5, thighR: 7.2, shR: 5.8 }),
    col: { torso: CGREY, armU: CGREY, armL: CGREY, cuff: '#5a5e66', hand: SK_RL, legU: '#6c7078', legL: '#2a1a10', foot: '#1a100a', neck: SK_RL },
    mat: { torso: 'cloth', armU: 'cloth', armL: 'cloth', legU: 'cloth', legL: 'suit' },
    stats: { speed: 1.0, power: 1.0, weight: 1.0, frail: 0.95 },   // no armor: bosses with armor shrug off stuns
    cpuLvl: 0.5,
    torsoDetail(g, d, st, L) {
      // double row of brass buttons, the stand collar with three gold stars, the buff silk sash at the waist
      buttons(g, d.chest * 0.4, -L * 0.8, 6, L * 0.12); buttons(g, d.chest * 0.82, -L * 0.76, 6, L * 0.12);
      g.fillStyle = sh(CGREY, -0.2); g.fillRect(d.chest * 0.35, -L * 1.06, d.chest * 0.62, 5);
      g.fillStyle = '#e8c850'; for (let i = 0; i < 3; i++) R.ball(g, d.chest * 0.48 + i * 3, -L * 1.06 + 2.5, 1.1, '#e8c850');
      g.fillStyle = BUFFS; g.fillRect(-d.back * 1.1, -L * 0.1, d.back * 1.1 + d.chest * 1.1, 4); g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(-d.back * 1.1, -L * 0.1 + 2.4, d.back * 1.1 + d.chest * 1.1, 1);
    },
    skirt(g, d, J) {
      const h = J.hip, kF = J.LF.knee, kB = J.LB.knee, mid = [(kF[0] + kB[0]) / 2, (kF[1] + kB[1]) / 2], w = d.hipW;
      R.poly(g, [[h[0] - w * 1.2, h[1] - 6], [h[0] + w * 1.2, h[1] - 6], [mid[0] + w * 1.3 + (kF[0] - kB[0]) * 0.25, h[1] + (mid[1] - h[1]) * 0.7], [mid[0] - w * 1.4, h[1] + (mid[1] - h[1]) * 0.75]], sh(CGREY, -0.1));
      // the sash ends hanging at the hip, and the empty scabbard
      R.line(g, h[0] - w * 0.4, h[1] - 4, h[0] - w * 0.6, h[1] + 12, BUFFS, 2.2);
      const sx = h[0] - w * 0.6, sy = h[1] - 4; R.line(g, sx, sy, sx - 20 * d.k, sy + 34 * d.k, '#2a2a2e', 2.4);
    },
    frontHand(g, d, J, st) {
      if (st.move === 'swing' || st.sabre) {
        // the cavalry sabre: curved blade, brass guard
        const w = J.AF.wr, a = J.AF.a2;
        g.save(); g.translate(w[0], w[1]); g.rotate(a);
        R.line(g, -3, 0, 3, 0, '#3a2410', 2.4); g.strokeStyle = '#c8a040'; g.lineWidth = 1.1; g.beginPath(); g.arc(1, 2, 3.4, PI, PI * 2.2); g.stroke();
        g.strokeStyle = '#d8dce4'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(3, 0); g.quadraticCurveTo(18, -2, 34, -6); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(3, -0.6); g.quadraticCurveTo(18, -2.6, 34, -6.6); g.stroke();
        g.restore();
      }
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_RL, chin: 1.4, nose: 1.2, eyeC: '#3a3a44', browC: 'rgba(200,196,190,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 11.5, 11, 0, 0, PI * 2); fillLit(g, LWHITE, -3, -16, 12, 0.2, -0.45); g.save(); g.clip(); strokes(g, -3, -16, 11, 10, 80, 41, PI, 4, 0.18, 0.2); g.restore(); },
        front(g) {
          // white hair brushed forward over a high forehead
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-10, -20, -5, -26.5, 1, -26.8); g.bezierCurveTo(6, -26.8, 9, -25, 8.6, -23);
          g.quadraticCurveTo(4.5, -23.6, 1.5, -22.6); g.quadraticCurveTo(-2, -20.5, -3, -15.5); g.quadraticCurveTo(-3.4, -12, -3.2, -9); g.closePath();
          fillLit(g, LWHITE, 1, -22, 10, 0.2, -0.45);
        },
        beard(g) {
          // the close-trimmed white beard and mustache
          g.beginPath(); g.moveTo(-1.6, -10); g.quadraticCurveTo(-3, 0, 3, 3.6); g.quadraticCurveTo(9, 5.6, 12, 1); g.quadraticCurveTo(12.6, -2, 12.2, -4.2);
          g.quadraticCurveTo(13.2, -6.4, 12.4, -7.6); g.quadraticCurveTo(10, -8.6, 7.6, -7.4); g.quadraticCurveTo(5, -7, 3, -9); g.quadraticCurveTo(1, -9.6, -1.6, -10); g.closePath();
          fillLit(g, LWHITE, 5, -2, 9, 0.18, -0.45); g.save(); g.clip(); strokes(g, 5, -2, 9, 7, 80, 43, 1.6, 2, 0.2, 0.2); g.restore();
          if (st.dead) { g.fillStyle = '#2a0404'; g.beginPath(); g.ellipse(10.4, -4.4, 1.4, 1.2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a0010'; g.fillRect(9.8, -3.6, 1.2, 5); }
        },
        mouth() {},
      });
    },
    sp1: { kind: 'proj', name: 'TRAVELLER CHARGE', proj: { kind: 'traveller' } },
    sp2: { kind: 'proj', name: "PICKETT'S CHARGE", proj: { kind: 'pickett' } },
    sp3: { kind: 'swing', name: 'SABRE', mod: { dmg: 10, fx: 'knock', vy: -380, vx: 260, box: [0, 64, 40, 120] } },
    fatals: [{ id: 'lee', name: 'SABRE SALUTE' }],
  };

  // =====================================================================================
  // JOHN WILKES BOOTH (practice opponent, single match only): an actor's black frock coat and waistcoat,
  // white shirt and black cravat, curly black hair and a waxed mustache, a little derringer
  // =====================================================================================
  const SK_JB = '#ecc8b0', JBLK = '#141418';
  const booth = {
    id: 'booth', name: 'JOHN WILKES BOOTH', short: 'BOOTH', him: 'HIM', k: 0.988, term: 'PRACTICE OPPONENT',
    bio: 'An actor. Not a fighter. Practice your moves and fatalities on him.',
    d: dims({ shW: 14.5, chest: 14, belly: 10.5, back: 10.5, thighR: 6.6, shR: 5.2 }),
    col: { torso: JBLK, armU: JBLK, armL: JBLK, cuff: SHIRT, hand: SK_JB, legU: '#22222a', legL: '#22222a', foot: '#0a0a0c', neck: SK_JB },
    mat: { torso: 'suit', armU: 'suit', armL: 'suit', legU: 'suit', legL: 'suit' },
    // very weak and easy: hits soft, falls apart, barely fights back and never blocks
    stats: { speed: 0.88, power: 0.45, weight: 0.85, frail: 1.7 },
    cpuLvl: 0.04, aiStyle: { noBlock: true },
    torsoDetail(g, d, st, L) {
      R.poly(g, [[d.chest * 0.3, -L * 1.03], [d.chest * 0.9, -L * 1.0], [d.chest * 0.62, -L * 0.72]], SHIRT);
      g.fillStyle = '#0a0a0c'; g.beginPath(); g.ellipse(d.chest * 0.66, -L * 0.98, 3.4, 1.8, 0, 0, PI * 2); g.fill();
      R.poly(g, [[d.chest * 0.45, -L * 0.8], [d.chest * 0.95, -L * 0.78], [d.chest * 0.92, -L * 0.1], [d.chest * 0.5, -L * 0.1]], '#24242c');
      buttons(g, d.chest * 0.72, -L * 0.72, 5, L * 0.12, '#3a3a44', 0.8);
      R.line(g, d.chest * 0.5, -L * 0.5, d.chest * 0.9, -L * 0.42, GOLD, 0.6);
    },
    skirt(g, d, J) { const h = J.hip, kn = J.LB.knee, b = d.back; R.poly(g, [[h[0] - b * 0.95, h[1] - 6], [h[0] - b * 0.2, h[1] - 4], [kn[0] - b * 0.4, kn[1] - 2], [kn[0] - b * 1.3, kn[1] + 2]], sh(JBLK, -0.05)); },
    frontHand(g, d, J, st) {
      if (st.move !== 'proj' && !st.gun) return;
      // the derringer: a stubby barrel and a curved wooden grip
      const w = J.AF.wr, a = J.AF.a2;
      g.save(); g.translate(w[0], w[1]); g.rotate(a); g.fillStyle = '#5a3418'; g.fillRect(-1, -1, 3, 4); g.fillStyle = '#6a6e76'; g.fillRect(1, -2, 7, 2.2); g.restore();
    },
    head(g, st) {
      humanHead(g, st, {
        skin: SK_JB, chin: 1.2, nose: 0.8, eyeC: '#1a1210', browC: 'rgba(16,10,8,0.95)', cleanJaw: 1,
        back(g) { g.beginPath(); g.ellipse(-3, -16, 12, 11.5, 0, 0, PI * 2); fillLit(g, '#121010', -3, -16, 12, 0.15, -0.6); g.save(); g.clip(); curls(g, -3, -16, 11, 10, 60, 51, '#0a0808', '#2a2420'); g.restore(); },
        front(g) {
          g.beginPath(); g.moveTo(-7, -9); g.bezierCurveTo(-11, -22, -5, -29, 3, -28.4); g.bezierCurveTo(9, -28, 11.4, -25, 10.4, -21);
          g.quadraticCurveTo(6, -23.4, 2, -22.2); g.quadraticCurveTo(-1.6, -20.4, -2.8, -15.5); g.quadraticCurveTo(-3.4, -12, -3.2, -9); g.closePath();
          fillLit(g, '#141010', 2, -23, 11, 0.15, -0.6); g.save(); g.clip(); curls(g, 2, -23, 10, 6, 40, 52, '#0a0808', '#2a2420'); g.restore();
        },
        beard(g) {
          // the waxed mustache, curled up at the ends
          g.fillStyle = '#100c0a'; g.beginPath(); g.moveTo(7.6, -7.2); g.quadraticCurveTo(10.4, -8.2, 12.6, -6.8); g.quadraticCurveTo(14.2, -6.6, 14.6, -8.4); g.quadraticCurveTo(14.6, -5.6, 12.2, -5.6); g.quadraticCurveTo(10, -6, 7.6, -6.4); g.closePath(); g.fill();
        },
      });
    },
    sp1: { kind: 'proj', name: 'DERRINGER', proj: { kind: 'derringer' } },
    fatals: [],
  };

  const FIGHTERS = [washington, adams, jefferson, madison, jackson, harrison, lincoln, grant, cleveland, teddy, taft, wilson, coolidge, hoover, fdr, truman, ike, jfk, lbj, nixon, ford, carter, reagan, bush];
  // bosses in ladder order: the Liberty Bell Golem, Robert E. Lee, Benedict Arnold, and King George III last (js/bosses.js)
  const { golem, arnold, arnoldRed, george, muir, obama, harding, biden } = BOSSKIT;
  const BOSSES = [golem, lee, arnold, george];
  const HIDDEN = [arnoldRed, muir, obama, harding, biden];   // Arnold's British side, and the cameos
  const EXTRAS = [booth];   // single match only: a practice opponent

  // ---------- front views for the victory poses ----------
  const FRONT = {
    washington: {
      detail: (g, d, G) => {
        R.poly(g, [[-G.shx * 0.5, G.sY], [G.shx * 0.5, G.sY], [G.shx * 0.42, G.hipY], [-G.shx * 0.42, G.hipY]], '#2c262e');
        for (const sd of [-1, 1]) buttons(g, sd * G.shx * 0.48, G.sY + 6, 5, 5, STEEL, 1);
        buttons(g, 0, G.sY + 12, 6, 4, STEEL, 0.8);
        R.poly(g, [[-4.6, G.sY - 1], [4.6, G.sY - 1], [3, G.sY + 10], [0, G.sY + 12], [-3, G.sY + 10]], LACE);
        for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? LACE : '#e2ddd0'; g.beginPath(); g.ellipse((i % 2 ? 1.4 : -1.4), G.sY + 2 + i * 2.4, 2.8, 1.6, 0, 0, PI * 2); g.fill(); }
        R.line(g, -G.hx * 2.2, G.hipY - 2, -G.hx * 2.7, G.hipY - 12, STEEL, 1.6); R.ball(g, -G.hx * 2.75, G.hipY - 12.6, 1.4, STEEL);
      },
      head(g, st) {
        humanFront(g, st, { skin: SK_W, w: 8.8, chin: 1.6, eyeC: '#5a6a8a', browC: 'rgba(150,140,130,0.9)',
          back(g) { g.beginPath(); g.ellipse(0, -17, 13, 12, 0, 0, PI * 2); fillLit(g, '#d8d4cc', 0, -17, 13, 0.2, -0.4); },
          front(g, jaw) {
            g.beginPath(); g.moveTo(-9, -14); g.quadraticCurveTo(-9.5, -27.5, 0, -28.5); g.quadraticCurveTo(9.5, -27.5, 9, -14); g.quadraticCurveTo(5, -22, 0, -22); g.quadraticCurveTo(-5, -22, -9, -14); g.closePath(); fillLit(g, '#ece8e0', 0, -22, 10, 0.2, -0.4);
            for (const sd of [-1, 1]) for (const y of [-15, -10.5]) { g.beginPath(); g.ellipse(sd * 10, y, 2.6, 2, 0, 0, PI * 2); fillLit(g, '#f0ece4', sd * 10, y, 3, 0.2, -0.4); }
            if (!st.dead) R.line(g, -2.6, -4, 2.6, -4, 'rgba(90,30,25,0.9)', 0.9);
          }, mouth() {} });
      },
    },
    lincoln: {
      detail: (g, d, G) => { R.poly(g, [[-4.5, G.sY - 1], [4.5, G.sY - 1], [0, G.sY + 14]], SHIRT); g.fillStyle = BLACK; g.beginPath(); g.ellipse(-2.6, G.sY + 1.5, 2.8, 1.6, 0, 0, PI * 2); g.ellipse(2.6, G.sY + 1.5, 2.8, 1.6, 0, 0, PI * 2); g.fill(); buttons(g, 0, G.sY + 18, 3, 4, '#2a2a30', 0.9); },
      skirt: (g, d, G) => R.poly(g, [[-G.hx * 2.2, G.hipY - 4], [G.hx * 2.2, G.hipY - 4], [G.hx * 2.6, G.hipY + 18 * G.k], [-G.hx * 2.6, G.hipY + 18 * G.k]], '#1c1c22'),
      head(g, st) {
        humanFront(g, st, { skin: SK_L, w: 7.6, chin: 3.4, eyeC: '#4a4038', browC: 'rgba(20,14,8,1)',
          back(g) { g.beginPath(); g.ellipse(0, -15, 11, 11.5, 0, 0, PI * 2); fillLit(g, '#1c140c', 0, -15, 11, 0.12, -0.6); for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 9.6, -8, 2.6, 4, 0, 0, PI * 2); g.fill(); } },
          front(g, jaw) {
            // deep-set eyes, heavy brow, hollow cheeks under high cheekbones, the mole on his right cheek
            g.fillStyle = 'rgba(60,25,10,0.3)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 3.4, -12.8, 2.8, 1.8, 0, 0, PI * 2); g.fill(); }
            g.fillStyle = 'rgba(255,225,195,0.18)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 5, -9.4, 2.4, 1.3, 0, 0, PI * 2); g.fill(); }
            g.fillStyle = 'rgba(70,30,15,0.3)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 5, -5.6, 2.2, 2.8, 0, 0, PI * 2); g.fill(); }
            for (const sd of [-1, 1]) R.line(g, sd * 1.8, -7.2, sd * 3.2, -4.2, 'rgba(90,40,20,0.5)', 0.6);
            g.fillStyle = '#5a2e1e'; g.beginPath(); g.arc(-3.6, -4.6, 0.65, 0, PI * 2); g.fill();
            g.beginPath(); g.moveTo(-8.2, -10); g.quadraticCurveTo(-9, 2, 0, 6.4); g.quadraticCurveTo(9, 2, 8.2, -10); g.lineTo(6.8, -9); g.quadraticCurveTo(6.2, -1.2, 0, 1.2); g.quadraticCurveTo(-6.2, -1.2, -6.8, -9); g.closePath(); fillLit(g, '#1c140c', 0, -2, 9, 0.12, -0.6);
            if (!st.dead) R.line(g, -2.4, -3.2, 2.4, -3.2, 'rgba(90,30,25,0.85)', 0.9);
            if (st.noHat) return;
            // the stovepipe, sitting down on the head above the brow
            g.fillStyle = '#0a0a0e'; g.beginPath(); g.ellipse(0, -20.4, 13.4, 2.6, 0, 0, PI * 2); g.fill();
            const gr = g.createLinearGradient(-9, 0, 9, 0); gr.addColorStop(0, '#050507'); gr.addColorStop(0.5, '#2a2a32'); gr.addColorStop(1, '#08080a'); g.fillStyle = gr;
            g.beginPath(); g.moveTo(-8.4, -20.6); g.lineTo(-9.2, -47); g.lineTo(9.2, -47); g.lineTo(8.4, -20.6); g.closePath(); g.fill();
            g.fillStyle = '#030304'; g.fillRect(-8.5, -25.6, 17, 4.4); g.fillStyle = '#111116'; g.beginPath(); g.ellipse(0, -47, 9.2, 1.4, 0, 0, PI * 2); g.fill();
          }, mouth() {} });
      },
    },
    teddy: {
      detail: (g, d, G) => {
        R.poly(g, [[-3.6, G.sY - 1], [3.6, G.sY - 1], [0, G.sY + 7]], SK_T); for (const sd of [-1, 1]) R.poly(g, [[sd * 1.6, G.sY - 1], [sd * 7, G.sY - 1], [sd * 3.4, G.sY + 7]], sh(KHAKI, 0.15));
        buttons(g, 0, G.sY + 9, 4, 5, '#6a5a3a', 0.9);
        g.strokeStyle = 'rgba(70,55,30,0.55)'; g.lineWidth = 0.7; for (const sd of [-1, 1]) for (const y of [G.sY + 8, G.sY + 22]) { g.strokeRect(sd * 6 - 3.4, y, 6.8, 6.4); g.strokeRect(sd * 6 - 3.4, y, 6.8, 2); }
        belt(g, G, '#5a3e1e', BRASS);
      },
      head(g, st) {
        humanFront(g, st, { skin: SK_T, w: 9.2, chin: 0.8, eyeC: '#3a4a6a', browC: 'rgba(90,58,32,0.95)',
          back(g) { g.beginPath(); g.ellipse(0, -18, 11.5, 10.5, 0, 0, PI * 2); fillLit(g, '#5a3a20', 0, -18, 11, 0.14, -0.55); },
          front(g, jaw) {
            g.beginPath(); g.moveTo(-9, -15); g.quadraticCurveTo(-9.5, -27, 0, -27.5); g.quadraticCurveTo(9.5, -27, 9, -15); g.quadraticCurveTo(6, -22, -1, -22.5); g.quadraticCurveTo(-6, -22, -9, -15); g.closePath(); fillLit(g, '#6a4426', 0, -22, 10, 0.16, -0.55);
            pinceNezF(g, true);
            if (!st.noHat) pithHelmetFront(g);
            if (!st.dead) { g.fillStyle = '#2a0606'; g.fillRect(-3.4, -5.2, 6.8, 2.6 + jaw); g.fillStyle = '#f2ecda'; g.fillRect(-3.2, -5.2, 6.4, 1.6); }
            g.beginPath(); g.moveTo(-6, -6); g.quadraticCurveTo(0, -8.8, 6, -6); g.quadraticCurveTo(6.4, -4.4, 4.8, -4.6); g.quadraticCurveTo(0, -6.2, -4.8, -4.6); g.quadraticCurveTo(-6.4, -4.4, -6, -6); fillLit(g, '#6e4626', 0, -6, 6, 0.12, -0.5);
          }, mouth() {} });
      },
    },
    fdr: {
      detail: (g, d, G) => { R.poly(g, [[-4.5, G.sY - 1], [4.5, G.sY - 1], [0, G.sY + 14]], SHIRT); R.poly(g, [[-1.4, G.sY], [1.4, G.sY], [1.8, G.sY + 13], [0, G.sY + 15], [-1.8, G.sY + 13]], '#6a1a24'); },
      behind: (g, d, G) => R.poly(g, [[-G.shx * 1.3, G.sY], [G.shx * 1.3, G.sY], [G.shx * 1.7, G.hipY + 6], [-G.shx * 1.7, G.hipY + 6]], '#161c2a'),
      head(g, st) {
        humanFront(g, st, { skin: SK_F, w: 9, chin: 2.4, eyeC: '#3a4a6a', browC: 'rgba(90,80,70,0.9)',
          back(g) { g.beginPath(); g.ellipse(0, -17, 11.5, 10.5, 0, 0, PI * 2); fillLit(g, '#7a7470', 0, -17, 11, 0.18, -0.5); },
          front(g, jaw) {
            g.beginPath(); g.moveTo(-9, -15); g.quadraticCurveTo(-9.5, -27, 0, -27.5); g.quadraticCurveTo(9.5, -27, 9, -15); g.quadraticCurveTo(5, -24, 0, -24.5); g.quadraticCurveTo(-5, -24, -9, -15); g.closePath(); fillLit(g, '#8a847e', 0, -23, 10, 0.2, -0.45);
            pinceNezF(g, false);
            if (!st.noHat) fedoraFront(g, '#4a4a4e');
            if (!st.dead) { g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(-3.6, -4.4); g.quadraticCurveTo(0, -1, 3.6, -4.4); g.quadraticCurveTo(0, -3.6, -3.6, -4.4); g.fill(); g.fillStyle = '#f2ecda'; g.fillRect(-2.8, -4.3, 5.6, 1.1); R.line(g, 2.6, -3.6, 12, -11, '#141414', 1.1); R.line(g, 12, -11, 14.6, -13.3, '#f4f0e6', 1.2); R.ball(g, 15, -13.6, 0.9, '#ff5a20'); }
          }, mouth() {} });
      },
    },
  };
  FRONT.jefferson = {
    detail: (g, d, G) => {
      R.poly(g, [[-G.shx * 0.45, G.sY], [G.shx * 0.45, G.sY], [G.shx * 0.4, G.hipY - 2], [-G.shx * 0.4, G.hipY - 2]], JVEST);
      buttons(g, 0, G.sY + 9, 6, 4.2, '#d8c8a0', 0.8);
      R.poly(g, [[-5, G.sY - 2], [5, G.sY - 2], [3, G.sY + 7], [0, G.sY + 9], [-3, G.sY + 7]], SHIRT);
      for (const sd of [-1, 1]) R.poly(g, [[sd * G.shx * 0.45, G.sY], [sd * G.shx * 0.9, G.sY + 2], [sd * G.shx * 0.55, G.sY + 20], [sd * G.shx * 0.42, G.sY + 18]], sh(JCOAT, 0.12));
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_J, w: 8.6, chin: 1.8, eyeC: '#6a7a6a', browC: 'rgba(150,100,70,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 12.5, 12, 0, 0, PI * 2); fillLit(g, JHAIR, 0, -17, 12, 0.2, -0.45); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9, -12); g.quadraticCurveTo(-10, -27.5, 0, -28.5); g.quadraticCurveTo(10, -27.5, 9, -12); g.quadraticCurveTo(7, -22, 0, -22.5); g.quadraticCurveTo(-7, -22, -9, -12); g.closePath(); fillLit(g, sh(JHAIR, 0.06), 0, -22, 10, 0.2, -0.4);
          if (!st.dead) { g.strokeStyle = 'rgba(100,35,30,0.9)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-2.6, -4.2); g.quadraticCurveTo(0, -3.2, 2.6, -4.2); g.stroke(); }
        }, mouth() {} });
    },
  };
  FRONT.jackson = {
    detail: (g, d, G) => {
      R.poly(g, [[-6, G.sY - 5], [6, G.sY - 5], [5, G.sY + 1], [-5, G.sY + 1]], JGEN); g.strokeStyle = GOLD; g.lineWidth = 1; g.strokeRect(-5.6, G.sY - 4.6, 11.2, 5);
      R.poly(g, [[-3, G.sY], [3, G.sY], [0, G.sY + 5]], SHIRT);
      R.poly(g, [[-G.shx * 0.42, G.sY + 1], [G.shx * 0.42, G.sY + 1], [G.shx * 0.3, G.hipY - 4], [-G.shx * 0.3, G.hipY - 4]], '#d8c89a');
      buttons(g, -G.shx * 0.36, G.sY + 5, 5, 4.6); buttons(g, G.shx * 0.36, G.sY + 5, 5, 4.6);
    },
    overHead(g, d, G) { for (const sd of [-1, 1]) { g.fillStyle = GOLD; g.beginPath(); g.ellipse(sd * G.shx * 0.95, G.sY + 1, 5.4, 2.6, 0, 0, PI * 2); g.fill(); for (let i = 0; i < 6; i++) R.line(g, sd * G.shx * 0.95 - 5 + i * 2, G.sY + 2, sd * G.shx * 0.95 - 5 + i * 2, G.sY + 8, '#e0b850', 0.8); } },
    skirt: (g, d, G) => R.poly(g, [[-G.hx * 2.1, G.hipY - 4], [G.hx * 2.1, G.hipY - 4], [G.hx * 2.4, G.hipY + 14 * G.k], [-G.hx * 2.4, G.hipY + 14 * G.k]], sh(JGEN, -0.12)),
    head(g, st) {
      humanFront(g, st, { skin: SK_A, w: 7.8, chin: 2.8, eyeC: '#4a6a8a', browC: 'rgba(200,195,185,0.95)', angry: 1,
        back(g) { g.beginPath(); g.ellipse(0, -17, 11.5, 11, 0, 0, PI * 2); fillLit(g, JKHAIR, 0, -17, 11, 0.18, -0.45); },
        front(g, jaw) {
          const w = st.wind || 0;
          g.beginPath(); g.moveTo(-8.6, -14); g.bezierCurveTo(-10, -26, -7 + w, -38, 0 + w, -38); g.bezierCurveTo(7 + w, -38, 10, -26, 8.6, -14); g.quadraticCurveTo(6, -23, 0, -23.5); g.quadraticCurveTo(-6, -23, -8.6, -14); g.closePath();
          fillLit(g, JKHAIR, 0, -28, 12, 0.22, -0.4); g.save(); g.clip(); strokes(g, w * 0.5, -30, 8, 7, 80, 23, -PI / 2 + w * 0.05, 6, 0.16, 0.35); g.restore();
          if (!st.dead) { g.strokeStyle = 'rgba(90,30,25,0.95)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-2.8, -3.4); g.quadraticCurveTo(0, -4.6, 2.8, -3.4); g.stroke(); }
        }, mouth() {} });
    },
  };
  FRONT.grant = {
    detail: (g, d, G) => {
      R.poly(g, [[-3.5, G.sY - 1], [3.5, G.sY - 1], [0, G.sY + 7]], '#e8e2d4');
      buttons(g, -3.6, G.sY + 8, 6, 4.4); buttons(g, 3.6, G.sY + 8, 6, 4.4);
      for (const sd of [-1, 1]) { g.fillStyle = '#141c34'; g.fillRect(sd * G.shx * 0.95 - 5, G.sY - 1, 10, 4); g.strokeStyle = GOLD; g.lineWidth = 0.7; g.strokeRect(sd * G.shx * 0.95 - 5, G.sY - 1, 10, 4); g.fillStyle = '#e8d070'; for (let i = 0; i < 3; i++) g.fillRect(sd * G.shx * 0.95 - 3.6 + i * 2.8, G.sY + 0.6, 1, 1); }
      belt(g, G, '#1a1a1a', BRASS);
      // sword hilt at the left hip
      R.line(g, -G.hx * 2.2, G.hipY - 2, -G.hx * 2.6, G.hipY - 12, GOLD, 1.6); R.ball(g, -G.hx * 2.65, G.hipY - 12.6, 1.4, BRASS);
    },
    skirt: (g, d, G) => R.poly(g, [[-G.hx * 2.3, G.hipY - 4], [G.hx * 2.3, G.hipY - 4], [G.hx * 2.6, G.hipY + 16 * G.k], [-G.hx * 2.6, G.hipY + 16 * G.k]], sh(UBLUE, -0.1)),
    head(g, st) {
      humanFront(g, st, { skin: SK_G, w: 8.8, chin: 1.4, eyeC: '#4a5a7a', browC: 'rgba(70,45,25,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 11.5, 10.5, 0, 0, PI * 2); fillLit(g, GBEARD, 0, -17, 11, 0.15, -0.55); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9, -15); g.quadraticCurveTo(-9.5, -27, 0, -27.5); g.quadraticCurveTo(9.5, -27, 9, -15); g.quadraticCurveTo(4, -23, -2, -22.6); g.quadraticCurveTo(-7, -22, -9, -15); g.closePath(); fillLit(g, GBEARD, 0, -22, 10, 0.15, -0.55);
          g.beginPath(); g.moveTo(-8.4, -10); g.quadraticCurveTo(-9, 2, 0, 5); g.quadraticCurveTo(9, 2, 8.4, -10); g.lineTo(6.4, -9); g.quadraticCurveTo(5, -7, 0, -7.4); g.quadraticCurveTo(-5, -7, -6.4, -9); g.closePath(); fillLit(g, GBEARD, 0, -3, 9, 0.12, -0.55);
          g.fillStyle = '#2a0606'; g.fillRect(-2.2, -4.6, 4.4, 1.2 + jaw);
          if (!st.noHat) slouchHatFront(g);
          if (!st.dead && !st.noCigar) { R.line(g, 1.4, -4, 7, -2.6, '#5a3418', 1.8); R.ball(g, 7.4, -2.5, 0.9, st.lit === false ? '#3a2a1a' : '#ff6a20'); }
        }, mouth() {} });
    },
  };
  FRONT.cleveland = {
    detail: (g, d, G) => {
      R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 9]], SHIRT); g.fillStyle = BLACK; g.beginPath(); g.ellipse(-2.4, G.sY + 1.5, 2.6, 1.5, 0, 0, PI * 2); g.ellipse(2.4, G.sY + 1.5, 2.6, 1.5, 0, 0, PI * 2); g.fill();
      bellyWaist(g, G);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_C, w: 9.8, chin: 3.4, eyeC: '#4a5a6a', browC: 'rgba(80,65,50,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -16, 11.5, 10, 0, 0, PI * 2); fillLit(g, CHAIR, 0, -16, 11, 0.18, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9.5, -15); g.quadraticCurveTo(-9, -26, 0, -26); g.quadraticCurveTo(7, -26, 9, -20); g.quadraticCurveTo(3, -23.6, -4, -22); g.quadraticCurveTo(-8, -20, -9.5, -15); g.closePath(); fillLit(g, CHAIR, 0, -21, 10, 0.18, -0.5);
          g.fillStyle = 'rgba(80,30,20,0.18)'; g.beginPath(); g.ellipse(0, 2.4, 7, 2.2, 0, 0, PI * 2); g.fill();
          g.beginPath(); g.moveTo(-7.5, -4.2); g.quadraticCurveTo(-4, -8.6, 0, -6.8); g.quadraticCurveTo(4, -8.6, 7.5, -4.2); g.quadraticCurveTo(6.6, -2, 4.6, -2.8); g.quadraticCurveTo(0, -4.6, -4.6, -2.8); g.quadraticCurveTo(-6.6, -2, -7.5, -4.2); g.closePath(); fillLit(g, '#6a5644', 0, -5, 7, 0.14, -0.5);
        }, mouth() {} });
    },
  };
  FRONT.taft = {
    detail: (g, d, G) => {
      R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 8]], SHIRT); R.poly(g, [[-1.2, G.sY], [1.2, G.sY], [1.6, G.sY + 7], [-1.6, G.sY + 7]], '#2a3a5a');
      g.fillStyle = TVEST; g.beginPath(); g.ellipse(0, (G.sY + G.hipY) / 2 + 6, G.shx * 0.7, (G.hipY - G.sY) * 0.46, 0, 0, PI * 2); g.fill();
      buttons(g, 0, G.sY + 13, 5, 4.6, '#2a2a30', 1);
      g.strokeStyle = GOLD; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-G.shx * 0.5, G.sY + 22); g.quadraticCurveTo(0, G.sY + 30, G.shx * 0.5, G.sY + 22); g.stroke();
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_TF, w: 10.4, chin: 3.8, eyeC: '#3a4a5a', browC: 'rgba(80,60,40,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -16, 12, 10, 0, 0, PI * 2); fillLit(g, '#4a3626', 0, -16, 11, 0.18, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-10, -15); g.quadraticCurveTo(-9.5, -26, 0, -26.4); g.quadraticCurveTo(9.5, -26, 10, -15); g.quadraticCurveTo(7, -22.6, 0, -23.4); g.quadraticCurveTo(-7, -22.6, -10, -15); g.closePath(); fillLit(g, '#4a3626', 0, -21, 10, 0.18, -0.5);
          g.fillStyle = 'rgba(200,90,80,0.16)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 6, -6, 3, 2.4, 0, 0, PI * 2); g.fill(); }
          g.fillStyle = 'rgba(80,30,20,0.2)'; g.beginPath(); g.ellipse(0, 3, 7, 2, 0, 0, PI * 2); g.fill();
          const tw = st.twirl || 0;
          g.beginPath(); g.moveTo(0, -6.6); g.quadraticCurveTo(-5, -8, -8, -6.4); g.quadraticCurveTo(-10.6, -6 - tw, -11.2, -9 - tw); g.quadraticCurveTo(-11, -4.4, -7, -4.2); g.quadraticCurveTo(-3, -5, 0, -4.6); g.quadraticCurveTo(3, -5, 7, -4.2); g.quadraticCurveTo(11, -4.4, 11.2, -9); g.quadraticCurveTo(10.6, -6, 8, -6.4); g.quadraticCurveTo(5, -8, 0, -6.6); g.closePath();
          fillLit(g, '#5a4230', 0, -6, 8, 0.14, -0.5);
        }, mouth() {} });
    },
  };
  FRONT.coolidge = {
    detail: (g, d, G) => {
      R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 10]], SHIRT); R.poly(g, [[-1.2, G.sY], [1.2, G.sY], [1.6, G.sY + 12], [0, G.sY + 14], [-1.6, G.sY + 12]], '#3a2a3a');
      buttons(g, 0, G.sY + 18, 3, 4.2, '#2a2e36', 0.9);
    },
    // Rebecca peeks out of the coat
    overHead(g, d, G, st) {
      const t = (st && st.t) || 0, up = Math.min(1, Math.max(0, (t % 4) - 0.8)) * (1 - Math.min(1, Math.max(0, (t % 4) - 2.6))), x = G.shx * 0.45, y = G.sY + 14 - up * 6;
      if (up <= 0.02) return;
      g.save(); g.beginPath(); g.rect(x - 10, y - 12, 20, G.sY + 14 - (y - 12)); g.clip();
      g.fillStyle = '#7a7068'; g.beginPath(); g.ellipse(x, y, 5.5, 4.6, 0, 0, PI * 2); g.fill();
      for (const sd of [-1, 1]) { g.fillStyle = '#5a5048'; g.beginPath(); g.moveTo(x + sd * 2.6, y - 3); g.lineTo(x + sd * 5, y - 7); g.lineTo(x + sd * 5.4, y - 2); g.fill(); }
      g.fillStyle = '#1a1612'; g.beginPath(); g.ellipse(x, y - 0.4, 5, 1.8, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#e8e2d8'; g.fillRect(x - 0.8, y - 3.6, 1.6, 7); g.fillStyle = '#f0d040'; g.fillRect(x - 3, y - 0.8, 1, 1); g.fillRect(x + 2, y - 0.8, 1, 1);
      R.ball(g, x, y + 3, 1, '#141010');
      g.restore();
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_CC, w: 8, chin: 2, eyeC: '#5a6a7a', browC: 'rgba(130,90,60,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 11, 10.5, 0, 0, PI * 2); fillLit(g, CHAIRC, 0, -17, 11, 0.18, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-8.4, -14); g.quadraticCurveTo(-9, -27, 0, -27.4); g.quadraticCurveTo(9, -27, 8.4, -14); g.quadraticCurveTo(6, -23, -2.6, -23.6); g.quadraticCurveTo(-7, -21, -8.4, -14); g.closePath(); fillLit(g, CHAIRC, 0, -22, 10, 0.2, -0.5);
          if (!st.dead) R.line(g, -2.2, -4, 2.2, -4, 'rgba(110,40,35,0.95)', 0.6);
        }, mouth() {} });
    },
  };
  FRONT.truman = {
    detail: (g, d, G) => {
      aloha(g, -G.shx * 1.1, G.sY - 2, G.shx * 2.2, G.hipY - G.sY + 6);
      R.poly(g, [[-3.6, G.sY - 1], [3.6, G.sY - 1], [0, G.sY + 8]], SK_HT); for (const sd of [-1, 1]) R.poly(g, [[sd * 1.6, G.sY - 1], [sd * 7.4, G.sY - 1], [sd * 3.6, G.sY + 8]], sh(HAW, 0.15));
      buttons(g, 0, G.sY + 11, 4, 5.4, '#8a6a3a', 0.9);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_HT, w: 8.6, chin: 1.6, eyeC: '#4a5a6a', browC: 'rgba(120,110,100,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 11.5, 10.5, 0, 0, PI * 2); fillLit(g, '#8a8680', 0, -17, 11, 0.2, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9, -14); g.quadraticCurveTo(-9.5, -27, 0, -27.4); g.quadraticCurveTo(9.5, -27, 9, -14); g.quadraticCurveTo(6, -23.4, 0, -23.6); g.quadraticCurveTo(-6, -23.4, -9, -14); g.closePath(); fillLit(g, '#9a968e', 0, -22, 10, 0.22, -0.45);
          g.strokeStyle = '#2a2a2a'; g.lineWidth = 0.8; for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * 3.4, -12.6, 2.6, 0, PI * 2); g.stroke(); } R.line(g, -0.8, -12.8, 0.8, -12.8, '#2a2a2a', 0.6);
          if (!st.dead) { g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(-3.4, -4.4); g.quadraticCurveTo(0, -1.4, 3.4, -4.4); g.quadraticCurveTo(0, -3.6, -3.4, -4.4); g.fill(); g.fillStyle = '#f2ecda'; g.fillRect(-2.6, -4.3, 5.2, 1); }
        }, mouth() {} });
    },
  };
  FRONT.jfk = {
    detail: (g, d, G) => {
      R.poly(g, [[-3.6, G.sY - 1], [3.6, G.sY - 1], [0, G.sY + 7]], SK_JK); for (const sd of [-1, 1]) R.poly(g, [[sd * 1.6, G.sY - 1], [sd * 7, G.sY - 1], [sd * 3.4, G.sY + 7]], sh(OXF, 0.12));
      R.line(g, 0, G.sY + 7, 0, G.hipY - 2, 'rgba(60,80,110,0.4)', 0.8); buttons(g, 0, G.sY + 10, 4, 5, '#f4f2ee', 0.7);
      belt(g, G, '#2a3a6a', '#c8ccd4');
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_JK, w: 8.6, chin: 1.4, eyeC: '#4a6a7a', browC: 'rgba(90,60,35,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -18, 12, 11, 0, 0, PI * 2); fillLit(g, JHAIRK, 0, -18, 12, 0.18, -0.5); },
        front(g, jaw) {
          const sw = st.sweep || 0;
          g.beginPath(); g.moveTo(-9, -13); g.quadraticCurveTo(-11, -30, 0, -31); g.quadraticCurveTo(11, -31, 9.4, -15); g.quadraticCurveTo(7, -23, 0 + sw, -23.4); g.quadraticCurveTo(-4, -24.6, -6.4, -21); g.quadraticCurveTo(-8, -18, -9, -13); g.closePath();
          fillLit(g, JHAIRK, 0, -25, 11, 0.24, -0.45); g.save(); g.clip(); strokes(g, 0, -27, 9, 4, 60, 83, 0.2, 7, 0.25, 0.25); g.restore();
          if (!st.dead) { g.fillStyle = '#121216'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 1, -14.4); g.lineTo(sd * 6.4, -14.6); g.lineTo(sd * 5.8, -10.8); g.lineTo(sd * 1.4, -10.8); g.closePath(); g.fill(); } R.line(g, -1, -13.8, 1, -13.8, '#121216', 1); }
          if (!st.dead) { g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(-3.8, -4.6); g.quadraticCurveTo(0, -1, 3.8, -4.6); g.quadraticCurveTo(0, -3.8, -3.8, -4.6); g.fill(); g.fillStyle = '#f6f2e6'; g.fillRect(-3, -4.5, 6, 1.2); }
        }, mouth() {} });
    },
  };
  const suitFront = (c, tie) => (g, d, G) => {
    R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 14]], SHIRT); R.poly(g, [[-1.2, G.sY], [1.2, G.sY], [1.5, G.sY + 14], [0, G.sY + 16], [-1.5, G.sY + 14]], tie);
    for (const sd of [-1, 1]) R.poly(g, [[sd * 4, G.sY], [sd * G.shx * 0.7, G.sY + 2], [sd * 2.4, G.sY + 18]], sh(c, 0.14));
    buttons(g, 0, G.sY + 20, 2, 5, sh(c, -0.3), 0.9);
  };
  FRONT.lbj = {
    detail: (g, d, G) => {
      R.poly(g, [[-3.6, G.sY - 1], [3.6, G.sY - 1], [0, G.sY + 7]], SK_LB); for (const sd of [-1, 1]) R.poly(g, [[sd * 1.6, G.sY - 1], [sd * 7, G.sY - 1], [sd * 3.4, G.sY + 7]], sh(RKH, 0.14));
      buttons(g, 0, G.sY + 9, 5, 5, '#6a5a3a', 0.8);
      g.strokeStyle = 'rgba(70,55,30,0.5)'; g.lineWidth = 0.7; for (const sd of [-1, 1]) { g.strokeRect(sd * 6.6 - 3.4, G.sY + 8, 6.8, 6.4); g.strokeRect(sd * 6.6 - 3.4, G.sY + 8, 6.8, 2); }
      belt(g, G, '#4a2e16', '#c8ccd4');
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_LB, w: 8.6, chin: 2.8, eyeC: '#3a3a3a', browC: 'rgba(60,55,50,0.95)',
        back(g) { for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 9.6, -11.5, 2.8, 4.8, 0, 0, PI * 2); fillLit(g, sh(SK_LB, -0.08), sd * 9.6, -11.5, 4.8); } },
        front(g, jaw) {
          g.fillStyle = 'rgba(70,25,15,0.25)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 5.6, -4, 2.4, 3.6, 0, 0, PI * 2); g.fill(); }
          g.fillStyle = 'rgba(60,20,10,0.3)'; g.fillRect(-1, -12, 2, 6);
          if (!st.dead) { g.strokeStyle = 'rgba(90,30,25,0.95)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-3, -3.2); g.quadraticCurveTo(0, -4.6 - jaw, 3, -3.2); g.stroke(); }
          // the Stetson (lifts and tilts when he tips it)
          g.save(); const tp = st.tip || 0; g.translate(tp * 2, -tp * 6); g.rotate(-tp * 0.3);
          cowboyHatFront(g, '#cdb88f');
          g.restore();
        }, mouth() {} });
    },
  };
  FRONT.nixon = {
    detail: suitFront(NSUIT, '#1a2a4a'),
    head(g, st) {
      humanFront(g, st, { skin: SK_RN, w: 8.8, chin: 2.2, eyeC: '#2a2018', browC: 'rgba(30,20,12,0.98)', angry: 1,
        back(g) { g.beginPath(); g.ellipse(0, -17, 11.5, 10.5, 0, 0, PI * 2); fillLit(g, NHAIR, 0, -17, 11, 0.15, -0.55); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9, -15); g.quadraticCurveTo(-9.5, -27, -4, -27.4); g.quadraticCurveTo(0, -23.4, 4, -27.4); g.quadraticCurveTo(9.5, -27, 9, -15); g.quadraticCurveTo(7, -21, 2, -22); g.lineTo(0, -21); g.lineTo(-2, -22); g.quadraticCurveTo(-7, -21, -9, -15); g.closePath(); fillLit(g, NHAIR, 0, -22, 10, 0.18, -0.55);
          R.line(g, -5.6, -15.4, -1.4, -14.6, '#1a120a', 1.7); R.line(g, 1.4, -14.6, 5.6, -15.4, '#1a120a', 1.7);
          g.fillStyle = 'rgba(40,40,60,0.2)'; g.beginPath(); g.ellipse(0, -1, 7.6, 4.4, 0, 0, PI * 2); g.fill();
          const jw = st.jowl || 0;
          for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 6.6 + jw * sd * 0.4, -0.6 + Math.abs(jw) * 0.3, 3.4, 3.6, 0, 0, PI * 2); fillLit(g, sh(SK_RN, -0.05), sd * 6.6, -0.6, 3.6, 0.15, -0.5); }
          g.fillStyle = 'rgba(60,20,10,0.35)'; g.beginPath(); g.moveTo(-0.6, -12); g.lineTo(-2.2, -6.2); g.lineTo(2.2, -6.2); g.lineTo(0.6, -12); g.fill();
          if (!st.dead) { g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(-3.4, -3.8); g.quadraticCurveTo(0, -1.4 + jaw, 3.4, -3.8); g.quadraticCurveTo(0, -3.2, -3.4, -3.8); g.fill(); }
        }, mouth() {} });
    },
  };
  FRONT.reagan = {
    detail: (g, d, G) => {
      R.poly(g, [[-3.6, G.sY - 1], [3.6, G.sY - 1], [0, G.sY + 6]], SK_RR);
      for (const sd of [-1, 1]) R.poly(g, [[sd * 1.4, G.sY - 1], [sd * 6.4, G.sY - 1], [sd * 3, G.sY + 6]], sh(RDEN, 0.18));
      g.strokeStyle = sh(RDEN, -0.3); g.lineWidth = 0.9; g.beginPath(); g.moveTo(-G.shx, G.sY + 7); g.lineTo(-G.shx * 0.4, G.sY + 7); g.lineTo(0, G.sY + 12); g.lineTo(G.shx * 0.4, G.sY + 7); g.lineTo(G.shx, G.sY + 7); g.stroke();
      buttons(g, 0, G.sY + 9, 5, 4.6, '#f4f0ea', 0.8);
      for (const sd of [-1, 1]) { g.strokeStyle = sh(RDEN, -0.3); g.lineWidth = 0.7; g.beginPath(); g.moveTo(sd * 3.6, G.sY + 13); g.lineTo(sd * 10.6, G.sY + 13); g.lineTo(sd * 7.1, G.sY + 16); g.closePath(); g.stroke(); }
      belt(g, G, '#5a3418', '#c8ccd4');
      g.fillStyle = '#c8ccd4'; g.fillRect(-4.4, G.hipY - 7.4, 8.8, 7); g.fillStyle = '#e8ecf4'; g.fillRect(-3.4, G.hipY - 6.4, 6.8, 5); g.fillStyle = GOLD; g.fillRect(-1, G.hipY - 5, 2, 2.4);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_RR, w: 8.8, chin: 1.8, eyeC: '#3a4a6a', browC: 'rgba(60,35,20,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -18, 12, 11, 0, 0, PI * 2); fillLit(g, RHAIR, 0, -18, 12, 0.2, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9, -14); g.quadraticCurveTo(-11, -30, 2, -30.4); g.quadraticCurveTo(11.4, -29, 9.4, -15); g.quadraticCurveTo(7, -22, 2, -22.6); g.quadraticCurveTo(-5, -23, -9, -14); g.closePath();
          fillLit(g, RHAIR, 1, -24, 11, 0.26, -0.45);
          g.fillStyle = 'rgba(220,80,70,0.2)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 5.6, -6.6, 2.6, 2, 0, 0, PI * 2); g.fill(); }
          if (st.wink && !st.dead) { g.fillStyle = SK_RR; g.fillRect(-5.4, -14, 4, 3); R.line(g, -5, -12.4, -1.8, -12.2, '#2a1a10', 0.9); }
          if (!st.dead) { g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(-3.4, -4.4); g.quadraticCurveTo(0, -1.6, 3.4, -4.4); g.quadraticCurveTo(0, -3.6, -3.4, -4.4); g.fill(); g.fillStyle = '#f4f0e4'; g.fillRect(-2.6, -4.3, 5.2, 1); }
          if (!st.noHat) cowboyHatFront(g, RHAT);
        }, mouth() {} });
    },
  };
  FRONT.carter = {
    detail: (g, d, G) => {
      R.poly(g, [[-G.shx * 0.5, G.sY - 1], [G.shx * 0.5, G.sY - 1], [0, G.sY + 22]], SHIRT);
      R.poly(g, [[-1.3, G.sY], [1.3, G.sY], [1.6, G.sY + 16], [0, G.sY + 18], [-1.6, G.sY + 16]], '#2a3a5a');
      R.line(g, -G.shx * 0.5, G.sY - 1, 0, G.sY + 22, sh(CARD, -0.18), 2.2); R.line(g, G.shx * 0.5, G.sY - 1, 0, G.sY + 22, sh(CARD, -0.18), 2.2);
      buttons(g, 0, G.sY + 25, 3, 4.6, '#6a5030', 1);
      g.strokeStyle = 'rgba(90,70,40,0.45)'; g.lineWidth = 0.7; for (const sd of [-1, 1]) g.strokeRect(sd * 7 - 3, G.hipY - 12, 6, 5);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_JC, w: 8.6, chin: 1.4, eyeC: '#4a6a8a', browC: 'rgba(130,100,60,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 12, 11, 0, 0, PI * 2); fillLit(g, JCHAIR, 0, -17, 12, 0.2, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9, -14); g.quadraticCurveTo(-10.5, -29, 0, -29.4); g.quadraticCurveTo(10.5, -29, 9, -14); g.quadraticCurveTo(8, -21, 3, -21.4); g.quadraticCurveTo(-4, -22.4, -9, -14); g.closePath(); fillLit(g, JCHAIR, 0, -23, 11, 0.24, -0.45);
          if (!st.dead) { const o = st.chomp ? 2.2 : 0; g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(-4.4, -5); g.quadraticCurveTo(0, 0 + o, 4.4, -5); g.quadraticCurveTo(0, -4, -4.4, -5); g.fill(); g.fillStyle = '#fbf8ee'; g.beginPath(); g.moveTo(-4, -4.9); g.quadraticCurveTo(0, -1.8, 4, -4.9); g.quadraticCurveTo(0, -4.2, -4, -4.9); g.fill(); g.fillStyle = 'rgba(120,100,80,0.4)'; for (let i = -2; i <= 2; i++) g.fillRect(i * 1.2, -4.6, 0.2, 2); }
        }, mouth() {} });
    },
  };
  FRONT.adams = {
    detail: (g, d, G) => {
      g.fillStyle = AVEST; g.beginPath(); g.ellipse(0, (G.sY + G.hipY) / 2 + 4, G.shx * 0.6, (G.hipY - G.sY) * 0.48, 0, 0, PI * 2); g.fill();
      buttons(g, 0, G.sY + 10, 6, 4.4, BRASS, 0.9);
      R.poly(g, [[-4.4, G.sY - 1], [4.4, G.sY - 1], [3, G.sY + 9], [0, G.sY + 11], [-3, G.sY + 9]], LACE);
      for (const sd of [-1, 1]) R.line(g, sd * G.shx * 0.62, G.sY + 2, sd * G.shx * 0.56, G.hipY + 4, sh(ACOAT, -0.3), 1.2);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_AD, w: 9.6, chin: 3.2, eyeC: '#4a4a5a', browC: 'rgba(120,110,100,0.95)', angry: 1,
        back(g) { g.beginPath(); g.ellipse(0, -13, 12.5, 9, 0, 0, PI * 2); fillLit(g, AHAIR, 0, -13, 12, 0.2, -0.4); },
        front(g, jaw) {
          for (const sd of [-1, 1]) for (const [y, w] of [[-15, 3], [-10.5, 2.6]]) { g.beginPath(); g.ellipse(sd * 9.8, y, w, 2.2, 0, 0, PI * 2); fillLit(g, '#ece8e0', sd * 9.8, y, w + 1, 0.2, -0.4); }
          g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-1.5, -25, 4.4, 1.8, 0, 0, PI * 2); g.fill();
          g.fillStyle = 'rgba(200,90,80,0.2)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 6, -6, 3, 2.4, 0, 0, PI * 2); g.fill(); }
          g.fillStyle = 'rgba(80,30,20,0.22)'; g.beginPath(); g.ellipse(0, 3, 7.4, 2.2, 0, 0, PI * 2); g.fill();
          if (!st.dead) { g.strokeStyle = 'rgba(110,40,35,0.95)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-2.6, -3.4); g.quadraticCurveTo(0, -4.6, 2.6, -3.4); g.stroke(); }
        }, mouth() {} });
    },
  };
  FRONT.harrison = {
    detail: (g, d, G) => {
      R.poly(g, [[-4.4, G.sY - 3], [4.4, G.sY - 3], [0, G.sY + 6]], '#f0ece4');
      g.fillStyle = sh(WHCOAT, -0.1); for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 2, G.sY - 4); g.lineTo(sd * 7, G.sY - 4); g.lineTo(sd * 6, G.sY + 2); g.lineTo(sd * 3, G.sY + 1); g.fill(); }
      for (const sd of [-1, 1]) buttons(g, sd * 3.4, G.sY + 6, 6, 4, BRASS, 1);
      for (const sd of [-1, 1]) { g.fillStyle = GOLD; g.beginPath(); g.ellipse(sd * G.shx * 0.95, G.sY, 5, 2.4, 0, 0, PI * 2); g.fill(); g.strokeStyle = '#e8c860'; g.lineWidth = 0.8; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(sd * G.shx * 0.95 - 4 + i * 2, G.sY + 1.6); g.lineTo(sd * G.shx * 0.95 - 4 + i * 2, G.sY + 6); g.stroke(); } }
      g.fillStyle = '#d6be86'; g.fillRect(-G.shx * 0.9, G.hipY - 8, G.shx * 1.8, 4);
    },
    skirt: (g, d, G) => R.poly(g, [[-G.hx * 2.1, G.hipY - 4], [G.hx * 2.1, G.hipY - 4], [G.hx * 2.3, G.hipY + 10 * G.k], [-G.hx * 2.3, G.hipY + 10 * G.k]], sh(WHCOAT, -0.1)),
    head(g, st) {
      humanFront(g, st, { skin: SK_WH, w: 8, chin: 2.8, eyeC: '#4a5a6a', browC: 'rgba(130,125,118,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 11, 11, 0, 0, PI * 2); fillLit(g, WHHAIR, 0, -17, 11, 0.2, -0.5); },
        front(g, jaw) {
          // hair brushed forward into a ragged fringe
          g.beginPath(); g.moveTo(-8.6, -13); g.quadraticCurveTo(-9.4, -28, 0, -28.6); g.quadraticCurveTo(9.4, -28, 8.6, -13); g.lineTo(7, -18); g.lineTo(4.6, -20.4); g.lineTo(2.4, -19); g.lineTo(0, -20.8); g.lineTo(-2.6, -19.2); g.lineTo(-5, -20.6); g.lineTo(-7, -18); g.closePath(); fillLit(g, '#b8b4ac', 0, -23, 10, 0.22, -0.45);
          g.fillStyle = 'rgba(70,30,15,0.2)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 4.8, -6.4, 2, 3, 0, 0, PI * 2); g.fill(); }
          if (!st.dead) R.line(g, -2.6, -3.8, 2.6, -3.8, 'rgba(110,40,35,0.9)', 0.8);
        }, mouth() {} });
    },
  };
  FRONT.ike = {
    detail: (g, d, G) => {
      R.poly(g, [[-3.6, G.sY - 1], [3.6, G.sY - 1], [0, G.sY + 7]], '#b8a47a'); R.poly(g, [[-1.2, G.sY], [1.2, G.sY], [1.5, G.sY + 8], [-1.5, G.sY + 8]], '#7a6a48');
      for (const sd of [-1, 1]) R.poly(g, [[sd * 1.6, G.sY - 1], [sd * 7.4, G.sY - 1], [sd * 3.4, G.sY + 8]], sh(OD, 0.12));
      g.strokeStyle = 'rgba(30,28,16,0.55)'; g.lineWidth = 0.7; for (const sd of [-1, 1]) { g.strokeRect(sd * 6.4 - 3.2, G.sY + 10, 6.4, 6); g.beginPath(); g.moveTo(sd * 6.4 - 3.2, G.sY + 12.2); g.lineTo(sd * 6.4 + 3.2, G.sY + 12.2); g.stroke(); }
      const rib = ['#a8202a', '#2a4a8a', '#e8c040', '#3a7a4a', '#e8e4dc', '#7a2a6a']; for (let i = 0; i < 6; i++) { g.fillStyle = rib[i]; g.fillRect(-9.4 + (i % 3) * 2.4, G.sY + 6 + ((i / 3) | 0) * 1.7, 2.2, 1.5); }
      buttons(g, 0, G.sY + 11, 3, 5, BRASS, 0.8);
      g.fillStyle = sh(OD, -0.2); g.fillRect(-G.shx * 0.9, G.hipY - 6, G.shx * 1.8, 5); R.ball(g, 0, G.hipY - 3.5, 1.1, BRASS);
      for (const sd of [-1, 1]) fiveStars(g, sd * G.shx * 0.9, G.sY + 1, 2.2);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_IK, w: 9.2, chin: 1.8, eyeC: '#3a5a8a', browC: 'rgba(170,140,100,0.9)',
        back(g) { for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 8.6, -14, 3, 4.6, 0, 0, PI * 2); fillLit(g, IKHAIR, sd * 8.6, -14, 4.6, 0.2, -0.4); } },
        front(g, jaw) {
          for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 8.4, -15, 2.4, 3.6, 0, 0, PI * 2); fillLit(g, '#b8a888', sd * 8.4, -15, 3.6, 0.2, -0.4); }
          if (!st.noHat) {
            g.beginPath(); g.moveTo(-14, -16); g.bezierCurveTo(-13.6, -35, 13.6, -35, 14, -16); g.quadraticCurveTo(0, -18.6, -14, -16); g.closePath(); fillLit(g, '#55553a', -2, -27, 14, 0.2, -0.5);
            g.strokeStyle = '#3a3a26'; g.lineWidth = 1; g.beginPath(); g.moveTo(-14.4, -15.8); g.quadraticCurveTo(0, -18.8, 14.4, -15.8); g.stroke();
            for (let i = 0; i < 5; i++) star(g, -5.2 + i * 2.6, -25 - (2 - Math.abs(i - 2)) * 0.6, 1.3, '#e8d070');
            for (const sd of [-1, 1]) R.line(g, sd * 9.6, -15.6, sd * 6.4, -1, 'rgba(60,50,30,0.7)', 0.8);
          }
          if (!st.dead) { const o = st.grin || 0; g.fillStyle = '#2a0606'; g.beginPath(); g.moveTo(-4.8, -5); g.quadraticCurveTo(0, 0.4 + o + jaw * 2, 4.8, -5); g.quadraticCurveTo(0, -4, -4.8, -5); g.fill(); g.fillStyle = '#fbf8ee'; g.beginPath(); g.moveTo(-4.2, -4.9); g.quadraticCurveTo(0, -2, 4.2, -4.9); g.quadraticCurveTo(0, -4.1, -4.2, -4.9); g.fill(); }
          g.strokeStyle = 'rgba(120,50,35,0.4)'; g.lineWidth = 0.6; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 5.4, -8); g.quadraticCurveTo(sd * 6.8, -5.6, sd * 5.6, -3.4); g.stroke(); }
        }, mouth() {} });
    },
  };
  FRONT.bush = {
    detail: suitFront(GSUIT, GTIE),
    head(g, st) {
      humanFront(g, st, { skin: SK_GB, w: 8.4, chin: 2.6, eyeC: '#4a6a8a', browC: 'rgba(150,145,138,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -17.5, 11.5, 11, 0, 0, PI * 2); fillLit(g, GBHAIR, 0, -17.5, 11, 0.2, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-8.8, -14); g.quadraticCurveTo(-9.6, -29, -1, -29.4); g.quadraticCurveTo(9.6, -29, 8.8, -14); g.quadraticCurveTo(7, -23, 1, -23.6); g.lineTo(-3, -22.4); g.quadraticCurveTo(-7, -20.4, -8.8, -14); g.closePath(); fillLit(g, GBHAIR, 0, -24, 11, 0.24, -0.45);
          R.line(g, -3, -22.4, -4.6, -28.4, 'rgba(80,76,70,0.5)', 0.6);
          if (!st.dead) { g.strokeStyle = 'rgba(110,40,35,0.9)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-3, -4.4); g.quadraticCurveTo(0, -2.6 + jaw * 2, 3, -4.4); g.stroke(); }
        }, mouth() {} });
    },
  };
  FRONT.madison = {
    detail: (g, d, G) => {
      R.poly(g, [[-G.shx * 0.5, G.sY], [G.shx * 0.5, G.sY], [G.shx * 0.42, G.hipY], [-G.shx * 0.42, G.hipY]], '#26262c');
      buttons(g, 0, G.sY + 12, 6, 4, '#3a3a42', 0.8);
      R.poly(g, [[-4.2, G.sY - 1], [4.2, G.sY - 1], [2.8, G.sY + 9], [0, G.sY + 11], [-2.8, G.sY + 9]], LACE);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_MD, w: 8.2, chin: 1.6, eyeC: '#4a5a7a', browC: 'rgba(150,140,130,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 12, 11.5, 0, 0, PI * 2); fillLit(g, MHAIR, 0, -17, 12, 0.2, -0.4); },
        front(g, jaw) {
          // combed down to a point in the middle of the forehead
          g.beginPath(); g.moveTo(-9, -12); g.quadraticCurveTo(-9.6, -28, 0, -28.6); g.quadraticCurveTo(9.6, -28, 9, -12); g.quadraticCurveTo(7, -20, 2.6, -21); g.lineTo(0, -18.4); g.lineTo(-2.6, -21); g.quadraticCurveTo(-7, -20, -9, -12); g.closePath(); fillLit(g, '#e2ded6', 0, -23, 10, 0.2, -0.4);
          for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 9.6, -12.4, 2.4, 1.8, 0, 0, PI * 2); fillLit(g, '#e6e2da', sd * 9.6, -12.4, 3, 0.2, -0.4); }
          if (!st.dead) R.line(g, -2.2, -4, 2.2, -4, 'rgba(110,40,35,0.9)', 0.8);
        }, mouth() {} });
    },
  };
  FRONT.wilson = {
    detail: (g, d, G) => {
      R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 10]], SHIRT); R.poly(g, [[-1.2, G.sY], [1.2, G.sY], [1.5, G.sY + 10], [0, G.sY + 12], [-1.5, G.sY + 10]], '#3a2a3a');
      g.fillStyle = '#2e3038'; g.fillRect(-G.shx * 0.4, G.sY + 8, G.shx * 0.8, G.hipY - G.sY - 8); buttons(g, 0, G.sY + 12, 4, 4.6, '#141418', 0.9);
      for (const sd of [-1, 1]) R.poly(g, [[sd * 4, G.sY], [sd * G.shx * 0.7, G.sY + 2], [sd * 2.4, G.sY + 16]], sh(WSUIT, 0.14));
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_WW, w: 8, chin: 3.2, eyeC: '#4a5a6a', browC: 'rgba(90,80,70,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -17.5, 11, 10.5, 0, 0, PI * 2); fillLit(g, WWHAIR, 0, -17.5, 11, 0.18, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-8.6, -14); g.quadraticCurveTo(-9.4, -28.4, 1, -28.6); g.quadraticCurveTo(9.4, -28, 8.6, -14); g.quadraticCurveTo(7, -23, 3, -23.6); g.lineTo(-3, -23); g.quadraticCurveTo(-7, -21, -8.6, -14); g.closePath(); fillLit(g, WWHAIR, 0, -24, 10, 0.18, -0.5);
          pinceNezF(g, false);
          if (!st.dead) R.line(g, -2.6, -3.6, 2.6, -3.6, 'rgba(110,40,35,0.9)', 0.8);
        }, mouth() {} });
    },
  };
  FRONT.hoover = {
    detail: (g, d, G) => {
      R.poly(g, [[-4.2, G.sY - 2], [4.2, G.sY - 2], [0, G.sY + 9]], SHIRT); R.poly(g, [[-1.2, G.sY], [1.2, G.sY], [1.5, G.sY + 9], [0, G.sY + 11], [-1.5, G.sY + 9]], '#5a2a2a');
      for (const sd of [-1, 1]) R.poly(g, [[sd * 4.2, G.sY], [sd * G.shx * 0.75, G.sY + 2], [sd * 2, G.sY + 16]], sh(HVSUIT, 0.14));
      for (const sd of [-1, 1]) buttons(g, sd * 3.6, G.sY + 18, 3, 5, '#24262c', 1);
    },
    head(g, st) {
      humanFront(g, st, { skin: SK_HV, w: 9.6, chin: 2.8, eyeC: '#3a4a5a', browC: 'rgba(60,45,30,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 12, 10.5, 0, 0, PI * 2); fillLit(g, HVHAIR, 0, -17, 12, 0.15, -0.5); },
        front(g, jaw) {
          for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(0, -26.6); g.quadraticCurveTo(sd * 9.8, -27, sd * 9.4, -14); g.quadraticCurveTo(sd * 8, -22, sd * 0.6, -22.6); g.closePath(); fillLit(g, HVHAIR, sd * 4, -23, 8, 0.15, -0.5); }
          R.line(g, 0, -27, 0, -22.4, 'rgba(230,200,180,0.5)', 0.7);
          g.fillStyle = 'rgba(200,90,80,0.18)'; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * 6, -6, 3, 2.4, 0, 0, PI * 2); g.fill(); }
          g.fillStyle = 'rgba(80,30,20,0.2)'; g.beginPath(); g.ellipse(0, 3, 7, 2, 0, 0, PI * 2); g.fill();
          if (!st.dead) R.line(g, -2.6, -3.8, 2.6, -3.8, 'rgba(110,40,35,0.9)', 0.9);
        }, mouth() {} });
    },
  };
  FRONT.ford = {
    detail: suitFront(FSUIT, '#8a1a24'),
    head(g, st) {
      humanFront(g, st, { skin: SK_GF, w: 9.4, chin: 2.8, eyeC: '#3a5a7a', browC: 'rgba(140,110,80,0.9)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 11.5, 10.5, 0, 0, PI * 2); fillLit(g, FHAIR, 0, -17, 11, 0.2, -0.5); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9, -15); g.quadraticCurveTo(-9.4, -27.6, -3, -27.8); g.quadraticCurveTo(0, -25, 3, -27.8); g.quadraticCurveTo(9.4, -27.6, 9, -15); g.quadraticCurveTo(7.4, -22, 4, -23.6); g.quadraticCurveTo(0, -21.6, -4, -23.6); g.quadraticCurveTo(-7.4, -22, -9, -15); g.closePath(); fillLit(g, FHAIR, 0, -23, 10, 0.2, -0.45);
          if (!st.dead) { g.strokeStyle = 'rgba(110,40,35,0.9)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-3.2, -4.4); g.quadraticCurveTo(0, -2.6 + jaw * 2, 3.2, -4.4); g.stroke(); }
          if (st.pipe && !st.dead) { R.line(g, 1.6, -3.4, 7, -1, '#3a2414', 1.4); g.fillStyle = '#4a2c18'; g.fillRect(6, -6, 3.4, 5.6); g.fillStyle = '#ff8030'; g.fillRect(6.4, -6.4, 2.6, 1); }
        }, mouth() {} });
    },
  };
  // Cleveland's waistcoat and watch chain over the belly, front on
  function bellyWaist(g, G) {
    g.fillStyle = '#24242c'; g.beginPath(); g.ellipse(0, (G.sY + G.hipY) / 2 + 5, G.shx * 0.62, (G.hipY - G.sY) * 0.44, 0, 0, PI * 2); g.fill();
    buttons(g, 0, G.sY + 12, 4, 5, '#3a3a44', 0.9);
    g.strokeStyle = GOLD; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-G.shx * 0.45, G.sY + 20); g.quadraticCurveTo(0, G.sY + 27, G.shx * 0.45, G.sY + 20); g.stroke(); R.ball(g, G.shx * 0.45, G.sY + 20, 1.4, GOLD);
  }
  FRONT.lee = {
    detail: (g, d, G) => {
      buttons(g, -3.6, G.sY + 6, 6, 4.4); buttons(g, 3.6, G.sY + 6, 6, 4.4);
      g.fillStyle = sh(CGREY, -0.2); g.fillRect(-5, G.sY - 3, 10, 4); for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) R.ball(g, sd * (2 + i * 1.4), G.sY - 1, 0.6, '#e8c850');
      g.fillStyle = BUFFS; g.fillRect(-G.shx * 1.2, G.hipY - 4, G.shx * 2.4, 3.4); R.line(g, G.hx, G.hipY - 2, G.hx * 1.3, G.hipY + 10, BUFFS, 2);
    },
    skirt: (g, d, G) => R.poly(g, [[-G.hx * 2.3, G.hipY - 4], [G.hx * 2.3, G.hipY - 4], [G.hx * 2.6, G.hipY + 16 * G.k], [-G.hx * 2.6, G.hipY + 16 * G.k]], sh(CGREY, -0.1)),
    head(g, st) {
      humanFront(g, st, { skin: SK_RL, w: 8.6, chin: 1.4, eyeC: '#3a3a44', browC: 'rgba(200,196,190,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 11.5, 10.5, 0, 0, PI * 2); fillLit(g, LWHITE, 0, -17, 11, 0.2, -0.45); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9, -15); g.quadraticCurveTo(-9.5, -26.6, 0, -27); g.quadraticCurveTo(9.5, -26.6, 9, -15); g.quadraticCurveTo(5, -22.4, -1, -22.6); g.quadraticCurveTo(-7, -22, -9, -15); g.closePath(); fillLit(g, LWHITE, 0, -22, 10, 0.2, -0.45);
          g.beginPath(); g.moveTo(-8.4, -10); g.quadraticCurveTo(-8.8, 1, 0, 3.6); g.quadraticCurveTo(8.8, 1, 8.4, -10); g.lineTo(6.4, -9); g.quadraticCurveTo(5, -7, 0, -7.4); g.quadraticCurveTo(-5, -7, -6.4, -9); g.closePath(); fillLit(g, LWHITE, 0, -3, 9, 0.18, -0.45);
          g.fillStyle = '#3a0a0a'; g.fillRect(-2, -4.4, 4, 1 + jaw);
        }, mouth() {} });
    },
  };
  FRONT.booth = {
    detail: (g, d, G) => {
      R.poly(g, [[-4, G.sY - 1], [4, G.sY - 1], [0, G.sY + 10]], SHIRT); g.fillStyle = '#0a0a0c'; g.beginPath(); g.ellipse(0, G.sY + 1.5, 4.4, 1.8, 0, 0, PI * 2); g.fill();
      g.fillStyle = '#24242c'; g.fillRect(-G.shx * 0.4, G.sY + 8, G.shx * 0.8, G.hipY - G.sY - 8); buttons(g, 0, G.sY + 12, 4, 4.6, '#3a3a44', 0.8);
      for (const sd of [-1, 1]) R.poly(g, [[sd * 4, G.sY], [sd * G.shx * 0.7, G.sY + 2], [sd * 2.4, G.sY + 16]], sh(JBLK, 0.16));
    },
    skirt: (g, d, G) => R.poly(g, [[-G.hx * 2.2, G.hipY - 4], [G.hx * 2.2, G.hipY - 4], [G.hx * 2.5, G.hipY + 16 * G.k], [-G.hx * 2.5, G.hipY + 16 * G.k]], sh(JBLK, -0.05)),
    head(g, st) {
      humanFront(g, st, { skin: SK_JB, w: 8, chin: 1.2, eyeC: '#1a1210', browC: 'rgba(16,10,8,0.95)',
        back(g) { g.beginPath(); g.ellipse(0, -17, 12.4, 11.5, 0, 0, PI * 2); fillLit(g, '#121010', 0, -17, 12, 0.15, -0.6); },
        front(g, jaw) {
          g.beginPath(); g.moveTo(-9.6, -13); g.quadraticCurveTo(-10.4, -29, 0, -29); g.quadraticCurveTo(10.4, -29, 9.6, -13); g.quadraticCurveTo(7, -23, 2, -23); g.quadraticCurveTo(-5, -23.6, -9.6, -13); g.closePath(); fillLit(g, '#141010', 0, -23, 11, 0.15, -0.6);
          g.save(); g.clip(); curls(g, 0, -23, 10, 6, 40, 53, '#0a0808', '#2a2420'); g.restore();
          g.fillStyle = '#100c0a'; g.beginPath(); g.moveTo(0, -6.4); g.quadraticCurveTo(-4, -7.6, -6.4, -5.4); g.quadraticCurveTo(-7.6, -6.6, -6.8, -8); g.quadraticCurveTo(-3, -9, 0, -7.6); g.quadraticCurveTo(3, -9, 6.8, -8); g.quadraticCurveTo(7.6, -6.6, 6.4, -5.4); g.quadraticCurveTo(4, -7.6, 0, -6.4); g.fill();
          if (!st.dead) R.line(g, -2, -3.8, 2, -3.8, 'rgba(110,40,35,0.9)', 0.8);
        }, mouth() {} });
    },
  };
  const PORTRAIT = { washington: [0.5, 0.9, 0.86], jefferson: [0.5, 0.92, 0.84], jackson: [0.5, 1.0, 0.78], lincoln: [0.48, 1.05, 0.78], grant: [0.5, 0.9, 0.88], cleveland: [0.5, 0.86, 0.88], teddy: [0.5, 0.88, 0.9], taft: [0.5, 0.86, 0.86], coolidge: [0.5, 0.92, 0.86], fdr: [0.42, 0.9, 0.86], truman: [0.5, 0.9, 0.88], jfk: [0.5, 0.94, 0.84], lbj: [0.5, 0.94, 0.8], nixon: [0.5, 0.9, 0.88], carter: [0.5, 0.9, 0.88], reagan: [0.5, 0.94, 0.84], adams: [0.5, 0.86, 0.88], harrison: [0.5, 0.92, 0.84], ike: [0.5, 0.9, 0.88], bush: [0.5, 0.94, 0.82], madison: [0.5, 0.86, 0.9], wilson: [0.5, 0.94, 0.84], hoover: [0.5, 0.88, 0.88], ford: [0.5, 0.9, 0.86], lee: [0.5, 0.92, 0.86], booth: [0.5, 0.92, 0.86] };
  Object.assign(FRONT, BOSSKIT.FRONT); Object.assign(PORTRAIT, BOSSKIT.PORTRAIT);
  // matchup-only fatalities (DOWN, UP + PUNCH, only against that opponent; secrets on the move list)
  const VS = {
    washington: [{ vs: ['arnold', 'arnold_red'], id: 'vs_traitor', name: "TRAITOR'S ROPE" }],
    adams: [{ vs: 'jefferson', id: 'vs_survives', name: 'JEFFERSON SURVIVES' }],
    madison: [{ vs: 'george', id: 'vs_burning', name: 'THE BURNING OF WASHINGTON' }],
    teddy: [{ vs: 'taft', id: 'vs_bullmoose', name: 'BULL MOOSE SPLIT' }],
    taft: [{ vs: 'teddy', id: 'vs_bullmoose', name: 'BULL MOOSE SPLIT' }],
    fdr: [{ vs: 'hoover', id: 'vs_hooverville', name: 'HOOVERVILLE' }],
    jfk: [{ vs: 'nixon', id: 'vs_debate', name: 'THE 1960 DEBATE' }],
    reagan: [{ vs: 'carter', id: 'vs_againgo', name: 'THERE YOU GO AGAIN' }, { vs: 'bush', id: 'vs_voodoo', name: 'VOODOO ECONOMICS' }],
    bush: [{ vs: 'reagan', id: 'vs_voodoo', name: 'VOODOO ECONOMICS' }],
  };
  for (const f of FIGHTERS) if (VS[f.id]) f.vsFatals = VS[f.id];
  return KIT.roster(FIGHTERS, BOSSES, { front: FRONT, portrait: PORTRAIT, extras: EXTRAS, hidden: HIDDEN });
})();
