# Checking the Norwegian: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches bokmål
   as spoken around Oslo, with *du* for everyone. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*takk for maten* → *tahk for MAH-tuhn*). It is a
   hand-made list, `GUIDE` in [app/lang.js](../app/lang.js), so any word in it can be wrong: silent letters,
   long or short vowels, and above all the *o* (oo or aw). Correct it there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **Word building and the sound sets** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `hi` | *Heisann!* as the light, friendly hi |
| `id-like` | *Jeg vil gjerne ha en kaffe*: or *Jeg vil ha*, or *Kan jeg få*? |
| `together` | *Sammen eller hver for seg?* when paying |
| `return` | *Tur-retur* on its own at a ticket window |
| `forward` | *Jeg gleder meg*: is the explanation fair? |
| `wrong` | *Det stemmer ikke* for "that's not true" |
| `until-then`, `talk-later` | *Vi ses da*, *Vi snakkes senere* |
| `wife`, `mother` | The course says *kona mi*, *boka*, *hytta*, *klokka*, *jenta* but *moren min*, *søsteren min*: a natural mix? |
| `never-mind` | *Glem det*: friendly enough? |
| the guide | The *o* in *sove*, *love*, *bolle*, *norsk*; the silent *g*, *d* and *t* |
| `javi` (song) | The first lines of the anthem, letter for letter? |
| `salme` (song) | *Herren er min hyrde, meg fattes intet*: the old Bible's words? |
