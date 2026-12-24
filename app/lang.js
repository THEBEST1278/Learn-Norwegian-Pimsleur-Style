// The language this app teaches: Norwegian (bokmål, said the way people talk in and around Oslo).
// Everything the engine (app.js) needs to know about it is here.
//
// Norwegian spelling hides a good deal (silent d, g, h and t, two sounds for o), so the pronunciation guide
// is a list: GUIDE below has every word of the course, and rules only step in for a word that is missing.
//   å is aw, ø is ö (say ay with rounded lips), y is ü (say ee with rounded lips), u is ew, o is oo or o,
//   æ is a (as in cat), ei is ay, øy is öy; kj, ki and tj are hy (the h of huge), skj, sj and ski are sh,
//   j and gj are y, a weak e is uh. The stressed syllable is in capitals: takk for maten tahk for MAH-tuhn.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  const GUIDE = {
    a: 'ah', aldri: 'AHL-dree', alene: 'ah-LAY-nuh', allerede: 'ah-luh-RAY-duh', allergisk: 'ah-LAR-gisk',
    alltid: 'AHL-tee', alt: 'ahlt', "altså": 'AHL-saw', amen: 'AH-men', amerika: 'ah-MAY-ree-kah',
    amerikaner: 'ah-may-ree-KAH-nuhr', annen: 'AHN-nuhn', apoteket: 'ah-poo-TAY-kuh', appetitt: 'ah-puh-TIT',
    at: 'aht', avgang: 'AHV-gahng', bagasjen: 'bah-GAH-shuhn', ball: 'bahl', banken: 'BAHNG-kuhn', bare: 'BAH-ruh',
    barn: 'bahrn', barna: 'BAHR-nah', barnehage: 'BAHR-nuh-hah-guh', batteriet: 'bah-tuh-REE-uh', be: 'bay',
    bedre: 'BAY-druh', bedring: 'BAY-dring', begynner: 'buh-YIN-uhr', bein: 'bayn', beklager: 'buh-KLAH-guhr',
    bekomme: 'buh-KOM-uh', bekymre: 'buh-HYÜM-ruh', ber: 'bayr', bergen: 'BAR-guhn', beste: 'BES-tuh',
    bestemoren: 'BES-tuh-moo-ruhn', bestille: 'buh-STIL-uh', "besøke": 'buh-SÖ-kuh', betale: 'buh-TAH-luh',
    betyr: 'buh-TÜR', bi: 'bee', bibelen: 'BEE-buh-luhn', biblioteket: 'bib-lee-oo-TAY-kuh', bil: 'beel',
    bilen: 'BEE-luhn', bilene: 'BEE-luh-nuh', biler: 'BEE-luhr', billett: 'bil-LET', billig: 'BIL-lee',
    "bjørn": 'byörn', ble: 'blay', bli: 'blee', blikk: 'blik', "blåser": 'BLAW-suhr', bo: 'boo', bodde: 'BOOD-duh',
    bok: 'book', boka: 'BOO-kah', bolle: 'BOL-luh', bor: 'boor', bordet: 'BOO-ruh', bort: 'boort', borte: 'BOORT-uh',
    bra: 'brah', broren: 'BROO-ruhn', brun: 'brewn', brunost: 'BREWN-oost', "brød": 'brö', "brødet": 'BRÖ-uh',
    buk: 'bewk', bur: 'bewr', busk: 'bewsk', buss: 'bews', bussen: 'BEWS-suhn', butikk: 'bew-TIK',
    butikken: 'bew-TIK-uhn', by: 'bü', byen: 'BÜ-uhn', bytte: 'BÜT-tuh', "bår": 'bawr', "bær": 'bar', "bør": 'bör',
    da: 'dah', dag: 'dahg', dagen: 'DAH-guhn', dager: 'DAH-guhr', daglig: 'DAHG-lee', dal: 'dahl', daler: 'DAH-luhr',
    dang: 'dahng', datter: 'DAHT-uhr', datteren: 'DAHT-uh-ruhn', de: 'dee', deg: 'day', den: 'den', denne: 'DEN-nuh',
    der: 'dar', dere: 'DAY-ruh', det: 'day', dette: 'DET-tuh', din: 'deen', dine: 'DEE-nuh', ding: 'ding',
    ditt: 'dit', dong: 'dong', drakk: 'drahk', drikker: 'DRIK-uhr', dro: 'droo', du: 'dew', dusjen: 'DEWSH-uhn',
    dyr: 'dür', dyrt: 'dürt', "dårlig": 'DAWR-lee', "dårlige": 'DAWR-lee-uh', "dør": 'dör', egg: 'eg', ei: 'ay',
    eik: 'ayk', elg: 'elg', eller: 'EL-luhr', elleve: 'EL-vuh', elsker: 'EL-skuhr', en: 'ayn',
    "enebærbusk": 'AY-nuh-bar-bewsk', engel: 'ENG-uhl', engelsk: 'ENG-uhlsk', engler: 'ENG-luhr', enig: 'AY-nee',
    "ennå": 'EN-naw', er: 'ar', est: 'est', et: 'et', etasje: 'eh-TAH-shuh', etter: 'ET-tuhr',
    ettermiddagen: 'ET-tuhr-mi-dah-guhn', "etterpå": 'ET-tuhr-paw', eventyret: 'AY-vuhn-tü-ruh', fader: 'FAH-duhr',
    familien: 'fah-MEE-lee-uhn', faren: 'FAH-ruhn', fattes: 'FAHT-tuhs', feber: 'FAY-buhr', feil: 'fayl', fem: 'fem',
    femten: 'FEM-tuhn', ferga: 'FAR-gah', ferie: 'FAY-ree-uh', festen: 'FES-tuhn', film: 'film', fin: 'feen',
    fine: 'FEE-nuh', finnes: 'FIN-nuhs', fint: 'feent', fire: 'FEE-ruh', fisk: 'fisk', fjell: 'fyel',
    fjellet: 'FYEL-uh', fjor: 'fyoor', fjord: 'fyoor', fjorden: 'FYOO-ruhn', "fjøs": 'fyös', fly: 'flü',
    flyplass: 'FLÜ-plahs', flyplassen: 'FLÜ-plahs-uhn', "fløy": 'flöy', for: 'for', fordi: 'for-DEE',
    foreldrene: 'for-EL-druh-nuh', forrige: 'FOR-ree-uh', forsiktig: 'for-SHIK-tee', forsinket: 'for-SHING-kuht',
    "forstår": 'for-SHTAWR', fortsatt: 'FORT-saht', foss: 'fos', fot: 'foot', fotball: 'FOOT-bahl', fots: 'foots',
    fra: 'frah', fre: 'fray', fredag: 'FRAY-dahg', frem: 'frem', fri: 'free', fritid: 'FREE-teed',
    fritiden: 'FREE-tee-duhn', fro: 'froo', frokosten: 'FROO-kost-uhn', furet: 'FEW-ruht', "få": 'faw', "får": 'fawr',
    "før": 'för', "først": 'försht', galt: 'gahlt', gammel: 'GAHM-uhl', gang: 'gahng', gata: 'GAH-tah', gate: 'GAYT',
    gave: 'GAH-vuh', gift: 'yift', gikk: 'yik', gjerne: 'YAR-nuh', gjorde: 'YOO-ruh', "gjør": 'yör',
    "gjøre": 'YÖ-ruh', glad: 'glah', glade: 'GLAH-duh', glass: 'glahs', glatt: 'glaht', gleder: 'GLAY-duhr',
    glem: 'glem', glemmer: 'GLEM-uhr', god: 'goo', gode: 'GOO-uh', godt: 'got', gratis: 'GRAH-tis',
    gratulerer: 'grah-tew-LAY-ruhr', greit: 'grayt', "grønn": 'grön', "grønnsaker": 'GRÖN-sah-kuhr', gud: 'gewd',
    guds: 'gewds', gudstjenesten: 'GEWDS-tyay-nuh-stuhn', "gå": 'gaw', "går": 'gawr', "gått": 'got', "gøy": 'göy',
    ha: 'hah', hadde: 'HAHD-uh', halv: 'hahl', har: 'hahr', hat: 'haaht', hatt: 'haht', havna: 'HAHV-nah', hei: 'hay',
    heisann: 'HAY-sahn', helgen: 'HEL-guhn', hellig: 'HEL-lee', hellige: 'HEL-lee-uh', her: 'har', herren: 'HAR-ruhn',
    heter: 'HAY-tuhr', himmel: 'HIM-muhl', historien: 'his-TOO-ree-uhn', hit: 'heet', hjelp: 'yelp',
    hjelpe: 'YEL-puh', hjelper: 'YEL-puhr', hjem: 'yem', hjemme: 'YEM-muh', hjemmet: 'YEM-muh', "hjørnet": 'YÖR-nuh',
    hodet: 'HOO-duh', hundre: 'HEWN-druh', hus: 'hews', husdyr: 'HEWS-dür', huset: 'HEW-suh', hva: 'vah',
    hval: 'vahl', hvem: 'vem', hver: 'var', hvete: 'VAY-tuh', hvile: 'VEE-luh', hvilken: 'VIL-kuhn',
    hvilket: 'VIL-kuht', hvis: 'vis', hvit: 'veet', hvor: 'voor', hvordan: 'VOOR-dahn', hvorfor: 'VOOR-for',
    hygge: 'HÜG-guh', hyggelig: 'HÜG-uh-lee', hyrde: 'HÜR-duh', hytta: 'HÜT-tah', hytte: 'HÜT-tuh',
    hyttene: 'HÜT-tuh-nuh', hytter: 'HÜT-tuhr', "hånd": 'hawn', "håndkle": 'HAWN-kluh', "håper": 'HAW-puhr',
    "hører": 'HÖ-ruhr', "høyre": 'HÖY-ruh', i: 'ee', "idé": 'ee-DAY', igjen: 'ee-YEN', ikke: 'IK-kuh',
    ingen: 'ING-uhn', ingrid: 'ING-gree', inkludert: 'in-klew-DAYRT', inn: 'in', interessant: 'in-tuh-ruh-SAHNG',
    intet: 'IN-tuht', ja: 'yah', jakka: 'YAHK-kah', jakke: 'YAHK-kuh', jakob: 'YAH-kop', jeg: 'yay', jenta: 'YEN-tah',
    jente: 'YEN-tuh', jesus: 'YAY-sews', jo: 'yoo', jobb: 'yob', jobbe: 'YOB-buh', jobber: 'YOB-buhr',
    jobbet: 'YOB-buht', jul: 'yewl', kafeen: 'kah-FAY-uhn', kaffe: 'KAHF-fuh', kaffen: 'KAHF-fuhn', kake: 'KAH-kuh',
    kaldt: 'kahlt', kalk: 'kahlk', kan: 'kahn', kanel: 'kah-NAYL', kanelbolle: 'kah-NAYL-bol-luh',
    kanskje: 'KAHN-shuh', kart: 'kahrt', kim: 'kim', kinn: 'hyin', kino: 'HYEE-noo', kirke: 'HYIR-kuh',
    kirken: 'HYIR-kuhn', kiste: 'HYIS-tuh', kjedelig: 'HYAY-duh-lee', kjeder: 'HYAY-duhr', "kjær": 'hyar',
    "kjære": 'HYA-ruh', "kjæresten": 'HYA-ruh-stuhn', "kjøpte": 'HYÖP-tuh', "kjører": 'HYÖ-ruhr', "kjøtt": 'hyöt',
    kle: 'klay', klokka: 'KLOK-kah', klokken: 'KLOK-kuhn', "klær": 'klar', kniv: 'kneev', kofferten: 'KOF-fuhr-tuhn',
    kom: 'kom', komme: 'KOM-muh', kommen: 'KOM-muhn', kommer: 'KOM-muhr', kona: 'KOO-nah', kontant: 'koon-TAHNT',
    kort: 'kort', kose: 'KOO-suh', koselig: 'KOO-suh-lee', kost: 'kost', koster: 'KOS-tuhr', kroner: 'KROO-nuhr',
    kvart: 'kvahrt', kveld: 'kvel', kvelden: 'KVEL-luhn', kvittering: 'kvit-TAY-ring',
    kvitteringen: 'kvit-TAY-ring-uhn', kylling: 'HYÜL-ling', lage: 'LAH-guh', laks: 'lahks', lander: 'LAHN-nuhr',
    landet: 'LAHN-nuh', lang: 'lahng', langt: 'lahngt', lars: 'lahsh', ledig: 'LAY-dee', lege: 'LAY-guh',
    lenge: 'LENG-uh', lese: 'LAY-suh', leser: 'LAY-suhr', lig: 'lee', liker: 'LEE-kuhr', liten: 'LEE-tuhn',
    litt: 'lit', lo: 'loo', lomme: 'LOOM-muh', lommeboka: 'LOOM-uh-boo-kah', lov: 'lawv', lus: 'lews',
    lykke: 'LÜK-kuh', lys: 'lüs', "lære": 'LA-ruh', "lærer": 'LA-ruhr', "lærte": 'LAR-tuh', "lør": 'lör',
    "lørdag": 'LÖR-dahg', magen: 'MAH-guhn', mai: 'my', man: 'mahn', mandag: 'MAHN-dahg', mange: 'MAHNG-uh',
    mannen: 'MAHN-nuhn', mat: 'maht', matbutikk: 'MAHT-bew-tik', maten: 'MAH-tuhn', matpakke: 'MAHT-pahk-kuh',
    med: 'may', meg: 'may', melding: 'MEL-ling', melk: 'melk', men: 'men', menyen: 'meh-NÜ-uhn', mer: 'mayr',
    mett: 'met', mi: 'mee', middag: 'MID-dahg', middagsmat: 'MID-dahgs-maht', min: 'meen', mine: 'MEE-nuh',
    minusgrader: 'MEE-news-grah-duhr', minutter: 'mi-NEWT-tuhr', mistet: 'MIS-tuht', mitt: 'mit', mor: 'moor',
    moren: 'MOO-ruhn', morgen: 'MAW-uhrn', morgenen: 'MAW-uhr-nuhn', mot: 'moot', museet: 'mew-SAY-uh',
    musikk: 'mew-SIK', mye: 'MÜ-uh', "må": 'maw', "mørkt": 'mörkt', "møte": 'MÖ-tuh', natt: 'naht',
    navnet: 'NAHV-nuh', ned: 'nay', nei: 'nay', "nervøs": 'nar-VÖS', neste: 'NES-tuh', netter: 'NET-tuhr',
    nettopp: 'NET-top', ni: 'nee', noe: 'NOO-uh', nord: 'noor', nordlyset: 'NOOR-lü-suh', norge: 'NOR-guh',
    norsk: 'noshk', null: 'newl', nummeret: 'NOOM-uh-ruh', ny: 'nü', nytt: 'nüt', "nå": 'naw', "når": 'nawr',
    "nærheten": 'NAR-hay-tuhn', "nøkkelen": 'NÖK-kuh-luhn', "nøtter": 'NÖT-tuhr', og: 'aw', "også": 'AW-saw',
    om: 'om', ons: 'oons', onsdag: 'OONS-dahg', or: 'oor', oslo: 'OOSH-loo', ost: 'oost', over: 'AW-vuhr',
    pakke: 'PAHK-kuh', parken: 'PAHR-kuhn', passet: 'PAHS-suh', pen: 'payn', penger: 'PENG-uhr', penn: 'pen',
    plass: 'plahs', plutselig: 'PLEWT-suh-lee', politiet: 'poo-lee-TEE-uh', pose: 'POO-suh', poteter: 'poo-TAY-tuhr',
    problem: 'proo-BLAYM', prosit: 'PROO-sit', "prøve": 'PRÖ-vuh', "prøver": 'PRÖ-vuhr', "på": 'paw',
    "påske": 'PAWS-kuh', r: 'r', rakk: 'rahk', regne: 'RAY-nuh', regner: 'RAY-nuhr', regningen: 'RAY-ning-uhn',
    reservasjon: 'reh-sar-vah-SHOON', restaurant: 'res-tew-RAHNG', rett: 'ret', ring: 'ring', ringer: 'RING-uhr',
    rolle: 'ROL-luh', rom: 'room', rommet: 'ROOM-muh', rundt: 'rewnt', rygg: 'rüg', ryggsekk: 'RÜG-sek',
    ryggsekken: 'RÜG-sek-kuhn', "rådhus": 'RAWD-hews', "rød": 'rö', "røyke": 'RÖY-kuh', saker: 'SAH-kuhr',
    saktere: 'SAHK-tuh-ruh', sammen: 'SAHM-muhn', samtidig: 'SAHM-tee-dee', sang: 'sahng', sant: 'sahnt', sau: 'sow',
    savner: 'SAHV-nuhr', seg: 'say', sekk: 'sek', seks: 'seks', "selvfølgelig": 'sel-FÖL-guh-lee', send: 'sen',
    sender: 'SEN-nuhr', senere: 'SAY-nuh-ruh', sent: 'saynt', sentrum: 'SEN-trewm', ser: 'sayr', ses: 'says',
    si: 'see', siden: 'SEE-duhn', sier: 'SEE-uhr', sist: 'sist', sitte: 'SIT-tuh', sjekke: 'SHEK-kuh',
    sjokolade: 'shoo-koo-LAH-duh', sju: 'shew', "sjøsyk": 'SHÖ-sük', skal: 'skahl', skam: 'skahm', ski: 'shee',
    skinn: 'shin', skinne: 'SHIN-nuh', skinner: 'SHIN-nuhr', skip: 'sheep', skje: 'shay', skjorte: 'SHOOR-tuh',
    skjul: 'shewl', "skjære": 'SHA-ruh', sko: 'skoo', skogen: 'SKOO-guhn', skolen: 'SKOO-luhn', sky: 'shü',
    "skål": 'skawl', slutt: 'slewt', smaker: 'SMAH-kuhr', snakke: 'SNAHK-kuh', snakker: 'SNAHK-kuhr',
    snakkes: 'SNAHK-kuhs', snapp: 'snahp', snart: 'snahrt', snipp: 'snip', snute: 'SNEW-tuh', "snø": 'snö',
    "snør": 'snör', sola: 'SOO-lah', som: 'som', sommeren: 'SOM-uh-ruhn', sov: 'sawv', sove: 'SAW-vuh',
    sover: 'SAW-vuhr', spiller: 'SPIL-luhr', spise: 'SPEE-suh', spiser: 'SPEE-suhr', spist: 'speest',
    spiste: 'SPEES-tuh', spor: 'spoor', "spørsmål": 'SPÖSH-mawl', stasjon: 'stah-SHOON', stasjonen: 'stah-SHOO-nuhn',
    stein: 'stayn', stemmer: 'STEM-muhr', stengt: 'stengt', stiger: 'STEE-guhr', "stjålet": 'STYAW-luht',
    stopp: 'stop', stor: 'stoor', store: 'STOO-ruh', stort: 'stoort', stresset: 'STRES-suht', student: 'stew-DENT',
    "størrelse": 'STÖR-ruhl-suh', sukker: 'SOOK-kuhr', sulten: 'SEWL-tuhn', "svømme": 'SVÖM-muh', sy: 'sü',
    syk: 'sük', syke: 'SÜ-kuh', sykebil: 'SÜ-kuh-beel', sykehus: 'SÜ-kuh-hews', sykehuset: 'SÜ-kuh-hew-suh',
    sykepleier: 'SÜ-kuh-play-uhr', syl: 'sül', sylt: 'sült', synd: 'sün', synes: 'SÜ-nuhs', syttende: 'SÜT-tuhn-uh',
    syv: 'süv', "så": 'saw', "søndag": 'SÖN-dahg', "sønnen": 'SÖN-nuhn', "søsteren": 'SÖS-tuh-ruhn', ta: 'tah',
    tak: 'taahk', takk: 'tahk', tang: 'tahng', tar: 'tahr', taxi: 'TAHK-see', te: 'tay', telefonen: 'teh-luh-FOO-nuhn',
    tenke: 'TENG-kuh', ti: 'tee', tid: 'teed', tidlig: 'TEE-lee', til: 'til', tilbake: 'til-BAH-kuh',
    timer: 'TEE-muhr', ting: 'ting', tirsdag: 'TEESH-dahg', tjeneste: 'TYAY-nuh-stuh', tjue: 'HYEW-uh',
    tjueen: 'hyew-uh-AYN', to: 'too', toalettet: 'too-ah-LET-tuh', tog: 'tawg', toget: 'TAW-guh',
    togstasjonen: 'TAWG-stah-shoo-nuhn', tolv: 'tol', tomt: 'toomt', toppen: 'TOP-puhn', torget: 'TOR-guh',
    tors: 'tosh', torsdag: 'TAWSH-dahg', tre: 'tray', trenger: 'TRENG-uhr', tretti: 'TRET-tee', trikken: 'TRIK-kuhn',
    trist: 'trist', "tromsø": 'TROOM-sö', trondheim: 'TRON-haym', tror: 'troor', "trøtt": 'tröt', tur: 'tewr',
    "tur-retur": 'tewr-reh-TEWR', turen: 'TEW-ruhn', tusen: 'TEW-suhn', tynn: 'tün', "tørst": 'tösht', "tøy": 'töy',
    uenig: 'EW-ay-nee', uke: 'EW-kuh', uker: 'EW-kuhr', ulykke: 'EW-lük-kuh', umulig: 'ew-MEW-lee', unna: 'EWN-nah',
    unnskyld: 'EWN-shül', ut: 'ewt', ute: 'EW-tuh', uten: 'EW-tuhn', utsikt: 'EWT-sikt', uvanlig: 'EW-vahn-lee',
    vakker: 'VAHK-kuhr', vakkert: 'VAHK-kuhrt', vann: 'vahn', vannet: 'VAHN-nuh', vanskelig: 'VAHN-skuh-lee',
    var: 'vahr', varm: 'vahrm', varmt: 'vahrmt', vasker: 'VAHS-kuhr', ved: 'vay',
    vegetarianer: 'veh-guh-tah-ree-AH-nuhr', vel: 'vel', veldig: 'VEL-dee', velkommen: 'VEL-kom-muhn',
    velsigne: 'vel-SING-nuh', vennen: 'VEN-nuhn', vennlig: 'VEN-lee', venstre: 'VEN-struh', vet: 'vayt', vi: 'vee',
    vik: 'veek', vil: 'vil', vill: 'vil', vin: 'veen', vind: 'vin', vindu: 'VIN-dew', vinter: 'VIN-tuhr',
    vinteren: 'VIN-tuh-ruhn', virkelig: 'VIR-kuh-lee', virker: 'VIR-kuhr', visste: 'VIS-tuh', vondt: 'voont',
    "vårt": 'vawrt', "vær": 'var', "værbitt": 'VAR-bit', "være": 'VA-ruh', "været": 'VA-ruh', "vært": 'vart',
    wifi: 'WAI-fai', "wifi-passordet": 'WAI-fai-pahs-oo-ruh', yndlings: 'ÜN-lings',
    yndlingsmaten: 'ÜN-lings-mah-tuhn', "å": 'aw', "åpen": 'AW-puhn', "åpent": 'AW-puhnt', "åpner": 'AWP-nuhr',
    "år": 'awr', "åtte": 'OT-tuh', "ødelagt": 'Ö-duh-lahkt', "øl": 'öl', "øy": 'öy', "øye": 'ÖY-uh',
    "øyeblikk": 'ÖY-uh-blik',
  };
  const V = { a: 'ah', e: 'e', i: 'i', o: 'o', u: 'ew', y: 'ü', 'æ': 'a', 'ø': 'ö', 'å': 'aw', 'é': 'ay' };
  function guess(w) {
    let s = w.replace(/^hv/, 'v').replace(/^(hj|gj)/, 'j').replace(/skj|sj|sk(?=[iy])/g, '§').replace(/kj|tj|^k(?=[iy])/g, '¤').replace(/ig$/, 'i');
    const syl = s.match(/[^aeiouyæøåé]*(?:øy|ei|au|[aeiouyæøåé])(?:[^aeiouyæøåé]+$|[^aeiouyæøåé](?=[^aeiouyæøåé]))?/g) || [s];
    return syl.map((x, i) => {
      const t = x.replace(/øy/g, 'öY').replace(/ei/g, 'AY').replace(/[aeiouyæøåé]/g, c => (c === 'e' && i > 0 ? 'UH' : V[c].toUpperCase())).replace(/j/g, 'y').replace(/§/g, 'sh').replace(/¤/g, 'hy');
      return syl.length > 1 && i === 0 ? upper(t) : lower(t);
    }).join('-');
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const w = lower(wd);
    if (GUIDE[w]) return GUIDE[w];
    return w.split('-').filter(Boolean).map(p => GUIDE[p] || guess(p)).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/no.py reads this list too.
  const NAMES = ['lars', 'ingrid', 'kim', 'norge', 'oslo', 'bergen', 'tromsø', 'trondheim', 'amerika', 'gud', 'jesus', 'bibelen', 'fader', 'jakob', 'herren', 'odin', 'thor', 'tyr', 'frigg'];
  const LET = 'A-Za-zÅÄÖÆØåäöæøéü';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'nb',
    bcp47: 'nb-NO',
    name: 'Norwegian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Finn and Pernille, until native
    // recordings replace them).
    speakers: { male: 'Lars', female: 'Ingrid' },
    testPhrase: 'Hei! Hvordan går det?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-norwegian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ng']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Norwegian sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÅÄÖÆØ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÅÄÖÆØ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Norwegian does not change for a man or a woman, speaking or spoken to. The forms below are kept for
    // the learner's own name in the lessons ({Lars|Ingrid}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
