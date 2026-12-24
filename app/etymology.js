// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Norwegian, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "sykehuset": { en: "the hospital", parts: [["syke", null, "sick people"], ["hus", null, "a house"], ["et", null, "the"]] },
  "flyplassen": { en: "the airport", parts: [["fly", null, "to fly; a plane"], ["plass", null, "a place"], ["en", null, "the"]] },
  "togstasjonen": { en: "the train station", parts: [["tog", null, "a train"], ["stasjon", null, "a station"], ["en", null, "the"]] },
  "fotball": { en: "football", parts: [["fot", null, "a foot"], ["ball", null, "a ball"]] },
  "ryggsekk": { en: "a backpack", parts: [["rygg", null, "a back"], ["sekk", null, "a sack"]], note: "English rucksack is the same word, by way of German." },
  "matpakke": { en: "a packed lunch", parts: [["mat", null, "food"], ["pakke", null, "a package"]], note: "Slices of bread in paper: almost every Norwegian takes one to work or school." },
  "brunost": { en: "brown cheese", parts: [["brun", null, "brown"], ["ost", null, "cheese"]] },
  "grønnsaker": { en: "vegetables", parts: [["grønn", null, "green"], ["saker", null, "things"]] },
  "håndkle": { en: "a towel", parts: [["hånd", null, "a hand"], ["kle", null, "a cloth"]] },
  "kanelbolle": { en: "a cinnamon bun", parts: [["kanel", null, "cinnamon"], ["bolle", null, "a bun"]] },
  "lommeboka": { en: "the wallet", parts: [["lomme", null, "a pocket"], ["bok", null, "a book"], ["a", null, "the"]], note: "A pocket book." },
  "fritiden": { en: "the free time", parts: [["fri", null, "free"], ["tid", null, "time"], ["en", null, "the"]] },
  "frokosten": { en: "the breakfast", parts: [["fro", null, "early (old)"], ["kost", null, "food"], ["en", null, "the"]] },
  "ettermiddagen": { en: "the afternoon", parts: [["etter", null, "after"], ["middag", null, "midday; dinner"], ["en", null, "the"]] },
  "nordlyset": { en: "the northern lights", parts: [["nord", null, "north"], ["lys", null, "light"], ["et", null, "the"]] },
  "øyeblikk": { en: "a moment", parts: [["øye", null, "an eye"], ["blikk", null, "a look"]], note: "The blink of an eye." },
  "kjæresten": { en: "the boyfriend, the girlfriend", parts: [["kjær", null, "dear"], ["est", null, "most"], ["en", null, "the"]], note: "The dearest one." },
  "gudstjenesten": { en: "the church service", parts: [["Guds", null, "God’s"], ["tjeneste", null, "a service"], ["en", null, "the"]] },
  "bestemoren": { en: "the grandmother", parts: [["beste", null, "best"], ["mor", null, "mother"], ["en", null, "the"]], note: "Best mother. Bestefar is a grandfather." },
  "velkommen": { en: "welcome", parts: [["vel", null, "well"], ["kommen", null, "come"]] },
  "yndlingsmaten": { en: "the favourite food", parts: [["yndlings", null, "favourite"], ["mat", null, "food"], ["en", null, "the"]] },
  "vinteren": { en: "the winter", parts: [["vinter", null, "winter"], ["en", null, "the"]] },
  "torsdag": { en: "Thursday", parts: [["Tors", null, "Thor’s"], ["dag", null, "a day"]], note: "Thor’s day. Wednesday is Odin’s, Friday Frigg’s, and Tuesday Tyr’s, in both languages." },
  "onsdag": { en: "Wednesday", parts: [["Ons", null, "Odin’s"], ["dag", null, "a day"]], note: "English Wednesday is the same god, Woden." },
  "lørdag": { en: "Saturday", parts: [["lør", null, "washing (old: laug)"], ["dag", null, "a day"]], note: "The Vikings’ bath day." },
  "fredag": { en: "Friday", parts: [["Fre", null, "Frigg’s"], ["dag", null, "a day"]] },
  "snakker": { en: "speak, speaks", parts: [["snakke", null, "to talk"], ["r", null, "now"]] },
  "hyggelig": { en: "nice, pleasant", parts: [["hygge", null, "good company, comfort"], ["lig", null, "-ly"]] },
  "koselig": { en: "cosy", parts: [["kose", null, "to enjoy, to cuddle"], ["lig", null, "-ly"]], note: "Cosy probably came to English from Norwegian, by way of Scotland." },
  "fjorden": { en: "the fjord", parts: [["fjord", null, "a fjord"], ["en", null, "the"]], note: "English took this word from Norwegian, and ski, too." },
};

// Word families, for Words › Families.
window.ROOTS = [
  { root: "hus", en: "house", words: [["hus", null, "a house"], ["sykehus", null, "a hospital"], ["rådhus", null, "a town hall"], ["fjøs", null, "a cowshed: a cattle house"], ["husdyr", null, "a farm animal: a house animal"]] },
  { root: "hv = wh", en: "English wh", words: [["hva", null, "what"], ["hvem", null, "who"], ["hvor", null, "where"], ["hvit", null, "white"], ["hval", null, "a whale"], ["hvete", null, "wheat"]] },
  { root: "k = ch", en: "English ch", words: [["kirke", null, "a church"], ["kinn", null, "a cheek"], ["kylling", null, "a chicken"], ["kiste", null, "a chest"], ["kalk", null, "chalk"]] },
  { root: "sk = sh", en: "English sh", words: [["skip", null, "a ship"], ["sko", null, "a shoe"], ["skjorte", null, "a shirt"], ["fisk", null, "a fish"], ["skinne", null, "to shine"], ["skam", null, "shame"]] },
  { root: "st, d = th", en: "English th", words: [["tre", null, "three"], ["ting", null, "a thing"], ["tenke", null, "to think"], ["takk", null, "thanks"], ["tynn", null, "thin"], ["tak", null, "a roof (thatch)"]] },
  { root: "ei, e = o", en: "English o", words: [["hjem", null, "home"], ["stein", null, "a stone"], ["bein", null, "a bone, a leg"], ["alene", null, "alone"], ["eik", null, "an oak"]] },
  { root: "ang = ong", en: "English ong", words: [["lang", null, "long"], ["sang", null, "a song"], ["tang", null, "tongs"]] },
  { root: "Vikings", en: "words the Vikings left in English", words: [["egg", null, "an egg"], ["kniv", null, "a knife"], ["himmel", null, "a sky, heaven"], ["sky", null, "a cloud"], ["vindu", null, "a window: the wind’s eye"], ["gate", null, "a street (Harrogate, Kirkgate)"], ["by", null, "a town (Derby, Whitby)"]] },
  { root: "syk", en: "sick", words: [["syk", null, "sick"], ["sykehus", null, "a hospital"], ["sykebil", null, "an ambulance"], ["sykepleier", null, "a nurse"], ["sjøsyk", null, "seasick"]] },
  { root: "mat", en: "food", words: [["mat", null, "food"], ["matpakke", null, "a packed lunch"], ["matbutikk", null, "a food shop"], ["middagsmat", null, "dinner food"], ["lage mat", null, "to cook"]] },
  { root: "tid", en: "time", words: [["tid", null, "time"], ["fritid", null, "free time"], ["alltid", null, "always: all time"], ["tidlig", null, "early"], ["samtidig", null, "at the same time"]] },
  { root: "-lig", en: "English -ly", words: [["vanskelig", null, "difficult"], ["hyggelig", null, "nice"], ["koselig", null, "cosy"], ["daglig", null, "daily"], ["vennlig", null, "friendly"]] },
  { root: "u-", en: "English un-", words: [["uenig", null, "not agreed"], ["uvanlig", null, "unusual"], ["umulig", null, "impossible"], ["ulykke", null, "an accident: un-luck"]] },
  { root: "fjell og fjord", en: "the land", words: [["fjell", null, "a mountain (English fell)"], ["fjord", null, "a fjord"], ["dal", null, "a valley (English dale)"], ["foss", null, "a waterfall"], ["øy", null, "an island"], ["vik", null, "a bay (Viking may come from it)"]] },
  { root: "days", en: "the gods of the week", words: [["tirsdag", null, "Tyr’s day"], ["onsdag", null, "Odin’s day"], ["torsdag", null, "Thor’s day"], ["fredag", null, "Frigg’s day"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
