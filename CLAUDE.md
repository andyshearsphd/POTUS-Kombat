# POTUS Kombat: notes for Claude

Andy Shears's Mortal Kombat homage with deceased US presidents: a landscape phone game in plain JavaScript and canvas, listed on the Purple Hippo Arcade. Built on the shared Kombat Engine, it holds only its own content. Andy designs, Claude codes. The work happens in the claude.ai project "Kombat", alongside Muncie Kombat and the engine. The project doc `claude/potus-next-build.md` tracks build status, and the Fighter Ratings sheet lives in the project too.

## Working with Andy

- Wait for Andy's go before coding. Design first: pitch options (tap choices with a "none of these" reroll work well on his phone), agree, then build. A direct request to change or fix something counts as the go for that change.
- No em-dashes anywhere: code comments, commit messages, README, in-game text and replies.
- Never guess. If a historical detail, a sound or real-phone play can't be confirmed, say so.
- Commit and push straight to `main` (Andy's standing permission).
- Keep `README.md` (Progress section included) and the project doc up to date.
- Finish with a short plain-language summary of what changed in play, what was tested and what wasn't.

## Layout

- `js/fighters.js`, `js/bosses.js`, `js/stages.js`, `js/whitehouse.js`, `js/fatalities.js`, `js/matchups.js` (secret matchup fatalities), `js/endings.js`, `js/lore.js` (CHARACTERS guide text: real history, then the fighter in the game), `js/config.js`. A new president or boss needs a `js/lore.js` entry.
- `engine/` is a pinned copy of Kombat Engine (version in `engine/VERSION`). Never edit it here. Change the engine in `andyshearsphd/kombat-engine`, then copy a release in with that repo's `tools/sync.sh <path to this repo>`, test, commit, and update the engine README's "Games on this engine" table.
- `voice/` holds the announcer clips. `tools/make_voice.py "line" "line wins"` rebuilds only the named clips, so everything else stays byte for byte. Needs espeak-ng and ffmpeg.

- `img/rushmore-scene.jpg` is the Mount Rushmore arena painted ahead of time (working it out in the game froze the ladder for 2 to 3 seconds). After changing `rushmoreRelief` or `img/rushmore.png`, run `tools/bake_rushmore.py` and raise the picture's own `?v=` in `js/stages.js`.

## Every change

- The `?v=` cache stamp in `index.html` is also the version number on the title screen: every push raises it (the release tool does it), so phones fetch the new files. Tell Andy the new one.
- Ship with `python3 ../kombat-engine/tools/release.py --game . "what changed" --footer "<attribution lines>"` (engine repo cloned next to this one). It raises the version number, runs the tests, commits and pushes. `python3 ../kombat-engine/tools/check_game.py .` lists anything broken or missing.

## Testing

- `?lab=1&p=<fighter id>` opens the Playtest Lab on a fighter: a button for every special, finisher and win pose. Give Andy these links when he needs to look at something.
- Serve the repo (`python3 -m http.server`) and use Playwright Chromium at 844x390 (phone landscape). Watch for page errors.
- `?auto&p=<fighter index>&o=<opponent id>&s=<arena id>` jumps into a fight.
- Set before load: `window.MK_P1AI = 1` (computer plays you), `window.MK_NOAI = 1` (opponent stands still), `window.MK_SPEED = n` (fast forward).
- Real-phone play can't be checked from here; say so. Andy can open the game with a link ending in `?perf=1` for the engine's speed meter (frames per second, slowest frame, digitizer time, sound memory) and read the numbers off his phone; it shows only on that link, never on a normal visit.

## Standing design decisions

- Only deceased presidents. Satire stays even-handed across parties and eras; specials and fatalities come from history.
- The robot announcer voice is for the announcer only. Presidents never speak with it, and some (Wilson, Ford) say nothing at all.
- Fighters are drawn to scale by real height. The select screen is chronological.
- Engine options in use are set in `js/config.js`; check there before assuming a default.
