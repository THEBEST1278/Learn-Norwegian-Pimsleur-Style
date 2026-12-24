# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Norwegian:** bokmål as people speak it around Oslo: *jeg*, *ikke*, *hva*. *Du* for everyone. Use
  the *-a* ending where nearly everyone says it (*jenta*, *hytta*, *klokka*).
- **Spelling:** standard spelling. Write numbers as words.
- **The learner's name:** the only part that changes with the voice, `{Lars|Ingrid}`.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` has it. Add every new word to `GUIDE` there, as it is
  said in the Oslo area.
- **Notes:** a note can have Norwegian in it, in [square brackets]; the Norwegian voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
