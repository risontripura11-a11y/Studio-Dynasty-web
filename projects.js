const projects = [
  {
    id: 'dynasty',
    layout: 'offbeat',
    title: 'Studio Dynasty',
    year: 2026,
    role: 'Brand identity, Creative direction',
    surface: '#ff542f',
    color: '#14110f',
    alt: 'Vermilion red and matte charcoal silkscreen test prints arranged beside an open hardcover geometric monograph on a slate studio table.',
    opening: '-opening',
    print: 'Wide overhead view of the Studio Dynasty monograph open across archival paper next to vermilion silkscreen pulls and a brushed steel ruler.',
    shelf: 'Hardcover Studio Dynasty monograph and vermilion geometric silkscreen sheets laid across dark slate stone.',
    media: 'Identity system, posters, monograph',
    lead: 'A bold visual system built from block prints and sharp light.',
    brief:
      'Studio Dynasty needed a house identity strong enough to unify exhibitions, print editions, and digital launches without repeating a single rigid template. That left two core elements: raw vermilion ink and modular black geometry.',
    heading: 'One grid, many voices',
    story:
      'We anchored every touchpoint on a heavy asymmetric block grid. On the monograph spreads, vermilion rectangles lock against charcoal planes like movable wood type. Across posters and exhibition cards, those same proportions split and shift to match the tempo of each release.',
    caption: 'Studio worktable proof, silkscreen sheets and monograph spread',
    detail:
      'The vermilion mix stays identical from uncoated cotton stock to digital displays, keeping every run unmistakably connected even when only a cropped edge shows.',
  },
  {
    id: 'aura',
    layout: 'rally',
    title: 'Aura & Gadgets',
    year: 2026,
    role: 'E-commerce creative, Storefront',
    surface: '#1039a5',
    color: '#ddff65',
    alt: 'Matte obsidian wireless earbuds, aluminum fast charger, desk stand, and braided cable staged on a deep cobalt plinth with an electric lime edge.',
    opening: '-opening',
    print: 'Aura & Gadgets e-commerce hero visual pairing matte slate tech essentials with cobalt architecture and sharp lime accents.',
    shelf: 'Sleek everyday tech accessories and essentials photographed on cobalt stone with electric lime lighting.',
    media: 'Storefront visuals, ads, templates',
    lead: 'Everyday tech accessories made clear, approachable, and sharp.',
    brief:
      'Aura & Gadgets is a digital storefront project for accessories and everyday essentials. Every frame needed to make products feel clean, approachable, and ready to explore—without cluttering specs across busy banners.',
    heading: 'Clarity before decoration',
    story:
      'We set hardware pieces directly onto matte cobalt plinths lit by crisp directional shadows, reserving high-contrast lime strictly for key promotional accents and call-to-action guides across web and social ads.',
    caption: 'Aura & Gadgets storefront key visual, everyday essentials kit',
    detail:
      'The cobalt-and-lime palette carries smoothly from desktop hero banners into square product cards and mobile social carousels so every ad points straight back to the same store.',
  },
  {
    id: 'solstice',
    layout: 'pulp',
    title: 'Solstice',
    year: 2025,
    role: 'Identity, Packaging design',
    surface: '#ffda36',
    color: '#14110f',
    alt: 'Chilled matte yellow aluminum cans marked with vermilion circular geometric emblems beside fresh halved oranges on a stone plinth.',
    opening: '-opening',
    print: 'Condensation beads across sunny yellow Solstice cans displaying a modular red solar dial mark next to bright citrus halves.',
    shelf: 'Three chilled Solstice botanical citrus cans resting beside halved oranges and a vermilion coaster.',
    media: 'Aluminum cans, carriers, shelf tags',
    lead: 'A pocket of midday sun for the neighborhood cooler.',
    brief:
      'Packed edge to edge inside glass coolers, beverage cans rarely face straight ahead. Solstice required an unmistakable mark that still registers brightly after a quarter turn.',
    heading: 'A dial around the curve',
    story:
      'We pared the emblem down to a bold vermilion ring bisected by crisp hairline meridians—half sun, half citrus slice. Matte yellow aluminum holds the wrap together so a full row reads like a continuous beam across the shelf.',
    caption: '330 ml matte yellow aluminum can series, daylight proof',
    detail:
      'On flat coasters and shipping trays, the geometric ring expands past the trim edge, translating effortlessly from cylinder to flat board using the same two spot inks.',
  },
  {
    id: 'heritage',
    layout: 'static',
    title: 'Heritage',
    year: 2025,
    role: 'YouTube creative, Storytelling',
    surface: '#f7f5ee',
    color: '#151515',
    alt: 'Misty emerald layered hills of Khagrachari in Bangladesh illuminated by warm golden sunrise light cutting through morning fog.',
    opening: '-opening',
    print: 'Golden sunrise drifting across terraced emerald hills of Khagrachari—featured visual direction for Tripura heritage and nature storytelling.',
    shelf: 'Editorial YouTube storytelling frame showcasing misty hills of Khagrachari, Bangladesh.',
    media: 'YouTube system, thumbnails, banners',
    lead: 'Tripura heritage, Bangladeshi nature, and community stories.',
    brief:
      'Our creative practice also explores Tripura heritage, Bangladeshi nature, and community stories through digital video. The channel needed a calm, unmistakable thumbnail and banner grammar that respects the land.',
    heading: 'Frames that breathe',
    story:
      'Rather than shouting neon outlines over rich landscapes, we pair bold archival serif-and-sans title locks with generous negative space and honest color grading straight from Khagrachari mornings.',
    caption: 'Khagrachari hills documentary frame, channel identity direction',
    detail:
      'Every thumbnail template balances one focal subject, a two-to-four-word hook, and clean warmth so episodes read clearly even at small mobile feed sizes.',
  },
  {
    id: 'petal',
    layout: 'bloom',
    title: 'Petal',
    year: 2024,
    role: 'Brand identity, Print system',
    surface: '#ffd1e4',
    color: '#82102a',
    alt: 'A glossy crimson anthurium flower resting inside a sculptural blush-pink cotton paper bag beside a wax-sealed deckle-edge card.',
    opening: '-opening',
    print: 'Tactile still life of a deep red anthurium stem nestled in a folded blush cotton carrier beside a burgundy wax-sealed note card.',
    shelf: 'Petal blush paper tote paired with crimson botanical stem and embossed cotton enclosure card.',
    media: 'Paper totes, wax seals, wrap, cards',
    lead: 'A tactile floral identity built to carry by hand.',
    brief:
      'Petal wraps fresh stems in heavy cotton stocks that crease differently every single time. The identity had to stay unmistakable even when folded, knotted, or tucked inside a coat.',
    heading: 'Folded from one stem',
    story:
      'Drawing directly from the glossy symmetry of an anthurium leaf, we paired soft blush paper with deep oxblood ink. Flat bags hold full typography, while care cards seal tightly under a stamped burgundy emblem.',
    caption: 'Blush cotton carrier, anthurium study, and wax-sealed enclosure',
    detail:
      'The tiny embossed wax seal is the first texture a recipient touches before unfolding the bouquet—a small physical signature replacing loud outer branding.',
  },
]

const HERO_IMAGES = {
  dynasty: '/src/assets/images/dynasty_spread_1797708346722.jpg',
  aura: '/src/assets/images/aura_cover_1797709359509.jpg',
  solstice: '/src/assets/images/solstice_cover_1797708345904.jpg',
  heritage: '/src/assets/images/heritage_cover_1797709357943.jpg',
  petal: '/src/assets/images/petal_cover_1797708347318.jpg',
  shujan: '/assets/aistudio/Person_seated_at_desk_a1668d16_2K_66b73085.jpg',
}

function editorialPlateSvg(title, subtitle, bg, fg, accent, seed = 0) {
  const shapes = Array.from({ length: 6 }, (_, i) => {
    const k = (i + seed) % 6
    const x = 60 + ((i * 113 + seed * 37) % 520)
    const y = 70 + ((i * 79 + seed * 29) % 300)
    const w = 90 + ((i * 41 + seed * 19) % 160)
    const h = 44 + ((i * 33 + seed * 23) % 120)
    if (k % 3 === 0)
      return `<circle cx="${x}" cy="${y}" r="${Math.min(w, h) * 0.58}" fill="${i % 2 ? accent : fg}" opacity="${i % 2 ? 0.92 : 0.14}"/>`
    if (k % 3 === 1)
      return `<rect x="${x - 50}" y="${y - 40}" width="${w}" height="${h}" fill="${i % 2 ? fg : accent}" opacity="${i % 2 ? 0.18 : 0.88}"/>`
    return `<line x1="${x - 70}" y1="${y}" x2="${x + w}" y2="${y - 36 + (i % 2) * 72}" stroke="${fg}" stroke-width="${3 + (i % 3) * 2}" opacity="0.5"/>`
  }).join('')
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
    <rect width="800" height="560" fill="${bg}"/>
    <g stroke="${fg}" stroke-opacity="0.12" stroke-width="1">
      <line x1="48" y1="0" x2="48" y2="560"/><line x1="752" y1="0" x2="752" y2="560"/>
      <line x1="0" y1="48" x2="800" y2="48"/><line x1="0" y1="512" x2="800" y2="512"/>
    </g>
    ${shapes}
    <text x="56" y="476" font-family="Archivo, Helvetica, sans-serif" font-weight="800" font-size="38" fill="${fg}" letter-spacing="-0.02em">${esc(title)}</text>
    <text x="56" y="502" font-family="Archivo, Helvetica, sans-serif" font-weight="500" font-size="14" fill="${fg}" opacity="0.72" letter-spacing="0.08em">${esc(subtitle.toUpperCase())}</text>
  </svg>`
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

const PLATE_PALETTES = {
  dynasty: ['#161513', '#f4efe6', '#ff542f'],
  aura: ['#1039a5', '#f4f8ff', '#ddff65'],
  solstice: ['#ffda36', '#14110f', '#e52e20'],
  heritage: ['#f2efe6', '#18241b', '#c68a3e'],
  petal: ['#ffd1e4', '#5c0c20', '#c31526'],
}

function assetUrl(file) {
  if (!file) return HERO_IMAGES.dynasty
  if (file.startsWith('/') || file.startsWith('data:') || file.startsWith('http')) return file
  if (HERO_IMAGES[file]) return HERO_IMAGES[file]

  const directHeroSuffixes = ['-thumb', '-index', '-shelf', '-load', '-opening', '-print']
  for (const id of Object.keys(HERO_IMAGES)) {
    if (directHeroSuffixes.some((suffix) => file === id + suffix)) return HERO_IMAGES[id]
  }

  const plateMatch = file.match(/^(dynasty|aura|solstice|heritage|petal)-(.+)$/)
  if (plateMatch) {
    const [, id, part] = plateMatch
    if (part === 'story' || part === 'use' || part === 'final' || part === 'proof' || part.startsWith('trial') || part.startsWith('leaf') || part === 'drummer') {
      return HERO_IMAGES[id]
    }
    const [bg, fg, accent] = PLATE_PALETTES[id]
    const seed = [...part].reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
    const labelMap = {
      process: ['Process Proof', 'Press sheet study'],
      desk: ['Worktable', 'Grid & ink notes'],
      cut1: ['Crop 01', 'Modular strip'],
      cut2: ['Crop 02', 'Overprint check'],
      floor: ['Exhibition', 'Ambient lighting'],
      detail: ['Close Detail', 'Material & edge'],
      peel: ['Swatch 01', 'Citrus rind hue'],
      bite: ['Swatch 02', 'Vermilion ink'],
      glass: ['Swatch 03', 'Translucency test'],
      silhouette: ['Study 02', 'Shadow plane'],
      snip: ['Bench 01', 'Trimmed stems'],
      tie: ['Bench 02', 'Knotted twine'],
      vase: ['Bench 03', 'Glass display'],
      field1: ['Field Note 01', 'Production check'],
      field2: ['Field Note 02', 'On-site scale'],
      field3: ['Field Note 03', 'Edge & finish'],
    }
    const [t, sub] = labelMap[part] || [id.toUpperCase(), part.replace(/-/g, ' ')]
    return editorialPlateSvg(t, `${id} · ${sub}`, bg, fg, accent, seed)
  }

  const studioPlates = {
    'dynasty-studio': ['Studio Dynasty', 'Shujan Bikash Tripura · Archive', '#141311', '#fff2a9', '#ff542f', 3],
    studio: ['Worktable', 'Silkscreens, paper & steel rules', '#191816', '#f7f5ee', '#ff542f', 11],
    ink: ['Cobalt Pull', 'Dry-roller test strip', '#0f2d7c', '#f4f8ff', '#ddff65', 5],
    bagel: ['09:12 AM', 'Morning desk ritual', '#23201b', '#ffda36', '#ff542f', 7],
    walk: ['10:36 AM', 'Street type archive', '#1c1b18', '#f7f5ee', '#ddff65', 13],
    records: ['15:08 PM', 'Reference shelf', '#181415', '#ffd1e4', '#e52e20', 17],
    pizza: ['Sign 01', 'Neon slice lettering', '#191010', '#ffe3d8', '#ff492c', 2],
    motors: ['Sign 02', 'Garage facade block type', '#0f2c7a', '#ddff65', '#ffffff', 6],
    shoes: ['Sign 03', 'Hand-brushed shopfront', '#122920', '#fff2a9', '#9de8b8', 9],
    deli: ['Awning 01', 'Corner deli sans', '#1e1c17', '#fff2a9', '#ff542f', 4],
    wash: ['Window 02', 'Painted glass script', '#0d2666', '#e8f1ff', '#ffda36', 8],
    fruit: ['Card 03', 'Marker price board', '#2a160c', '#ffda36', '#e52e20', 12],
    stamp1: ['BD 01', 'Khagrachari post', '#121110', '#fff2a9', '#ff542f', 1],
    stamp2: ['BD 02', 'Monograph seal', '#1039a5', '#f7f5ee', '#ddff65', 3],
    stamp3: ['BD 03', 'Edition mark', '#82102a', '#ffd1e4', '#f42435', 5],
    stamp4: ['BD 04', 'Archive stamp', '#1e1d1a', '#ffda36', '#ff542f', 7],
  }
  const spec = studioPlates[file]
  if (spec) return editorialPlateSvg(...spec)
  return HERO_IMAGES.dynasty
}

// The writing and controls share the order of the physical proofs.
const stories = {
  dynasty: {
    ink: '#ff492c',
    plate: '#151513',
    portrait: 'Vermilion red and matte black geometric silkscreen proofs arranged across dark slate stone.',
    processArt: '-process',
    finalArt: '-final',
    desk: 'Study sheets pairing solid vermilion planes, black wood-type bars, and crisp registration rules.',
    use: 'Hardcover Studio Dynasty monograph open across heavy uncoated archival stock.',
    question: 'How flexible can one studio grid be?',
    note: 'A house identity should never box in the work it presents. We started from two raw building blocks—vermilion ink and heavy black proportion—so every release speaks in the same voice while shifting pace freely.',
    draft: 'Block trials',
    process:
      'We printed half-scale silkscreen sheets and pinned them edge to edge under side window light. When five dense sheets ran together, the wall went heavy. Dropping an airy black-and-white spread snapped the whole sequence into focus.',
    options: [
      [
        'Rigid frame',
        'A boxed border keeps every element tidy yet squeezes out the momentum of the prints.',
      ],
      [
        'Heavy stack',
        'Two solid vermilion slabs placed side by side overpower the surrounding monograph pages.',
      ],
      [
        'Alternating beat',
        'Open slate margins balanced between sharp red planes and dense black blocks.',
      ],
    ],
    trial: 'Three runs across the table',
    challenge:
      'Every piece in the system has to land cleanly both from across a gallery wall and six inches off the desk.',
    lab: 'Tune the wall',
    instruction:
      'Shift the featured plate across the lineup. Pull the rhythm slider to reshape the wave bars and ring spacing.',
    object: 'Bound edition',
    application:
      'Opening the clothbound monograph flattens the modular blocks across both leaves. Vermilion edge strips act as instant chapter markers so readers can jump cleanly between brand, print, and campaign plates.',
    lesson:
      'Testing proofs side by side in miniature from day one saved weeks of guessing. Cadence only shows up once neighbors touch.',
    caption: 'Studio Dynasty monograph & screenprint suite',
  },
  aura: {
    ink: '#b2ffa8',
    plate: '#103ba2',
    portrait: 'Matte obsidian wireless earbuds, aluminum fast charger, desk stand, and braided cable on a cobalt architectural plinth.',
    processArt: '-process',
    finalArt: '-final',
    desk: 'Grid layouts mapping product cards, category headers, and mobile checkout hierarchy.',
    use: 'Wide storefront campaign frame pairing everyday essentials with cobalt geometry and lime highlights.',
    question: 'How do tech products stay approachable?',
    note: 'Online gadgets often drown inside crowded spec tables. We stripped noise away so buyers see silhouette, build quality, and price rhythm within two seconds.',
    draft: 'Mapping the grid',
    process:
      'We arranged hero bundles, fast chargers, and desk stands across uniform cobalt stages, locking headlines high overhead so product hardware owns the clean center frame.',
    trial: 'Three frames, one store',
    options: [
      [
        'Spec-heavy banner',
        'Crowded feature bullets compete directly with the product edges on small mobile screens.',
      ],
      [
        'Low headline',
        'Setting the title along the bottom crowds the coiled cable and shadow plane.',
      ],
      [
        'Overhead lock',
        'Placing the wordmark high clears every gadget silhouette and leaves fast room for action.',
      ],
    ],
    challenge: 'Clutter slows browsing—clean staging turns casual scrolling into confident exploring.',
    lab: 'Shift the headline',
    instruction:
      'Slide the title across the product frame. Toggle grid lines to inspect vertical alignment guides.',
    object: 'Ready to explore',
    application:
      'Consistent framing lets Aura & Gadgets drop new accessories into the storefront weekly without redesigning templates from scratch.',
    lesson:
      'Solving the hardest square social tile first kept the desktop storefront effortless and cohesive.',
    caption: 'Aura & Gadgets e-commerce hero visual',
  },
  solstice: {
    ink: '#ffcc23',
    plate: '#ed4921',
    portrait: 'Chilled matte yellow aluminum cans marked with vermilion circular dials beside fresh halved oranges.',
    desk: 'Wrap mockups testing circular dial proportions across curved 330 ml aluminum sleeves.',
    use: 'Three chilled Solstice botanical cans resting in crisp daylight on travertine stone.',
    question: 'What survives a quarter turn?',
    note: 'Standing beside a deli cooler teaches one honest rule: almost zero cans face directly forward. A label built solely for a flat mockup loses half its presence on a real shelf.',
    draft: 'Paper sleeves',
    process:
      'We cut three ring scales from matte yellow paper, taped each wrap around a chilled cylinder, and spun them slowly under daylight. Oversized circles clipped off the flanks, while tiny marks vanished two rows back.',
    options: [
      ['Small badge', 'Neat up close, yet invisible behind a fogged cooler door at three paces.'],
      ['Oversized dial', 'Bold straight on, though its outer arcs break cleanly off either edge.'],
      ['Balanced ring', 'Tight meridian divisions keep the circular icon readable across a wide spin.'],
    ],
    trial: 'A mark built for rotation',
    challenge: 'A can’s true front almost always faces thirty degrees off center.',
    lab: 'Spin the can',
    instruction:
      'Rotate the wrap left and right. Switch emblem proportions to see how far the circular dial stays legible.',
    object: 'Side by side',
    application:
      'Grouped three across on stone or wire shelving, the vermilion rings form a continuous visual pulse. Condensation droplets deepen the matte yellow tone into warm amber.',
    lesson:
      'A rinsed aluminum can and two strips of masking tape caught proportions no flat screen render ever exposed.',
    caption: 'Cooler shelf study, matte yellow cans',
  },
  heritage: {
    ink: '#dfff55',
    plate: '#1a1a19',
    portrait: 'Misty emerald layered hills of Khagrachari in Bangladesh illuminated by golden sunrise.',
    processArt: '-process',
    desk: 'Thumbnail sequence pairing Khagrachari hill horizons, woven textures, and clean story titles.',
    use: 'Documentary YouTube channel framing highlighting Tripura heritage and Bangladeshi nature.',
    question: 'How does a thumbnail respect the story?',
    note: 'Cultural storytelling thrives on honesty and atmosphere. Our channel identity favors clear focal subjects, natural light, and disciplined typography over loud gimmicks.',
    draft: 'Sequencing the feed',
    process:
      'We tested thumbnail strips side by side at real mobile feed size—balancing wide foggy hill vistas against intimate craft details so the channel grid flows like a visual journal.',
    trial: 'Testing the frame',
    options: [
      ['Heavy borders', 'Thick graphic strokes box in the landscape and reduce the open hill depth.'],
      ['Tiny center type', 'Looks refined full-screen yet turns unreadable on a phone home feed.'],
      [
        'Calm hook, clear horizon',
        'Generous open sky carries crisp 2–4 word titles while letting the misty ridges lead.',
      ],
    ],
    challenge: 'Even a quiet documentary frame earns clicks when hierarchy stays sharp.',
    lab: 'Flip the sequence',
    instruction:
      'Step through the mock-up spreads to review alternating pacing between landscape frames, typography plates, and story hooks.',
    object: 'On the channel',
    application:
      'Unified banners, lower-thirds, and thumbnail rules turn individual videos about Tripura heritage and community life into one recognizable creative archive.',
    lesson:
      'Letting honest natural color carry the mood makes cultural stories stay memorable far longer than clickbait neon.',
    caption: 'Khagrachari hills & cultural storytelling frame',
  },
  petal: {
    ink: '#f42435',
    plate: '#ac1020',
    portrait: 'A glossy crimson anthurium resting inside a blush cotton paper bag beside a burgundy wax seal.',
    desk: 'Cotton stock swatches, blush dye tests, and embossed seal proofs.',
    use: 'Soft blush carrier paired with deep crimson botanical stems and wax-sealed enclosure cards.',
    question: 'What stays elegant once folded?',
    note: 'Floral packaging lives in motion—tucked under an arm, creased at the top edge, and opened on a kitchen table. Every material needed to feel intentional both flat and crumpled.',
    draft: 'Cotton & wax',
    process:
      'We wrapped real stems in test sheets and checked which graphic beats survived the twist. Heavy blush paper held crisp structure while a centered wax seal gave hands an obvious place to pause.',
    trial: 'Testing the repeat',
    options: [
      [
        'Single stem',
        'A clean vertical mark that flips upside down half the time when carried home.',
      ],
      ['Tight rows', 'Balanced flat, yet one sharp crease hides an entire line of motifs.'],
      ['Half-drop', 'Staggered rows ensure a crisp petal motif peeks from nearly every fold.'],
    ],
    challenge: 'Even the folded corner of the tissue should feel like a quiet keepsake.',
    lab: 'Stamp a wrap',
    instruction:
      'Pick an ink shade and tune repeat density. Toggle half-drop and aligned grids to watch the wrap pattern adapt.',
    object: 'Tabletop arrival',
    application:
      'Off the street and onto a pale table, the blush bag opens gently to frame the glossy crimson bloom—restraint letting the living color lead.',
    lesson:
      'Starting with the most tactile object in the kit—crumpled cotton paper and warm wax—kept the digital guidelines crisp and grounded.',
    caption: 'Blush carrier and wax-sealed enclosure proof',
  },
}
