// POTUS Kombat: game settings for the Kombat Engine (titles, announcer, music, projectiles, victory poses)
'use strict';
window.GAME = {
  title: 'POTUS KOMBAT',
  kicker: "PURPLE HIPPO ARCADE'S",                      // small line stacked above the title
  titleStack: true,                                      // POTUS over KOMBAT
  titleSize: 50,
  // the ABOUT page off the title screen: what this is, and where the music comes from
  bios: { sort: 'last' },    // engine 1.18: a CHARACTERS guide on the ABOUT page, by last name
  lore: LORE,                // its two sentences per character, from js/lore.js
  about: {
    title: 'ABOUT',
    lines: [
      "*POTUS Kombat* is a parody of the early-90s arcade fighters, made *in good fun*, with every president and every fatality drawn from history.",
      "• The satire is meant to be even-handed: every party and every era gets the same treatment.",
      "• The violence is cartoon violence, a parody of Mortal Kombat, and nothing more.",
      '',
      "*Music:* every tune is in the public domain, remixed for this game:",
      "  • Yankee Doodle, Hail to the Chief, America the Beautiful, Shenandoah, John Brown's Body, God Save the King, and The Stars and Stripes Forever.",
      '',
      "*Why it exists:* I made this to learn how to build with AI, and purely for fun. I'm not making money from this, I don't really intend to, that's not the point.",
      "That said, I'm looking for work, so if it gave you a laugh, a cup of coffee would be much appreciated. Find me on Cash App as *AndyShears1*.",
      '',
      "A *Purple Hippo Arcade* game, built on the Kombat Engine.",
    ],
  },
  ladderGoal: 'BE THE GOATest POTUS',
  ladderScale: 1.2, ladderShift: 40,
  gongVol: 0.7,          // the select gong 30% lighter (engine 1.12.5)
  endingLine: 'The Republic stands. Its enemies do not.',
  mascot: 'lincoln',                                     // head on the title emblem
  // the title screen: the White House at night (js/whitehouse.js), Washington and Lincoln squaring off on either side
  titleScene(g, W, H, t) {
    WHITEHOUSE.scene(g, W, H, t, { cx: W / 2, base: 192, s: Math.min(0.66, W * 0.42 / 288) });
    const R = RIG, FL = STAGES.FLOOR;
    const stance = ph => R.P({ hy: 8 + Math.sin(t * 4.5 + ph) * 1.6, lean: 0.12 + Math.sin(t * 4.5 + ph) * 0.02, head: 0.05, aF: [1.0 + Math.sin(t * 4.5 + ph) * 0.05, 1.55], aB: [0.25, 2.45], fF: [17, 0], fB: [-17, 0] });
    for (const [id, x, face, ph] of [['washington', W * 0.12, 1, 0], ['lincoln', W * 0.88, -1, 1.7]]) {
      const def = ROSTER.ALL[id]; if (!def) continue;
      const f = { def, d: def.dk, x, y: FL, face, t: t + ph };
      g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.ellipse(x, FL + 1, 48, 6, 0, 0, Math.PI * 2); g.fill();
      g.save(); g.translate(x, FL); g.scale(1.5, 1.5); g.translate(-x, -FL);
      R.digi(g, x, FL, gg => R.draw(gg, f, stance(ph), {}), { phase: ph > 0 ? 1 : 0, cache: def, key: 'title' });   // each one redrawn every other frame, as in a fight
      g.restore();
    }
    const gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  },
  // ---------- the ending: each champion's own epilogue (js/endings.js), a portrait and a few lines from history ----------
  endingScene(g, W, H, t, def) {
    const R = RIG, PI = Math.PI;
    WHITEHOUSE.scene(g, W, H, t, { cx: W * 0.7, base: 230, s: 0.62 });
    g.fillStyle = 'rgba(0,0,0,0.62)'; g.fillRect(0, 0, W, H);
    // the portrait: a gilt frame, the champion in sepia
    const fx = 24, fy = 34, fw = 132, fh = 176;
    g.fillStyle = '#6a4a14'; g.fillRect(fx - 7, fy - 7, fw + 14, fh + 14); g.fillStyle = '#c89a3a'; g.fillRect(fx - 4, fy - 4, fw + 8, fh + 8);
    const bg = g.createLinearGradient(0, fy, 0, fy + fh); bg.addColorStop(0, '#5a4630'); bg.addColorStop(1, '#2a2016'); g.fillStyle = bg; g.fillRect(fx, fy, fw, fh);
    g.save(); g.beginPath(); g.rect(fx, fy, fw, fh); g.clip();
    const x = fx + fw / 2, y = fy + fh + 95;
    g.translate(x, y); g.scale(1.75, 1.75); g.translate(-x, -y);
    R.digi(g, x, y, gg => R.drawFront(gg, { def, d: def.dk, x, y, t: 0 }, { aL: [0.3, 0.15], aR: [0.3, 0.15] }), { box: [20, 0, 340, 330], tint: [1.15, 0.95, 0.72] });
    g.restore();
    // the name and the lines, word-wrapped
    const tx = fx + fw + 26, maxW = W - tx - 16;
    TXT.draw(g, def.name, tx, 30, { size: Math.min(22, 22 * maxW / Math.max(1, TXT.width(g, def.name, 22))), fill: 'fire' });
    let ly = 64;
    for (const para of (typeof ENDINGS !== 'undefined' && ENDINGS[def.id]) || [GAME.endingLine]) {
      const words = para.split(' '); let line = '';
      const flush = () => { TXT.draw(g, line, tx, ly, { size: 11, fill: 'white', italic: false }); ly += 15; line = ''; };
      for (const w of words) { const tryL = line ? line + ' ' + w : w; if (TXT.width(g, tryL, 11) > maxW && line) { flush(); line = w; } else line = tryL; }
      if (line) flush();
      ly += 8;
    }
    if (Math.sin(t * 3) > -0.3) TXT.draw(g, 'THE END', tx, H - 30, { size: 16, fill: 'blood' });
  },
  toasty: { fighter: 'teddy', text: 'BULLY!', chance: 0.3, combo: 4 },   // pops in after uppercuts and big combos
  // cameos for game events (Kombat Engine 1.11 pop-ins)
  popins: {
    cpuFatality: { fighter: 'obama', text: "DON'T BOO. VOTE.", fill: 'gold' },          // the CPU just did a fatality on you
    closeCpuWin: { fighter: 'cleveland', text: 'VETO!', fill: 'blood' },               // the CPU edged out a close win
    cpuMissedFatality: { fighter: 'biden', text: 'MALARKEY!', fill: 'fire' },          // the CPU let its fatality slip away
    comeback: { fighter: 'fdr', roll: true, text: 'EXCELSIOR!', fill: 'gold', size: 18, life: 2.6 },   // you won after losing round one
    cpuNoFatality: { fighter: 'harding', text: 'NORMALCY!', fill: 'gold' },            // the CPU ended it without a fatality
  },
  cpuSkipFatal: 0.08,    // now and then the CPU just knocks you down (NORMALCY!)
  cpuFumble: 0.08,       // now and then it dithers until the moment passes (MALARKEY!)
  projScale: 1.25,       // engine 1.21: thrown things drawn (and hit) a quarter bigger
  cloudScale: 1.5,       // engine 1.24: Grant's Cigar Cloud spreads and reaches farther
  muteKey: 'potus_muted',
  ladder: { mirror: true, endurance: 2, opponents: 15 },   // 15 random opponents, so the ladder stays 21 matches as the roster grows
  comboDamage: { from: 3, scale: 0.85, cap: 25, healCap: 6 },   // no single combo takes more than a quarter of the bar

  // ---------- the announcer: an old newsreel narrator, crackling over the radio ----------
  calls: { flawless: 'LANDSLIDE VICTORY', choose: 'choose your president' },
  // recorded robot announcer, built by tools/make_voice.py (rerun it after adding a fighter or a spoken line)
  voiceClips: 'voice/',
  voice: { pitch: 0.85, rate: 1.12, prefer: /Daniel|Fred|Alex|Google US English|Male/i, radio: true },

  // ---------- music: industrial remixes of public-domain tunes. Each arena has its own (js/stages.js), Lee has John Brown's Body ----------
  // Transcribed from public-domain scores (Yankee Doodle: Agay, Best Loved Songs of the American People;
  // Hail to the Chief: James Sanderson, about 1810). Note lengths are in sixteenths.
  tunes: [
    // Yankee Doodle (traditional, 1700s): the verse, then the chorus ("Yankee Doodle keep it up...")
    { name: 'Yankee Doodle', bpm: 136, follow: true, chords: 'C G C G F C F G',
      notes: 'C5/2 C5/2 D5/2 E5/2 C5/2 E5/2 D5/2 G4/2 C5/2 C5/2 D5/2 E5/2 C5/4 B4/4 C5/2 C5/2 D5/2 E5/2 F5/2 E5/2 D5/2 C5/2 B4/2 G4/2 A4/2 B4/2 C5/4 C5/4 ' +
        'A4/3 B4/1 A4/2 G4/2 A4/2 B4/2 C5/4 G4/3 A4/1 G4/2 F4/2 E4/2 F4/2 G4/2 r/2 A4/3 B4/1 A4/2 G4/2 A4/2 B4/2 C5/2 A4/2 G4/2 C5/2 B4/2 D5/2 C5/4 C5/2 r/2' },
    // Hail to the Chief (James Sanderson, about 1810), in B flat: A section twice, B section twice
    { name: 'Hail to the Chief', bpm: 112, follow: true, chords: 'Bb Bb Bb F Bb Bb Eb Bb Bb Bb Bb F Bb Bb Eb Bb Bb F Bb F Gm Bb Eb Bb Bb F Bb F Gm Bb Eb Bb',
      notes: 'F4/4 G4/3 A4/1 Bb4/4 A4/2 G4/2 F4/3 G4/1 F4/2 D4/2 C4/4 Bb3/4 F4/4 Bb4/3 C5/1 D5/4 C5/2 Bb4/2 C5/3 Bb4/1 C5/2 D5/2 C5/2 Bb4/2 A4/2 G4/2 F4/4 G4/3 A4/1 Bb4/4 A4/2 G4/2 F4/3 G4/1 F4/2 D4/2 C4/4 Bb3/4 F4/4 Bb4/3 A4/1 G4/2 Bb4/2 D4/2 F4/2 F4/4 Bb4/3 C5/1 Bb4/4 r/4 F4/4 G4/3 A4/1 Bb4/4 A4/2 G4/2 F4/3 G4/1 F4/2 D4/2 C4/4 Bb3/4 F4/4 Bb4/3 C5/1 D5/4 C5/2 Bb4/2 C5/3 Bb4/1 C5/2 D5/2 C5/2 Bb4/2 A4/2 G4/2 F4/4 G4/3 A4/1 Bb4/4 A4/2 G4/2 F4/3 G4/1 F4/2 D4/2 C4/4 Bb3/4 F4/4 Bb4/3 A4/1 G4/2 Bb4/2 D4/2 F4/2 F4/4 Bb4/3 C5/1 Bb4/4 Bb4/2 C5/2 D5/4 D5/3 D5/1 D5/4 Eb5/2 D5/2 C5/3 B4/1 C5/2 D5/2 C5/2 A4/2 F4/4 D5/4 D5/3 D5/1 Eb5/2 D5/2 C5/2 Bb4/2 C5/4 F5/3 F5/1 F5/2 Eb5/2 D5/2 C5/2 Bb4/4 Bb4/3 A4/1 G4/3 A4/1 Bb4/2 G4/2 F4/4 Bb4/3 C5/1 D5/4 C5/2 Bb4/2 G4/3 A4/1 Bb4/2 G4/2 F4/3 G4/1 F4/2 D4/2 F4/4 Bb4/3 C5/1 Bb4/4 Bb4/2 C5/2 D5/4 D5/3 D5/1 D5/4 Eb5/2 D5/2 C5/3 B4/1 C5/2 D5/2 C5/2 A4/2 F4/4 D5/4 D5/3 D5/1 Eb5/2 D5/2 C5/2 Bb4/2 C5/4 F5/3 F5/1 F5/2 Eb5/2 D5/2 C5/2 Bb4/4 Bb4/3 A4/1 G4/3 A4/1 Bb4/2 G4/2 F4/4 Bb4/3 C5/1 D5/4 C5/2 Bb4/2 G4/3 A4/1 Bb4/2 G4/2 F4/3 G4/1 F4/2 D4/2 F4/4 Bb4/3 C5/1 Bb4/4 r/4' },
    // America the Beautiful ("Materna", Samuel A. Ward, 1882), in B flat: from the Frank Nordberg transcription (musicaviva.com via abcnotation.com)
    { name: 'America the Beautiful', bpm: 108, follow: true, chordSteps: 8,
      // 4/4 with a quarter-note pickup ("O"), which sits at the end of the last bar; two chords a bar
      chords: 'Bb Bb F Bb Cm F Bb Bb Bb Bb F F G G C F Bb Bb Bb F F F Bb Bb Eb Eb Bb Bb Eb Bb Bb F Bb Bb',
      notes: 'F4/6 D4/2 D4/4 F4/4 F4/6 C4/2 C4/4 D4/4 Eb4/4 F4/4 G4/4 A4/4 F4/12 F4/4 F4/6 D4/2 D4/4 F4/4 F4/6 C4/2 C4/4 C5/4 B4/4 C5/4 D5/4 G4/4 C5/12 F4/4 D5/6 D5/2 C5/4 Bb4/4 Bb4/6 A4/2 A4/4 Bb4/4 C5/4 A4/4 G4/4 F4/4 Bb4/12 Bb4/4 Bb4/6 G4/2 G4/4 Bb4/4 Bb4/6 F4/2 F4/4 F4/4 G4/8 Bb4/8 F4/8 C5/8 Bb4/12 F4/4' },
    // Shenandoah (traditional), in D: from the Frank Nordberg transcription (musicaviva.com via abcnotation.com)
    { name: 'Shenandoah', bpm: 104, follow: true, chordSteps: 8, chords: 'D D D G D D D Bm D D D D D D A D D D',
      notes: 'D4/2 D4/2 D4/6 E4/2 F#4/2 G4/2 B4/2 A4/6 D5/2 C#5/2 B4/6 A4/2 B4/2 A4/2 F#4/2 A4/6 A4/4 B4/2 B4/2 B4/6 F#4/2 A4/2 F#4/2 E4/2 D4/6 E4/4 F#4/6 E4/2 F#4/3 B4/1 A4/12 D4/3 E4/1 F#4/6 E4/2 E4/4 D4/4 r/16 A3/4' },
    // John Brown's Body (the camp-meeting tune of 1856), in B flat: the verse, from the Riverside Song Book (1893) melody
    { name: "John Brown's Body", bpm: 112, follow: true, chordSteps: 8,
      // 4/4, dotted eighths and sixteenths; the eighth-note pickup ("John") sits at the end of the last bar
      chords: 'Bb Bb Bb F Eb Eb Bb Bb Bb Bb Bb Bb F F Bb Bb',
      notes: 'F4/3 F4/1 F4/3 Eb4/1 D4/3 F4/1 Bb4/3 C5/1 D5/3 D5/1 D5/3 C5/1 Bb4/4 r/2 Bb4/1 A4/1 G4/3 G4/1 G4/3 A4/1 Bb4/3 Bb4/1 Bb4/3 G4/1 F4/3 G4/1 F4/3 D4/1 F4/4 r/2 F4/1 F4/1 F4/3 F4/1 F4/3 Eb4/1 D4/3 F4/1 Bb4/3 C5/1 D5/3 D5/1 D5/3 C5/1 Bb4/4 Bb4/4 C5/4 C5/4 Bb4/4 A4/4 Bb4/8 r/6 F4/2' },
    // God Save the King (1745): King George III's tune, in G
    { name: 'God Save the King', bpm: 126, follow: true, chordSteps: 8, chords: 'G D D G D G G D G G G G D D D G G G Em G G G',
      notes: 'G4/4 G4/4 A4/4 F#4/6 G4/2 A4/4 B4/4 B4/4 C5/4 B4/6 A4/2 G4/4 A4/4 G4/4 F#4/4 G4/12 D5/4 D5/4 D5/4 D5/6 C5/2 B4/4 C5/4 C5/4 C5/4 C5/6 B4/2 A4/4 B4/4 C5/2 B4/2 A4/2 G4/2 B4/6 C5/2 D5/4 E5/2 C5/2 B4/4 A4/4 G4/12 r/8' },
  ],
  // the ladder victory: The Stars and Stripes Forever (John Philip Sousa, 1896), the trio, in G: from John Chambers' transcription (abcnotation)
  endingTune: { name: 'The Stars and Stripes Forever', bpm: 132, follow: true, chordSteps: 8, chords: 'G G D G G G G G G G G G G D D D D D D D D D D D B G G C C D D D G G D G G G G G G G G D D D D G G G D C G G G G B G B G Em D D G G G',
    notes: 'D5/8 D5/8 C5/4 B4/4 B4/8 A#4/4 B4/4 B4/16 B4/8 A#4/4 B4/4 B4/8 A#4/4 B4/4 D5/8 B4/6 D5/2 C5/16 A4/12 A4/4 A4/8 G#4/4 A4/4 A4/8 G#4/4 A4/4 C5/16 C5/8 B4/4 A4/4 B4/4 D5/12 E5/12 E5/4 A4/16 A4/8 D5/8 D5/8 C5/4 B4/4 B4/8 A#4/4 B4/4 B4/16 B4/8 A#4/4 B4/4 B4/8 A#4/4 B4/4 C5/4 B4/4 A4/6 F#4/2 A4/16 G4/12 G4/4 G4/8 F#4/4 G4/4 Bb4/8 A4/4 G4/4 G5/16 r/4 G4/4 A4/4 B4/4 D5/4 G4/4 A4/4 B4/4 D5/4 D4/4 E4/4 B4/4 A4/16 G4/4 r/12 r/8' },
  menuTune: { name: 'Hail to the Chief', bpm: 92, chords: 'Bb Bb Bb F Bb Bb Eb Bb Bb Bb Bb F Bb Bb Eb Bb Bb F Bb F Gm Bb Eb Bb Bb F Bb F Gm Bb Eb Bb',
    notes: 'F4/4 G4/3 A4/1 Bb4/4 A4/2 G4/2 F4/3 G4/1 F4/2 D4/2 C4/4 Bb3/4 F4/4 Bb4/3 C5/1 D5/4 C5/2 Bb4/2 C5/3 Bb4/1 C5/2 D5/2 C5/2 Bb4/2 A4/2 G4/2 F4/4 G4/3 A4/1 Bb4/4 A4/2 G4/2 F4/3 G4/1 F4/2 D4/2 C4/4 Bb3/4 F4/4 Bb4/3 A4/1 G4/2 Bb4/2 D4/2 F4/2 F4/4 Bb4/3 C5/1 Bb4/4 r/4 F4/4 G4/3 A4/1 Bb4/4 A4/2 G4/2 F4/3 G4/1 F4/2 D4/2 C4/4 Bb3/4 F4/4 Bb4/3 C5/1 D5/4 C5/2 Bb4/2 C5/3 Bb4/1 C5/2 D5/2 C5/2 Bb4/2 A4/2 G4/2 F4/4 G4/3 A4/1 Bb4/4 A4/2 G4/2 F4/3 G4/1 F4/2 D4/2 C4/4 Bb3/4 F4/4 Bb4/3 A4/1 G4/2 Bb4/2 D4/2 F4/2 F4/4 Bb4/3 C5/1 Bb4/4 Bb4/2 C5/2 D5/4 D5/3 D5/1 D5/4 Eb5/2 D5/2 C5/3 B4/1 C5/2 D5/2 C5/2 A4/2 F4/4 D5/4 D5/3 D5/1 Eb5/2 D5/2 C5/2 Bb4/2 C5/4 F5/3 F5/1 F5/2 Eb5/2 D5/2 C5/2 Bb4/4 Bb4/3 A4/1 G4/3 A4/1 Bb4/2 G4/2 F4/4 Bb4/3 C5/1 D5/4 C5/2 Bb4/2 G4/3 A4/1 Bb4/2 G4/2 F4/3 G4/1 F4/2 D4/2 F4/4 Bb4/3 C5/1 Bb4/4 Bb4/2 C5/2 D5/4 D5/3 D5/1 D5/4 Eb5/2 D5/2 C5/3 B4/1 C5/2 D5/2 C5/2 A4/2 F4/4 D5/4 D5/3 D5/1 Eb5/2 D5/2 C5/2 Bb4/2 C5/4 F5/3 F5/1 F5/2 Eb5/2 D5/2 C5/2 Bb4/4 Bb4/3 A4/1 G4/3 A4/1 Bb4/2 G4/2 F4/4 Bb4/3 C5/1 D5/4 C5/2 Bb4/2 G4/3 A4/1 Bb4/2 G4/2 F4/3 G4/1 F4/2 D4/2 F4/4 Bb4/3 C5/1 Bb4/4 r/4' },

  // ---------- projectiles thrown by the presidents ----------
  projectiles: {
    // Madison: Dolley sprints across with Washington's portrait under her arm and bowls you over
    dolley: { speed: 300, y: 54, dmg: 10, w: 12, h: 46, fx: 'knock', launch: [240, -320], cool: 1.8, sfx: 'whoosh', hitSfx: 'big', word: "DOLLEY!",
      draw(g, p, s, t) {
        g.scale(s, 1); const st = Math.sin(t * 24);
        g.fillStyle = '#6a2a4a'; g.beginPath(); g.moveTo(-10, 48); g.lineTo(10, 48); g.lineTo(4, 6); g.lineTo(-4, 6); g.closePath(); g.fill();
        g.fillStyle = '#7a3a5a'; g.fillRect(-5, -10, 10, 18); g.fillStyle = '#f0e8dc'; g.fillRect(-4, -12, 8, 4);
        g.fillStyle = '#e6b49c'; g.beginPath(); g.arc(1, -18, 6, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#3a2418'; g.beginPath(); g.arc(-1, -21, 6.4, Math.PI * 0.9, Math.PI * 2.1); g.fill(); g.fillStyle = '#f0ece4'; g.beginPath(); g.ellipse(-1, -24, 7, 3.4, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#8a6a20'; g.fillRect(4, -14, 16, 20); g.fillStyle = '#3a3428'; g.fillRect(6, -12, 12, 16); g.fillStyle = '#d8d4cc'; g.beginPath(); g.arc(12, -6, 3.4, 0, Math.PI * 2); g.fill(); g.fillStyle = '#e2b498'; g.beginPath(); g.ellipse(12, -3.4, 2.4, 3, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#141414'; g.fillRect(8, 0, 8, 4);
        g.fillStyle = '#2a1a1a'; g.fillRect(-6 + st * 4, 46, 5, 3); g.fillRect(2 - st * 4, 46, 5, 3);
      } },
    // Wilson: the Fourteen Points, fired off one after another
    points: { speed: 420, burst: { n: 14, gap: 0.035, jitter: 70 }, dmg: 1.3, w: 5, h: 5, fx: 'stun', cool: 1.6, sfx: 'blip', hitSfx: 'punch', word: 'FOURTEEN POINTS',
      draw(g, p, s, t) { g.rotate(t * 10); g.fillStyle = '#f2ead2'; g.fillRect(-3.4, -3.4, 6.8, 6.8); g.fillStyle = '#2a1a0a'; g.fillRect(-1.2, -1.2, 2.4, 2.4); } },
    // Wilson: a sheep from the White House lawn charges along the floor
    sheep: { speed: 270, y: 20, low: true, trip: true, dmg: 9, w: 20, h: 18, fx: 'trip', cool: 1.6, sfx: 'whoosh', hitSfx: 'thud', word: 'BAAA!',
      draw(g, p, s, t) {
        g.scale(s * 1.6, 1.6); const st = Math.sin(t * 26);
        g.fillStyle = '#2a2420'; for (const lx of [-8, -4, 4, 8]) g.fillRect(lx + st * (lx > 0 ? 1.4 : -1.4), 4, 2, 9);
        g.fillStyle = '#eeeae0'; for (const [x, y, r] of [[-8, -1, 6], [-2, -3, 7], [5, -1, 6], [-4, 3, 6], [3, 3, 6]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = '#2a2420'; g.beginPath(); g.ellipse(13, -2, 4.4, 3.4, 0.2, 0, Math.PI * 2); g.fill(); g.fillRect(9, -6, 3, 2);
        g.fillStyle = '#f0e8a0'; g.fillRect(14, -3.6, 1, 1);
      } },
    // Hoover: "A chicken in every pot." A steaming stew pot lobbed onto your head; you stumble around blind.
    pot: { speed: 230, vy: -330, grav: 760, bounce: 0.2, dmg: 9, w: 11, h: 10, blind: true, life: 2, cool: 1.6, sfx: 'whoosh', hitSfx: 'clang', word: 'A CHICKEN IN EVERY POT!',
      draw(g, p, s, t) { g.rotate(Math.sin(t * 8) * 0.4 * s); g.fillStyle = '#3a3a40'; g.beginPath(); g.moveTo(-9, -4); g.lineTo(9, -4); g.lineTo(7, 8); g.lineTo(-7, 8); g.closePath(); g.fill(); g.fillStyle = '#5a5a62'; g.fillRect(-10, -6, 20, 3); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(-6, -2, 2, 9);
        for (const sd of [-1, 1]) { g.strokeStyle = '#2a2a30'; g.lineWidth = 1.4; g.beginPath(); g.arc(sd * 11, -1, 2.4, 0, Math.PI * 2); g.stroke(); }
        g.fillStyle = '#d8a050'; g.beginPath(); g.ellipse(2, -8, 4.4, 3, 0.4, 0, Math.PI * 2); g.fill(); g.fillStyle = '#f0e8d8'; g.fillRect(4.6, -12, 1.6, 4); RIG.ball(g, 5.4, -12.4, 1.2, '#f0e8d8');
        for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(240,240,245,${0.35 - i * 0.1})`; g.beginPath(); g.arc(-4 + i * 4 + Math.sin(t * 6 + i) * 1.5, -12 - i * 4 - (t * 10 % 4), 2.4 + i, 0, Math.PI * 2); g.fill(); } } },
    // John Adams: Old Ironsides fires a broadside, three iron balls in a row trailing smoke
    cannonball: { speed: 440, y: 66, burst: { n: 3, gap: 0.14, jitter: 20 }, dmg: 4.5, w: 7, h: 7, fx: 'stun', cool: 1.7, sfx: 'big', hitSfx: 'thud', word: 'BROADSIDE!',
      draw(g, p, s, t) { for (let i = 1; i < 6; i++) { g.fillStyle = `rgba(200,200,205,${0.4 - i * 0.06})`; g.beginPath(); g.arc(-s * i * 6, Math.sin(t * 20 + i) * 1.2, 3 + i * 0.9, 0, Math.PI * 2); g.fill(); } g.fillStyle = '#1a1a1e'; g.beginPath(); g.arc(0, 0, 4.6, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.arc(-1.4, -1.6, 1.5, 0, Math.PI * 2); g.fill(); } },
    // W. H. Harrison: a barrel of hard cider from the log cabin campaign, rolled along the floor
    cider: { speed: 280, y: 9, low: true, trip: true, dmg: 10, w: 11, h: 10, fx: 'trip', cool: 1.6, hitSfx: 'thud', word: 'HARD CIDER!',
      draw(g, p, s, t) { g.rotate(t * 12 * s); g.fillStyle = '#8a5a2a'; g.beginPath(); g.arc(0, 0, 9, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#3a3a3e'; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, 9, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(0, 0, 5.6, 0, Math.PI * 2); g.stroke(); g.fillStyle = '#5a3a1a'; for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.fillRect(-0.6, 2, 1.2, 6); } g.fillStyle = '#c8a060'; g.fillRect(-1.4, -1.4, 2.8, 2.8); } },
    // G. H. W. Bush: Torpedo Run. The Navy torpedo bomber pilot sends a torpedo skimming along the floor at you.
    torpedo: { speed: 380, y: 10, low: true, dmg: 11, w: 16, h: 6, fx: 'launch', launch: [160, -560], cool: 1.8, sfx: 'whoosh', hitSfx: 'big', boom: 0.8, word: 'TORPEDO!',
      draw(g, p, s, t) { g.scale(s, 1); for (let i = 1; i < 7; i++) { g.fillStyle = `rgba(230,235,240,${0.45 - i * 0.06})`; g.beginPath(); g.arc(-14 - i * 6, Math.sin(t * 30 + i) * 1.2, 2 + i * 0.6, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = '#4a5058'; g.beginPath(); g.ellipse(0, 0, 14, 3.4, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#6a7078'; g.fillRect(-10, -3, 20, 1.4); g.fillStyle = '#c8a040'; g.beginPath(); g.ellipse(12, 0, 3, 2.6, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#3a4048'; g.beginPath(); g.moveTo(-13, 0); g.lineTo(-18, -5); g.lineTo(-18, 5); g.closePath(); g.fill(); const r = Math.sin(t * 60) * 3; g.fillStyle = '#8a8e96'; g.fillRect(-19.5, -r, 1.4, r * 2 || 1); } },
    // Eisenhower: Five-Star Strike. The five stars of a General of the Army fly off his shoulder like throwing stars.
    fivestar: { speed: 400, spread: [-110, -55, 0, 55, 110], dmg: 2.6, w: 6, h: 6, fx: 'stun', cool: 1.5, sfx: 'whoosh', hitSfx: 'clang', word: 'FIVE STARS!', life: 0.9,
      draw(g, p, s, t) { g.rotate(t * 18 * s); g.fillStyle = '#e8c850'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2.6 : 6.4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.strokeStyle = '#8a6a18'; g.lineWidth = 0.6; g.stroke(); g.fillStyle = 'rgba(255,255,230,0.7)'; g.fillRect(-1, -3, 1.4, 2.4); } },
    // W. H. Harrison: a whole keg of hard cider lobbed overhead; it bursts and leaves you reeling
    keg: { speed: 230, vy: -320, grav: 760, bounce: 0.1, dmg: 10, w: 11, h: 12, fx: 'daze', life: 2, cool: 1.7, sfx: 'whoosh', hitSfx: 'splat', word: 'HARD CIDER!', burstGibs: ['chunk'],
      draw(g, p, s, t) { g.rotate(t * 6 * s); g.fillStyle = '#8a5a2a'; g.beginPath(); g.ellipse(0, 0, 9, 12, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#6a4220'; for (const x of [-5, 0, 5]) g.fillRect(x - 0.4, -11, 0.8, 22); g.fillStyle = '#3a3a3e'; for (const y of [-7, 7]) g.fillRect(-9, y - 1, 18, 2); g.fillStyle = '#c8a060'; g.fillRect(-1.6, -1.6, 3.2, 3.2); } },
    // Lee: Traveller, his grey warhorse, gallops across and runs you down
    traveller: { speed: 340, y: 40, dmg: 8, w: 34, h: 56, fx: 'knock', launch: [260, -360], cool: 1.9, sfx: 'horn', hitSfx: 'big', word: 'TRAVELLER!',
      // Traveller: an iron-grey Saddlebred with black points (mane, tail, lower legs), saddled, at a full gallop
      draw(g, p, s, t) {
        g.scale(1.6, 1.6); g.scale(s, 1);
        const gal = Math.sin(t * 22), G = '#7a7c82', GL = '#9a9ca2', D = '#1c1c20', ph = t * 22;
        // the legs: upper in grey, lower in black, two joints each, hooves
        const leg = (x, y, a1, a2, far) => { const k = [x + Math.sin(a1) * 11, y + Math.cos(a1) * 11], f = [k[0] + Math.sin(a1 + a2) * 13, k[1] + Math.cos(a1 + a2) * 13];
          RIG.line(g, x, y, k[0], k[1], far ? '#5a5c62' : G, far ? 3.6 : 4.2); RIG.line(g, k[0], k[1], f[0], f[1], D, far ? 2.2 : 2.6); g.fillStyle = '#0a0a0a'; g.fillRect(f[0] - 2, f[1] - 1, 4, 2.4); };
        leg(-15, 8, Math.sin(ph + 0.8) * 0.7, Math.max(0, Math.sin(ph + 2.4)) * 1.3, true); leg(13, 8, Math.sin(ph + 3) * 0.7, -Math.max(0, Math.sin(ph + 4.6)) * 1.1, true);
        // the body: barrel, chest and hindquarters
        g.fillStyle = G; g.beginPath(); g.moveTo(-22, 2 + gal); g.bezierCurveTo(-24, -10 + gal, -8, -9 + gal, 6, -8 + gal); g.bezierCurveTo(18, -9 + gal, 22, 0 + gal, 18, 10 + gal); g.bezierCurveTo(6, 14 + gal, -12, 14 + gal, -20, 10 + gal); g.closePath(); g.fill();
        g.fillStyle = GL; g.beginPath(); g.ellipse(-2, -4 + gal, 14, 4, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(30,30,36,0.25)'; for (let i = 0; i < 6; i++) g.fillRect(-16 + i * 6, 2 + gal + (i % 2) * 2, 2, 2);
        // the arched neck and the head, the black mane flying
        g.fillStyle = G; g.beginPath(); g.moveTo(10, -6 + gal); g.quadraticCurveTo(16, -26 + gal, 24, -28 + gal); g.lineTo(30, -24 + gal); g.quadraticCurveTo(24, -14 + gal, 20, 4 + gal); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(24, -29 + gal); g.quadraticCurveTo(34, -27 + gal, 38, -18 + gal); g.quadraticCurveTo(36, -15 + gal, 33, -17 + gal); g.quadraticCurveTo(30, -20 + gal, 26, -21 + gal); g.closePath(); g.fill();
        g.fillStyle = D; g.beginPath(); g.moveTo(24, -30 + gal); g.lineTo(21, -35 + gal); g.lineTo(26, -31 + gal); g.fill(); g.fillRect(29.5, -26 + gal, 1.6, 1.4);
        g.strokeStyle = D; g.lineWidth = 2.4; g.beginPath(); g.moveTo(23, -28 + gal); for (let i = 0; i < 5; i++) g.lineTo(21 - i * 2.4 + Math.sin(t * 30 + i) * 1.4, -24 + i * 4.4 + gal); g.stroke();
        // the tail streaming out behind
        g.beginPath(); g.moveTo(-21, -4 + gal); g.quadraticCurveTo(-34, -2 + gal * 3, -36, 10 + Math.sin(t * 20) * 3); g.stroke();
        // saddle, blanket and bridle
        g.fillStyle = '#2a3a5a'; g.fillRect(-9, -10 + gal, 15, 8); g.fillStyle = '#4a2c14'; g.beginPath(); g.ellipse(-2, -10 + gal, 8, 3, 0, 0, Math.PI * 2); g.fill(); g.fillRect(4, -14 + gal, 2.4, 4);
        RIG.line(g, -2, -8 + gal, -2, 4 + gal, '#2a1a0a', 0.8); RIG.line(g, 33, -20 + gal, 24, -26 + gal, '#2a1a0a', 0.7); RIG.line(g, 33, -19 + gal, 6, -12 + gal, '#2a1a0a', 0.6);
        leg(-18, 9, Math.sin(ph) * 0.7, Math.max(0, Math.sin(ph + 1.6)) * 1.3, false); leg(15, 9, Math.sin(ph + 2.2) * 0.7, -Math.max(0, Math.sin(ph + 3.8)) * 1.1, false);
      } },
    // Lee: Pickett's Charge, two ranks of grey and butternut infantry at the double with bayonets levelled
    pickett: { speed: 230, y: 50, dmg: 9, w: 50, h: 50, fx: 'knock', launch: [240, -300], cool: 2.2, sfx: 'whoosh', hitSfx: 'big', word: "PICKETT'S CHARGE!", life: 3,
      draw(g, p, s, t) {
        g.scale(1.6, 1.6); g.scale(s, 1);
        const man = (x, y, ph, coat, cap, far) => {
          const run = Math.sin(ph), k = far ? 0.88 : 1, kn = (side) => [x + side * run * 4 * k, y + 16 * k], ft = (side) => [x + side * run * 7 * k, y + 30 * k - Math.max(0, side * Math.cos(ph)) * 3];
          g.globalAlpha = far ? 0.75 : 0.95;
          for (const sd of [-1, 1]) { const a = kn(sd), b = ft(sd); RIG.line(g, x, y + 4, a[0], a[1], '#4a4e56', 2.6 * k); RIG.line(g, a[0], a[1], b[0], b[1], '#3a3c40', 2.2 * k); g.fillStyle = '#1a1410'; g.fillRect(b[0] - 1, b[1] - 0.8, 3.4 * k, 1.8); }
          // jacket, blanket roll, haversack strap
          g.fillStyle = coat; g.beginPath(); g.moveTo(x - 4 * k, y + 5); g.lineTo(x - 3.6 * k, y - 13 * k); g.lineTo(x + 4.4 * k, y - 13 * k); g.lineTo(x + 4 * k, y + 5); g.closePath(); g.fill();
          RIG.line(g, x - 4 * k, y - 12 * k, x + 4 * k, y + 2, '#d8d0b8', 0.8); g.fillStyle = '#6a5a44'; g.beginPath(); g.ellipse(x - 3, y - 12 * k, 4.6 * k, 1.8, 0.5, 0, Math.PI * 2); g.fill();
          // head, kepi or slouch hat
          RIG.ball(g, x + 1.2, y - 17 * k, 3.3 * k, '#d8a888'); g.fillStyle = '#2a1a10'; g.fillRect(x - 1, y - 17.6 * k, 2.2, 3);
          g.fillStyle = cap; if (cap === '#4a4036') { g.beginPath(); g.ellipse(x + 1, y - 20 * k, 5.6 * k, 1.5, 0, 0, Math.PI * 2); g.fill(); g.fillRect(x - 2, y - 23.4 * k, 6 * k, 3.6); } else { g.fillRect(x - 2.4, y - 23 * k, 7 * k, 3.6); g.fillRect(x + 3.4, y - 20 * k, 3 * k, 1); }
          // arms and the musket, bayonet levelled
          RIG.line(g, x + 1, y - 10 * k, x + 8 * k, y - 6 * k, coat, 2 * k);
          RIG.line(g, x - 7 * k, y - 3 * k, x + 17 * k, y - 9 * k, '#5a3418', 1.8 * k); RIG.line(g, x + 2, y - 6.6 * k, x + 17 * k, y - 9.2 * k, '#6e737c', 0.9); RIG.line(g, x + 17 * k, y - 9.2 * k, x + 24 * k, y - 10.6 * k, '#e0e4ec', 0.8);
          g.globalAlpha = 1;
        };
        const C = ['#7c8088', '#8a7a5a', '#6e727a', '#9a8a68'], CAP = ['#5a5e66', '#4a4036'];
        for (let i = 0; i < 4; i++) man(-26 + i * 16, -2, t * 18 + i * 1.7 + 0.6, C[(i + 1) % 4], CAP[(i + 1) % 2], true);
        for (let i = 0; i < 5; i++) man(-32 + i * 15, 2 + (i % 2) * 2, t * 18 + i * 1.3, C[i % 4], CAP[i % 2], false);
        // dust kicked up under the feet
        g.fillStyle = 'rgba(180,160,130,0.25)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-36 + i * 13 + Math.sin(t * 9 + i) * 3, 32, 4 + (i % 3), 0, Math.PI * 2); g.fill(); }
      } },
    // the Liberty Bell Golem: the peal itself, rings of sound rolling across the floor
    peal: { speed: 250, y: 62, dmg: 9, w: 20, h: 60, fx: 'stun', stun: 0.7, cool: 1.8, sfx: 'gong', hitSfx: 'clang', word: 'DONG!',
      draw(g, p, s, t) {
        g.scale(s, 1);
        for (let i = 0; i < 4; i++) { const r = 8 + ((t * 40 + i * 9) % 36), a = Math.max(0, 1 - r / 44); g.strokeStyle = `rgba(230,190,110,${a})`; g.lineWidth = 2.4; g.beginPath(); g.arc(-10, 0, r, -0.9, 0.9); g.stroke(); }
        g.fillStyle = 'rgba(255,220,140,0.3)'; g.beginPath(); g.ellipse(0, 0, 6, 26, 0, 0, Math.PI * 2); g.fill();
      } },
    // Benedict Arnold: the plans of West Point, the sheets he passed to Major Andre, flung in a fan
    plans: { speed: 340, spread: [-70, 0, 70], dmg: 3.8, w: 9, h: 7, fx: 'stun', cool: 1.6, sfx: 'whoosh', hitSfx: 'slash', word: 'WEST POINT!',
      draw(g, p, s, t) { g.rotate(t * 12 * s); g.fillStyle = '#ece2c4'; g.fillRect(-7, -5, 14, 10); g.strokeStyle = 'rgba(70,45,20,0.6)'; g.lineWidth = 0.5; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-5, -3 + i * 2); g.lineTo(5, -3 + i * 2); g.stroke(); } g.strokeStyle = '#3a5a9a'; g.strokeRect(-3, -2, 6, 4); } },
    // Benedict Arnold, in the King's service: the torch he took to New London in 1781
    torch: { speed: 300, vy: -300, grav: 760, bounce: 0.15, dmg: 8, w: 9, h: 9, fx: 'knock', launch: [200, -320], fire: true, life: 2, cool: 1.7, sfx: 'fire', hitSfx: 'fire', word: 'NEW LONDON BURNS!',
      draw(g, p, s, t) { g.rotate(t * 10 * s); RIG.line(g, -9, 0, 6, 0, '#5a3418', 2.4); const r = 4 + Math.sin(t * 40) * 0.8; const gr = g.createRadialGradient(8, 0, 0, 8, 0, r * 2); gr.addColorStop(0, 'rgba(255,245,190,1)'); gr.addColorStop(0.45, 'rgba(255,140,30,0.95)'); gr.addColorStop(1, 'rgba(255,40,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(8, 0, r * 2, 0, Math.PI * 2); g.fill(); } },
    // King George III: the Stamp Act of 1765 comes down from on high, a royal stamp the size of a door
    stamp: { point: true, sky: { count: 1, spread: 0, delay: 0.45, speed: 560 }, warn: true, linger: 0.2, dmg: 11, w: 30, h: 34, fx: 'knock', launch: [140, -440], boom: 0.4, boomSfx: 'thud', cool: 2.3, sfx: 'blip', hitSfx: 'big', word: 'STAMPED!',
      draw(g, p, s, t) {
        g.fillStyle = '#5a3418'; g.fillRect(-4, -58, 8, 34); RIG.ball(g, 0, -60, 7, '#6a4020');
        g.fillStyle = '#3a2410'; g.fillRect(-20, -26, 40, 12); g.fillStyle = '#8a1020'; g.fillRect(-22, -14, 44, 14);
        g.fillStyle = '#f0d878'; g.font = '5px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('STAMP ACT', 0, -8); g.fillText('1765', 0, -2.4); g.textAlign = 'left';
      } },
    // King George III: the tax on tea, three cups flung in an arc
    tea: { speed: 300, vy: -160, grav: 620, spread: [-150, -60, 30], dmg: 3.6, w: 8, h: 7, fx: 'stun', life: 1.6, cool: 1.6, sfx: 'whoosh', hitSfx: 'clang', word: 'TEA TAX!', burstGibs: ['chunk'],
      draw(g, p, s, t) { g.rotate(Math.sin(t * 8) * 0.4); g.fillStyle = '#f4f0e8'; g.beginPath(); g.moveTo(-5, -4); g.lineTo(5, -4); g.quadraticCurveTo(5, 4, 0, 4); g.quadraticCurveTo(-5, 4, -5, -4); g.fill(); g.strokeStyle = '#2a50a0'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-4.4, -1); g.lineTo(4.4, -1); g.stroke(); g.strokeStyle = '#f4f0e8'; g.lineWidth = 1.2; g.beginPath(); g.arc(6, -0.5, 2.4, -1.4, 1.4); g.stroke(); g.fillStyle = '#7a4a20'; g.fillRect(-4.4, -4, 8.8, 1.2); g.fillStyle = '#e8e4dc'; g.fillRect(-7, 4, 14, 1.2); } },
    // Booth: the derringer. One little shot that barely stings.
    derringer: { speed: 520, y: 92, dmg: 2, w: 3, h: 3, fx: 'stun', cool: 1.6, sfx: 'shot', hitSfx: 'punch',
      draw(g, p, s, t) { g.fillStyle = '#3a3a3e'; g.beginPath(); g.arc(0, 0, 1.6, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(240,230,200,0.5)'; g.fillRect(-s * 8, -0.4, s * 6, 0.8); } },
    // Washington: a silver dollar skipped low across the floor, like the river legend
    dollar: { speed: 330, y: 18, vy: -150, grav: 900, bounce: 0.82, dmg: 8, w: 7, h: 6, fx: 'trip', life: 2.2, hitSfx: 'punch',
      draw(g, p, s, t) { const w = Math.abs(Math.cos(t * 22)) * 5 + 0.8; g.fillStyle = '#cfd2da'; g.beginPath(); g.ellipse(0, 0, w, 5, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#8a8e98'; g.lineWidth = 0.6; g.stroke(); if (w > 3) { g.fillStyle = '#9aa0aa'; g.fillRect(-1, -2, 2, 4); } } },
    // Lincoln: a split fence rail thrown like a javelin
    rail: { speed: 340, vy: -110, grav: 300, dmg: 11, w: 15, h: 5, fx: 'knock', launch: [240, -330], hitSfx: 'thud', burstGibs: ['chunk'],
      draw(g, p, s, t) { g.rotate(Math.atan2(p.vy, Math.abs(p.vx)) * s); g.scale(s, 1); g.fillStyle = '#6a4a28'; g.fillRect(-18, -2.6, 36, 5.2); g.fillStyle = '#8a6438'; g.fillRect(-18, -2.6, 36, 1.6); g.fillStyle = 'rgba(0,0,0,0.3)'; for (let i = -14; i < 18; i += 7) g.fillRect(i, -2.6, 0.8, 5.2); g.fillStyle = '#c8a070'; g.fillRect(16, -2.6, 2, 5.2); } },
    // Lincoln: the stovepipe hat, out and back like a boomerang
    stovepipe: { speed: 300, boomerang: true, turn: 0.5, dmg: 7, w: 9, h: 10, fx: 'stun', hitSfx: 'punch',
      draw(g, p, s, t) { g.rotate(t * 16); g.fillStyle = '#0c0c10'; g.fillRect(-6, -11, 12, 16); g.fillStyle = '#26262e'; g.fillRect(-2, -11, 3, 16); g.fillStyle = '#050506'; g.fillRect(-6, 1, 12, 3); g.beginPath(); g.ellipse(0, 5, 10, 2.4, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(-3, -6, 5, 3); } },
    // Jefferson: a sepia double of himself, like the copy his polygraph machine wrote, charges ahead
    polygraph: { speed: 360, ghost: '#d8c08a', dmg: 10, w: 16, h: 60, fx: 'knock', launch: [240, -300], cool: 1.6, hitSfx: 'punch', word: 'COPIED' },
    // Grant: Vicksburg Barrage. Big mortar shells whistle in from offscreen with their fuses burning, and blow up.
    mortar: { track: true, sky: { count: 3, spread: 54, delay: 0.5, gap: 0.26, speed: 560 }, dmg: 7, w: 18, h: 18, fx: 'knock', launch: [180, -420], fire: true, boom: 2.4, cool: 2.0, hitSfx: 'big', sfx: 'horn', word: 'VICKSBURG!',
      draw(g, p, s, t) { const r = 13; g.fillStyle = '#1c1c20'; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.arc(-3, -3.4, 3.4, 0, Math.PI * 2); g.fill(); g.fillStyle = '#3a3a40'; g.fillRect(-2.4, -r - 3, 4.8, 4);
        const fl = 4 + Math.random() * 4; g.fillStyle = '#ffd060'; g.beginPath(); g.moveTo(-2, -r - 3); g.lineTo(0, -r - 3 - fl); g.lineTo(2, -r - 3); g.fill(); g.fillStyle = 'rgba(255,120,40,0.6)'; g.beginPath(); g.arc(0, -r - 4, 3, 0, Math.PI * 2); g.fill();
        for (let i = 1; i < 6; i++) { g.fillStyle = `rgba(150,140,130,${0.35 - i * 0.06})`; g.beginPath(); g.arc(Math.sin(t * 20 + i) * 1.5, -r - 6 - i * 7, 2 + i, 0, Math.PI * 2); g.fill(); } } },
    // Cleveland: heavy gold bars, lobbed so they bounce and knock you flat
    goldbar: { speed: 260, vy: -260, grav: 760, bounce: 0.45, dmg: 11, w: 12, h: 7, fx: 'knock', launch: [200, -300], life: 2.4, hitSfx: 'clang',
      draw(g, p, s, t) { g.rotate(t * 7 * s); g.fillStyle = '#b8901c'; g.beginPath(); g.moveTo(-8, 4); g.lineTo(8, 4); g.lineTo(6, -3); g.lineTo(-6, -3); g.closePath(); g.fill(); g.fillStyle = '#f0d060'; g.beginPath(); g.moveTo(-6, -3); g.lineTo(6, -3); g.lineTo(5, -4.5); g.lineTo(-5, -4.5); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,230,0.7)'; g.fillRect(-4, -1, 6, 1); } },
    // Taft: one bang of the Chief Justice's gavel sends a shockwave rolling across the floor
    gavel: { speed: 300, y: 7, low: true, dmg: 8, w: 16, h: 12, fx: 'stun', cool: 1.5, sfx: 'thud', hitSfx: 'clang', word: 'ORDER!',
      draw(g, p, s, t) { for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(240,220,160,${0.8 - i * 0.22})`; g.lineWidth = 1.8; g.beginPath(); g.ellipse(-s * i * 7, 4, 6 + i * 3, 9 + i * 3 + Math.sin(t * 30) * 1.5, 0, s > 0 ? -1.4 : Math.PI - 1.4, s > 0 ? 1.4 : Math.PI + 1.4); g.stroke(); } g.fillStyle = 'rgba(200,180,120,0.5)'; g.fillRect(-12 * s - 4, 8, 16, 2); } },
    // Coolidge: Rebecca the raccoon springs out of his coat at your face
    raccoon: { speed: 300, vy: -230, grav: 640, dmg: 7, w: 12, h: 10, blind: true, cool: 1.6, sfx: 'chirp', hitSfx: 'gnaw', word: 'RACCOONED',
      draw(g, p, s, t) {
        g.scale(s, 1); const run = Math.sin(t * 30);
        for (let i = 0; i < 5; i++) RIG.ball(g, -9 - i * 2.4, -1 + i * 0.6, 2.2 - i * 0.1, i % 2 ? '#2a2420' : '#8a8078');
        g.fillStyle = '#7a7068'; g.beginPath(); g.ellipse(0, 0, 8, 5, -0.1, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#6a6058'; for (const lx of [-5, 4]) { g.fillRect(lx, 3, 2, 3 + run); g.fillRect(lx + 2, 3, 2, 3 - run); }
        g.fillStyle = '#8a8078'; g.beginPath(); g.ellipse(8, -2, 4.6, 3.8, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#1a1612'; g.beginPath(); g.ellipse(9, -2.4, 3.6, 1.4, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f0d040'; g.fillRect(9.6, -3, 1, 1); g.fillStyle = '#e8e2d8'; g.beginPath(); g.moveTo(11, -1); g.lineTo(13.4, -0.6); g.lineTo(11, 1); g.fill(); RIG.ball(g, 13.4, -0.6, 0.8, '#141010');
        g.fillStyle = '#5a5048'; g.beginPath(); g.moveTo(6, -5); g.lineTo(7, -8); g.lineTo(8.4, -5.2); g.fill();
        g.strokeStyle = '#f0ece0'; g.lineWidth = 0.5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(12, 1 + i); g.lineTo(14.6, 2 + i * 1.4); g.stroke(); }
      } },
    // JFK: a tight spiral off the Hyannis Port lawn
    football: { speed: 420, vy: -50, grav: 70, dmg: 9, w: 14, h: 8, fx: 'knock', launch: [220, -300], hitSfx: 'punch', word: 'TOUCHDOWN', overhand: true,
      // a real pigskin: pointed ends, white stripes near the tips, laces on top; it spirals and noses along its flight
      draw(g, p, s, t) {
        g.scale(s, 1); g.rotate(Math.atan2(p.vy || 0, Math.abs(p.vx || 400)) * 0.8);
        const L = 13, H = 7.5, sp = Math.sin(t * 30);
        g.fillStyle = '#6e3412'; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(0, -H * 1.55, L, 0); g.quadraticCurveTo(0, H * 1.55, -L, 0); g.fill();
        g.strokeStyle = '#2a1004'; g.lineWidth = 1; g.stroke();
        g.fillStyle = 'rgba(255,210,170,0.3)'; g.beginPath(); g.ellipse(-1, -2.6, 7, 1.8, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#f4f0e4'; g.lineWidth = 1.3; for (const x of [-8, 8]) { g.beginPath(); g.moveTo(x, -H * 0.62); g.quadraticCurveTo(x + (x > 0 ? 1 : -1), 0, x, H * 0.62); g.stroke(); }
        const ly = sp * 2.2; g.lineWidth = 1.1; g.beginPath(); g.moveTo(-4.5, ly); g.lineTo(4.5, ly); g.stroke();
        g.lineWidth = 0.9; for (let i = -3; i <= 3; i += 1.5) { g.beginPath(); g.moveTo(i, ly - 1.6); g.lineTo(i, ly + 1.6); g.stroke(); }
      } },
    // Nixon: a bowling ball from the White House lane, rolled low to take the legs
    bowling: { speed: 290, y: 7, low: true, trip: true, dmg: 9, w: 12, h: 12, fx: 'trip', cool: 1.6, hitSfx: 'thud', word: 'STRIKE!',
      draw(g, p, s, t) { g.rotate(t * 14 * s); g.fillStyle = '#16161c'; g.beginPath(); g.arc(0, 0, 7, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(120,130,200,0.35)'; g.beginPath(); g.arc(-2, -2.6, 3, 0, Math.PI * 2); g.fill(); g.fillStyle = '#050508'; for (const [x, y] of [[1.6, -2], [3.4, -0.4], [2, 1.8]]) { g.beginPath(); g.arc(x, y, 0.9, 0, Math.PI * 2); g.fill(); } } },
    // Reagan: Star Wars.
    // He points at the sky, and the beam comes straight down out of orbit onto you: pew pew.
    laser: { point: true, track: true, sky: { count: 1, spread: 0, delay: 0.35, speed: 640 }, warn: true, linger: 0.35, dmg: 13, w: 14, h: 40, fx: 'launch', launch: [140, -620], fire: true, boom: 0.6, boomSfx: 'pew', cool: 2.2, sfx: 'blip', sfx2: 'pew', hitSfx: 'big', word: 'STAR WARS',
      draw(g, p, s, t) { const gr = g.createLinearGradient(-6, 0, 6, 0); gr.addColorStop(0, 'rgba(255,40,40,0)'); gr.addColorStop(0.5, 'rgba(255,240,240,1)'); gr.addColorStop(1, 'rgba(255,40,40,0)'); g.fillStyle = 'rgba(255,40,60,0.22)'; g.fillRect(-16, -500, 32, 504); g.fillStyle = 'rgba(255,40,60,0.5)'; g.fillRect(-9, -500, 18, 504); g.scale(1.5, 1); g.fillStyle = gr; g.fillRect(-4, -500, 8, 506); g.scale(1 / 1.5, 1); g.fillStyle = 'rgba(255,200,200,0.8)'; g.beginPath(); g.arc(0, 4, 8, 0, Math.PI * 2); g.fill(); } },
    // Reagan: a short-range shotgun blast of jelly beans
    jellybeans: { speed: 420, spread: [-90, -45, 0, 45, 90], life: 0.4, dmg: 2.8, w: 5, h: 4, fx: 'stun', cool: 1.2, sfx: 'shot', hitSfx: 'punch',
      draw(g, p, s, t) { const c = ['#e83a3a', '#3ac83a', '#f0d030', '#a040e0', '#f08a20', '#f070b0'][Math.abs(Math.round(p.vy / 45 + 2)) % 6]; g.rotate(t * 20); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 3.4, 2.2, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-1.6, -1.4, 1.6, 0.8); } },
    // Carter: peanuts flicked like bullets
    peanuts: { speed: 440, burst: { n: 6, gap: 0.07, jitter: 40 }, dmg: 2.4, w: 5, h: 4, fx: 'stun', cool: 1.4, sfx: 'chomp', hitSfx: 'punch',
      draw(g, p, s, t) { g.rotate(t * 24); g.fillStyle = '#c8a060'; g.beginPath(); g.ellipse(-1.6, 0, 2.4, 2, 0, 0, Math.PI * 2); g.ellipse(1.6, 0, 2.4, 2, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(90,60,20,0.5)'; g.fillRect(-0.3, -1.6, 0.6, 3.2); } },
    // FDR: New Deal agencies in steel letters, three at once
    letters: { speed: 300, spread: [-80, 0, 80], dmg: 5, w: 9, h: 6, fx: 'stun', hitSfx: 'clang',
      draw(g, p, s, t) { const word = p.vy < -20 ? 'WPA' : p.vy > 20 ? 'TVA' : 'CCC'; g.rotate(t * 14 * s); g.fillStyle = '#4a4e58'; g.fillRect(-10, -5, 20, 10); g.strokeStyle = '#c8ccd4'; g.lineWidth = 0.8; g.strokeRect(-10, -5, 20, 10); g.fillStyle = '#e8ecf2'; g.font = '7px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText(word, 0, 3); g.textAlign = 'left'; } },
    // FDR: a blazing ember flicked off the cigarette holder
    ember: { speed: 420, y: 92, dmg: 6, w: 6, h: 5, fx: 'stun', fire: true, cool: 1.0, hitSfx: 'fire',
      draw(g, p, s, t) { const r = 3 + Math.sin(t * 40) * 0.6; const gr = g.createRadialGradient(0, 0, 0, 0, 0, r * 2.4); gr.addColorStop(0, 'rgba(255,240,180,1)'); gr.addColorStop(0.4, 'rgba(255,120,30,0.9)'); gr.addColorStop(1, 'rgba(255,40,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * 2.4, 0, Math.PI * 2); g.fill(); } },
  },

  // ---------- victory poses: each winner celebrates in character ----------
  winPoses(K) {
    const { R, PI, FX, SFX, FLOOR, game, once, fj, hurtH, rnd, lerp } = K;
    // after a fatality the banner says it all: no victory quips
    const bubble = (f, str, fill = 'gold') => game.phase !== 'fatalend' && game.bubbles.push({ str, x: f.x, y: f.y - hurtH(f) - 22, t: 0, life: 1.8, size: 13, fill });
    return {
      // boot up on the fallen, Delaware-crossing stance, coat whipping in the wind
      washington: { fp: t => ({ liftR: 9, aR: [0.5, -0.9], aL: [0.35, 0.15], head: -0.12, sway: -0.02 }),
        fx(f, t) { if (Math.random() < 0.3) { const c = fj(f, 'chest'); FX.puff(c[0] - 30 - rnd(0, 20), c[1] + rnd(-20, 20), 'rgba(230,235,245,0.5)', 1, 1); } } },
      // leans on the maul and slowly tips the stovepipe
      lincoln: { fp: t => ({ aL: [0.25, 0.1], aR: t > 0.6 && t < 1.8 ? [2.75, 0.45] : [0.4, 0.2], head: t > 0.6 && t < 1.8 ? 0.08 : 0 }),
        draw(g, f) { const h = fj(f, 'handL'); R.line(g, h[0], h[1] - 4, h[0] + 2, FLOOR, '#6a4422', 2.2); g.fillStyle = '#4a4e56'; g.fillRect(h[0] - 3, FLOOR - 9, 9, 9); g.fillStyle = '#7a8088'; g.fillRect(h[0] - 3, FLOOR - 9, 9, 2); } },
      // signs a parchment with a flourish of the quill
      jefferson: { fp: t => ({ aL: [0.4, 4.0], aR: [0.42 + Math.sin(t * 9) * 0.06, 4.05 + Math.sin(t * 13) * 0.12], head: 0.15 }),
        fx(f, t) { if (once(f, 'sig', t, 1.4)) { bubble(f, 'SIGNED.'); SFX.slash(); } },
        draw(g, f, t) {
          const L = fj(f, 'handL'), Rh = fj(f, 'handR'), px = (L[0] + Rh[0]) / 2, py = Math.max(L[1], Rh[1]) - 2;
          g.fillStyle = '#ecdfba'; g.fillRect(px - 13, py - 9, 26, 18); g.fillStyle = '#d8c89a'; g.fillRect(px - 14, py - 10, 28, 2.4); g.fillRect(px - 14, py + 8, 28, 2.4);
          g.fillStyle = 'rgba(70,45,20,0.6)'; for (let i = 0; i < 4; i++) g.fillRect(px - 10, py - 6 + i * 3, 20, 0.6);
          const n = Math.min(1, t / 1.4); g.strokeStyle = '#2a1a0a'; g.lineWidth = 0.7; g.beginPath(); for (let i = 0; i <= 20 * n; i++) { const x = px - 9 + i * 0.9, y = py + 5 + Math.sin(i * 1.3) * 1.6; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
          R.line(g, Rh[0], Rh[1], Rh[0] + 8, Rh[1] - 14, '#f4f0e6', 1.6); R.line(g, Rh[0] + 2, Rh[1] - 3, Rh[0] + 9, Rh[1] - 16, 'rgba(200,200,190,0.8)', 0.6);
        } },
      // plants the cane, hair whipping in the wind, and glares
      jackson: { fp: t => ({ aR: [0.32, -0.12], aL: [0.3, 0.6], head: 0.05 }),
        fx(f, t) { f.st2.wind = Math.sin(t * 7) * 2.2 + 1.6; if (once(f, 'g', t, 0.6)) bubble(f, 'BY THE ETERNAL!', 'white'); if (Math.random() < 0.3) { const h = fj(f, 'head'); FX.puff(h[0] - 30, h[1] + rnd(-30, 10), 'rgba(220,225,235,0.35)', 1, 1); } },
        draw(g, f) { const h = fj(f, 'handR'); R.line(g, h[0], h[1] - 3, h[0] + 3, FLOOR, '#5a3a1e', 2.2); g.fillStyle = '#c8a040'; g.fillRect(h[0] - 2, h[1] - 5, 4, 3); } },
      // lights the cigar and blows a smoke ring
      grant: { fp: t => ({ aR: t < 1.2 ? [0.45, 2.8] : [0.3, 0.3], aL: t < 1.2 ? [0.5, 2.6] : [0.3, 0.2], head: t > 1.2 ? -0.1 : 0.05 }),
        fx(f, t) {
          f.st2.lit = t > 0.8;
          if (once(f, 'm', t, 0.5)) SFX.fire();
          if (t > 1.5 && once(f, 'ring', t, 1.5)) f.st2.ring = t;
          if (t > 0.8 && Math.random() < 0.2) { const h = fj(f, 'head'); FX.puff(h[0] + 8, h[1] + 6, 'rgba(210,210,215,0.5)', 1, 1); }
        },
        draw(g, f, t) {
          const h = fj(f, 'head');
          if (t > 0.4 && t < 1.1) { const m = fj(f, 'handR'); R.ball(g, m[0] + 1, m[1] - 3, 1.6, '#ffd060'); R.ball(g, m[0] + 1, m[1] - 4, 0.8, '#fff8e0'); }
          if (t > 1.5) { const u = Math.min(1, (t - 1.5) / 1.6); g.strokeStyle = `rgba(230,230,235,${0.75 * (1 - u)})`; g.lineWidth = 2.2; g.beginPath(); g.ellipse(h[0] + 6 + u * 14, h[1] + 2 - u * 34, 3 + u * 9, 1.6 + u * 4, 0, 0, Math.PI * 2); g.stroke(); }
        } },
      // Big Steve Flex: rolls up the sleeves, strongman double biceps
      cleveland: { fp: t => { const u = Math.min(1, t / 0.6), p = 1 + Math.sin(t * 6) * 0.05; return { aR: [lerp(0.3, 1.62, u), lerp(0.2, 1.48, u) * p], aL: [lerp(0.3, 1.62, u), lerp(0.2, 1.48, u) * p], spread: 8, squat: 2, jaw: 0 }; },
        fx(f, t) { if (once(f, 'f', t, 0.7)) { bubble(f, 'BIG STEVE!'); SFX.big(); } },
        draw(g, f, t) { if (t < 0.6) return; for (const side of ['handL', 'handR']) { const h = fj(f, side); g.fillStyle = '#ece8de'; g.fillRect(h[0] - 4, h[1] + 6, 8, 3.5); } } },
      // pats the belly, the floor creaks under him, then he twirls the mustache
      taft: { fp: t => ({ aL: [0.5 + Math.abs(Math.sin(t * 6)) * 0.15, 3.9], aR: t > 1.2 ? [0.6, 2.9] : [0.5 + Math.abs(Math.sin(t * 6 + 1)) * 0.15, 3.8], spread: 7, head: t > 1.2 ? 0.08 : -0.05 }),
        fx(f, t) { f.st2.twirl = t > 1.2 ? 1 + Math.sin(t * 10) * 1.2 : 0; if (once(f, 'c', t, 0.5)) { SFX.creak(); bubble(f, 'CREEEAK...', 'white'); } if (once(f, 'p', t, 1.6)) { SFX.thud(); game.shake = 3; } } },
      // the silent stare. Rebecca peeks out of the coat.
      coolidge: { fp: t => ({ aL: [0.12, 0.05], aR: [0.12, 0.05], spread: 2, head: 0 }),
        fx(f, t) { if (once(f, 's', t, 1.2)) bubble(f, '...', 'white'); if (once(f, 'r', t, 1.0)) SFX.chirp(); } },
      // slams the Buck Stops Here sign down and taps it twice
      truman: { fp: t => { const tap = t > 0.8 && t < 1.8 ? Math.max(0, Math.sin((t - 0.8) * PI * 2)) * 0.3 : 0; return { aR: [1.05 - tap, 3.0], aL: [0.4, 0.3], head: 0.1, jaw: 0.1 }; },
        fx(f, t) { if (once(f, 'sl', t, 0.3)) { SFX.thud(); game.shake = 4; } if (once(f, 'a', t, 1.05)) SFX.blip(); if (once(f, 'b', t, 1.55)) SFX.blip(); },
        draw(g, f) { const h = fj(f, 'handR'), c = fj(f, 'chest'); const sx = (h[0] + c[0]) / 2 + 4, sy = c[1] + 30; g.fillStyle = '#3a2412'; g.fillRect(sx - 32, sy - 14, 64, 28); g.fillStyle = '#5a3a1e'; g.fillRect(sx - 32, sy - 14, 64, 3); g.fillStyle = '#e8d8a8'; g.fillRect(sx - 28, sy - 10, 56, 20); g.fillStyle = '#2a1a0a'; g.font = '8px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.fillText('THE BUCK', sx, sy - 1.4); g.fillText('STOPS HERE!', sx, sy + 7.4); g.textAlign = 'left'; } },
      // sweeps the hair back, flashes the smile, points at you
      jfk: { fp: t => t < 0.9 ? { aR: [2.6, 1.2], aL: [0.3, 0.2], head: -0.08 } : { aR: [1.55, 0.05], aL: [0.3, 0.2], head: 0.05, jaw: 0.15 },
        fx(f, t) { f.st2.sweep = t < 0.9 ? Math.sin(t * 7) * 2 : 0; if (once(f, 'p', t, 1.1)) bubble(f, 'ASK NOT.'); } },
      // twirls a lasso overhead, then tips the Stetson: "All the way with LBJ"
      lbj: { fp: t => t < 2.2 ? { aR: [2.15, 0.35 + Math.sin(t * 12) * 0.1], aL: [0.4, 1.9], head: 0.1, spread: 6 } : { aR: [2.2, 2.0], aL: [0.4, 1.9], head: -0.05, spread: 6, jaw: 0.1 },
        fx(f, t) { f.st2.tip = t > 2.3 && t < 3.4 ? Math.sin(Math.min(1, (t - 2.3) / 0.5) * PI * 0.5) : 0; if (t < 2.2 && Math.floor(t * 2.6) !== f.st2.lw) { f.st2.lw = Math.floor(t * 2.6); SFX.whoosh(); } if (once(f, 'a', t, 2.5) && game.phase !== 'fatalend') bubble(f, 'ALL THE WAY WITH LBJ!'); },   // the line only when his fatality didn't already say it
        draw(g, f, t) {
          if (t >= 2.2) return;
          // the loop spins flat over his head, the rope runs down to his fist
          const h = fj(f, 'handR'), a = t * 16, cx = h[0] + 8, cy = h[1] - 8, rx = 20, ry = 7;
          g.strokeStyle = '#e0c088'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, PI * 2); g.stroke();
          g.strokeStyle = 'rgba(120,90,50,0.6)'; g.lineWidth = 0.8; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, a, a + 1.2); g.stroke();
          const px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry; RIG.line(g, h[0], h[1], px, py, '#e0c088', 2);
          RIG.line(g, h[0], h[1] + 2, h[0] + 6, h[1] + 26, '#c8a870', 1.2);
        } },
      // Lee throws his sabre up in triumph and out unrolls the truce flag from Appomattox, a white dish towel with a fringe and
      // three thin red stripes (half of the real one is in the Smithsonian). He looks up, sees it, and wilts.
      lee: { fp: t => { const up = K.ease(Math.min(1, t / 0.4)), see = K.ease(Math.max(0, Math.min(1, (t - 0.95) / 0.25))), sag = K.ease(Math.max(0, Math.min(1, (t - 1.45) / 0.45)));
          return { aR: [lerp(0.5, 2.85, up) - sag * 0.75, lerp(0.9, 0.08, up) + sag * 0.5], aL: [lerp(0.35, 0.75, up) - sag * 0.5, lerp(0.2, -1.7, up) + sag * 1.6], head: -0.12 * up + 0.3 * see - 0.12 * sag, jaw: see * (1 - sag) * 0.5, squat: sag * 3, spread: 6 }; },
        fx(f, t) { if (once(f, 'up', t, 0.1)) SFX.slash(); if (once(f, 'flag', t, 0.45)) SFX.whoosh(); if (once(f, 'habit', t, 1.7)) { bubble(f, 'FORCE OF HABIT.', 'white'); SFX.thud(); } },
        draw(g, f, t) {
          const h = fj(f, 'handR'), sag = K.ease(Math.max(0, Math.min(1, (t - 1.45) / 0.45))), out = K.ease(Math.max(0, Math.min(1, (t - 0.45) / 0.4)));
          g.save(); g.translate(h[0], h[1] - 1); g.rotate(0.12 + sag * 0.75);
          // the sabre: grip, brass guard, a curved blade straight up out of his fist
          R.line(g, 0, 4, 0, -4, '#3a2410', 2.6); g.strokeStyle = '#c8a040'; g.lineWidth = 1.3; g.beginPath(); g.arc(-2.4, 0, 3.8, -PI * 0.5, PI * 0.5, true); g.stroke();
          g.strokeStyle = '#d8dce4'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -4); g.quadraticCurveTo(-1, -24, 4, -42); g.stroke();
          g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0.6, -4); g.quadraticCurveTo(-0.4, -24, 4.6, -42); g.stroke();
          if (out > 0) {
            // the towel, tied along the top of the blade. u runs out from the blade, v from the tip down; it droops as he does
            const LW = 39 * out, TH = 24, N = 9, pt = (u, v) => { const w = Math.sin(t * 9 - u * 5) * 2.4 * u * (1 - sag * 0.7); return [3.6 - v * 2.4 + LW * u * (1 - sag * 0.5), -41 + v * TH + w + (6 * u * u + sag * 24 * u)]; };
            const edge = (v, back) => { for (let i = 0; i <= N; i++) { const p = pt((back ? N - i : i) / N, v); g.lineTo(p[0], p[1]); } };
            g.fillStyle = '#f6f2e6'; g.strokeStyle = 'rgba(60,50,40,0.6)'; g.lineWidth = 0.7; g.beginPath(); edge(0); edge(1, true); g.closePath(); g.fill(); g.stroke();
            for (let i = 1; i < N; i++) { const a = pt(i / N, 0.04), b = pt(i / N, 0.96), c = Math.sin(t * 9 - i / N * 5 + 1); g.strokeStyle = c > 0 ? `rgba(120,110,100,${0.2 * c})` : 'rgba(255,255,255,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
            g.strokeStyle = '#b8202a'; g.lineWidth = 0.9; for (const u of [0.8, 0.86, 0.92]) { const a = pt(u, 0.02), b = pt(u, 0.98); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
            g.strokeStyle = '#e8e2d2'; g.lineWidth = 0.7; for (let i = 0; i <= 10; i++) { const a = pt(1, i / 10); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[0] + 2.4 * (1 - sag * 0.6), a[1] + sag * 2.2); g.stroke(); }
          }
          g.restore();
        } },
      // both arms up in the double V, jowls shaking: "Sock it to me?"
      nixon: { fp: t => ({ aL: [2.55, 0.12], aR: [2.55, 0.12], head: -0.05 }),
        fx(f, t) { f.st2.jowl = Math.sin(t * 22) * 1.4; if (once(f, 'v', t, 0.5)) bubble(f, 'SOCK IT TO ME?'); },
        draw(g, f) { for (const side of ['handL', 'handR']) { const h = fj(f, side), sd = side === 'handL' ? -1 : 1; RIG.line(g, h[0] - 1.6 * sd, h[1] - 2, h[0] - 4 * sd, h[1] - 10, '#dcaa8c', 1.6); RIG.line(g, h[0] + 1.2 * sd, h[1] - 2, h[0] + 3 * sd, h[1] - 10, '#dcaa8c', 1.6); } } },
      // the head tilt, the wink, "There you go again."
      reagan: { fp: t => ({ aL: [0.3, 0.2], aR: t > 0.6 ? [1.2, 2.2] : [0.3, 0.2], head: 0.18, sway: 0.03 }),
        fx(f, t) { f.st2.wink = t > 1.0 && t < 1.5; if (once(f, 'w', t, 1.6)) bubble(f, 'THERE YOU GO AGAIN.'); } },
      // tosses a peanut up and catches it in that grin
      carter: { fp: t => ({ aR: t % 2 < 0.4 ? [1.4, 1.6] : [0.4, 0.3], aL: [0.3, 0.2], head: (t % 2) > 0.4 && (t % 2) < 1.2 ? -0.2 : 0 }),
        fx(f, t) { const ph = t % 2; f.st2.chomp = ph > 1.1 && ph < 1.4; if (once(f, 'c' + Math.floor(t / 2), ph, 1.15)) SFX.chomp(); },
        draw(g, f, t) {
          const ph = t % 2; if (ph < 0.4 || ph > 1.15) return;
          const h = fj(f, 'handR'), m = fj(f, 'head'), u = (ph - 0.4) / 0.75;
          const x = lerp(h[0], m[0], u), y = lerp(h[1], m[1] + 6, u) - Math.sin(u * PI) * 60;
          g.fillStyle = '#c8a060'; g.beginPath(); g.ellipse(x - 1.6, y, 2.4, 2, 0, 0, PI * 2); g.ellipse(x + 1.6, y, 2.4, 2, 0, 0, PI * 2); g.fill();
        } },
      // the Big Stick thrust skyward, spectacles glinting: "Bully!"
      teddy: { fp: t => ({ aR: [2.98, 0.05], aL: [0.6, -1.5], jaw: 0.3 }),
        fx(f, t) { if (once(f, 'b', t, 0.25)) { bubble(f, 'BULLY!'); } },
        draw(g, f) { const h = fj(f, 'handR'); R.line(g, h[0], h[1] + 6, h[0], h[1] - 38, '#5a3a1a', 3.6); R.ball(g, h[0], h[1] - 40, 3.6, '#4a2e14'); for (let i = 0; i < 4; i++) R.ball(g, h[0] + (i % 2 ? 1.6 : -1.6), h[1] - 6 - i * 8, 1.4, '#4a2e12'); } },
      // arms folded, a stomp, and the scowl
      adams: { fp: t => ({ aL: [0.95, 2.5], aR: [0.95, 2.5], head: -0.04, liftR: t > 0.5 && t < 0.7 ? 6 : 0 }),
        fx(f, t) { if (once(f, 'st', t, 0.7)) { SFX.thud(); game.shake = 3; } } },
      // plants his sword point-down in the ground, rests a hand on the hilt, and salutes
      harrison: { fp: t => ({ aL: [0.38, 0.12], aR: t > 0.6 ? [2.5, 1.9] : [0.3, 0.2], head: -0.04 }),
        fx(f, t) { if (once(f, 'p', t, 0.25)) { SFX.slash(); SFX.thud(); game.shake = 2; } },
        draw(g, f, t) { const h = fj(f, 'handL'), u = Math.min(1, t / 0.25), tip = FLOOR - 2 + (1 - u) * -20; R.line(g, h[0], h[1] + 3, h[0] - 1, tip, '#d8dce4', 1.8); R.line(g, h[0], h[1] + 3, h[0] - 1, tip, 'rgba(255,255,255,0.6)', 0.5); R.line(g, h[0] - 5, h[1] + 3, h[0] + 5, h[1] + 3, '#c8a040', 1.6); R.ball(g, h[0], h[1] - 2, 1.6, '#c8a040'); } },
      // a salute, then both arms flung up wide with that grin: "I like Ike!"
      ike: { fp: t => t < 0.7 ? { aR: [2.5, 1.9], aL: [0.3, 0.2], head: -0.05 } : { aL: [2.35, 0.25], aR: [2.35, 0.25], spread: 7, head: -0.1, jaw: 0.2 },
        fx(f, t) { f.st2.grin = t > 0.7 ? 1 : 0; if (once(f, 'l', t, 0.9)) bubble(f, 'I LIKE IKE!'); } },
      // the Navy pilot's salute, then a thumbs up
      bush: { fp: t => t < 1.0 ? { aR: [2.5, 1.9], aL: [0.3, 0.2], head: -0.05 } : { aL: [0.3, 0.2], aR: [1.35, 2.6], head: 0.08, jaw: 0.05 },
        fx(f, t) { if (once(f, 'b', t, 1.2)) bubble(f, 'READ MY LIPS.'); },
        draw(g, f, t) { if (t < 1.0) return; const h = fj(f, 'handR'); RIG.line(g, h[0], h[1] - 1, h[0] + 0.6, h[1] - 7, '#e4b298', 2); } },
      // the Constitution held high
      // the Bill of Rights held high, but not after a fatality (the Constitution already did the work)
      madison: { fp: t => game.phase === 'fatalend' ? ({ aR: [0.3, 1.2], aL: [0.3, 1.2], head: -0.1 }) : ({ aR: [2.7, 0.4], aL: [2.6, 0.5], head: -0.15 }),
        draw(g, f) { if (game.phase === 'fatalend') return; const a = fj(f, 'handL'), b = fj(f, 'handR'), x = (a[0] + b[0]) / 2, y = Math.min(a[1], b[1]) - 6; g.fillStyle = '#ecdfba'; g.fillRect(x - 14, y - 10, 28, 20); g.fillStyle = '#d8c89a'; g.fillRect(x - 15, y - 11, 30, 2.4); g.fillRect(x - 15, y + 9, 30, 2.4); g.fillStyle = 'rgba(70,45,20,0.5)'; for (let i = 0; i < 5; i++) g.fillRect(x - 10, y - 6 + i * 2.6, 20, 0.6); } },
      // adjusts the pince-nez while a sheep wanders up beside him (he says nothing)
      wilson: { fp: t => ({ aR: t < 1.0 ? [2.2, 2.6] : [0.3, 0.2], aL: [0.3, 0.2], head: -0.05 }),
        fx(f, t) { if (once(f, 'b', t, 1.2)) SFX.chirp(); },
        draw(g, f, t) { const u = Math.min(1, t / 1.4), x = f.x - f.face * lerp(100, 40, u), y = FLOOR - 21; g.save(); g.translate(x, y); g.scale(f.face * 1.6, 1.6); g.fillStyle = '#2a2420'; for (const lx of [-8, -4, 4, 8]) g.fillRect(lx, 4, 2, 9); g.fillStyle = '#eeeae0'; for (const [cx, cy, r] of [[-8, -1, 6], [-2, -3, 7], [5, -1, 6], [-4, 3, 6], [3, 3, 6]]) { g.beginPath(); g.arc(cx, cy, r, 0, PI * 2); g.fill(); } g.fillStyle = '#2a2420'; g.beginPath(); g.ellipse(13, -2 + Math.sin(t * 3) * 1, 4.4, 3.4, 0.2, 0, PI * 2); g.fill(); g.restore(); } },
      // the engineer's nod: hands on his hips, a satisfied look at the job, two slow nods
      hoover: { fp: t => ({ aR: [0.55, 2.1], aL: [0.55, 2.1], head: -0.04 + (t > 0.6 && t < 1.6 ? Math.abs(Math.sin((t - 0.6) * 6)) * 0.12 : 0), spread: 6 }) },
      // lights the pipe and puffs on it
      ford: { fp: t => ({ aR: t < 0.9 ? [1.6, 2.4] : [0.3, 0.2], aL: [0.3, 0.2], head: 0.05 }),
        fx(f, t) { f.st2.pipe = 1; if (once(f, 'l', t, 0.5)) SFX.fire(); if (t > 0.8 && Math.random() < 0.2) { const h = fj(f, 'head'); FX.puff(h[0] + 8, h[1] - 4, 'rgba(220,220,225,0.55)', 1, 1); } } },
      // the bell sways and tolls, the furnace eyes flaring
      golem: { fp: t => ({ aL: [2.6 + Math.sin(t * 5) * 0.2, 0.3], aR: [2.6 - Math.sin(t * 5) * 0.2, 0.3], sway: Math.sin(t * 5) * 0.06, spread: 8 }),
        fx(f, t) { if (Math.floor(t * 5 / PI) !== f.st2.toll) { f.st2.toll = Math.floor(t * 5 / PI); SFX.gong(); game.shake = 3; } } },
      // sword up in a salute, to whichever side is winning
      arnold: { fp: t => ({ aR: [2.9, 0.1], aL: [0.4, 0.3], head: -0.06 }),
        draw(g, f) { const h = fj(f, 'handR'); R.line(g, h[0], h[1], h[0] + 2, h[1] - 34, '#d8dce4', 1.8); R.line(g, h[0] - 4, h[1] - 1, h[0] + 4, h[1] - 1, '#d8b048', 1.6); } },
      arnold_red: { fp: t => ({ aR: [2.9, 0.1], aL: [0.4, 0.3], head: -0.06 }),
        fx(f, t) { if (once(f, 'g', t, 0.5)) bubble(f, 'GOD SAVE THE KING.'); },
        draw(g, f) { const h = fj(f, 'handR'); R.line(g, h[0], h[1], h[0] + 2, h[1] - 34, '#d8dce4', 1.8); R.line(g, h[0] - 4, h[1] - 1, h[0] + 4, h[1] - 1, '#e8c860', 1.6); } },
      // the sceptre held high, the other hand on his hip: "God save the King."
      george: { fp: t => ({ aR: [2.7, 0.2], aL: [0.9, 2.4], head: -0.1, jaw: 0.1 }),
        fx(f, t) { if (once(f, 'g', t, 0.4)) bubble(f, 'GOD SAVE THE KING!'); },
        draw(g, f) { const h = fj(f, 'handR'); R.line(g, h[0], h[1] + 8, h[0], h[1] - 30, '#d8b048', 2); R.ball(g, h[0], h[1] - 32, 3, '#c8a040'); R.line(g, h[0], h[1] - 35, h[0], h[1] - 41, '#d8b048', 1.2); R.line(g, h[0] - 2.4, h[1] - 38.5, h[0] + 2.4, h[1] - 38.5, '#d8b048', 1.2); } },
      // chin up, cigarette holder high, the big grin
      fdr: { fp: t => ({ aR: [2.0, 1.4], aL: [0.4, 0.6], head: -0.12, jaw: 0.2 }),
        fx(f, t) { if (Math.random() < 0.25) { const h = fj(f, 'head'); FX.puff(h[0] + 16, h[1] - 8, 'rgba(220,220,225,0.6)', 1, 1); } } },
    };
  },
};
