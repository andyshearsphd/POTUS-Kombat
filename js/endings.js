// POTUS Kombat: each champion's own ending after King George III falls, Mortal Kombat style: a picture and a
// few lines from history. GAME.endingScene (js/config.js) paints them.
'use strict';
const ENDINGS = {
  washington: ["With the King beaten, some people wanted Washington to be the next one.", "He said no and went home to make whiskey. By 1799 Mount Vernon's distillery was one of the biggest in America."],
  adams: ["Adams beat the King, then went home to Quincy to write letters about it.", "Mostly to Jefferson. Mostly arguing. They kept it up for fourteen years."],
  jefferson: ["Jefferson celebrates the only way he knows: by buying books he can't afford.", "He sold his whole library to Congress in 1815, then started a new one the next day."],
  madison: ["In 1814 the King's officers ate Madison's dinner in the White House, then burned the place down.", "Tonight Madison eats first. Dolley picks the restaurant."],
  jackson: ["Jackson fought so many duels nobody agrees on the count. The King got off easy.", "The story goes that his parrot had to be removed from his funeral for swearing. It learned from the best."],
  harrison: ["Harrison gave the longest inaugural address ever, in the cold, without a coat or hat. A month later he was dead.", "His victory speech tonight: two words, and he's wearing a coat."],
  lincoln: ["Lincoln is in the National Wrestling Hall of Fame. Legend says he lost one match in about three hundred.", "The King was number three hundred and one."],
  grant: ["As president, Grant was pulled over for speeding his horse and buggy through Washington. He paid the fine.", "The King, it turns out, can't be paid off."],
  cleveland: ["Before politics, Cleveland was a sheriff who carried out his own hangings. The King should have checked his résumé.", "He plans to win this title twice, four years apart."],
  teddy: ["In 1912 Roosevelt was shot in the chest and gave his speech anyway, for over an hour.", "Beating the King barely counts as exercise. Bully!"],
  taft: ["The old story says Taft got stuck in the White House bathtub. It probably isn't true, but he did order a tub big enough for four men.", "Tonight he soaks in victory. Alone."],
  wilson: ["Wilson won the Nobel Peace Prize and kept sheep on the White House lawn.", "He beat the King without saying a word. The sheep handled the trash talk."],
  coolidge: ["Coolidge was once sent a raccoon to cook for Thanksgiving. He named her Rebecca and kept her as a pet.", "His victory speech, in full: \"Good.\""],
  hoover: ["Hoover and his wife spoke Mandarin in the White House whenever they didn't want to be overheard.", "His victory speech tonight is in Mandarin. Nobody understands it, which is how he likes it."],
  fdr: ["Roosevelt won four elections. After the King, his aides ask about a fifth.", "The Constitution now says no, so he keeps this title instead, as many times as he likes."],
  truman: ["In 1948 the Chicago Tribune printed DEWEY DEFEATS TRUMAN. This morning's early edition says KING DEFEATS TRUMAN.", "Truman holds it up and grins. Some things never change."],
  ike: ["Eisenhower put a putting green outside the Oval Office, and the squirrels kept digging it up. So he had them removed.", "The King gets the same treatment. Then nine holes."],
  jfk: ["The night before the Cuba embargo, Kennedy had an aide round up 1,200 Cuban cigars.", "Tonight he lights one. Then he goes back to the Moon."],
  lbj: ["Johnson loved driving guests into his lake in an amphibious car, yelling that the brakes had failed.", "The King is getting a ride next."],
  nixon: ["Nixon had a one-lane bowling alley built under the White House. After the King, he bowls a perfect 300.", "There's a tape of it, but 18 and a half minutes are missing."],
  ford: ["Before politics, Ford worked as a model and a Yellowstone park ranger.", "After the King, the magazines are calling again. So is the park."],
  carter: ["Carter once reported seeing a UFO, and once fought off a swimming rabbit from his canoe.", "Beating the King is only the third strangest thing that's happened to him."],
  reagan: ["Reagan once co-starred with a chimpanzee in Bedtime for Bonzo.", "The King was a tougher co-star. Reagan still gets top billing."],
  bush: ["Bush banned broccoli from Air Force One.", "After the King, he goes skydiving, then celebrates at a buffet with no broccoli anywhere."],
};
