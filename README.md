# POTUS Kombat

An early-90s arcade fighting game for phones in landscape, starring deceased US presidents. Built on the [Kombat Engine](https://github.com/andyshearsphd/kombat-engine) (pinned to 1.10.0 in `engine/`), with this game's content in `js/`.

## Progress

### Fighters (24 of 24 playable)

The select screen is four rows of six, in chronological order. The ladder draws 15 random opponents each run, and no single combo takes more than a quarter of the health bar. Every fighter is drawn to scale by his real height (Lincoln at 6'4" is the tallest, Madison at 5'4" the shortest), from Wikipedia's list of presidents' heights.

| President | Specials | Fatality | Status |
| --- | --- | --- | --- |
| George Washington | Silver Dollar Skip, Cherry Tree Chop | Continental Volley | Done |
| Thomas Jefferson | Louisiana Purchase, Polygraph Double | Wall of Separation | Done |
| Andrew Jackson | Hickory Cane Beatdown, Spoils System | Old Hickory | Done |
| Abraham Lincoln | Rail Splitter, Stovepipe Boomerang | House Divided | Done |
| Ulysses S. Grant | Vicksburg Barrage, Cigar Cloud | Let Us Have Peace (against Lee: Lee surrenders his sword at Appomattox) | Done |
| Grover Cleveland | Gold Standard, Nonconsecutive | Sheriff's Drop | Done |
| Teddy Roosevelt | Big Stick, Bull Moose Charge | Mounted Trophy | Done |
| FDR | Alphabet Soup, Four Freedoms Spin, Cigarette Holder Ember | New Deal | Done |
| William Howard Taft | Presidential Slam, Order in the Court | Fore! | Done |
| Calvin Coolidge | Rebecca the Raccoon, Keep Cool | Lamplight Oath | Done |
| Harry Truman | The Buck Stops Here, Give 'Em Hell | Dewey Defeats Truman (the headline names the loser) | Done |
| JFK | Hyannis Spiral, Moon Shot Uppercut | Ask Not, We Choose the Moon, Bay of Pigs | Done |
| LBJ | The Johnson Treatment, Beagle Lift | All the Way | Done |
| Richard Nixon | Tape Reel Whip, White House Bowling | I Am Not a Crook | Done |
| Ronald Reagan | Star Wars Laser (he points, the beam comes down from orbit), Jelly Bean Spray | Tear Down This Wall | Done |
| Jimmy Carter | Peanut Barrage, Habitat Hammer | Peanut Grinder | Done |
| John Adams | Old Ironsides Broadside, Sedition Act (no specials for 3.5 seconds) | Midnight Judges | Done |
| William Henry Harrison | Hard Cider Keg, Hard Cider Barrel | Keep the Ball Rolling | Done |
| Dwight D. Eisenhower | Five-Star Strike, Interstate Charge | Interstate | Done |
| George H. W. Bush | Torpedo Run, Read My Lips | Birthday Jump | Done |
| James Madison | Bill of Rights, Dolley's Rescue | Checks and Balances | Done |
| Woodrow Wilson | Fourteen Points, Lawn Flock | Fleeced | Done |
| Herbert Hoover | A Chicken in Every Pot, Engineer's Pick | Hoover Dam | Done |
| Gerald Ford | Wolverine Block, Pratfall | Airstair Tumble (against Nixon: a full pardon, called a "FATALITY" in quotes) | Done |

**Practice opponent:** John Wilkes Booth is on the single-match opponent screen only: very weak, never blocks, has a derringer that barely stings and no fatality. Use him to try out moves and fatalities.

### Arenas (13, plus the boss stage to do)

Done: The Oval Office, Mount Rushmore (sculpted as a height map and lit by a low morning sun, so the carving casts real shadows), Valley Forge, Gettysburg, the Reflecting Pool, the Situation Room (generals and officials at the table, a wall of screens and world clocks), the Capitol Rotunda, Joint Session of Congress (the three-tier rostrum, the Mace, and the members rising to clap and cheer as the fight heats up), the Smithsonian, the Tidal Basin, the Staten Island Ferry (Lower Manhattan on one side, the Statue of Liberty on the other, at dusk), Yosemite Valley from Tunnel View, and the Debate Stage (a televised debate: two podiums, a blue set with faint American symbols, the lighting truss, cameras, and the moderators and audience in silhouette). The Debate Stage only comes up when the two fighters ran against each other: Adams and Jefferson; Taft, Teddy Roosevelt and Wilson; Hoover and FDR; JFK and Nixon; JFK and LBJ; Ford and Carter; Ford and Reagan; Carter and Reagan; Reagan and Bush. To do: the boss-only Liberty Bell Chamber.

Crowds: silhouettes where it's dark or far away (the Debate Stage audience and moderators, the House gallery), detailed people up close (the Situation Room table, the House floor).

### Music

Industrial fight remixes of public-domain tunes, one per arena: Hail to the Chief (Oval Office, Debate Stage, Situation Room, House), Yankee Doodle (Valley Forge, Rotunda), America the Beautiful (Rushmore, Yosemite, Smithsonian, Ferry), Shenandoah (Tidal Basin, Reflecting Pool), John Brown's Body (Gettysburg and the Lee fight), and The Stars and Stripes Forever for the ladder victory.

### Bosses (1 of 3)

Done: Robert E. Lee, the second-to-last boss, fought at Gettysburg (grey uniform; Traveller Charge, Pickett's Charge, Sabre; fatality Sabre Salute). Beaten by Grant, he surrenders his sword at Appomattox; anyone else finishes him normally. To do: Liberty Bell Golem (sub-boss, before Lee) and King George III (final boss). Rushmore is no longer a boss.

## Testing

Open `index.html?auto&p=<fighter index>&o=<opponent id>&s=oval` to jump straight into a fight.
