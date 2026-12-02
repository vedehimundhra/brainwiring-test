/**
 * Brainwiring Test — Google Form builder.
 *
 * Run `buildForm` ONCE and it creates the whole thing for you: a Google Form
 * with all 30 questions, a linked response spreadsheet, and a trigger that
 * scores every submission as it arrives.
 *
 * Use this instead of, or alongside, the web version. The difference:
 *
 *   Web version   — the person sees their own score and reading at the end.
 *   This form      — the person does not see a result; you get the scored
 *                    rows in the spreadsheet.
 *
 * Google Forms cannot do the scoring itself. Its quiz feature gives fixed
 * points per answer, but this test weights answer A differently for men
 * (10) and women (15), and scores answer C at minus five — and Forms will
 * not accept a negative point value. So the form collects raw answers and
 * the trigger below does the arithmetic.
 *
 * Instructions are in README.md under "Option B".
 *
 * The question list is generated from questions.js — edit it there and
 * regenerate, so the form and the web test can never drift apart.
 */

var QUESTIONS = [
  {q: "When it comes to reading a map or street directory, you:",
   a: "have difficulty and often ask for help",
   b: "turn it round to face the direction you’re going",
   c: "have no difficulty reading maps or street directories"},
  {q: "You’re cooking a complicated meal with the radio playing and a friend phones. Do you:",
   a: "leave the radio on and carry on cooking while you talk",
   b: "turn the radio off, talk, and keep cooking",
   c: "say you’ll call them back once you’ve finished cooking"},
  {q: "Friends are coming to visit and ask for directions to your new house. Do you:",
   a: "draw a map with clear directions, or get someone else to explain the way",
   b: "ask which landmarks they know, then explain from there",
   c: "explain it verbally — ‘take the motorway, turn off, left at the second lights…’"},
  {q: "When explaining an idea or a concept, are you more likely to:",
   a: "reach for pencil and paper, and use your hands",
   b: "explain it out loud, using body language and gestures",
   c: "explain it out loud, clearly and concisely"},
  {q: "Coming home from a film you loved, you mostly:",
   a: "replay scenes from it in your mind",
   b: "talk about the scenes and what was said",
   c: "quote the lines almost word for word"},
  {q: "In a cinema, you usually prefer to sit:",
   a: "on the right side",
   b: "anywhere",
   c: "on the left side"},
  {q: "A friend has something mechanical that won’t work. You would:",
   a: "sympathise, and talk about how annoying it must be",
   b: "recommend someone reliable who can fix it",
   c: "work out how it functions and try to fix it yourself"},
  {q: "You’re somewhere unfamiliar and someone asks you where North is. You:",
   a: "admit you have no idea",
   b: "work it out and make a reasonable guess",
   c: "point straight to it without difficulty"},
  {q: "You’ve found a parking space, but it’s tight and you’ll have to reverse in. You would:",
   a: "rather go and find an easier space",
   b: "take it slowly and carefully back in",
   c: "reverse into it without a second thought"},
  {q: "You’re in a noisy café trying to hold a conversation. You:",
   a: "follow it easily, and catch bits of the next table too",
   b: "follow it well enough, though you tune out here and there",
   c: "struggle — the background noise makes it hard to hold one voice"},
  {q: "You’ve just heard a new song by an artist you love. Usually you:",
   a: "can sing part of it back afterwards without difficulty",
   b: "can sing part of it back if the song is a simple one",
   c: "find the tune hard to recall, though some of the words stay with you"},
  {q: "You are best at predicting how something will turn out by:",
   a: "going on intuition",
   b: "weighing the available information alongside a gut feeling",
   c: "using facts, statistics and data"},
  {q: "You’ve misplaced your keys. Would you:",
   a: "do something else until the answer comes to you",
   b: "do something else, but keep trying to remember where you put them",
   c: "mentally retrace your steps until you remember where you left them"},
  {q: "You’re in a hotel room and hear a siren somewhere in the distance. You:",
   a: "couldn’t say which direction it’s coming from",
   b: "could probably point to it if you concentrated",
   c: "could point straight at where it’s coming from"},
  {q: "At a social event you’re introduced to seven or eight new people. The next day you:",
   a: "can picture their faces easily",
   b: "would remember a few of the faces",
   c: "would be more likely to remember their names"},
  {q: "You want a holiday in the countryside; your partner wants a beach resort. To win them round, you:",
   a: "tell them warmly how you feel — you love the countryside and everyone has fun there",
   b: "tell them you’d be grateful, and you’ll happily do the beach next time",
   c: "use the facts — it’s closer, cheaper, and better set up for things to do"},
  {q: "When planning your day, you usually:",
   a: "write a list so you can see what needs doing",
   b: "think through the things you need to do",
   c: "picture the people you’ll see, the places you’ll go and what you’ll be doing"},
  {q: "Asked to describe the colour of a cushion across the room, you’d most likely say:",
   a: "something precise — teal, mulberry, oatmeal",
   b: "a basic colour with a qualifier — dark green, light brown",
   c: "just the basic colour — green, brown"},
  {q: "Two friends from different marriages are having a secret affair. How likely are you to spot it?",
   a: "you’d spot it very early",
   b: "you’d pick up on it about half the time",
   c: "you’d probably miss it entirely"},
  {q: "What is life all about, as you see it?",
   a: "having friends, and living in harmony with the people around you",
   b: "being friendly to others while keeping your personal independence",
   c: "achieving worthwhile goals, earning respect, and getting ahead"},
  {q: "Given the choice, you would prefer to work:",
   a: "in a team of people who get along",
   b: "around others, but with your own space",
   c: "by yourself"},
  {q: "The books you prefer to read are:",
   a: "novels and fiction",
   b: "magazines and newspapers",
   c: "non-fiction and autobiographies"},
  {q: "When you go shopping you tend to:",
   a: "buy on impulse, especially anything on offer",
   b: "have a rough plan, but take it as it comes",
   c: "read the labels and compare the costs"},
  {q: "You prefer to go to bed, wake up and eat meals:",
   a: "whenever you feel like it",
   b: "roughly to a schedule, but flexibly",
   c: "at about the same time every day"},
  {q: "You’ve started a new job and met a lot of new colleagues. One of them rings you at home. You would:",
   a: "recognise their voice straight away",
   b: "recognise it about half the time",
   c: "have difficulty placing the voice at all"},
  {q: "What upsets you most when you’re arguing with someone?",
   a: "their silence, or getting no response at all",
   b: "when they won’t see your point of view",
   c: "their probing or challenging questions"},
  {q: "At school, how did you find spelling tests and writing essays?",
   a: "both came fairly easily",
   b: "you were generally fine with one but not the other",
   c: "you weren’t much good at either"},
  {q: "When it comes to dancing or learning a routine, you:",
   a: "can feel the music once you’ve learnt the steps",
   b: "manage some routines but get lost in others",
   c: "have difficulty keeping time or rhythm"},
  {q: "How good are you at identifying and mimicking animal sounds?",
   a: "not very good",
   b: "reasonable",
   c: "very good"},
  {q: "At the end of a long day, you usually prefer to:",
   a: "talk to friends or family about your day",
   b: "listen to other people talk about theirs",
   c: "read, watch something, and not talk"},
];

var SKIP_LABEL = 'None of these reflects me';

/* The book's table, p.66. A skipped question is worth five either way. */
var POINTS = {
  male:   {a: 10, b: 5, c: -5, skip: 5},
  female: {a: 15, b: 5, c: -5, skip: 5}
};

/* ------------------------------------------------------------------ *
 * RUN THIS ONE FUNCTION. Everything else happens by itself.
 * ------------------------------------------------------------------ */
function buildForm() {
  var form = FormApp.create('Brainwiring Test')
    .setDescription(
      'Thirty questions indicating how masculine or feminine your thinking ' +
      'patterns are. There are no right or wrong answers — pick the ' +
      'statement most likely to be true for you most of the time.\n\n' +
      'Adapted from "Why Men Don\'t Listen & Women Can\'t Read Maps" by ' +
      'Allan & Barbara Pease. This is a questionnaire from a 1999 popular ' +
      'psychology paperback, not a clinical instrument — the idea that ' +
      'brains divide neatly into male and female types is disputed by most ' +
      'current neuroscience. Treat it as a conversation starter.')
    .setCollectEmail(false)
    .setLimitOneResponsePerUser(false)
    .setShowLinkToRespondAgain(false)
    .setConfirmationMessage(
      'Thanks — your answers have been recorded.');

  form.addTextItem()
    .setTitle('Your name')
    .setHelpText('First name is fine.')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Scoring basis')
    .setHelpText('The original scoring table weights answers differently ' +
                 'for men and women, so the test needs to know which to use.')
    .setChoiceValues(['Male', 'Female', 'Prefer not to say'])
    .setRequired(true);

  for (var i = 0; i < QUESTIONS.length; i++) {
    var q = QUESTIONS[i];
    form.addMultipleChoiceItem()
      .setTitle((i + 1) + '. ' + q.q)
      .setChoiceValues([q.a, q.b, q.c, SKIP_LABEL])
      .setRequired(true);
  }

  // Responses land in their own spreadsheet, private to whoever runs this.
  var ss = SpreadsheetApp.create('Brainwiring Test — responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // Score each submission as it arrives.
  ScriptApp.newTrigger('onFormSubmit')
    .forForm(form)
    .onFormSubmit()
    .create();

  var out = [
    '',
    '=========================================================',
    ' SHARE THIS LINK:',
    '   ' + form.getPublishedUrl(),
    '',
    ' RESPONSES (private to you):',
    '   ' + ss.getUrl(),
    '',
    ' EDIT THE FORM:',
    '   ' + form.getEditUrl(),
    '========================================================='
  ].join('\n');
  Logger.log(out);
  return out;
}

/* ------------------------------------------------------------------ *
 * Runs automatically on every submission. Do not run it by hand.
 * ------------------------------------------------------------------ */
function onFormSubmit(e) {
  if (!e || !e.response) return;

  var items = e.response.getItemResponses();
  var name = '', basis = '', letters = [];

  for (var i = 0; i < items.length; i++) {
    var title = items[i].getItem().getTitle();
    var answer = items[i].getResponse();

    if (title === 'Your name') { name = answer; continue; }
    if (title === 'Scoring basis') { basis = answer; continue; }

    var m = title.match(/^(\d+)\./);
    if (!m) continue;
    letters[Number(m[1]) - 1] = letterFor_(Number(m[1]) - 1, answer);
  }

  for (var j = 0; j < QUESTIONS.length; j++) {
    if (!letters[j]) letters[j] = 'skip';
  }

  var female = total_(letters, 'female');
  var male = total_(letters, 'male');
  var both = (basis === 'Prefer not to say');
  var score = (basis === 'Male') ? male : female;

  writeScore_(e, {
    score: score,
    alt: both ? male : '',
    basis: both ? 'female (both shown)' : basis.toLowerCase(),
    band: band_(score),
    a: count_(letters, 'a'),
    b: count_(letters, 'b'),
    c: count_(letters, 'c'),
    skip: count_(letters, 'skip')
  });
}

/** Which of a/b/c the chosen text was, by matching this question's options. */
function letterFor_(index, answer) {
  var q = QUESTIONS[index];
  if (!q) return 'skip';
  if (answer === q.a) return 'a';
  if (answer === q.b) return 'b';
  if (answer === q.c) return 'c';
  return 'skip';
}

function total_(letters, basis) {
  var p = POINTS[basis], t = 0;
  for (var i = 0; i < letters.length; i++) t += p[letters[i]];
  return t;
}

function count_(letters, k) {
  var n = 0;
  for (var i = 0; i < letters.length; i++) if (letters[i] === k) n++;
  return n;
}

/** The bands as the book sets them out, pp.66-67. */
function band_(score) {
  if (score < 0) return 'Strongly masculine-wired';
  if (score < 150) return 'Masculine-wired';
  if (score <= 180) return 'In the overlap';
  if (score <= 300) return 'Feminine-wired';
  return 'Strongly feminine-wired';
}

/** Append the scored columns to the right of this submission's row. */
function writeScore_(e, r) {
  var sheet = e.range ? e.range.getSheet()
                      : SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var row = e.range ? e.range.getRow() : sheet.getLastRow();

  var headers = ['Score', 'Alt score', 'Scored on', 'Band',
                 'A', 'B', 'C', 'Skipped'];
  var first = findOrAddHeaders_(sheet, headers);

  sheet.getRange(row, first, 1, headers.length).setValues([[
    r.score, r.alt, r.basis, r.band, r.a, r.b, r.c, r.skip
  ]]);
}

/** Column index of our header block, adding it once if it isn't there. */
function findOrAddHeaders_(sheet, headers) {
  var lastCol = sheet.getLastColumn();
  var top = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  for (var i = 0; i < top.length; i++) {
    if (top[i] === headers[0]) return i + 1;
  }
  var start = lastCol + 1;
  sheet.getRange(1, start, 1, headers.length).setValues([headers])
       .setFontWeight('bold');
  return start;
}
