/* The 30 questions.
 *
 * Source: Allan & Barbara Pease, "Why Men Don't Listen & Women Can't Read
 * Maps", pp. 59-65. The rating scale is credited in the book to the British
 * geneticist Anne Moir.
 *
 * Option order carries the scoring, so it must not be shuffled: `a` is the
 * feminine-weighted answer, `c` the masculine-weighted one, `b` the middle.
 * Two questions are rewritten because the originals duplicated another
 * question almost exactly; each rewrite keeps the same underlying trait and
 * the same a/b/c direction, and is marked below.
 */
const QUESTIONS = [
  {
    q: "When it comes to reading a map or street directory, you:",
    a: "have difficulty and often ask for help",
    b: "turn it round to face the direction you’re going",
    c: "have no difficulty reading maps or street directories",
  },
  {
    q: "You’re cooking a complicated meal with the radio playing and a friend phones. Do you:",
    a: "leave the radio on and carry on cooking while you talk",
    b: "turn the radio off, talk, and keep cooking",
    c: "say you’ll call them back once you’ve finished cooking",
  },
  {
    q: "Friends are coming to visit and ask for directions to your new house. Do you:",
    a: "draw a map with clear directions, or get someone else to explain the way",
    b: "ask which landmarks they know, then explain from there",
    c: "explain it verbally — ‘take the motorway, turn off, left at the second lights…’",
  },
  {
    q: "When explaining an idea or a concept, are you more likely to:",
    a: "reach for pencil and paper, and use your hands",
    b: "explain it out loud, using body language and gestures",
    c: "explain it out loud, clearly and concisely",
  },
  {
    q: "Coming home from a film you loved, you mostly:",
    a: "replay scenes from it in your mind",
    b: "talk about the scenes and what was said",
    c: "quote the lines almost word for word",
  },
  {
    q: "In a cinema, you usually prefer to sit:",
    a: "on the right side",
    b: "anywhere",
    c: "on the left side",
  },
  {
    q: "A friend has something mechanical that won’t work. You would:",
    a: "sympathise, and talk about how annoying it must be",
    b: "recommend someone reliable who can fix it",
    c: "work out how it functions and try to fix it yourself",
  },
  {
    q: "You’re somewhere unfamiliar and someone asks you where North is. You:",
    a: "admit you have no idea",
    b: "work it out and make a reasonable guess",
    c: "point straight to it without difficulty",
  },
  {
    q: "You’ve found a parking space, but it’s tight and you’ll have to reverse in. You would:",
    a: "rather go and find an easier space",
    b: "take it slowly and carefully back in",
    c: "reverse into it without a second thought",
  },
  {
    /* REWRITTEN. The original ("you're watching TV and the phone rings")
     * repeated Q2 almost exactly. Same trait — how well you handle two
     * sound sources at once — in a setting the test doesn't already use. */
    q: "You’re in a noisy café trying to hold a conversation. You:",
    a: "follow it easily, and catch bits of the next table too",
    b: "follow it well enough, though you tune out here and there",
    c: "struggle — the background noise makes it hard to hold one voice",
  },
  {
    q: "You’ve just heard a new song by an artist you love. Usually you:",
    a: "can sing part of it back afterwards without difficulty",
    b: "can sing part of it back if the song is a simple one",
    c: "find the tune hard to recall, though some of the words stay with you",
  },
  {
    q: "You are best at predicting how something will turn out by:",
    a: "going on intuition",
    b: "weighing the available information alongside a gut feeling",
    c: "using facts, statistics and data",
  },
  {
    q: "You’ve misplaced your keys. Would you:",
    a: "do something else until the answer comes to you",
    b: "do something else, but keep trying to remember where you put them",
    c: "mentally retrace your steps until you remember where you left them",
  },
  {
    q: "You’re in a hotel room and hear a siren somewhere in the distance. You:",
    a: "couldn’t say which direction it’s coming from",
    b: "could probably point to it if you concentrated",
    c: "could point straight at where it’s coming from",
  },
  {
    q: "At a social event you’re introduced to seven or eight new people. The next day you:",
    a: "can picture their faces easily",
    b: "would remember a few of the faces",
    c: "would be more likely to remember their names",
  },
  {
    q: "You want a holiday in the countryside; your partner wants a beach resort. To win them round, you:",
    a: "tell them warmly how you feel — you love the countryside and everyone has fun there",
    b: "tell them you’d be grateful, and you’ll happily do the beach next time",
    c: "use the facts — it’s closer, cheaper, and better set up for things to do",
  },
  {
    q: "When planning your day, you usually:",
    a: "write a list so you can see what needs doing",
    b: "think through the things you need to do",
    c: "picture the people you’ll see, the places you’ll go and what you’ll be doing",
  },
  {
    /* REWRITTEN. The original ("a friend has a personal problem") repeated
     * Q7's sympathise / refer / solve structure. Replaced with colour
     * discrimination — a trait the test otherwise never touches — keeping
     * `a` as the fine-grained end and `c` as the coarse one. */
    q: "Asked to describe the colour of a cushion across the room, you’d most likely say:",
    a: "something precise — teal, mulberry, oatmeal",
    b: "a basic colour with a qualifier — dark green, light brown",
    c: "just the basic colour — green, brown",
  },
  {
    q: "Two friends from different marriages are having a secret affair. How likely are you to spot it?",
    a: "you’d spot it very early",
    b: "you’d pick up on it about half the time",
    c: "you’d probably miss it entirely",
  },
  {
    q: "What is life all about, as you see it?",
    a: "having friends, and living in harmony with the people around you",
    b: "being friendly to others while keeping your personal independence",
    c: "achieving worthwhile goals, earning respect, and getting ahead",
  },
  {
    q: "Given the choice, you would prefer to work:",
    a: "in a team of people who get along",
    b: "around others, but with your own space",
    c: "by yourself",
  },
  {
    q: "The books you prefer to read are:",
    a: "novels and fiction",
    b: "magazines and newspapers",
    c: "non-fiction and autobiographies",
  },
  {
    q: "When you go shopping you tend to:",
    a: "buy on impulse, especially anything on offer",
    b: "have a rough plan, but take it as it comes",
    c: "read the labels and compare the costs",
  },
  {
    q: "You prefer to go to bed, wake up and eat meals:",
    a: "whenever you feel like it",
    b: "roughly to a schedule, but flexibly",
    c: "at about the same time every day",
  },
  {
    q: "You’ve started a new job and met a lot of new colleagues. One of them rings you at home. You would:",
    a: "recognise their voice straight away",
    b: "recognise it about half the time",
    c: "have difficulty placing the voice at all",
  },
  {
    q: "What upsets you most when you’re arguing with someone?",
    a: "their silence, or getting no response at all",
    b: "when they won’t see your point of view",
    c: "their probing or challenging questions",
  },
  {
    q: "At school, how did you find spelling tests and writing essays?",
    a: "both came fairly easily",
    b: "you were generally fine with one but not the other",
    c: "you weren’t much good at either",
  },
  {
    q: "When it comes to dancing or learning a routine, you:",
    a: "can feel the music once you’ve learnt the steps",
    b: "manage some routines but get lost in others",
    c: "have difficulty keeping time or rhythm",
  },
  {
    q: "How good are you at identifying and mimicking animal sounds?",
    a: "not very good",
    b: "reasonable",
    c: "very good",
  },
  {
    q: "At the end of a long day, you usually prefer to:",
    a: "talk to friends or family about your day",
    b: "listen to other people talk about theirs",
    c: "read, watch something, and not talk",
  },
];
