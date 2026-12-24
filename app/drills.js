// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Norwegian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["God morgen! Hva heter du?", "Good morning! What's your name?"], ["God kveld! Hvordan går det?", "Good evening! How are you?"], ["Tusen takk! Vi ses!", "Thank you very much! See you later!"], ["God natt, ha det!", "Good night, bye!"]),
  S("getting-by", ["Forstår du?", "Do you understand?"], ["Unnskyld, jeg vet ikke.", "Sorry, I don't know."], ["Jeg snakker litt engelsk.", "I speak a little English."], ["Hvordan sier man det på engelsk?", "How do you say that in English?"]),
  S("numbers", ["To og tre.", "Two and three."], ["Ti, elleve, tolv.", "Ten, eleven, twelve."], ["Tjue og tretti.", "Twenty and thirty."], ["Sju, åtte, ni.", "Seven, eight, nine."]),
  S("money", ["Det koster femten kroner.", "It costs fifteen kroner."], ["Det er ikke dyrt.", "It isn't expensive."], ["Kan jeg få kvitteringen?", "Could I have the receipt?"], ["Kan jeg betale her?", "Can I pay here?"]),
  S("want-have-can", ["Jeg vil gjerne ha en te.", "I'd like a tea."], ["Har du et spørsmål?", "Do you have a question?"], ["Jeg trenger ikke hjelp.", "I don't need help."], ["Kan du komme hit?", "Can you come here?"]),
  S("question-words", ["Hvor er vannet?", "Where is the water?"], ["Hvorfor ikke?", "Why not?"], ["Hvem er Kim?", "Who is Kim?"], ["Hvor mye er det?", "How much is it?"]),
  S("cafe", ["To kaffe, takk.", "Two coffees, please."], ["Te uten melk, takk.", "Tea without milk, please."], ["Et glass melk.", "A glass of milk."], ["Er dette bordet ledig?", "Is this table free?"]),
  S("food", ["Er du tørst?", "Are you thirsty?"], ["Brødet smaker godt.", "The bread tastes good."], ["Jeg spiser ikke kjøtt.", "I don't eat meat."], ["Fisk og poteter, takk.", "Fish and potatoes, please."]),
  S("shopping", ["Jakka er for liten.", "The jacket is too small."], ["Butikken er stengt.", "The shop is closed."], ["Jeg ser etter en butikk.", "I'm looking for a shop."], ["Er butikken åpen?", "Is the shop open?"]),
  S("directions", ["Toalettet er til venstre.", "The toilet is on the left."], ["Stasjonen er ikke langt unna.", "The station isn't far away."], ["Hvor er denne gata?", "Where is this street?"], ["Rett frem og så til høyre.", "Straight ahead and then on the right."]),
  S("transport", ["Bussen er forsinket.", "The bus is late."], ["Når går ferga?", "When does the ferry leave?"], ["Jeg tar toget.", "I'm going by train."], ["Hvor er neste stopp?", "Where is the next stop?"]),
  S("airport", ["Passet mitt er borte.", "My passport is missing."], ["Hvor er kofferten min?", "Where is my suitcase?"], ["Er du her på jobb?", "Are you here for work?"], ["Jeg er her i en uke.", "I'm here for a week."]),
  S("hotel", ["Nøkkelen virker ikke.", "The key doesn't work."], ["Rommet er kaldt.", "The room is cold."], ["Har du en reservasjon?", "Do you have a reservation?"], ["Frokosten begynner klokka åtte.", "Breakfast starts at eight."]),
  S("about-you", ["Er du amerikaner?", "Are you American?"], ["Jeg bor i Bergen.", "I live in Bergen."], ["Er du student?", "Are you a student?"], ["Du lærer engelsk.", "You're learning English."]),
  S("family", ["Broren min har to barn.", "My brother has two children."], ["Søsteren min er gift.", "My sister is married."], ["Moren min er lærer.", "My mother is a teacher."], ["Hvem er vennen din?", "Who is your friend?"]),
  S("free-time", ["Liker du musikk?", "Do you like music?"], ["Jeg liker ikke å lage mat.", "I don't like to cook."], ["I helgen leser jeg.", "At the weekend I read."], ["Skal vi gå på kino?", "Shall we go to the cinema?"]),
  S("days", ["I dag er det fredag.", "Today is Friday."], ["I går var det torsdag.", "Yesterday was Thursday."], ["På søndag har jeg tid.", "On Sunday I have time."], ["I morgen er det lørdag.", "Tomorrow is Saturday."]),
  S("telling-time", ["Klokka er åtte.", "It's eight o'clock."], ["Halv ni.", "Half past eight."], ["Om kvelden, klokka sju.", "In the evening at seven o'clock."], ["Du er sent ute.", "You're late."]),
  S("weather", ["I dag er det kaldt.", "Today it's cold."], ["Om vinteren snør det.", "In winter it snows."], ["Om sommeren er det ikke mørkt.", "In summer it isn't dark."], ["Sola skinner ikke.", "The sun isn't shining."]),
  S("tur", ["Hytta er på fjellet.", "The cabin is in the mountains."], ["Hvor er ryggsekken min?", "Where is my backpack?"], ["Vi trenger sjokolade.", "We need chocolate."], ["Turen er for lang.", "The hike is too long."]),
  S("feelings", ["Er du trøtt?", "Are you tired?"], ["Jeg er ikke trist.", "I'm not sad."], ["Jeg er litt nervøs.", "I'm a little nervous."], ["Er alt bra?", "Is everything fine?"]),
  S("health", ["Er du syk?", "Are you sick?"], ["Jeg trenger et sykehus.", "I need a hospital."], ["Sønnen min har feber.", "My son has a fever."], ["Hvor gjør det vondt?", "Where does it hurt?"]),
  S("phone", ["Jeg ringer tilbake i morgen.", "I'll call back tomorrow."], ["Send meg nummeret ditt.", "Send me your number."], ["Kim er ikke her.", "Kim isn't here."], ["Hører du meg?", "Can you hear me?"]),
  S("holidays", ["God jul og godt nytt år!", "Merry Christmas and happy New Year!"], ["En gave til moren min.", "A present for my mother."], ["Når er festen?", "When is the party?"], ["Gratulerer, og ha det gøy!", "Congratulations, and have fun!"]),
  S("faith", ["På søndag er jeg i kirken.", "On Sunday I'm in church."], ["Gud elsker deg.", "God loves you."], ["Jeg leser i Bibelen.", "I read the Bible."], ["Tror du på Gud?", "Do you believe in God?"]),
  S("reactions", ["Ja, nettopp!", "Yes, exactly!"], ["Kanskje i morgen.", "Maybe tomorrow."], ["Virkelig? Så synd!", "Really? What a pity!"], ["Jeg tror ikke det.", "I don't think so."]),
  S("places", ["Museet er i sentrum.", "The museum is in the centre."], ["Jeg går til biblioteket.", "I'm going to the library."], ["Skolen er i nærheten.", "The school is nearby."], ["Jeg er ikke hjemme.", "I'm not at home."]),
  S("problems", ["Telefonen er ødelagt.", "The phone is broken."], ["Jeg rakk ikke bussen.", "I missed the bus."], ["Jeg har mistet nøkkelen min.", "I've lost my key."], ["Det er ikke et problem.", "It's not a problem."]),
  S("opinions", ["Liker du det?", "Do you like it?"], ["Jeg synes det er dyrt.", "I think it's expensive."], ["Hjemmet ditt er vakkert.", "Your home is beautiful."], ["Dette er ikke interessant.", "This isn't interesting."]),
  S("past-1", ["Jeg drakk te.", "I drank tea."], ["Jeg kjøpte en jakke.", "I bought a jacket."], ["Sov du godt?", "Did you sleep well?"], ["Det var kjedelig.", "It was boring."]),
  S("past-2", ["Jeg var hjemme i går.", "I was at home yesterday."], ["I fjor dro jeg til Oslo.", "Last year I went to Oslo."], ["Hvor var Kim?", "Where was Kim?"], ["Jeg hadde ikke penger.", "I didn't have money."]),
  S("future", ["Jeg kommer i morgen.", "I'll come tomorrow."], ["Neste år skal jeg lære norsk.", "Next year I'm going to learn Norwegian."], ["Vi ringer deg snart.", "We'll call you soon."], ["Det skal snø i morgen.", "It's going to snow tomorrow."]),
  S("infinitives", ["Jeg må sove.", "I have to sleep."], ["Kan du snakke norsk?", "Can you speak Norwegian?"], ["Jeg vil spise nå.", "I want to eat now."], ["Du bør bli med.", "You should come along."]),
  S("connectors", ["Kaffe og te.", "Coffee and tea."], ["Jeg er trøtt, men glad.", "I'm tired but happy."], ["Jeg er hjemme fordi det regner.", "I'm at home because it's raining."], ["Hvis det snør, går jeg på ski.", "If it snows, I ski."]),
  S("story", ["Først drakk jeg kaffe.", "First I drank coffee."], ["Plutselig var det mørkt.", "Suddenly it was dark."], ["Til slutt kom jeg hjem.", "In the end I came home."], ["Det var en gang en bjørn.", "Once upon a time there was a bear."]),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
