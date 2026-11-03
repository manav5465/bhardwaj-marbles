import { services } from './content';
import { servicePageMeta } from './servicePageMeta';
import cncWorkshop from '../assets/cnc-bg.png';
import marble from '../assets/materials/marble.png';
import granite from '../assets/materials/granite.png';
import onyx from '../assets/materials/onyx.png';
import composite from '../assets/materials/composite.png';
import sandstone from '../assets/materials/sandstone.png';
import waterjet from '../assets/services/waterjet.png';
import mandir from '../assets/services/mandir.png';
import tabletop from '../assets/services/tabletop.png';
import nameplate from '../assets/services/nameplate.png';
import inlay from '../assets/services/inlay.png';
import wallpanel from '../assets/services/wallpanel.png';
import flooring from '../assets/services/liftmarbleflooring.png';
import interior from '../assets/marble-gallery-hero.png';

const details = {
  cnc: {
    slug: 'cnc-stone-carving',
    intro: 'CNC stone carving turns a digital drawing into carefully controlled cuts, contours and relief. It makes complex geometry possible in hard natural and engineered materials while keeping repeated elements consistent.',
    approach: 'We review the design, stone and fixing conditions before preparing tool paths. Machine accuracy establishes the form; experienced finishing brings the edges, surface and final detail together.',
    features: ['Multi-axis routing for shaped surfaces', 'Repeatable dimensions across multiple pieces', 'Relief depth and edge detail tailored to the drawing', 'Manual finishing after machining', 'Design-file review before fabrication'],
    applications: ['Carved wall panels', 'Architectural screens and borders', 'Custom stone signage', 'Decorative reliefs and motifs'],
    gallery: [
      { src: cncWorkshop, alt: 'CNC machine shaping a detailed stone panel' },
      { src: marble, alt: 'Marble surface selected for precision carving' }
    ],
    examples: [
      ['Dimensional wall details', 'Layered relief and repeat patterns designed to bring depth to a feature wall.'],
      ['Architectural screens', 'Precisely spaced cut-outs that balance visual rhythm with the required panel layout.'],
      ['Custom stone lettering', 'Raised or engraved lettering prepared to suit the material and viewing distance.']
    ],
    related: ['waterjet-cutting', 'mandir-carving', 'designer-wall-panels']
  },
  waterjet: {
    slug: 'waterjet-cutting',
    intro: 'Abrasive waterjet cutting shapes stone with a focused stream rather than a heat-producing blade. That makes it useful for delicate curves, fine borders and interlocking parts that need to fit cleanly together.',
    approach: 'We check the vector artwork against the chosen stone and part thickness, then plan the cut sequence and assembly. Each piece is checked and finished so the pattern reads as one composition.',
    features: ['Cold cutting process for heat-sensitive details', 'Fine curves and intricate outlines', 'Consistent repeat parts for assembled patterns', 'Suitable for contrasting stone combinations', 'Cut-file review and part planning'],
    applications: ['Marble floor inlay', 'Stone borders and medallions', 'Custom geometric motifs', 'Decorative panel components'],
    gallery: [
      { src: inlay, alt: 'Contrasting marble pieces assembled into a tabletop inlay' },
      { src: marble, alt: 'Marble selected for precision waterjet cutting' }
    ],
    examples: [
      ['Floor medallions', 'A central composition assembled from accurately cut stone sections.'],
      ['Inlaid borders', 'Repeated shapes and narrow bands aligned around a floor or panel.'],
      ['Custom motifs', 'One-off patterns translated from approved vector artwork into stone.']
    ],
    related: ['cnc-stone-carving', 'marble-inlay', 'table-tops']
  },
  mandir: {
    slug: 'mandir-carving',
    intro: 'A stone mandir brings together devotional use, proportion and material. From a compact home shrine to a larger prayer-room installation, the design needs to feel composed while allowing the carved details to remain clear.',
    approach: 'We begin with the available space, preferred traditions and selected stone. Layout and key details are resolved before fabrication, with machine shaping where it helps and hand finishing for the visible edges and ornament.',
    features: ['Design scaled to the room and intended use', 'Carved details balanced with clean stone planes', 'Material and finish chosen for the setting', 'Provision for plinths, niches and architectural surrounds', 'Careful finishing of visible edges'],
    applications: ['Home prayer rooms', 'Residential mandir alcoves', 'Temple features and renovation work', 'Stone plinths and devotional surrounds'],
    gallery: [
      { src: marble, alt: 'Marble selected for a prayer-room stone feature' },
      { src: cncWorkshop, alt: 'Stone carving prepared through precision CNC machining' }
    ],
    examples: [
      ['Home shrine', 'A compact composition planned around the available wall, niche and daily use.'],
      ['Prayer-room feature', 'A larger stone focal point coordinated with surrounding surfaces.'],
      ['Carved surrounds', 'Architectural borders and plinth details that frame a devotional space.']
    ],
    related: ['cnc-stone-carving', 'stone-nameplates', 'designer-wall-panels']
  },
  tabletop: {
    slug: 'table-tops',
    intro: 'A stone tabletop is both a working surface and a defining piece of furniture. Slab character, thickness, edge treatment and support all affect how the finished top feels in a room.',
    approach: 'We help select a suitable slab, confirm finished dimensions and support requirements, then cut, profile and finish the top to the agreed specification. Where requested, inlay or contrasting borders can be incorporated into the design.',
    features: ['Made-to-measure dimensions and shape', 'Choice of natural or engineered stone', 'Multiple edge profiles and surface finishes', 'Optional inlay and border detailing', 'Sealing and handling guidance for the selected material'],
    applications: ['Dining and occasional tables', 'Reception and meeting tables', 'Console and side tables', 'Hospitality furniture'],
    gallery: [
      { src: composite, alt: 'Engineered stone surface option for a custom table' },
      { src: inlay, alt: 'Contrasting inlay detail for a custom stone table' }
    ],
    examples: [
      ['Dining table', 'A generous slab selected and detailed to complement the surrounding interior.'],
      ['Reception surface', 'A durable stone top planned around circulation, support and daily use.'],
      ['Occasional table', 'A smaller format where edge shape and stone movement become the detail.']
    ],
    related: ['marble-inlay', 'waterjet-cutting', 'designer-wall-panels']
  },
  nameplate: {
    slug: 'stone-nameplates',
    intro: 'Stone nameplates make an enduring first impression at an entrance, reception or building threshold. Legibility, scale and mounting are as important as the choice of stone and lettering style.',
    approach: 'We confirm the wording, typography, viewing distance and fixing method before preparing a proof. Engraving or cut lettering is then finished to suit the material, with attention to contrast and weather exposure where relevant.',
    features: ['Custom wording, layout and dimensions', 'Engraved, recessed or raised lettering options', 'Material chosen for indoor or outdoor placement', 'Mounting details considered during design', 'Proof approval before fabrication'],
    applications: ['Residential entrance nameplates', 'Building identification', 'Office and reception signage', 'Commemorative and directional plaques'],
    gallery: [
      { src: granite, alt: 'Granite material option for a durable stone plaque' },
      { src: sandstone, alt: 'Textured sandstone option for an exterior plaque' }
    ],
    examples: [
      ['Residence entrance', 'A personal nameplate scaled to the entrance and selected stone.'],
      ['Building identification', 'Clear lettering and mounting planned for a shared approach or facade.'],
      ['Reception plaque', 'A polished stone sign for a lobby or professional interior.']
    ],
    related: ['cnc-stone-carving', 'mandir-carving', 'stone-design-consultation']
  },
  inlay: {
    slug: 'marble-inlay',
    intro: 'Marble inlay builds a pattern from individually shaped pieces of stone. The effect depends on the relationship between colours, vein direction, joint width and the scale of the composition.',
    approach: 'We translate the approved motif into component shapes, select stones for contrast and continuity, then cut, assemble and finish the pieces. For floor work, layout and site conditions are considered before installation.',
    features: ['Custom motifs, borders and medallions', 'Multiple stone colours and natural patterns', 'Precision-cut components for close-fitting joints', 'Hand assembly and surface finishing', 'Layouts adapted to the room dimensions'],
    applications: ['Floor medallions and borders', 'Tabletop compositions', 'Decorative wall panels', 'Thresholds and feature inserts'],
    gallery: [
      { src: waterjet, alt: 'Waterjet cutting used to shape precise inlay components' },
      { src: marble, alt: 'Marble selected for a contrasting inlay composition' }
    ],
    examples: [
      ['Floor medallion', 'A focal pattern centered to the room and coordinated with its floor layout.'],
      ['Tabletop composition', 'A contained motif that brings contrast and geometry to a stone surface.'],
      ['Border detail', 'A repeatable inlaid edge that defines a threshold or larger field.']
    ],
    related: ['waterjet-cutting', 'table-tops', 'designer-wall-panels']
  },
  'designer-wall': {
    slug: 'designer-wall-panels',
    intro: 'Designer wall panels use the scale, veining and texture of stone to define an interior. A panel can read as a quiet backdrop or become the room’s focal surface through bookmatching, relief, borders or lighting.',
    approach: 'We review elevations, panel breaks, stone movement and fixing conditions early. Material selection and mock-up details help establish the composition before the panels are cut, finished and coordinated for installation.',
    features: ['Panel layouts aligned to architectural elevations', 'Bookmatch and vein-direction planning', 'Textured, polished or carved finishes', 'Coordination of joints, edges and openings', 'Optional detailing for integrated lighting'],
    applications: ['Residential feature walls', 'Hotel and hospitality interiors', 'Reception and lift lobbies', 'Retail and commercial focal surfaces'],
    gallery: [
      { src: interior, alt: 'Luxury interior featuring large-format stone wall cladding' },
      { src: onyx, alt: 'Onyx material option for a backlit wall feature' }
    ],
    examples: [
      ['Living-room focal wall', 'A considered stone composition with joints aligned to the room.'],
      ['Hospitality lobby', 'Large-format panels that establish a material-led arrival experience.'],
      ['Textured feature surface', 'Carved or patterned relief used to create depth under soft lighting.']
    ],
    related: ['cnc-stone-carving', 'marble-flooring', 'stone-design-consultation']
  },
  'lift-marble-flooring': {
    slug: 'marble-flooring',
    intro: 'Marble flooring sets the tone for an entire space. Slab selection, vein direction, joint placement and transitions determine whether the floor feels calm, expansive or richly patterned.',
    approach: 'We assess the site and design intent, select slabs for the layout, then plan cuts and placement to maintain a considered flow. Installation and finishing are coordinated to suit the material and the demands of the space.',
    features: ['Slab and finish selection for the project', 'Layout planning around natural veining', 'Large-format cuts and border options', 'Coordinated thresholds and transitions', 'Careful installation and final polishing'],
    applications: ['Luxury homes and apartments', 'Hotel and hospitality floors', 'Reception and commercial interiors', 'Patterned floors and stone borders'],
    gallery: [
      { src: interior, alt: 'Luxury interior with stone flooring and coordinated surfaces' },
      { src: marble, alt: 'Marble slab selected for a considered floor layout' }
    ],
    examples: [
      ['Residential living spaces', 'A floor layout selected to complement the scale and light of the home.'],
      ['Hospitality arrival areas', 'Durable stone surfaces with planned transitions and clear circulation.'],
      ['Patterned floor fields', 'Borders and repeating layouts organized around room geometry.']
    ],
    related: ['designer-wall-panels', 'table-tops', 'stone-design-consultation']
  },
  consultation: {
    slug: 'stone-design-consultation',
    intro: 'A stone consultation helps bring design intent, material behavior and fabrication requirements into the same conversation. It is useful early in a project, before choices become difficult or costly to change.',
    approach: 'We discuss the space, performance needs, drawings and preferred finishes, then help shortlist materials and clarify the next decisions. Where needed, the discussion can extend to sampling, detailing and fabrication coordination.',
    features: ['Material recommendations based on use and setting', 'Review of drawings, dimensions and edge details', 'Guidance on finish, maintenance and suitability', 'Early fabrication and installation coordination', 'Clear next steps for sampling and specification'],
    applications: ['Home renovations and new builds', 'Architect and designer projects', 'Hospitality and commercial interiors', 'Stone selection and specification reviews'],
    gallery: [
      { src: marble, alt: 'Natural marble considered during a material consultation' },
      { src: granite, alt: 'Granite surface option reviewed for durability' },
      { src: onyx, alt: 'Translucent onyx option for a statement interior feature' }
    ],
    examples: [
      ['Material shortlist', 'Compare stone character, finish and suitability before confirming a specification.'],
      ['Detail review', 'Resolve edges, joints and transitions with the fabrication method in mind.'],
      ['Project coordination', 'Align material decisions with drawings, site conditions and installation timing.']
    ],
    related: ['marble-flooring', 'designer-wall-panels', 'stone-nameplates']
  }
};

export const servicePages = services.map((service) => {
  const detail = details[service.id];
  return {
    ...service,
    ...detail,
    seoTitle: servicePageMeta[detail.slug].title,
    seoDescription: servicePageMeta[detail.slug].description,
    heroImage: service.img,
    heroAlt: `${service.name} stone craftsmanship by Bhardwaj Marble Trading Co.`,
    gallery: [
      { src: service.img, alt: `${service.name} stonework and finish` },
      ...detail.gallery
    ]
  };
});

export function getServicePage(slug) {
  return servicePages.find((service) => service.slug === slug);
}