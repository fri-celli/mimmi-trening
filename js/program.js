/* Mimmi og Desses treningsprogram. Alt innhold ligger her.
   For å legge til en video: sett video: 'videos/filnavn.mp4' på øvelsen, eller videos: [{ src, t }] for flere.
   anim: 'id' lar en øvelse bruke 3D-klippet til en annen øvelse. */
window.PROGRAM = {
  name: 'Mimmi og Desse',
  people: ['Mimmi', 'Desse'],
  credit: 'Laget med omtanke av Frikk og Karianne.',
  note: { title: 'GREPET FÅR EKSTRA OPPMERKSOMHET', text: 'Et sterkt grep gjør hverdagen lettere, fra å åpne lokk til å bære handleposer. Derfor er det en kort grep- og balanseøkt mellom styrkeøktene. Den tar bare 10 minutter.' },
  planLabel: 'Utstyr',

  areas: [
    { id: 'skuldre', name: 'Skuldre', why: 'Sterke skuldre gjør det lettere å løfte ting opp i hyller og over hodet.' },
    { id: 'bryst', name: 'Bryst', why: 'Hjelper deg å dytte deg opp og bære ting foran kroppen.' },
    { id: 'rygg', name: 'Rygg', why: 'En sterk rygg gir god holdning og beskytter mot vondt i ryggen.' },
    { id: 'armer', name: 'Armer', why: 'Gjør det lettere å bære og løfte i hverdagen.' },
    { id: 'underarmer', name: 'Underarmer og grep', why: 'Et godt grep gjør det lettere å åpne lokk, bære poser og holde seg fast.' },
    { id: 'mage', name: 'Mage', why: 'En sterk mage holder kroppen stødig og beskytter ryggen.' },
    { id: 'sete', name: 'Sete og hofte', why: 'Setemusklene holder deg stødig når du går, og hjelper mot fall.' },
    { id: 'bein', name: 'Lår', why: 'Sterke lår gjør det lett å reise seg, gå i trapper og holde seg selvstendig.' },
    { id: 'legger', name: 'Legger og balanse', why: 'God balanse er det viktigste for å unngå fall.' }
  ],

  exercises: {
    'marsj': {
      name: 'Marsj på stedet', load: { bein: 40, sete: 20, legger: 20, mage: 20 }, kit: 'Ingenting',
      dose: '2–3 minutter', sets: 1, reps: '2 min', rest: 0,
      steps: ['Stå oppreist og løft knærne vekselvis, som om du går.', 'Sving armene rolig med.', 'Øk tempoet litt etter hvert, så du blir varm.'],
      tip: 'Løft knærne høyt, og sving armene godt.', careful: '',
      view: 'side', tempo: [0.55, 0.05, 0.55, 0.05], props: [],
      poses: [
        { P: [110, 113], t: 2, an: [-28, -10], af: [32, 70], ln: { ik: [120, 168] }, lf: { ik: [108, 195] } },
        { P: [110, 113], t: 2, an: [32, 70], af: [-28, -10], ln: { ik: [110, 195] }, lf: { ik: [118, 168] } }
      ]
    },

    /* ---------- bein og sete ---------- */
    'reis-deg': {
      name: 'Reis deg fra stolen', load: { bein: 55, sete: 35, mage: 10 }, kit: 'En stødig stol (og en manual hvis du har)',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 60,
      steps: ['Sitt langt frem på stolen med føttene i hoftebreddes avstand.', 'Strekk armene frem, og reis deg helt opp uten å ta deg for med hendene.', 'Sett deg rolig ned igjen. Bruk tre sekunder ned, og bare så vidt kom borti setet før du reiser deg igjen.'],
      tip: 'Utfordring: hold en manual inntil brystet, eller la stolen stå igjen og gjør vanlige knebøy.',
      careful: 'Knærne peker samme vei som tærne.',
      view: 'side', tempo: [1.6, 0.3, 1.1, 0.5], props: [{ t: 'chair', x: 70, back: 'left' }],
      poses: [
        { P: [80, 152], t: 30, an: [80, 80], af: [78, 78], ln: { ik: [118, 195] }, lf: { ik: [114, 195] } },
        { P: [104, 113], t: 3, an: [86, 86], af: [84, 84], ln: { ik: [118, 195] }, lf: { ik: [114, 195] } }
      ]
    },
    'stegopp': {
      name: 'Steg opp på trappetrinn', load: { bein: 50, sete: 35, legger: 15 }, kit: 'Nederste trinn i en trapp (og manualer hvis du har)',
      dose: '3 runder × 10 per bein', sets: 3, reps: '10 per bein', rest: 60,
      steps: ['Stå foran nederste trinn, gjerne med en hånd på rekkverket.', 'Sett hele den ene foten på trinnet, og press deg opp til du står rett.', 'Gå rolig ned med samme fot først. Ta alle 10 på det ene beinet, og bytt.'],
      tip: 'Utfordring: hold en manual i hver hånd, eller bruk et høyere trinn.',
      careful: 'Det er beinet på trinnet som gjør jobben. Ikke dytt fra med foten på gulvet.',
      view: 'side', tempo: [1.0, 0.4, 1.3, 0.4], props: [{ t: 'step', x: 100, w: 60, h: 18 }],
      poses: [
        { P: [100, 113], t: 4, an: [6, 4], af: [-4, -4], ln: { ik: [126, 177] }, lf: { ik: [96, 195] } },
        { P: [118, 96], t: 2, an: [6, 4], af: [-4, -4], ln: { ik: [126, 177] }, lf: { ik: [118, 168] } }
      ]
    },
    'sidebein': {
      name: 'Beinløft til siden', load: { sete: 75, bein: 15, mage: 10 }, kit: 'En stol å holde i',
      dose: '3 runder × 12 per bein', sets: 3, reps: '12 per bein', rest: 45,
      steps: ['Stå rett, og hold lett i stolryggen.', 'Løft det ene beinet rett ut til siden, med tærne pekende frem.', 'Hold et sekund, og senk rolig. Bytt bein etter runden.'],
      tip: 'Utfordring: slipp stolen, eller ha en strikk rundt anklene.',
      careful: 'Overkroppen står stille. Det er bare beinet som beveger seg.',
      view: 'front', tempo: [0.9, 0.6, 1.2, 0.4], props: [{ t: 'chairfront', x: 150 }],
      poses: [
        { P: [106, 114], ar: [8, 4], al: [30, 20], lr: [2, 2], ll: [1, 1] },
        { P: [104, 114], ar: [8, 4], al: [30, 20], lr: [30, 30], ll: [0, 0] }
      ]
    },
    'hofte-bak': {
      name: 'Beinløft bakover', load: { sete: 75, rygg: 15, bein: 10 }, kit: 'En stol å holde i',
      dose: '3 runder × 12 per bein', sets: 3, reps: '12 per bein', rest: 45,
      steps: ['Stå vendt mot stolryggen, og hold lett i den.', 'Før det ene beinet rett bakover, uten å svaie i ryggen.', 'Klem setet, hold et sekund, og før beinet rolig tilbake. Bytt bein etter runden.'],
      tip: 'Bevegelsen er liten. Det er klemmen i setet som teller.',
      careful: 'Hold ryggen rett, og ikke len deg langt frem.',
      view: 'side', tempo: [0.9, 0.6, 1.2, 0.4], props: [{ t: 'chair', x: 140, back: 'left' }],
      poses: [
        { P: [108, 113], t: 6, an: [40, 60], af: [40, 60], ln: { ik: [110, 195] }, lf: { ik: [106, 195] } },
        { P: [110, 113], t: 12, an: [40, 60], af: [40, 60], ln: { ik: [112, 195] }, lf: { ik: [64, 184] } }
      ]
    },
    'tahev-stol': {
      name: 'Tåhev', load: { legger: 100 }, kit: 'Kjøkkenbenken å holde i',
      dose: '3 runder × 15', sets: 3, reps: '15 ganger', rest: 45,
      steps: ['Stå rett foran kjøkkenbenken, og hold lett i kanten.', 'Gå opp på tærne så høyt du klarer, og hold et sekund.', 'Senk rolig ned på hælene.'],
      tip: 'Utfordring: gjør den på ett bein, og bytt etter runden.',
      careful: '',
      view: 'side', tempo: [0.9, 0.8, 1.3, 0.4], props: [{ t: 'bench', x: 142, w: 60, y: 108 }],
      poses: [
        { P: [108, 113], t: 2, an: { ik: [146, 106], bend: -1 }, af: { ik: [144, 106], bend: -1 }, ln: { ik: [110, 195], toe: [123, 197] }, lf: { ik: [106, 195], toe: [119, 197] } },
        { P: [110, 103], t: 2, an: { ik: [146, 106], bend: -1 }, af: { ik: [144, 106], bend: -1 }, ln: { ik: [114, 185], toe: [126, 197] }, lf: { ik: [110, 185], toe: [122, 197] } }
      ]
    },
    'markloft': {
      name: 'Rumensk markløft', load: { bein: 40, sete: 40, rygg: 20 }, kit: 'To manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 60,
      steps: ['Stå rett med en manual i hver hånd foran lårene, og litt bøy i knærne.', 'Skyv hoftene bakover, og la manualene gli ned langs beina med rett rygg.', 'Når du kjenner strekk bak i lårene, presser du hoftene frem og reiser deg.'],
      tip: 'Tenk at du skal lukke en dør med baken. Det er den samme bevegelsen som når du løfter noe trygt fra gulvet.',
      careful: 'Ryggen er rett hele veien. Ikke krum.',
      view: 'side', tempo: [1.8, 0.4, 1.2, 0.6], props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [110, 113], t: 2, an: [6, 6], af: [4, 4], ln: { ik: [114, 195] }, lf: { ik: [110, 195] } },
        { P: [94, 116], t: 68, an: [2, 2], af: [0, 0], ln: { ik: [114, 195] }, lf: { ik: [110, 195] } }
      ]
    },
    'tahev': {
      name: 'Tåhev med manualer', load: { legger: 100 }, kit: 'To manualer',
      dose: '3 runder × 15', sets: 3, reps: '15 ganger', rest: 45,
      steps: ['Stå rett med en manual i hver hånd.', 'Gå opp på tærne så høyt du klarer, og hold et sekund.', 'Senk rolig ned på hælene.'],
      tip: 'Utfordring: gjør den på ett bein, med en hånd mot veggen.', careful: '',
      view: 'side', tempo: [0.9, 0.8, 1.3, 0.4], props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [108, 113], t: 2, an: [4, 2], af: [-2, -2], ln: { ik: [110, 195], toe: [123, 197] }, lf: { ik: [106, 195], toe: [119, 197] } },
        { P: [110, 103], t: 2, an: [4, 2], af: [-2, -2], ln: { ik: [114, 185], toe: [126, 197] }, lf: { ik: [110, 185], toe: [122, 197] } }
      ]
    },

    /* ---------- overkropp ---------- */
    'armhev-vegg': {
      name: 'Armhevinger mot veggen', load: { bryst: 55, armer: 25, skuldre: 20 }, kit: 'En vegg (eller kjøkkenbenken)',
      dose: '3 runder × 12', sets: 3, reps: '12 ganger', rest: 60,
      steps: ['Stå en armlengde fra veggen, og sett hendene i veggen i skulderhøyde.', 'Bøy armene, og før brystet rolig inn mot veggen. Kroppen er rett som en planke.', 'Press deg ut igjen.'],
      tip: 'Utfordring: gjør dem mot kjøkkenbenken i stedet. Jo lavere, jo tyngre.',
      careful: 'Hold magen stram, så du ikke svaier.',
      view: 'side', tempo: [1.4, 0.3, 1.0, 0.4], props: [{ t: 'wall', x: 176 }],
      poses: [
        { P: [110, 115], t: 22, an: { ik: [175, 80], bend: -1 }, af: { ik: [175, 82], bend: -1 }, ln: { ik: [96, 195] }, lf: { ik: [92, 195] } },
        { P: [122, 112], t: 26, an: { ik: [175, 80], bend: -1 }, af: { ik: [175, 82], bend: -1 }, ln: { ik: [96, 195] }, lf: { ik: [92, 195] } }
      ]
    },
    'skraplanke': {
      name: 'Planke mot sofabordet', load: { mage: 70, skuldre: 20, bryst: 10 }, kit: 'Et stødig sofabord eller en stødig stol',
      dose: '3 ganger × 30 sek', sets: 3, reps: '30 sek', rest: 45, timed: 30,
      steps: ['Sett hendene på kanten av sofabordet, og gå bakover til kroppen er rett fra hode til hæler.', 'Stram magen og setet, og hold stillingen.', 'Pust rolig hele tiden.'],
      tip: 'Utfordring: hold i 45 sekunder, eller gjør planken på gulvet.',
      careful: 'Ikke la hoftene henge ned.',
      view: 'side', tempo: [1.5, 1.2, 1.5, 1.2], props: [{ t: 'bench', x: 150, w: 50, y: 160 }],
      poses: [
        { P: [100, 150], N: [148, 128], an: { ik: [160, 160], bend: -1 }, af: { ik: [158, 160], bend: -1 }, ln: { ik: [40, 190], toe: [46, 198] }, lf: { ik: [38, 190], toe: [44, 198] } },
        { P: [100, 149], N: [148, 127], an: { ik: [160, 160], bend: -1 }, af: { ik: [158, 160], bend: -1 }, ln: { ik: [40, 190], toe: [46, 198] }, lf: { ik: [38, 190], toe: [44, 198] } }
      ]
    },
    'roing-pose': {
      name: 'Roing med handlepose', anim: 'roing-manual', load: { rygg: 65, armer: 25, skuldre: 10 }, kit: 'En handlepose med noe tungt (melk, vannflasker) og en stol',
      dose: '3 runder × 12 per arm', sets: 3, reps: '12 per arm', rest: 60,
      steps: ['Støtt den ene hånden på stolsetet, og len deg frem med rett rygg. Hold posen i den andre hånden.', 'Trekk posen opp mot hoften, med albuen tett inntil kroppen.', 'Senk rolig ned. Bytt arm etter runden.'],
      tip: 'Gjør posen tyngre etter hvert. To melkekartonger er 2 kilo.',
      careful: 'Ryggen er rett hele veien. Klem skulderbladet bakover på toppen.',
      view: 'side', tempo: [1.0, 0.5, 1.4, 0.4], props: [{ t: 'chair', x: 170, y: 142, back: 'right' }, { t: 'db', on: ['an'], grip: 'neutral' }],
      poses: [
        { P: [92, 112], t: 70, an: [0, 0], af: { ik: [148, 142] }, ln: { ik: [104, 195] }, lf: { ik: [92, 195] } },
        { P: [92, 112], t: 70, an: { ik: [118, 112], bend: -1 }, af: { ik: [148, 142] }, ln: { ik: [104, 195] }, lf: { ik: [92, 195] } }
      ]
    },
    'rygghev': {
      name: 'Rygghev', load: { rygg: 70, sete: 20, skuldre: 10 }, kit: 'Matte eller teppe',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 45, video: 'videos/rygghev.mp4',
      steps: ['Ligg på magen med armene langs siden og pannen mot matten.', 'Løft brystet, armene og beina litt opp fra gulvet samtidig.', 'Hold i to sekunder, og senk rolig ned.'],
      tip: 'Utfordring: strekk armene frem over hodet.',
      careful: 'Se ned i matten, så nakken holder seg i forlengelsen av ryggen.',
      view: 'side', tempo: [1.1, 1.4, 1.2, 0.6], props: [{ t: 'mat', x: 10, w: 200 }],
      poses: [
        { P: [96, 188], N: [148, 189], h: 4, an: [-88, -88], af: [-88, -88], ln: { ik: [15, 190], toe: [4, 194] }, lf: { ik: [15, 190], toe: [4, 194] } },
        { P: [96, 187], N: [146, 172], h: 0, an: [-72, -72], af: [-72, -72], ln: { ik: [17, 179], toe: [6, 182] }, lf: { ik: [17, 179], toe: [6, 182] } }
      ]
    },
    'fuglehund': {
      name: 'Firfot med arm og bein', load: { mage: 40, rygg: 35, sete: 25 }, kit: 'Matte eller teppe',
      dose: '3 runder × 10 per side', sets: 3, reps: '10 per side', rest: 45,
      steps: ['Stå på alle fire med hendene under skuldrene og knærne under hoftene.', 'Strekk den ene armen frem og motsatt bein bak samtidig.', 'Hold i to sekunder, kom tilbake, og bytt side.'],
      tip: 'Utfordring: hold strekket i tre sekunder hver gang.',
      careful: 'Hold ryggen flat som et bord. Se ned i gulvet.',
      view: 'side', tempo: [1.2, 1.4, 1.2, 0.5], props: [{ t: 'mat', x: 10, w: 200 }],
      poses: [
        { P: [82, 152], N: [138, 141], h: -6, an: { ik: [136, 196] }, af: { ik: [133, 196] }, ln: [0, -90], lf: [2, -90] },
        { P: [82, 152], N: [138, 141], h: 2, an: [100, 100], af: { ik: [133, 196] }, ln: [0, -90], lf: [-88, -88] }
      ]
    },
    'skulderpress': {
      name: 'Skulderpress', load: { skuldre: 65, armer: 25, rygg: 10 }, kit: 'To manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 60, video: 'videos/skulderpress.mp4',
      steps: ['Stå eller sitt rett, og hold manualene i skulderhøyde med håndflatene frem.', 'Press dem rett opp over hodet.', 'Senk rolig ned til skulderhøyde.'],
      tip: 'Sitt på en stol hvis du vil stå stødigere.',
      careful: 'Ikke svai i ryggen. Stram magen litt.',
      view: 'front', tempo: [1.0, 0.4, 1.5, 0.4], props: [{ t: 'db', on: ['ar', 'al'], axis: 'x' }],
      poses: [
        { P: [110, 113], ar: [90, 178], al: [90, 178], lr: [2, 2], ll: [2, 2] },
        { P: [110, 113], ar: [168, 176], al: [168, 176], lr: [2, 2], ll: [2, 2] }
      ]
    },
    'roing-manual': {
      name: 'Roing med én manual', load: { rygg: 65, armer: 25, skuldre: 10 }, kit: 'Én manual og en stol eller sofakant',
      dose: '3 runder × 10–12 per arm', sets: 3, reps: '10–12 per arm', rest: 60,
      steps: ['Støtt den ene hånden på stolsetet, og len deg frem med rett rygg.', 'Trekk manualen opp mot hoften, med albuen tett inntil kroppen.', 'Senk rolig ned. Bytt arm etter runden.'],
      tip: 'Klem skulderbladet bakover når manualen er oppe.',
      careful: 'Ryggen er rett hele veien. Ikke vri overkroppen.',
      view: 'side', tempo: [1.0, 0.5, 1.4, 0.4], props: [{ t: 'chair', x: 170, y: 142, back: 'right' }, { t: 'db', on: ['an'], grip: 'neutral' }],
      poses: [
        { P: [92, 112], t: 70, an: [0, 0], af: { ik: [148, 142] }, ln: { ik: [104, 195] }, lf: { ik: [92, 195] } },
        { P: [92, 112], t: 70, an: { ik: [118, 112], bend: -1 }, af: { ik: [148, 142] }, ln: { ik: [104, 195] }, lf: { ik: [92, 195] } }
      ]
    },
    'sidehev': {
      name: 'Sidehev', load: { skuldre: 85, rygg: 15 }, kit: 'To lette manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 45, video: 'videos/sidehev.mp4',
      steps: ['Stå rett med en lett manual i hver hånd langs siden.', 'Løft armene ut til siden til skulderhøyde, med litt bøy i albuene.', 'Senk rolig ned.'],
      tip: 'Bruk lette manualer. Det er tyngre enn det ser ut.',
      careful: 'Ikke løft høyere enn skuldrene.',
      view: 'front', tempo: [1.1, 0.4, 1.5, 0.4], props: [{ t: 'db', on: ['ar', 'al'] }],
      poses: [
        { P: [110, 113], ar: [8, 4], al: [8, 4], lr: [2, 2], ll: [2, 2] },
        { P: [110, 113], ar: [84, 92], al: [84, 92], lr: [2, 2], ll: [2, 2] }
      ]
    },
    'bicepscurl': {
      name: 'Bicepscurl', load: { armer: 85, underarmer: 15 }, kit: 'To manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 60, video: 'videos/bicepscurl.mp4',
      steps: ['Stå rett med en manual i hver hånd og armene langs siden.', 'Bøy albuene og løft manualene opp mot skuldrene. Bare albuen beveger seg.', 'Senk rolig ned igjen.'],
      tip: 'Hold albuene inntil kroppen hele veien.',
      careful: 'Ikke sving med overkroppen.',
      view: 'side', tempo: [1.0, 0.4, 1.6, 0.4], props: [{ t: 'db', on: ['an'] }],
      poses: [
        { P: [110, 113], t: 0, an: [4, 4], af: [-4, -4], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } },
        { P: [110, 113], t: 0, an: [4, 150], af: [-4, 146], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'hammercurl': {
      name: 'Hammercurl', load: { armer: 60, underarmer: 40 }, kit: 'Manualer',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 60, video: 'videos/hammercurl.mp4',
      steps: ['Stå rett med manualen i hånden og armen langs siden. Tommelen peker fremover.', 'Bøy albuen og løft manualen opp. Bare underarmen beveger seg.', 'Senk rolig ned igjen.'],
      tip: 'Styrker både armen og grepet.',
      careful: 'Hold albuen inntil kroppen.',
      view: 'side', tempo: [1.0, 0.4, 1.6, 0.4], props: [{ t: 'db', on: ['an'], grip: 'neutral' }],
      poses: [
        { P: [110, 113], t: 0, an: [4, 4], af: [-4, -4], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } },
        { P: [110, 113], t: 0, an: [4, 150], af: [-4, 146], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'triceps': {
      name: 'Triceps over hodet', load: { armer: 95, skuldre: 5 }, kit: 'Én manual',
      dose: '3 runder × 10–12 per arm', sets: 3, reps: '10–12 per arm', rest: 60, video: 'videos/triceps.mp4',
      steps: ['Hold manualen i én hånd, og før den bak hodet. Albuen peker rett opp mot taket.', 'Støtt albuen med den andre hånden, og strekk armen rolig opp.', 'Senk rolig ned igjen bak hodet. Bytt arm etter runden.'],
      tip: 'Klarer du 12 lett? Gå saktere, både opp og ned.',
      careful: 'Hold albuen stille. Det er bare underarmen som beveger seg.',
      view: 'side', tempo: [1.4, 0.4, 1.1, 0.4], props: [{ t: 'db', on: ['an'] }],
      poses: [
        { P: [110, 113], t: 0, an: [172, 176], af: [170, 174], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } },
        { P: [110, 113], t: 0, an: [172, -24], af: [170, -26], ln: { ik: [114, 195] }, lf: { ik: [106, 195] } }
      ]
    },

    /* ---------- grep ---------- */
    'handkle': {
      name: 'Vri et håndkle', load: { underarmer: 85, armer: 15 }, kit: 'Et håndkle',
      dose: '3 runder × 10 vridninger', sets: 3, reps: '10 vridninger', rest: 30,
      steps: ['Rull et håndkle sammen, og hold det foran deg med en hånd i hver ende.', 'Vri håndklet hardt, som om du vrir opp en våt klut. Hold i to sekunder.', 'Vri motsatt vei. Det er én vridning.'],
      tip: 'Utfordring: bruk et vått håndkle, så kan du kjenne hvor hardt du vrir.',
      careful: '',
      view: 'side', tempo: [0.8, 1.0, 0.8, 1.0], props: [{ t: 'towel', from: 'an', to: 'af' }],
      poses: [
        { P: [108, 113], t: 0, an: { ik: [140, 100], bend: -1 }, af: { ik: [138, 100], bend: -1 }, hn: -30, ln: { ik: [112, 195] }, lf: { ik: [106, 195] } },
        { P: [108, 113], t: 0, an: { ik: [140, 100], bend: -1 }, af: { ik: [138, 100], bend: -1 }, hn: 30, ln: { ik: [112, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'klem': {
      name: 'Klem en ball', load: { underarmer: 100 }, kit: 'En tennisball, en myk ball eller en sammenrullet sokk',
      dose: '3 runder × 10 per hånd', sets: 3, reps: '10 per hånd', rest: 30,
      steps: ['Hold ballen i hånden.', 'Klem så hardt du klarer, og hold i tre sekunder.', 'Slipp rolig opp. Ta 10, og bytt hånd.'],
      tip: 'Kan gjøres foran TV-en eller mens du venter på kaffen.',
      careful: '',
      view: 'side', tempo: [0.6, 1.6, 0.6, 0.6], props: [{ t: 'ball', on: 'an' }],
      poses: [
        { P: [108, 113], t: 0, an: [10, 90], af: [-4, -4], hn: 10, ln: { ik: [112, 195] }, lf: { ik: [106, 195] } },
        { P: [108, 113], t: 0, an: [10, 90], af: [-4, -4], hn: -10, ln: { ik: [112, 195] }, lf: { ik: [106, 195] } }
      ]
    },
    'baere': {
      name: 'Bær tunge poser', anim: 'bondegang', load: { underarmer: 50, mage: 20, rygg: 15, legger: 15 }, kit: 'To handleposer med melk eller vannflasker, eller to manualer',
      dose: '3 ganger × 40 sek', sets: 3, reps: '40 sek', rest: 45, timed: 40,
      steps: ['Fyll to poser med noe tungt, og ta en i hver hånd.', 'Gå rolig rundt i stua med rak rygg og skuldrene nede.', 'Hold godt fast hele veien.'],
      tip: 'Den beste grepøvelsen som finnes. Gjør posene tyngre etter hvert.',
      careful: 'Sett posene rolig ned ved å bøye i knærne.',
      view: 'side', tempo: [0.55, 0.05, 0.55, 0.05], props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [110, 114], t: 1, an: [4, 2], af: [-2, -2], ln: { ik: [124, 195] }, lf: { ik: [96, 194] } },
        { P: [110, 114], t: 1, an: [4, 2], af: [-2, -2], ln: { ik: [96, 194] }, lf: { ik: [124, 195] } }
      ]
    },
    'handledd': {
      name: 'Håndleddscurl', load: { underarmer: 100 }, kit: 'Manualer og en stol',
      dose: '3 runder × 15', sets: 3, reps: '15 ganger', rest: 45, video: 'videos/handledd.mp4',
      steps: ['Sitt på kanten av en stol, og legg underarmene på lårene med håndflatene opp.', 'La håndleddene henge utenfor knærne, og senk manualene rolig ned.', 'Bøy håndleddene og løft manualene så høyt du klarer. Bare håndleddet beveger seg.'],
      tip: 'Små, rolige bevegelser. Det skal svi litt mot slutten.',
      careful: 'Underarmene ligger stille på lårene.',
      view: 'side', tempo: [0.9, 0.4, 1.2, 0.3], props: [{ t: 'chair', x: 96, back: 'left' }, { t: 'db', on: ['an'], hand: true }],
      poses: [
        { P: [72, 155], t: 30, an: { ik: [126, 151], bend: -1 }, af: { ik: [124, 151], bend: -1 }, hn: -45, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } },
        { P: [72, 155], t: 30, an: { ik: [126, 151], bend: -1 }, af: { ik: [124, 151], bend: -1 }, hn: 40, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } }
      ]
    },
    'handledd-revers': {
      name: 'Håndleddsekstensjon', load: { underarmer: 100 }, kit: 'Manualer og en stol',
      dose: '3 runder × 15', sets: 3, reps: '15 ganger', rest: 45, video: 'videos/handledd-revers.mp4',
      steps: ['Sitt på kanten av en stol, og legg underarmene på lårene med håndflatene ned.', 'La håndleddene henge utenfor knærne.', 'Løft håndbaken og manualen opp, og senk rolig ned.'],
      tip: 'Bruk en litt lettere manual her enn på håndleddscurl.',
      careful: 'Rolig ned, rolig opp. Ikke rykk.',
      view: 'side', tempo: [0.9, 0.4, 1.2, 0.3], props: [{ t: 'chair', x: 96, back: 'left' }, { t: 'db', on: ['an'], hand: true }],
      poses: [
        { P: [72, 155], t: 30, an: { ik: [126, 151], bend: -1 }, af: { ik: [124, 151], bend: -1 }, hn: -40, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } },
        { P: [72, 155], t: 30, an: { ik: [126, 151], bend: -1 }, af: { ik: [124, 151], bend: -1 }, hn: 30, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } }
      ]
    },
    'bondegang': {
      name: 'Bondegang med manualer', load: { underarmer: 50, mage: 20, rygg: 15, legger: 15 }, kit: 'To tunge manualer',
      dose: '3 ganger × 40 sek', sets: 3, reps: '40 sek', rest: 60, timed: 40,
      steps: ['Ta en tung manual i hver hånd, og stå rett med skuldrene nede.', 'Gå rolig rundt i rommet med korte, stødige skritt.', 'Hold godt fast i manualene hele veien.'],
      tip: 'Kjempebra for grepet og holdningen.',
      careful: 'Skuldrene ned og bak, og blikket frem.',
      view: 'side', tempo: [0.55, 0.05, 0.55, 0.05], props: [{ t: 'db', on: ['an', 'af'] }],
      poses: [
        { P: [110, 114], t: 1, an: [4, 2], af: [-2, -2], ln: { ik: [124, 195] }, lf: { ik: [96, 194] } },
        { P: [110, 114], t: 1, an: [4, 2], af: [-2, -2], ln: { ik: [96, 194] }, lf: { ik: [124, 195] } }
      ]
    },


    /* ---------- kettlebell ---------- */
    'kb-goblet': {
      name: 'Knebøy med kettlebell', load: { bein: 55, sete: 35, mage: 10 }, kit: 'Kettlebell (og en stol bak deg hvis du vil)',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 75,
      steps: ['Hold kettlebellen inntil brystet med begge hender rundt håndtaket.', 'Sett deg ned og bakover til lårene er omtrent vannrette, eller til du så vidt kjenner stolen.', 'Press deg opp gjennom hele foten.'],
      tip: 'Utfordring: tre sekunder ned, og et sekunds pause i bunnen.',
      careful: 'Knærne peker samme vei som tærne, og hælene blir i gulvet.',
      view: 'side', tempo: [1.8, 0.4, 1.1, 0.6], props: [{ t: 'kb', on: 'both' }],
      poses: [
        { P: [108, 113], t: 3, an: { ik: [126, 76], bend: -1 }, af: { ik: [126, 76], bend: -1 }, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } },
        { P: [84, 150], t: 30, an: { ik: [124, 116], bend: -1 }, af: { ik: [124, 116], bend: -1 }, ln: { ik: [114, 195] }, lf: { ik: [110, 195] } }
      ]
    },
    'kb-markloft': {
      name: 'Markløft med kettlebell', load: { sete: 45, bein: 35, rygg: 20 }, kit: 'Kettlebell',
      dose: '3 runder × 10–12', sets: 3, reps: '10–12 ganger', rest: 75,
      steps: ['Stå med kettlebellen på gulvet mellom føttene.', 'Skyv hoftene bakover, bøy litt i knærne, og ta tak i håndtaket med begge hender. Ryggen er rett.', 'Reis deg opp ved å presse hoftene frem, og sett den rolig ned igjen på samme måte.'],
      tip: 'Dette er den tryggeste måten å løfte noe tungt fra gulvet på, også i hverdagen.',
      careful: 'Ryggen er rett hele veien. Det er hoftene og beina som løfter.',
      view: 'side', tempo: [1.4, 0.4, 1.2, 0.6], props: [{ t: 'kb', on: 'both' }],
      poses: [
        { P: [84, 138], t: 52, an: [-4, -4], af: [-4, -4], ln: { ik: [108, 195] }, lf: { ik: [104, 195] } },
        { P: [106, 113], t: 2, an: [2, 2], af: [2, 2], ln: { ik: [108, 195] }, lf: { ik: [104, 195] } }
      ]
    },
    'kb-sving': {
      name: 'Kettlebell-sving', load: { sete: 55, bein: 20, rygg: 15, underarmer: 10 }, kit: 'Kettlebell og god plass rundt deg',
      dose: '3 runder × 12–15', sets: 3, reps: '12–15 ganger', rest: 75,
      steps: ['Stå litt bredere enn hoftene, og hold kettlebellen med begge hender og strake armer.', 'Skyv hoftene bakover så kettlebellen svinger bak mellom beina.', 'Press hoftene kraftig frem, så kettlebellen svinger opp til brysthøyde. Armene bare henger med.'],
      tip: 'Det er hoftene som gjør jobben, ikke armene. Lær bevegelsen med en lett kettlebell først.',
      careful: 'Rett rygg, og stå oppreist på toppen. Ikke len deg bakover.',
      view: 'side', tempo: [0.6, 0.1, 0.6, 0.15], props: [{ t: 'kb', on: 'both' }],
      poses: [
        { P: [86, 128], t: 62, an: [-28, -28], af: [-28, -28], ln: { ik: [106, 195] }, lf: { ik: [102, 195] } },
        { P: [108, 113], t: -2, an: [92, 92], af: [92, 92], ln: { ik: [106, 195] }, lf: { ik: [102, 195] } }
      ]
    },
    'kb-press': {
      name: 'Skulderpress med kettlebell', load: { skuldre: 65, armer: 25, mage: 10 }, kit: 'Kettlebell',
      dose: '3 runder × 8–10 per arm', sets: 3, reps: '8–10 per arm', rest: 60,
      steps: ['Hold kettlebellen i skulderhøyde, med kula liggende mot baksiden av underarmen.', 'Press den rett opp over hodet til armen er strak.', 'Senk rolig ned til skulderen. Bytt arm etter runden.'],
      tip: 'Stram setet og magen, så står du stødigere.',
      careful: 'Ikke svai i ryggen. Håndleddet er rett.',
      view: 'front', tempo: [1.0, 0.4, 1.5, 0.4], props: [{ t: 'kb', on: 'ar' }],
      poses: [
        { P: [110, 113], ar: [24, 168], al: [6, 4], lr: [2, 2], ll: [2, 2] },
        { P: [110, 113], ar: [174, 178], al: [6, 4], lr: [2, 2], ll: [2, 2] }
      ]
    },
    'kb-roing': {
      name: 'Roing med kettlebell', load: { rygg: 65, armer: 25, underarmer: 10 }, kit: 'Kettlebell og en stol eller sofakant',
      dose: '3 runder × 10–12 per arm', sets: 3, reps: '10–12 per arm', rest: 60,
      steps: ['Støtt den ene hånden på stolsetet, og len deg frem med rett rygg.', 'Trekk kettlebellen opp mot hoften, med albuen tett inntil kroppen.', 'Senk rolig ned. Bytt arm etter runden.'],
      tip: 'Klem skulderbladet bakover på toppen.',
      careful: 'Ryggen er rett hele veien. Ikke vri overkroppen.',
      view: 'side', tempo: [1.0, 0.5, 1.4, 0.4], props: [{ t: 'chair', x: 170, y: 142, back: 'right' }, { t: 'kb', on: 'an' }],
      poses: [
        { P: [92, 112], t: 70, an: [0, 0], af: { ik: [148, 142] }, ln: { ik: [104, 195] }, lf: { ik: [92, 195] } },
        { P: [92, 112], t: 70, an: { ik: [118, 112], bend: -1 }, af: { ik: [148, 142] }, ln: { ik: [104, 195] }, lf: { ik: [92, 195] } }
      ]
    },
    'kb-koffert': {
      name: 'Koffertbæring', load: { underarmer: 45, mage: 35, rygg: 20 }, kit: 'Kettlebell',
      dose: '2 ganger × 30 sek per hånd', sets: 2, reps: '30 sek per hånd', rest: 30, timed: 30,
      steps: ['Hold kettlebellen i én hånd, som en koffert.', 'Gå rolig rundt i rommet. Stå helt rett, og ikke la deg trekke ned mot siden.', 'Bytt hånd etter 30 sekunder.'],
      tip: 'Trener grepet og magen samtidig.',
      careful: 'Skuldrene ned og bak, og overkroppen rett.',
      view: 'side', tempo: [0.55, 0.05, 0.55, 0.05], props: [{ t: 'kb', on: 'an' }],
      poses: [
        { P: [110, 114], t: 1, an: [2, 2], af: [-14, -6], ln: { ik: [124, 195] }, lf: { ik: [96, 194] } },
        { P: [110, 114], t: 1, an: [2, 2], af: [14, 20], ln: { ik: [96, 194] }, lf: { ik: [124, 195] } }
      ]
    },

    /* ---------- balanse ---------- */
    'tandem': {
      name: 'Stå med en fot foran den andre', load: { legger: 60, mage: 25, sete: 15 }, kit: 'Ingenting',
      dose: '3 ganger × 30 sek', sets: 3, reps: '30 sek', rest: 20, timed: 30,
      steps: ['Stå nær en vegg eller kjøkkenbenken.', 'Sett den ene foten rett foran den andre, så hælen nesten rører tærne.', 'Stå stille i 30 sekunder. Bytt hvilken fot som står foran.'],
      tip: 'Utfordring: lukk øynene, eller snu hodet rolig fra side til side.',
      careful: '',
      view: 'front', tempo: [0.9, 2.4, 0.9, 0.8], props: [],
      poses: [
        { P: [110, 113], ar: [10, 6], al: [10, 6], lr: [1, 1], ll: [-1, -1] },
        { P: [110, 113], ar: [22, 20], al: [22, 20], lr: [1, 1], ll: [-1, -1] }
      ]
    },
    'ett-bein': {
      name: 'Stå på ett bein', load: { legger: 45, sete: 30, mage: 25 }, kit: 'Ingenting',
      dose: '3 ganger × 30 sek per bein', sets: 3, reps: '30 sek per bein', rest: 20, timed: 30,
      steps: ['Stå nær en vegg eller kjøkkenbenken.', 'Løft den ene foten litt opp fra gulvet.', 'Stå stille i 30 sekunder. Bytt bein.'],
      tip: 'Utfordring: lukk øynene, eller gjør det mens du pusser tennene.',
      careful: '',
      view: 'front', tempo: [0.9, 2.4, 0.9, 0.8], props: [],
      poses: [
        { P: [110, 113], ar: [14, 10], al: [14, 10], lr: [1, 1], ll: [1, 1] },
        { P: [114, 113], ar: [34, 40], al: [34, 40], lr: [2, 2], ll: { ik: [100, 170], bend: 1 } }
      ]
    }
  },

  sessions: {
    Au: { name: 'Styrke A', code: 'A', sub: 'Hele kroppen', minutes: 30, list: ['reis-deg', 'armhev-vegg', 'roing-pose', 'sidebein', 'tahev-stol', 'skraplanke'] },
    Bu: { name: 'Styrke B', code: 'B', sub: 'Hele kroppen', minutes: 30, list: ['stegopp', 'hofte-bak', 'armhev-vegg', 'rygghev', 'fuglehund', 'baere'] },
    Am: { name: 'Styrke A', code: 'A', sub: 'Hele kroppen, med manualer', minutes: 35, list: ['reis-deg', 'skulderpress', 'roing-manual', 'markloft', 'bicepscurl', 'tahev', 'handledd'] },
    Bm: { name: 'Styrke B', code: 'B', sub: 'Hele kroppen, med manualer', minutes: 35, list: ['stegopp', 'armhev-vegg', 'sidehev', 'hammercurl', 'triceps', 'bondegang', 'handledd-revers'] },
    Ak: { name: 'Styrke A', code: 'A', sub: 'Hele kroppen, med kettlebell', minutes: 35, list: ['kb-goblet', 'armhev-vegg', 'kb-roing', 'kb-markloft', 'kb-press', 'kb-koffert'] },
    Bk: { name: 'Styrke B', code: 'B', sub: 'Hele kroppen, med kettlebell', minutes: 35, list: ['stegopp', 'kb-sving', 'armhev-vegg', 'rygghev', 'kb-press', 'tahev-stol'] },
    GB: { name: 'Grep og balanse', code: 'G', sub: 'Kort økt', minutes: 10, list: ['tandem', 'ett-bein', 'handkle', 'klem', 'baere'] }
  },
  // the plan runs as a cycle: after the last session comes the next one in the list
  plans: {
    uten: { name: 'Uten utstyr', desc: 'Bare stol, vegg og ting du har hjemme. Styrke A, grep og balanse, styrke B, grep og balanse, hviledag.', cycle: ['Au', 'GB', 'Bu', 'GB', 'hvile'] },
    kb: { name: 'Med kettlebell', desc: 'Når du har en kettlebell. Styrke A, grep og balanse, styrke B, grep og balanse, hviledag.', cycle: ['Ak', 'GB', 'Bk', 'GB', 'hvile'] },
    med: { name: 'Med manualer', desc: 'Når du har manualer. Styrke A, grep og balanse, styrke B, grep og balanse, hviledag.', cycle: ['Am', 'GB', 'Bm', 'GB', 'hvile'] }
  },
  defaultPlan: 'uten',
  warmup: 'marsj',
  greeting: null,

  about: [
    ['Hvordan er planen bygget opp?', 'Du følger en fast rekkefølge: styrke A, grep og balanse, styrke B, grep og balanse, og så en hviledag. Så starter den på nytt. Appen holder styr på hvilken økt som er neste.'],
    ['Uten utstyr, kettlebell eller manualer?', 'Planen starter uten utstyr. Har du en kettlebell eller manualer, velger du det under Innstillinger. Da byttes øvelsene ut med tyngre varianter. Dere kan velge hver for dere på hver deres telefon.'],
    ['Hvor mange ganger?', '3 runder med 10–15 repetisjoner. De siste 2–3 skal kjennes tunge, men fortsatt med fin teknikk.'],
    ['Når skal jeg gjøre det tyngre?', 'Klarer du 15 med god form i alle rundene, velger du utfordringen under øvelsen, eller tar tyngre vekter.'],
    ['Hvis jeg hopper over en dag?', 'Ingen fare. Appen tar bare den neste økten i rekken når du trener igjen.'],
    ['Tempo og pust', 'Rolig ned, kraftig opp. Pust ut når du anstrenger deg.']
  ]
};

// which body areas each exercise counts for: those that do at least 15 % of the work
for (const e of Object.values(window.PROGRAM.exercises)) e.areas = e.areas || Object.keys(e.load).filter(a => e.load[a] >= 15 && e !== window.PROGRAM.exercises[window.PROGRAM.warmup]);
// one list of Frikk's videos per exercise
for (const e of Object.values(window.PROGRAM.exercises)) e.vids = e.videos || (e.video ? [{ src: e.video }] : []);
