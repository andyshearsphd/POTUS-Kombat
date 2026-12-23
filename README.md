# POTUS Kombat

Purple Hippo Arcade's early-90s arcade fighting game for phones in landscape, starring deceased US presidents. Built on the [Kombat Engine](https://github.com/andyshearsphd/kombat-engine) (pinned copy in `engine/`, version in `engine/VERSION`), with this game's content in `js/`.

The title screen has Washington and Lincoln squaring off in front of the White House at night. Left alone for 20 seconds it plays a CPU vs CPU demo fight; tap to come back. The DIFFICULTY button in the bottom-right corner sets EASY, NORMAL or HARD (remembered between visits), the small number over ABOUT is the version you're playing, and ABOUT lists the public-domain tunes, says why the game exists, with a Cash App name for anyone who wants to buy a coffee. The home screen icon shows the two of them under the POTUS KOMBAT logo.

## Progress

**Saved climb (engine 1.29):** the arcade ladder is saved after every win, so closing or reloading the game doesn't lose it. The title screen offers RESUME until you win the ladder or let the CONTINUE countdown run out. An error in one frame no longer freezes the game, and the music stops when you leave the page.

**Character guide (engine 1.18):** the ABOUT page has a CHARACTERS button. It opens a scrolling list of every president and boss by last name; tap one to see them standing full size beside a sentence of real history and a sentence about how they fight. The text lives in `js/lore.js`. Since engine 1.20 every playable president has SINGLE MATCH and ARCADE LADDER buttons there. Since 1.19 the list keeps clear of a phone notch, and Booth's derringer shows in his hand when he fires.

**Aimed strikes (engine 1.21, standard since 1.26):** presidents come in real heights, so a punch or kick that would pass over a short president or under a tall one turns toward their body instead. Since Dec 14, 2026 thrown things are drawn a quarter bigger (`projScale: 1.25`), Grant's Cigar Cloud spreads farther (`cloudScale: 1.5`), and the Star Wars Laser and Vicksburg Barrage track the foe as they fall.

Everything on the list is built: 24 fighters, 4 bosses, 16 arenas plus the boss stage, 8 matchup fatalities, a personal ending for every fighter.

### Fighters (24 of 24 playable)

The select screen is four rows of six, in chronological order. The ladder screen (YOUR DESTINY: "22 FIGHTS TO BE THE GOATest POTUS") draws 15 random opponents each run, then the four bosses (BACK goes to fighter select without losing your place: a new fighter picks up their own ladder at the same step), and no single combo takes more than a quarter of the health bar. Every fighter is drawn to scale by his real height (Lincoln at 6'4" is the tallest, Madison at 5'4" the shortest), from Wikipedia's list of presidents' heights. The fighter ratings (attributes, combat power and rank, loosely from history) are in the Fighter Ratings sheet in the Kombat project.

| President | Specials | Fatality | Status |
| --- | --- | --- | --- |
| George Washington | Silver Dollar Skip, Cherry Tree Chop | Continental Volley (the line forms up in front of him, muskets at the ready) | Done |
| John Adams | Old Ironsides Broadside, Sedition Act (no specials for 3.5 seconds) | Midnight Judges | Done |
| Thomas Jefferson | Louisiana Purchase, Polygraph Double | Wall of Separation ("Separated like church and state") | Done |
| James Madison | Bill of Rights, Dolley's Rescue | Checks and Balances (he throws the Constitution into the far pan from well back) | Done |
| Andrew Jackson | Hickory Cane Beatdown, Spoils System | Old Hickory | Done |
| William Henry Harrison | Hard Cider Keg, Hard Cider Barrel | Keep the Ball Rolling | Done |
| Abraham Lincoln | Rail Splitter, Stovepipe Boomerang | House Divided | Done |
| Ulysses S. Grant | Vicksburg Barrage, Cigar Cloud | Let Us Have Peace (tears the arm off and beats them with it; against Lee, Lee hands over his sword hilt first) | Done |
| Grover Cleveland | Gold Standard, Nonconsecutive | Sheriff's Drop | Done |
| Teddy Roosevelt | Big Stick, Bull Moose Charge | Mounted Trophy | Done |
| William Howard Taft | Presidential Slam, Order in the Court | Fore! | Done |
| Woodrow Wilson | Fourteen Points, Lawn Flock | Fleeced | Done |
| Calvin Coolidge | Rebecca the Raccoon, Keep Cool | Lamplight Oath | Done |
| Herbert Hoover | A Chicken in Every Pot, Engineer's Pick | Hoover Dam (in Yosemite, John Muir walks on: "That's for Hetch Hetchy") | Done |
| FDR | Alphabet Soup, Four Freedoms Spin, Cigarette Holder Ember | New Deal | Done |
| Harry Truman | The Buck Stops Here, Give 'Em Hell | Dewey Defeats Truman; win with 85% health or more and the same input drops the Mushroom Cloud (in Yosemite, John Muir: "Not in Yosemite, Harry") | Done |
| Dwight D. Eisenhower | Five-Star Strike, Interstate Charge | Interstate | Done |
| JFK | Hyannis Spiral, Moon Shot Uppercut | Ask Not, We Choose the Moon, Bay of Pigs | Done |
| LBJ | The Johnson Treatment, Beagle Lift | All the Way | Done |
| Richard Nixon | Tape Reel Whip, White House Bowling | The 18 1/2-Minute Gap (wound into the White House tape machine and erased) | Done |
| Gerald Ford | Wolverine Block, Pratfall | Airstair Tumble (any fatality Ford lands on Nixon becomes a handshake and a full pardon, called a PARDONALITY) | Done |
| Jimmy Carter | Peanut Barrage, Habitat Hammer | Peanut Grinder | Done |
| Ronald Reagan | Star Wars Laser, Jelly Bean Spray | Tear Down This Wall | Done |
| George H. W. Bush | Torpedo Run, Read My Lips | No New Chutes | Done |

**Practice opponent:** John Wilkes Booth is on the single-match opponent screen only: very weak, never blocks, has a derringer that barely stings and no fatality.

### Matchup fatalities (secret)

DOWN, UP + PUNCH at FINISH, only against one rival. The move list shows them as SECRET FATALITY until the player has done one. After any fatality the winner skips the victory quip; the banner says it all. A LANDSLIDE is a win at full health, even if some was lost and won back. Special-move words pop up over the fighter who did the move.

| Winner | Against | Fatality |
| --- | --- | --- |
| Adams | Jefferson | Jefferson Survives: the calendar flips to July 4, 1826 |
| Teddy Roosevelt or Taft | each other | Bull Moose Split: a moose tramples through and the loser splits down party lines |
| FDR | Hoover | Hooverville: New Deal machinery, then a shantytown with his name on it |
| JFK | Nixon | The 1960 Debate: black and white TV, the cameras zoom in, Nixon sweats until he melts |
| Reagan | Carter | There You Go Again: the 1979 swamp rabbit finishes the job |
| Reagan or Bush | each other | Voodoo Economics: a voodoo doll gets the pins |
| Washington | Benedict Arnold | Traitor's Rope: the hanging Major Andre got |
| Madison | King George III | The Burning of Washington, turned around; Dolley runs past with the portrait |

### Bosses (4 of 4)

The ladder ends with four bosses, each a step harder: the **Liberty Bell Golem** (sub-boss, in the Liberty Bell Chamber; Let Freedom Ring, Cracked, The Clapper; fatality Let Freedom Ring; beaten, it cracks the rest of the way and falls to pieces), **Robert E. Lee** (at Gettysburg; Traveller Charge, Pickett's Charge, Sabre; fatality Sabre Salute; when he wins he throws his sabre up in triumph and the truce flag from Appomattox, a fringed white dish towel with three red stripes, unrolls from it: FORCE OF HABIT.; if Grant lands any fatality on him, he surrenders his sword instead, and the banner reads FORMALITY), **Benedict Arnold** (at Valley Forge; starts in Continental blue, then at half health turns his coat and fights on as a British brigadier in scarlet; Saratoga Charge, West Point Plans or New London Torch, Switch Sides; fatality Turncoat) and **King George III** (final boss, at the Capitol Rotunda, to God Save the King; The Stamp Act, Tea Tax, Taxation Without Representation; fatality The Stamp Act).

### Arenas (16, plus the boss stage)

The Oval Office, Mount Rushmore (painted from a public-domain photograph on Wikimedia Commons, set into drawn granite), Valley Forge, Gettysburg, the White House Press Room (the press secretary at the podium and the cameras flashing as the fight heats up), the Situation Room, the Capitol Rotunda, Joint Session of Congress, the Smithsonian (a dinosaur skeleton, and the Wright Flyer overhead), the Tidal Basin, the Staten Island Ferry, Yosemite Valley, the Lincoln Memorial at night (the seated statue in the middle, tourists cheering), Camp David (Aspen Lodge in the woods at dusk), and the Debate Stage (only for presidents who ran against each other). Boss only: the Liberty Bell Chamber, with the Bell's empty stand.

### Endings

Beating King George gives each fighter his own epilogue: his portrait and a cheeky couple of lines built on a real bit of history, like Coolidge's pet raccoon or Nixon's White House bowling alley (`js/endings.js`). A few lean on famous stories historians doubt (Taft's bathtub, Lincoln's wrestling record, Jackson's parrot), and those lines say so.

### Cameos and calls

Teddy pops in ("BULLY!") after uppercuts and big combos. Obama after the CPU does a fatality on you ("DON'T BOO. VOTE."), Cleveland when the CPU edges out a close win ("VETO!"), Biden ("MALARKEY!") when the CPU lets its own fatality slip, FDR rolling in when you win after losing round one ("EXCELSIOR!"), and Harding when the CPU ends it without a fatality ("NORMALCY!").

### Music

Industrial fight remixes of public-domain tunes, one per arena: Hail to the Chief (Oval Office, Debate Stage, Situation Room, House, Press Room), Yankee Doodle (Valley Forge, Rotunda, the Bell's chamber, Arnold), America the Beautiful (Rushmore, Yosemite, Smithsonian, Ferry, Lincoln Memorial), Shenandoah (Tidal Basin, Camp David), John Brown's Body (Gettysburg and the Lee fight), God Save the King (King George III), and The Stars and Stripes Forever for the ending. Every tune is written in whole bars starting on a downbeat (a pickup sits at the end of the last bar) and its chords follow the melody, so the harmony lines up.

## Files

- `js/fighters.js`: the 24 presidents and Booth, front views, portraits, matchup fatality list
- `js/bosses.js`: the Liberty Bell Golem, Benedict Arnold (both coats), King George III, and the cameo people (John Muir, Obama, Harding)
- `js/fatalities.js`: every fighter's fatalities
- `js/matchups.js`: matchup fatalities, boss fatalities, Truman's bomb, John Muir in Yosemite
- `js/stages.js`: arenas; `js/whitehouse.js`: the White House at night
- `js/lore.js`: the two sentences per character for the CHARACTERS guide.
- `js/endings.js`: the 24 endings; `js/config.js`: titles, music, projectiles, victory poses, pop-ins, endings screen
- `img/rushmore-scene.jpg`: the Mount Rushmore arena's finished sky, granite and carving. `tools/bake_rushmore.py` makes it again from the code in `js/stages.js` and the public-domain photo in `img/rushmore.png`
- `voice/`: the recorded announcer, built by `tools/make_voice.py` (needs espeak-ng and ffmpeg)

## Testing

Open the game with `?lab=1` at the end of the address for the Playtest Lab: any fighter, foe and arena, and a button for every special, fatality, matchup fatality, boss death and win pose. `?lab=1&p=lincoln` opens on a fighter. It shows only on that link.

Open `index.html?auto&p=<fighter index>&o=<opponent id>&s=<arena id>` to jump straight into a fight.

Open the game with `?perf=1` at the end of the address to show the engine's speed meter under the round timer (frames per second, slowest frame, digitizer time, announcer sound memory). It shows only on that link; a normal visit never shows it.
