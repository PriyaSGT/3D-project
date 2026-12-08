const u = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1920&q=80`;

export const PROJECTS = [
  {
    slug: 'wandsworth-refurbishment',
    fig: 'Fig. 01',
    title: 'Whole-house refurbishment, Wandsworth',
    meta: 'Full refurb · 38 weeks',
    desc: 'A stripped-back house rebuilt with new steelwork, services and finishes.',
    img: u('photo-1600585154340-be6161a56a0c'),
    room: u('photo-1616486338812-3dadae4b4ace'),
  },
  {
    slug: 'rear-extension-ealing',
    fig: 'Fig. 02',
    title: 'Rear extension, Ealing',
    meta: 'Extension · 16 weeks',
    desc: 'A stripped-back house rebuilt with new steelwork, services and finishes.',
    img: u('photo-1600607687939-ce8a6c25118c'),
    room: u('photo-1600121848594-d8644e57abab'),
  },
  {
    slug: 'kitchen-extension',
    fig: 'Fig. 03',
    title: 'Kitchen extension, Hackney',
    meta: 'Extension, kitchen · 14 weeks',
    desc: 'A stripped-back house rebuilt with new steelwork, services and finishes.',
    img: u('photo-1556911220-bff31c812dba'),
    room: u('photo-1600566752355-35792bedcfea'),
  },
  {
    slug: 'timber-loft',
    fig: 'Fig. 04',
    title: 'Timber loft, Stoke Newington',
    meta: 'Loft · 12 weeks',
    desc: 'A stripped-back house rebuilt with new steelwork, services and finishes.',
    img: u('photo-1600566753190-17f0baa2a6c3'),
    room: u('photo-1615529182904-14819c35db37'),
  },
  {
    slug: 'basement-dig-out',
    fig: 'Fig. 05',
    title: 'Basement dig-out, Islington',
    meta: 'Basement · 30 weeks',
    desc: 'A stripped-back house rebuilt with new steelwork, services and finishes.',
    img: u('photo-1600210492486-724fe5c67fb0'),
    room: u('photo-1618220179428-22790b461013'),
  },
];