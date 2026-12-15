// Uncommon hobbies, grouped by category.
// Each category is one string; names are separated by "|".
// To add a hobby, just add it to the right string.
//
// Names are English only for now (see the translation note in the chat).

const split = (text) =>
  text.split('|').map((name) => name.trim()).filter(Boolean);

const CATEGORY_DATA = {
  crafts:
    'Bookbinding|Letterpress printing|Linocut printing|Paper marbling|Paper quilling|Kirigami (paper cutting)|Stained glass|Glassblowing|Leatherworking|Blacksmithing|Spoon carving|Wood burning (pyrography)|Resin art|Polymer clay sculpting|Miniature painting|Diorama making|Natural dyeing|Needle felting|Bobbin lace making|Basket weaving|Sashiko stitching|Pressed flower art|Ikebana (Japanese flower arranging)|Kokedama (moss ball plants)|Terrarium building|Cyanotype printing|Sand sculpting|Puzzle box making|Music box making|Instrument building|Mask making|Candle carving|Sign painting|Typeface design|Hand-lettering|Heraldry design|Chinese brush painting|Sumi-e ink painting|Rock balancing',
  media:
    'Pinhole photography|Light painting|Macro photography|Astrophotography|Stop-motion animation|Sound effects (Foley) art|Field recording|Soundscape design|Zine making|Rotoscope animation|Shadow puppetry|Kaleidoscope making',
  music:
    'Handpan|Theremin|Hurdy-gurdy|Bagpipes|Didgeridoo|Kalimba|Harp|Accordion|Banjo|Mandolin|Throat singing|Yodeling|Handbell ringing|Gamelan|Taiko drumming|Chiptune music|Modular synthesis|Sea shanty singing|Barbershop singing|A cappella arranging|Ventriloquism|Mime|Clowning|Stilt walking|Unicycling|Slacklining|Poi spinning|Diabolo|Devil sticks|Yo-yo tricks|Kendama|Footbag (hacky sack)|Cardistry (card flourishes)|Mentalism|Pen spinning|Lindy hop|Irish step dance|Flamenco|Bharatanatyam|Capoeira|Contra dancing',
  language:
    'Constructed languages (inventing your own language)|Etymology (word origins)|Palindrome writing|Cryptic crosswords|Morse code|Semaphore flag signaling|Whistled languages|Codebreaking|Fantasy map making|Worldbuilding|Interactive fiction writing|Radio drama|Slam poetry|Oral history collecting|Sanskrit|Ancient Greek|Latin|Icelandic|Welsh|Maori|Esperanto|Scottish Gaelic|Basque|Navajo',
  nature:
    'Mycology (studying fungi)|Lichen spotting|Entomology (studying insects)|Moth trapping|Pond dipping|Rock tumbling|Fossil hunting|Mineral identification|Meteorite hunting|Cloud spotting|Citizen science|Seismology|Amateur radio|Satellite tracking|Telescope making|Variable star observing|Tide pooling|Seaweed pressing|Hydroponics|Aquaponics|Microscopy|Caving (with trained guides)|Animal track reading|Carnivorous plant growing|Cactus growing|Seed saving|Permaculture|Bat watching|Bird banding assistance|Dendrology (studying trees)|Bioluminescence spotting|Backyard weather station',
  tech:
    'Retro computing|Demoscene art|Speedrunning|Game jams|Soldering projects|Arduino projects|Raspberry Pi projects|Mechanical keyboard building|Circuit bending|Kinetic sculpture|Automata making|Rube Goldberg machines|High-altitude balloon launching|Esoteric programming languages|Generative art|Creative coding|Procedural world generation|Mapping with OpenStreetMap|Wikipedia editing|Digitizing old photos and records|Lock sport (legal lockpicking)',
  games:
    'Shogi|Xiangqi|Mancala|Tangram puzzles|Nonogram puzzles|Mechanical puzzles|Wargaming|Live-action role-playing (LARP)|Tabletop RPG design|Board game design|Escape room design|Alternate reality games|Letterboxing|Pentomino puzzles|Historical fencing|Kyudo (Japanese archery)',
  sports:
    'Fell running|Orienteering|Underwater hockey|Dragon boating|Canoe polo|Roller derby|Quadball|Tchoukball|Kabaddi|Korfball|Curling|Pétanque|Bocce|Cornhole|Double dutch jump rope|Freerunning|Longboard dancing|Inline slalom|Frisbee freestyle|Skimboarding|Kendo|Aikido|Sepak takraw|Disc golf|Pole fitness|Acrobatics|Trampolining|Speed cubing',
  food:
    'Cheesemaking|Kombucha brewing|Bean-to-bar chocolate making|Japanese tea ceremony|Mochi making|Dumpling folding|Pasta shaping|Candy making|Sugar art|Hot sauce making|Maple syrup tapping|Food preserving|Bread scoring art|Mushroom growing|Fermenting vegetables|Honey harvesting',
  culture:
    'Historical reenactment|Historical costume sewing|Vexillology (the study of flags)|Archaeology digs|Cartography (map making)|Genealogy research|Museum volunteering|Epigraphy (reading old inscriptions)|Medieval crafts|Heraldry research|Calligraphy with a dip pen|Wax seal making|Transit map design|Street photography|Urban sketching|Antique repair|Clock repair|Pocket watch collecting|Vintage radio restoration|Typewriter restoration|Film camera repair|Vinyl record restoration|Bicycle restoration|Sundial building|Astrolabe building|Origami tessellations',
};

// Hobbies where we show "check with an adult first".
// First draft: the team and a teacher should review this list.
// (A name that doesn't match a hobby exactly is silently ignored.)
const NEEDS_SUPERVISION = new Set([
  'Glassblowing',
  'Blacksmithing',
  'Spoon carving',
  'Wood burning (pyrography)',
  'Resin art',
  'Soldering projects',
  'High-altitude balloon launching',
  'Caving (with trained guides)',
  'Lock sport (legal lockpicking)',
  'Historical fencing',
  'Kyudo (Japanese archery)',
  'Underwater hockey',
  'Roller derby',
  'Freerunning',
  'Acrobatics',
  'Trampolining',
  'Slacklining',
  'Stilt walking',
  'Candy making',
  'Sugar art',
  'Hot sauce making',
  'Maple syrup tapping',
  'Honey harvesting',
  'Mycology (studying fungi)',
  'Mushroom growing',
  'Archaeology digs',
  'Pole fitness',
]);

// Hobbies you can start at no cost, using things most people already have
// (a phone, paper and pen, the internet, a library, your body, the outdoors).
// Everything NOT in this list counts as "needs money".
// First draft: the team should review it.
// (A name that doesn't match a hobby exactly is ignored, but the dev console warns you.)
const FREE_TO_START = new Set([
  // crafts
  'Kirigami (paper cutting)',
  'Pressed flower art',
  'Sand sculpting',
  'Hand-lettering',
  'Heraldry design',
  'Rock balancing',
  'Typeface design',
  // media
  'Light painting',
  'Field recording',
  'Soundscape design',
  'Stop-motion animation',
  'Rotoscope animation',
  'Shadow puppetry',
  'Sound effects (Foley) art',
  // music & performance
  'Throat singing',
  'Yodeling',
  'Sea shanty singing',
  'Barbershop singing',
  'A cappella arranging',
  'Ventriloquism',
  'Mime',
  'Clowning',
  'Pen spinning',
  'Chiptune music',
  'Lindy hop',
  'Irish step dance',
  'Flamenco',
  'Bharatanatyam',
  'Capoeira',
  // language & words
  'Constructed languages (inventing your own language)',
  'Etymology (word origins)',
  'Palindrome writing',
  'Cryptic crosswords',
  'Morse code',
  'Semaphore flag signaling',
  'Whistled languages',
  'Codebreaking',
  'Fantasy map making',
  'Worldbuilding',
  'Interactive fiction writing',
  'Radio drama',
  'Slam poetry',
  'Oral history collecting',
  'Sanskrit',
  'Ancient Greek',
  'Latin',
  'Icelandic',
  'Welsh',
  'Maori',
  'Esperanto',
  'Scottish Gaelic',
  'Basque',
  'Navajo',
  // nature & science
  'Mycology (studying fungi)',
  'Lichen spotting',
  'Entomology (studying insects)',
  'Fossil hunting',
  'Cloud spotting',
  'Citizen science',
  'Satellite tracking',
  'Variable star observing',
  'Tide pooling',
  'Seaweed pressing',
  'Animal track reading',
  'Seed saving',
  'Bat watching',
  'Bird banding assistance',
  'Dendrology (studying trees)',
  'Bioluminescence spotting',
  // tech & making
  'Demoscene art',
  'Game jams',
  'Esoteric programming languages',
  'Generative art',
  'Creative coding',
  'Procedural world generation',
  'Mapping with OpenStreetMap',
  'Wikipedia editing',
  'Digitizing old photos and records',
  // games & puzzles
  'Shogi',
  'Xiangqi',
  'Mancala',
  'Tangram puzzles',
  'Nonogram puzzles',
  'Tabletop RPG design',
  'Board game design',
  'Alternate reality games',
  'Pentomino puzzles',
  // sports & movement
  'Fell running',
  'Freerunning',
  // history & culture
  'Vexillology (the study of flags)',
  'Cartography (map making)',
  'Genealogy research',
  'Museum volunteering',
  'Epigraphy (reading old inscriptions)',
  'Heraldry research',
  'Transit map design',
  'Street photography',
  'Urban sketching',
  'Sundial building',
  'Astrolabe building',
  'Origami tessellations',
]);

export const HOBBY_CATEGORIES = Object.keys(CATEGORY_DATA);

// Built once when the file loads: [{ name, category, needsSupervision }, ...]
// The Map removes duplicate names; then we sort alphabetically.
// Built once when the file loads: [{ name, category, needsSupervision, isFree }, ...]
// The Map removes duplicate names; then we sort alphabetically.
export const ALL_HOBBIES = Array.from(
  new Map(
    HOBBY_CATEGORIES.flatMap((category) =>
      split(CATEGORY_DATA[category]).map((name) => [
        name,
        {
          name,
          category,
          needsSupervision: NEEDS_SUPERVISION.has(name),
          isFree: FREE_TO_START.has(name),
        },
      ])
    )
  ).values()
).sort((a, b) => a.name.localeCompare(b.name));

// cost is 'all' | 'free' | 'paid'
export const matchesCost = (hobby, cost) =>
  cost === 'all' || (cost === 'free') === hobby.isFree;

// Pick a random hobby, optionally avoiding the one just shown.
// Pick a random hobby, optionally avoiding the one just shown and
// optionally limited to 'free' or 'paid' hobbies.
export function getRandomHobby(excludeName, cost = 'all') {
  const pool = ALL_HOBBIES.filter(
    (hobby) => hobby.name !== excludeName && matchesCost(hobby, cost)
  );
  return pool[Math.floor(Math.random() * pool.length)];
}

// Dev-only: warns if a name in the lists above doesn't match any hobby (usually a typo).
if (import.meta.env.DEV) {
  const names = new Set(ALL_HOBBIES.map((hobby) => hobby.name));
  const badFree = [...FREE_TO_START].filter((n) => !names.has(n));
  const badSupervision = [...NEEDS_SUPERVISION].filter((n) => !names.has(n));
  if (badFree.length) console.warn('[uncommonHobbies] FREE_TO_START names that match no hobby:', badFree);
  if (badSupervision.length) console.warn('[uncommonHobbies] NEEDS_SUPERVISION names that match no hobby:', badSupervision);
  console.info(`[uncommonHobbies] ${FREE_TO_START.size} free, ${ALL_HOBBIES.length - FREE_TO_START.size} need money`);
}