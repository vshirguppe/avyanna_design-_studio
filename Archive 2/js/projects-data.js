/* ==========================================================================
   projects-data.js  –  shared project data for the project list (project.html)
   and the project details gallery (projectD.html).

   Gallery items, in the order they appear (left -> right):
     'title'                          auto panel: name, location, year, firm, type
     'info'                           auto panel: name, firm, location, size, completed
     { img: 'path.jpg' }              photo (full height, natural width)
     { text: ['p1','p2'], head }      text panel (head optional)
     { compare: ['before','after'] }  drag-to-compare slider
   ========================================================================== */
var FIRM = 'Avyanna Design Studio';

/* Niramaya photo path builder */
var N = function (n) { return 'images/project-img/Niramaya/Niramaya-' + n + ' (Custom).jpg'; };

var STORY = [
  'Niramaya is a home shaped around calm and light. Open living spaces flow into quiet, private corners, letting the family move through the day without barriers.',
  'Natural materials and a soft, warm palette keep the interiors grounded, while carefully placed openings frame the greenery outside and fill every room with daylight.'
];

var PROJECTS = [
  {
    id: 'niramaya',
    name: 'Niramaya',
    loc: 'Pune',
    year: '2024',
    type: 'Residential',
    size: '2300 sqft',
    firm: FIRM,
    img: N(1),          // cover photo shown on the list page
    text: 'A calm, warm home where natural light and soft textures shape every room.',
    gallery: [
      'title',
      { img: N(1) }, { img: N(2) }, { img: N(3) },
      'info',
      { img: N(4) }, { img: N(5) },
      { text: STORY },
      { img: N(6) }, { img: N(7) }, { img: N(8) }, { img: N(9) },
      { img: N(10) }, { img: N(11) }, { img: N(12) },
      { text: STORY.slice().reverse(), head: 'Design Details' },
      { img: N(13) }, { img: N(14) }, { img: N(15) }, { img: N(16) },
      { img: N(17) }, { img: N(18) }, { img: N(19) }, { img: N(20) }
    ]
  }
];
