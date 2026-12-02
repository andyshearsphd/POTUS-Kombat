// POTUS Kombat: each champion's own ending after King George III falls, Mortal Kombat style: a picture and a
// few lines from history. GAME.endingScene (js/config.js) paints them.
'use strict';
const ENDINGS = {
  washington: ['With the King beaten, Washington did what no king would do: he went home.', 'He stepped down after two terms, and every president kept to that rule for the next 144 years.'],
  adams: ['Adams was the first American minister to Great Britain. In 1785 he bowed to this same King.', 'Never again. He goes home to Quincy and Abigail, and to his letters with Jefferson.'],
  jefferson: ['In 1776 Jefferson wrote out the list of the King\'s crimes. Today he crossed off the last one.', 'He retires to Monticello and founds the University of Virginia.'],
  madison: ['In 1814 the King\'s army burned Washington and Madison had to flee the city.', 'This time the city stands. He goes home to Montpelier with Dolley, and his Constitution is still in force.'],
  jackson: ['Jackson beat the British at New Orleans in 1815. Now he has beaten their King.', 'He goes home to the Hermitage, still carrying a bullet from a duel in his chest.'],
  harrison: ['Harrison beat Tecumseh at Tippecanoe and the King\'s army at the Thames.', 'As president he served thirty-one days, the shortest term of all. The championship lasts longer.'],
  lincoln: ['Lincoln held the Union together through four years of civil war.', 'His face is on the penny and the five-dollar bill. Now it is on the championship belt too.'],
  grant: ['Grant took Lee\'s surrender at Appomattox. Now he has taken the King\'s.', 'Dying of cancer, he raced to finish his memoirs. Mark Twain published them, and they paid every debt.'],
  cleveland: ['Cleveland is the only president to serve two terms that weren\'t back to back.', 'He plans to win this title twice too, four years apart.'],
  teddy: ['Roosevelt charged up Kettle Hill, won the Nobel Peace Prize, and now he has beaten the King. Bully!', 'Next he is off to map the River of Doubt in the Amazon.'],
  taft: ['Taft never really wanted to be president. He wanted to be Chief Justice.', 'In 1921 he got his wish, the only man ever to hold both jobs.'],
  wilson: ['Wilson took the country into the Great War and won the Nobel Peace Prize for the League of Nations.', 'The White House sheep kept the lawn trimmed through it all. Their wool went to the Red Cross.'],
  coolidge: ['Coolidge had nothing to say about his win.', 'A guest once bet she could get more than two words out of him. He told her, "You lose."'],
  hoover: ['Hoover the engineer fed millions in Europe after the Great War.', 'After the King, he went back to that work, running famine relief again after World War II.'],
  fdr: ['Roosevelt was elected four times and led the nation through the Depression and a world war.', 'He did it all from his chair. The King never stood a chance.'],
  truman: ['The papers called his election for Dewey. They called this fight for the King.', 'Truman holds up the early edition and grins.'],
  ike: ['Eisenhower commanded D-Day, then served two terms in the White House and built the interstate highways.', 'He drives home on one of them.'],
  jfk: ['Kennedy promised a man on the Moon before the decade was out.', 'With the King out of the way, the launch can go ahead. Apollo 11 landed in July 1969.'],
  lbj: ['Johnson signed the Civil Rights Act and the Voting Rights Act.', 'With the King beaten, he goes home to the ranch on the Pedernales River.'],
  nixon: ['Nixon opened relations with China in 1972. Two years later he became the only president to resign.', 'This title, he keeps.'],
  ford: ['Ford is the only president never elected president or vice president.', 'He won this title on the field, the way he won two national championships at Michigan.'],
  carter: ['After the White House, Carter kept building: houses with Habitat for Humanity, and peace, for a Nobel Prize in 2002.', 'He lived to be one hundred.'],
  reagan: ['Reagan made more than fifty films in Hollywood before politics.', 'The fall of the King would make a fine picture. He knows who should play the lead.'],
  bush: ['Bush flew 58 combat missions in the Pacific and went skydiving on his 75th, 80th, 85th and 90th birthdays.', 'After the King, he jumps once more, just for fun.'],
};
