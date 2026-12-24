// Norwegian sounds and spelling, for the Sounds tab. The alphabet has three extra letters (æ, ø, å), a few
// teams (kj, skj, øy), and a good many silent letters. Each card teaches a sound.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Norwegian voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'new', title: "Sounds 1 · The three extra letters",
        items: [
          S("ae", 'vowel', "æ", "være", "a", "Ae is the a of cat, held a little longer", ex("Hvordan er været?", "What's the weather like?")),
          S("oe", 'vowel', "ø", "brød", "ö", "O with a line: say ay, then round your lips as if for oh. It is close to the u of British fur", ex("Et brød, takk.", "A loaf of bread, please.")),
          S("aa", 'vowel', "å", "år", "aw", "A with a ring is aw, as in law. On its own it is a word: to, as in to go", ex("Godt nytt år!", "Happy New Year!")),
        ],
      },
      {
        key: 'vowels', title: "Sounds 2 · Vowels that surprise",
        items: [
          S("o", 'vowel', "o", "bok", "oo", "O is very often oo, as in moon: bok, a book; god, good; to, two", ex("To kaffe, takk.", "Two coffees, please.")),
          S("u", 'vowel', "u", "hus", "ew", "U is a tight oo, said at the front of the mouth, close to the oo of an Australian moon", ex("Tusen takk!", "Thank you very much!")),
          S("y", 'vowel', "y", "by", "ü", "Y is always a vowel: say ee, and push your lips forward", ex("Hyggelig å møte deg!", "Nice to meet you!")),
          S("i", 'vowel', "i", "fin", "ee", "I is ee, as in see: vi, we; fin, fine", ex("Vi ses!", "See you later!")),
          S("e-weak", 'vowel', "e", "kake", "uh", "At the end of a word e is a weak uh: kake is KAH-kuh. It is always said", ex("Ikke noe problem.", "No problem.")),
          S("double", 'spell', "a · aa", "takk", "short", "One consonant after a vowel makes it long, two make it short: tak, a roof, is long; takk, thank you, is short", ex("Takk for maten!", "Thanks for the food!"), ["akk"]),
        ],
      },
      {
        key: 'teams', title: "Sounds 3 · Vowel teams",
        items: [
          S("ei", 'vowel', "ei", "nei", "ay", "E and i are ay, a little wider than in day. The small words jeg, meg and deg rhyme with it", ex("Hei!", "Hello!")),
          S("oey", 'vowel', "øy", "øy", "öy", "Start with ø and glide to y. Øy is an island", ex("Til høyre.", "On the right.")),
          S("au", 'vowel', "au", "sau", "ow", "A and u start at the a of cat and glide to a tight oo", ex("En sau.", "A sheep.")),
        ],
      },
      {
        key: 'cons', title: "Sounds 4 · Consonant teams",
        items: [
          S("kj", 'cons', "kj, ki, tj", "kjøtt", "hy", "K j is the h of huge, a soft hiss at the front of the mouth. K before i and y sounds the same: kino, kylling", ex("Jeg liker kylling.", "I like chicken."), ["kj", "ki", "ky", "tj"]),
          S("sj", 'cons', "skj, sj, ski", "ski", "sh", "S k j and s j are sh, and so is s k before i and y: ski is shee", ex("Jeg liker å gå på ski.", "I like to ski."), ["skj", "sj", "ski", "sky"]),
          S("rs", 'cons', "rs", "norsk", "sh", "In Oslo r and s melt into sh: norsk is noshk", ex("Kan vi snakke norsk?", "Can we speak Norwegian?")),
          S("j", 'cons', "j, gj, hj", "ja", "y", "J is y, as in yes. In gj and hj the first letter is silent: hjem is yem", ex("Jeg vil hjem.", "I want to go home."), ["gj", "hj", "j"]),
          S("r", 'cons', "r", "rød", "r", "R is a quick tap of the tongue in the east. In Bergen it is made in the throat: both are fine", ex("Rett frem.", "Straight ahead.")),
        ],
      },
      {
        key: 'silent', title: "Sounds 5 · Letters you don’t say",
        items: [
          S("hv", 'spell', "hv", "hva", "v", "The h in front of v is silent, in all the question words", ex("Hva er det?", "What's that?")),
          S("d", 'spell', "-d", "god", "(d)", "D is often silent at the end of a word, and after n, l and r: god, land, kveld", ex("God kveld!", "Good evening!"), ["d"]),
          S("g", 'spell', "-ig", "billig", "ee", "In the ending ig the g is silent", ex("Det er billig.", "It's cheap."), ["ig"]),
          S("t", 'spell', "det, -et", "huset", "(t)", "The t is silent in det, it, and in the ending et, the", ex("Det er huset.", "It's the house."), ["et"]),
          S("melody", 'spell', "♪", "hyggelig", "♪", "Norwegian sings. In Oslo a word often starts low and rises at the end, so a plain sentence can sound like a question. Copy the tune, not only the sounds", ex("Så hyggelig!", "How nice!"), ["hyggelig"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
