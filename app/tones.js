// Norwegian's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Norwegian builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Norwegian, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'en', title: "The is an ending", note: "A comes in front, the goes on the end: en bil, a car; bilen, the car.",
      words: [W("en bil", "a car"), W("bilen", "the car"), W("en buss", "a bus"), W("bussen", "the bus"), W("en dag", "a day"), W("dagen", "the day")] },
    { key: 'et', title: "Words with et", note: "Some words take et instead of en. Then the is et on the end, and its t is silent.",
      words: [W("et hus", "a house"), W("huset", "the house"), W("et tog", "a train"), W("toget", "the train"), W("et rom", "a room"), W("rommet", "the room")] },
    { key: 'ei', title: "Words with a", note: "A few everyday words end in a when you mean the.",
      words: [W("ei jente", "a girl"), W("jenta", "the girl"), W("ei hytte", "a cabin"), W("hytta", "the cabin"), W("ei bok", "a book"), W("boka", "the book")] },
    { key: 'many', title: "More than one", note: "Mostly er. The many is ene. Short words with et don’t change.",
      words: [W("biler", "cars"), W("bilene", "the cars"), W("hytter", "cabins"), W("hyttene", "the cabins"), W("barn", "children"), W("barna", "the children")] },
    { key: 'now', title: "Now is an r", note: "Add r and you have the now form, the same for I, you, she, we and they.",
      words: [W("snakke", "to speak"), W("snakker", "speak, speaks"), W("spise", "to eat"), W("spiser", "eat, eats"), W("bo", "to live"), W("bor", "live, lives")] },
    { key: 'past', title: "Yesterday", note: "The past ends in et, te or de.",
      words: [W("jobber", "work"), W("jobbet", "worked"), W("spiser", "eat"), W("spiste", "ate"), W("bor", "live"), W("bodde", "lived")] },
    { key: 'strong', title: "Yesterday, the old way", note: "The most common verbs change inside, often just as in English.",
      words: [W("drikker", "drink"), W("drakk", "drank"), W("ser", "see"), W("så", "saw"), W("går", "go"), W("gikk", "went")] },
    { key: 'adj', title: "Words that describe", note: "Nothing for en words, t for et words, e for many.",
      words: [W("en stor bil", "a big car"), W("et stort hus", "a big house"), W("store hus", "big houses"), W("en fin dag", "a fine day"), W("fint vær", "fine weather"), W("fine dager", "fine days")] },
    { key: 'my', title: "My", note: "My comes after, and matches the thing: min, mi, mitt, mine.",
      words: [W("bilen min", "my car"), W("boka mi", "my book"), W("huset mitt", "my house"), W("barna mine", "my children")] },
    { key: 'ask', title: "Asking and saying no", note: "To ask, the verb goes first. To say no, put ikke after it.",
      words: [W("du snakker", "you speak"), W("snakker du?", "do you speak?"), W("du snakker ikke", "you don’t speak"), W("snakker du ikke?", "don’t you speak?")] },
    { key: 'compound', title: "Words in a row", note: "Norwegian writes short words together into long ones. The last piece is the thing itself.",
      words: [W("syk", "sick"), W("sykehus", "a hospital: a sick house"), W("sykebil", "an ambulance: a sick car"), W("flyplass", "an airport: a flying place"), W("barnehage", "a kindergarten: a children’s garden")] },
    { key: 'small', title: "Small words that swallow letters", note: "The words you hear most are said shorter than they are written.",
      words: [W("jeg", "I"), W("det", "it"), W("og", "and"), W("meg", "me"), W("deg", "you"), W("de", "they")] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'len-1', kind: 'len', title: "long or short a", words: [W("tak", "a roof"), W("takk", "thank you")] },
    { key: 'len-2', kind: 'len', title: "long or short a", words: [W("hat", "hate"), W("hatt", "a hat")] },
    { key: 'len-3', kind: 'len', title: "long or short i", words: [W("vin", "wine"), W("vind", "wind")] },
    { key: 'len-4', kind: 'len', title: "long or short e", words: [W("pen", "pretty"), W("penn", "a pen")] },
    { key: 'len-5', kind: 'len', title: "long or short y", words: [W("syl", "an awl"), W("sylt", "jam")] },
    { key: 'round-1', kind: 'round', title: "i or y", words: [W("bi", "a bee"), W("by", "a city")] },
    { key: 'round-2', kind: 'round', title: "i or y", words: [W("si", "say"), W("sy", "sew")] },
    { key: 'round-3', kind: 'round', title: "u or y", words: [W("lus", "a louse"), W("lys", "a light")] },
    { key: 'round-4', kind: 'round', title: "o or u", words: [W("bok", "a book"), W("buk", "a belly")] },
    { key: 'round-5', kind: 'round', title: "o or u", words: [W("bor", "lives"), W("bur", "a cage")] },
    { key: 'kj-1', kind: 'kj', title: "kj or sj", words: [W("tjue", "twenty"), W("sju", "seven")] },
    { key: 'kj-2', kind: 'kj', title: "kj or skj", words: [W("kjære", "dear"), W("skjære", "to cut; a magpie")] },
    { key: 'kj-3', kind: 'kj', title: "kj or sk", words: [W("kinn", "a cheek"), W("skinn", "skin, leather")] },
    { key: 'oe-1', kind: 'oe', title: "ø or y", words: [W("dør", "a door"), W("dyr", "an animal")] },
    { key: 'oe-2', kind: 'oe', title: "ø or å", words: [W("får", "a sheep; gets"), W("før", "before")] },
    { key: 'oe-3', kind: 'oe', title: "æ or å", words: [W("bær", "berries"), W("bår", "a stretcher")] },
    { key: 'oe-4', kind: 'oe', title: "å or o", words: [W("år", "a year"), W("or", "an alder tree")] },
  ];
  const KINDS = {"len": "long or short", "round": "i or y, u or y, o or u", "kj": "kj or sj", "oe": "ø, æ, å"};

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
