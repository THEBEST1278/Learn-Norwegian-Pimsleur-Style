// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Norwegian), en (meaning), gloss: [English, Norwegian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'jakob',
    title: "Fader Jakob",
    titleEn: "Father Jacob",
    artist: "Traditional · a children’s round",
    source: yt("Fader Jakob barnesang"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start. Ei is an old word for not.",
    sections: [
      { name: 'Song', lines: [
        { th: "Fader Jakob, Fader Jakob", en: "Father Jacob, Father Jacob", gloss: [["Father", "Fader"], ["Jacob", "Jakob"]] },
        { th: "sover du? sover du?", en: "are you sleeping? are you sleeping?", gloss: [["you", "du"], ["sleeping", "sover"]] },
        { th: "hører du ei klokken? hører du ei klokken?", en: "don’t you hear the bell? don’t you hear the bell?", gloss: [["don’t", "ei"], ["you", "du"], ["hear", "hører"], ["the bell", "klokken"]] },
        { th: "ding, dang, dong", en: "ding, dang, dong", gloss: [["ding", "ding"], ["dang", "dang"], ["dong", "dong"]] },
      ] },
    ],
    words: [
      { id: 'song-sleeping', en: "are you sleeping?", th: "Sover du?" },
      { id: 'song-bell', en: "the bell; the clock", th: "Klokken." },
    ],
  },
  {
    id: 'enebær',
    title: "Så går vi rundt om en enebærbusk",
    titleEn: "Here We Go Round the Juniper Bush",
    artist: "Traditional · a singing game",
    source: yt("Så går vi rundt om en enebærbusk"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The same game as Here we go round the mulberry bush. In Norway the bush is a juniper, and children sing it round the Christmas tree too.",
    sections: [
      { name: 'Song', lines: [
        { th: "så går vi rundt om en enebærbusk", en: "here we go round a juniper bush", gloss: [["here", "så"], ["we", "vi"], ["go", "går"], ["round", "rundt"], ["a", "en"], ["juniper bush", "enebærbusk"]] },
        { th: "enebærbusk, enebærbusk", en: "juniper bush, juniper bush", gloss: [["juniper bush", "enebærbusk"]] },
        { th: "så går vi rundt om en enebærbusk", en: "here we go round a juniper bush", gloss: [["here", "så"], ["we", "vi"], ["go", "går"], ["round", "rundt"], ["a", "en"], ["juniper bush", "enebærbusk"]] },
        { th: "tidlig mandag morgen", en: "early Monday morning", gloss: [["early", "tidlig"], ["Monday", "mandag"], ["morning", "morgen"]] },
        { th: "så gjør vi så når vi vasker vårt tøy", en: "this is what we do when we wash our clothes", gloss: [["we", "vi"], ["do", "gjør"], ["when", "når"], ["wash", "vasker"], ["our", "vårt"], ["clothes", "tøy"]] },
        { th: "tidlig mandag morgen", en: "early Monday morning", gloss: [["early", "tidlig"], ["Monday", "mandag"], ["morning", "morgen"]] },
      ] },
    ],
    words: [
      { id: 'song-wash', en: "we wash our clothes", th: "Vi vasker tøy." },
      { id: 'song-early', en: "early Monday morning", th: "Tidlig mandag morgen." },
      { id: 'song-bush', en: "a bush", th: "En busk." },
    ],
  },
  {
    id: 'gladejul',
    title: "Glade jul",
    titleEn: "Happy Christmas (Silent Night)",
    artist: "F. X. Gruber · words by B. S. Ingemann, 1850",
    source: yt("Glade jul julesang"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The tune of Silent Night, with words of its own: happy Christmas, holy Christmas, angels glide down in hiding.",
    sections: [
      { name: 'Song', lines: [
        { th: "glade jul, hellige jul", en: "happy Christmas, holy Christmas", gloss: [["happy", "glade"], ["holy", "hellige"], ["Christmas", "jul"]] },
        { th: "engler daler ned i skjul", en: "angels glide down in hiding", gloss: [["angels", "engler"], ["glide", "daler"], ["down", "ned"], ["in", "i"], ["hiding", "skjul"]] },
      ] },
    ],
    words: [
      { id: 'song-angel', en: "an angel", th: "En engel." },
      { id: 'song-holy', en: "holy", th: "Hellig." },
    ],
  },
  {
    id: 'javi',
    title: "Ja, vi elsker dette landet",
    titleEn: "Yes, We Love This Country",
    artist: "Bjørnstjerne Bjørnson · Rikard Nordraak, 1864",
    source: yt("Ja, vi elsker dette landet nasjonalsangen"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem, sung with full voice on the seventeenth of May. It loves a rough country, rising out of the sea.",
    sections: [
      { name: 'Song', lines: [
        { th: "ja, vi elsker dette landet", en: "yes, we love this country", gloss: [["yes", "ja"], ["we", "vi"], ["love", "elsker"], ["this", "dette"], ["country", "landet"]] },
        { th: "som det stiger frem", en: "as it rises forth", gloss: [["as", "som"], ["it", "det"], ["rises", "stiger"], ["forth", "frem"]] },
        { th: "furet, værbitt over vannet", en: "furrowed, weather-beaten, over the water", gloss: [["furrowed", "furet"], ["weather-beaten", "værbitt"], ["over", "over"], ["the water", "vannet"]] },
        { th: "med de tusen hjem", en: "with its thousand homes", gloss: [["with", "med"], ["its", "de"], ["thousand", "tusen"], ["homes", "hjem"]] },
      ] },
    ],
    words: [
      { id: 'song-country', en: "the country, the land", th: "Landet." },
      { id: 'song-we-love', en: "we love this country", th: "Vi elsker dette landet." },
    ],
  },
  {
    id: 'salme',
    title: "Herren er min hyrde",
    titleEn: "The Lord Is My Shepherd",
    artist: "Psalm 23 · after the old Norwegian Bible",
    source: yt("Herren er min hyrde salme 23"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Psalm 23:1, in the solemn old words of the Norwegian Bible.",
    sections: [
      { name: 'Song', lines: [
        { th: "Herren er min hyrde", en: "the Lord is my shepherd", gloss: [["the Lord", "Herren"], ["is", "er"], ["my", "min"], ["shepherd", "hyrde"]] },
        { th: "meg fattes intet", en: "I lack nothing", gloss: [["I", "meg"], ["lack", "fattes"], ["nothing", "intet"]] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: "the Lord", th: "Herren." },
      { id: 'song-shepherd', en: "a shepherd", th: "En hyrde." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
