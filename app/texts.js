// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Norwegian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["åpent", null, "Open"],
    ["stengt i dag", null, "Closed today"],
    ["utgang", null, "Exit"],
    ["toalett", null, "Toilet"],
    ["apotek", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ingrid introduces herself", kind: "An introduction", lines: [
    ["hei! jeg heter Ingrid.", null, "Hello! My name is Ingrid."],
    ["jeg bor i Oslo.", null, "I live in Oslo."],
    ["jeg er tretti år gammel, og jeg er lærer.", null, "I'm thirty, and I'm a teacher."],
    ["jeg er gift, og jeg har to barn.", null, "I'm married and I have two children."],
    ["jeg liker musikk.", null, "I like music."],
  ], questions: [
    ["How old is Ingrid?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["hei! unnskyld, jeg er sent ute.", null, "Hi! Sorry, I'm late."],
    ["det regner mye.", null, "It's raining a lot."],
    ["jeg er på bussen.", null, "I'm on the bus."],
    ["jeg er på kafeen om ti minutter.", null, "I'll be at the café in ten minutes."],
    ["jeg er veldig sulten! vi ses!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["gå på torget, er du snill.", null, "Please go to the market."],
    ["vi trenger brød, melk og egg.", null, "We need bread, milk and eggs."],
    ["og et kilo tomater.", null, "And a kilo of tomatoes."],
    ["ikke kjøp fisk: det er for dyrt.", null, "Don't buy fish: it's too expensive."],
    ["takk! vi ses i kveld.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Bergen", kind: "A message", lines: [
    ["hei! jeg er i Bergen nå.", null, "Hi! I'm in Bergen now."],
    ["jeg er her for første gang, og det er veldig vakkert.", null, "This is my first time here, and it's very beautiful."],
    ["i går dro jeg til museet.", null, "Yesterday I went to the museum."],
    ["maten er veldig god, og den er billig.", null, "The food is very good, and it's cheap."],
    ["det skal regne i morgen, så jeg blir på hotellet.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["jeg savner deg!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hei, vennen! hvordan har du det i dag?", null, "Hello, my dear! How are you today?"],
    ["moren din sier at du har feber.", null, "Your mum says you have a fever."],
    ["drikk te og sov mye.", null, "Drink tea and sleep a lot."],
    ["ikke gå på jobb i morgen.", null, "Don't go to work tomorrow."],
    ["jeg ber for deg.", null, "I'm praying for you."],
    ["god bedring! Gud velsigne deg!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["en dag dro Anna til torget.", null, "One day Anna went to the market."],
    ["plutselig sa hun: \"hvor er lommeboka mi?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["hun var veldig bekymret.", null, "She was very worried."],
    ["en mann sa: \"er dette lommeboka di?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ja! takk!\" sa Anna.", null, "“Yes! Thank you!” said Anna."],
    ["til slutt var hun glad. \"Gud skje lov!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Anna go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
