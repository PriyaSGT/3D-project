// ---------------------------------------------------------------------------
// Project data
// ---------------------------------------------------------------------------
// Every project page (/projects/<slug>) is built from this file.
// To add a project, copy one object and change the values. The page,
// the work section and the "Next project" link all pick it up automatically.
//
// `story` is a list of blocks. The page renders them top to bottom:
//   { type: 'text',  heading, body }        -> heading + paragraph
//   { type: 'image', src, alt, size }       -> one image ('full' or 'inset')
//   { type: 'pair',  images: [{src, alt}] } -> two images side by side
//   { type: 'quote', text }                 -> one big standalone line
// ---------------------------------------------------------------------------

const u = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1920&q=80`;

// Named photo pool, so the same photo is easy to reuse.
// Swap these for your own project photos later.
const IMG = {
  houseFront: u('photo-1600585154340-be6161a56a0c'),
  livingWarm: u('photo-1616486338812-3dadae4b4ace'),
  houseGlass: u('photo-1600607687939-ce8a6c25118c'),
  livingBright: u('photo-1600121848594-d8644e57abab'),
  kitchen: u('photo-1556911220-bff31c812dba'),
  kitchenOpen: u('photo-1600566752355-35792bedcfea'),
  houseModern: u('photo-1600566753190-17f0baa2a6c3'),
  bedroom: u('photo-1615529182904-14819c35db37'),
  lounge: u('photo-1600210492486-724fe5c67fb0'),
  sofa: u('photo-1618220179428-22790b461013'),
};

export const PROJECTS = [
  {
    slug: 'wandsworth-refurbishment',
    fig: 'Fig. 01',
    title: 'Whole-house refurbishment, Wandsworth',
    meta: 'Full refurb · 38 weeks',
    desc: 'A stripped-back house rebuilt with new steelwork, services and finishes.',
    img: IMG.houseFront,
    room: IMG.livingWarm,

    location: 'Wandsworth',
    scope: 'Full refurbishment',
    duration: '38 weeks',
    completed: 'March 2025',
    story: [
      {
        type: 'text',
        heading: 'Back to the bones',
        body: 'The house was taken right back to brick and joists. New steels opened the ground floor, and every pipe and cable was replaced before a single finish went on.',
      },
      { type: 'image', src: IMG.livingWarm, alt: 'Warm living room with timber details', size: 'full' },
      {
        type: 'pair',
        images: [
          { src: IMG.lounge, alt: 'Lounge with large windows' },
          { src: IMG.sofa, alt: 'Sofa corner in soft daylight' },
        ],
      },
      {
        type: 'text',
        heading: 'Calm, everyday rooms',
        body: 'Upstairs, simple plaster, oak and lime-washed walls keep the rooms quiet. The aim was a house that feels finished without feeling precious.',
      },
      { type: 'quote', text: 'Nothing was kept for the sake of it. Everything kept earns its place.' },
      { type: 'image', src: IMG.bedroom, alt: 'Bedroom with soft linen', size: 'inset' },
    ],
  },
  {
    slug: 'rear-extension-ealing',
    fig: 'Fig. 02',
    title: 'Rear extension, Ealing',
    meta: 'Extension · 16 weeks',
    desc: 'A single-storey extension that pulls the garden into the kitchen.',
    img: IMG.houseGlass,
    room: IMG.livingBright,

    location: 'Ealing',
    scope: 'Rear extension',
    duration: '16 weeks',
    completed: 'August 2024',
    story: [
      {
        type: 'text',
        heading: 'Opening to the garden',
        body: 'A narrow back room became a wide, glazed living space. Slim frames and a level threshold make the garden feel like part of the house.',
      },
      { type: 'image', src: IMG.livingBright, alt: 'Bright living space in the new extension', size: 'full' },
      {
        type: 'text',
        heading: 'Light from above',
        body: 'A long rooflight runs along the party wall, washing the brickwork with daylight from morning to evening.',
      },
      {
        type: 'pair',
        images: [
          { src: IMG.kitchenOpen, alt: 'Open kitchen with island' },
          { src: IMG.lounge, alt: 'Seating area by the glazing' },
        ],
      },
      { type: 'quote', text: 'Sixteen weeks, one wall moved, and a whole new way to use the house.' },
    ],
  },
  {
    slug: 'kitchen-extension',
    fig: 'Fig. 03',
    title: 'Kitchen extension, Hackney',
    meta: 'Extension, kitchen · 14 weeks',
    desc: 'A side-return extension built around a long, hard-working kitchen.',
    img: IMG.kitchen,
    room: IMG.kitchenOpen,

    location: 'Hackney',
    scope: 'Extension, kitchen',
    duration: '14 weeks',
    completed: 'November 2024',
    story: [
      {
        type: 'text',
        heading: 'Filling the side return',
        body: 'The unused alley beside the house became a full-width kitchen. The new roof slopes up to catch light without overshadowing the neighbours.',
      },
      { type: 'image', src: IMG.kitchenOpen, alt: 'Open kitchen with island', size: 'full' },
      {
        type: 'pair',
        images: [
          { src: IMG.kitchen, alt: 'Kitchen worktop detail' },
          { src: IMG.livingBright, alt: 'Dining area beside the kitchen' },
        ],
      },
      {
        type: 'text',
        heading: 'Built to be used',
        body: 'Solid worktops, deep drawers and a single long run of storage keep the room tidy, even on a busy evening.',
      },
      { type: 'image', src: IMG.sofa, alt: 'Reading corner off the kitchen', size: 'inset' },
    ],
  },
  {
    slug: 'timber-loft',
    fig: 'Fig. 04',
    title: 'Timber loft, Stoke Newington',
    meta: 'Loft · 12 weeks',
    desc: 'A timber-lined loft that turns the roof into a quiet bedroom.',
    img: IMG.houseModern,
    room: IMG.bedroom,

    location: 'Stoke Newington',
    scope: 'Loft conversion',
    duration: '12 weeks',
    completed: 'June 2024',
    story: [
      {
        type: 'text',
        heading: 'A room in the roof',
        body: 'The old loft held boxes and a water tank. Now it holds a bedroom, a small shower room and a view over the rooftops.',
      },
      { type: 'image', src: IMG.bedroom, alt: 'Loft bedroom with soft light', size: 'full' },
      { type: 'quote', text: 'Warm timber, low light, and the quietest room in the house.' },
      {
        type: 'pair',
        images: [
          { src: IMG.livingWarm, alt: 'Timber detail on the stair' },
          { src: IMG.sofa, alt: 'Seating nook under the eaves' },
        ],
      },
    ],
  },
  {
    slug: 'basement-dig-out',
    fig: 'Fig. 05',
    title: 'Basement dig-out, Islington',
    meta: 'Basement · 30 weeks',
    desc: 'A full basement dug out under a terraced house, with a lounge and a quiet office.',
    img: IMG.lounge,
    room: IMG.sofa,

    location: 'Islington',
    scope: 'Basement',
    duration: '30 weeks',
    completed: 'May 2025',
    story: [
      {
        type: 'text',
        heading: 'Below the house',
        body: 'The ground under the house was dug out and underpinned, room by room, while the family lived upstairs. The result is a whole new floor.',
      },
      { type: 'image', src: IMG.sofa, alt: 'Basement lounge', size: 'full' },
      { type: 'image', src: IMG.livingWarm, alt: 'Basement office', size: 'inset' },
      {
        type: 'text',
        heading: 'A quiet room',
        body: 'At the back, a small office looks onto a lightwell. It is the calmest room in the house.',
      },
      { type: 'quote', text: 'The original brick wall was cleaned and left on show.' },
      {
        type: 'pair',
        images: [
          { src: IMG.lounge, alt: 'Living room, looking to the stair' },
          { src: IMG.livingBright, alt: 'Living room, looking to the lightwell' },
        ],
      },
    ],
  },
];

// Find one project by its slug (returns undefined if not found).
export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);

// The project after this one. After the last one, loop back to the first.
export const getNextProject = (slug) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
