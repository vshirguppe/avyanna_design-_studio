/* ==========================================================================
   projects-data.js  –  ONE place to edit all projects (used by
   portfolio-mas2.html cards AND project-details2.html gallery).

   Gallery items (in the order they appear, left -> right):
     'title'                      auto panel: name, location, year, firm, type
     'info'                       auto panel: project name, firm, location, size, completed
     { img: 'path.jpg' }          photo / drawing (full height, natural width)
     { text: ['p1','p2'], head }  text panel (1st paragraph top, 2nd bottom; head optional)
     { compare: ['before','after'] }  drag-to-compare slider
   ========================================================================== */
var R = function (n) { return 'resize/img-' + n + ' (Custom).jpg'; };
var FIRM = 'Avyanna Design Studio';

function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

/* quick builder so every project has a working gallery; replace with your own list per project */
function gallery(imgs, story) {
  return [
    'title',
    { img: imgs[0] }, { img: imgs[1] },
    'info',
    { img: imgs[2] },
    { text: story },
    { compare: [imgs[3], imgs[4]] },
    { text: story.slice().reverse(), head: 'Design Details' },
    { img: imgs[5] }
  ];
}

var STORY = [
  'The design brief outlined a home that responds to its site, its climate and the way the family lives. Spaces open to one another, letting natural light and ventilation do most of the work.',
  'Materials were chosen for warmth and durability. Timber, stone and soft textures run through the house, keeping the palette quiet so the spaces themselves take centre stage.'
];

var POOL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 57, 58, 59];
function pick(i) { return [0, 1, 2, 3, 4, 5].map(function (k) { return R(POOL[(i + k) % POOL.length]); }); }

var CARDS = [
  ['Fantastic Interior', 'A calm, layered home where natural light and warm timber set the mood for every room.'],
  ['Choose Your Dream',  'Designed around the family: open living spaces that flow into quiet, private corners.'],
  ['Luxury Villa',       'A villa that frames its garden from every room, using stone, glass and soft textures.'],
  ['Creative Spaces',    'A flexible studio interior that adapts to work, discussion and rest through the day.'],
  ['Modern Residence',   'Clean lines and muted tones give this apartment a quiet, uncluttered character.'],
  ['The Courtyard',      'An inward-looking plan built around a courtyard that brings light and air into the house.'],
  ['Sunlit Loft',        'Double-height volumes and large openings make this loft feel open without losing warmth.'],
  ['Studio Retreat',     'A compact retreat with built-in storage and a restrained palette of natural materials.'],
  ['Garden House',       'Indoor and outdoor rooms blur together, with every space opening onto green.'],
  ['Urban Nest',         'A city home that uses careful detailing to turn a small footprint into generous living.'],
  ['Quiet Elegance',     'Soft finishes, curated lighting and tactile surfaces create an understated, timeless interior.'],
  ['Heritage Revival',   'An older building reworked with modern comfort while keeping its original character.']
];

var PROJECTS = CARDS.map(function (c, i) {
  var imgs = pick(i);
  return {
    id: slug(c[0]), name: c[0], loc: 'Pune', year: '2024', type: 'Residential',
    size: '2300 sqft', firm: FIRM,
    img: imgs[0],           // card photo on the list page
    text: c[1],             // card hover text
    // model: 'resize/model-1.png',   // optional real model image for the card hover
    gallery: gallery(imgs, STORY)
  };
});
