/* ============================================================================
   500 Waverly Ave — Penthouse 4  ·  Floor plan + furniture data
   ----------------------------------------------------------------------------
   ALL UNITS ARE INCHES. Origin top-left, x→east, y→south (north is up).
   Geometry traced from the published listing floor plan — the angled west
   wall, the diagonal stair wall, the balcony, and the bath/closet cluster all
   mirror the real unit. Labeled room dimensions come straight from the plan.
   Fine-tune any number here against your tape measure once you have the keys.
   ============================================================================ */

const p = (type, x, y, rot = 0) => ({ type, x, y, rot });   // center x,y in inches

/* =================== FLOORS =================== */
window.FLOORPLAN = {
  /* -------------------------------------------------- LOWER / MAIN LEVEL */
  main: {
    label: "Main Level",
    // Re-traced 1:1 against the Compass listing plan (balcony-on-top orientation,
    // matching this model). Key geometry: near-square NW corner; the west wall
    // leans slightly OUT going south (room widens toward the guest bath); the
    // whole SW wing is ANGLED — the guest bath/CL/W-D cluster runs at ~57° along
    // the facade, the entry sits on the angled face, and the kitchen wing tilts
    // ~14° with the galley OPEN to the living room. WIC sits south of the stairs.
    areas: [
      { kind: "indoor",  poly: [[68,70],[509,70],[509,346],[416,346],[416,408],[348,428],[176,384],[56,196]],
        label: "Living / Dining", dim: "24'11\" × 15'9\"", lx: 235, ly: 150 },
      { kind: "outdoor", poly: [[213,4],[509,4],[509,70],[213,70]],
        label: "Balcony", dim: "24'8\" × 5'0\"", lx: 370, ly: 30 },
    ],
    walls: [
      // primary bedroom box
      [368,70,368,205],[368,205,509,205],
      // angled wall by the stairs — the bedroom door opens here
      [368,205,345,217],
      // bedroom closet (CL)
      [451,205,451,242],[451,242,509,242],
      // en-suite bath (entered from the little hall west of it)
      [391,242,509,242],[391,242,391,346],[391,346,509,346],
      // stair box — kitchen wraps its west side, WIC below
      [342,300,390,300],[342,300,342,352],
      // WIC — south wing, below the stairs (east/south edges = exterior envelope)
      [348,352,416,352],[348,352,348,408],
      // angled guest bath + CL + W/D cluster along the SW facade (~57°).
      // SW long face = the exterior envelope; this is the inner (NE) face:
      [56,196,110,162],     // cluster north end-cap
      [110,162,230,350],    // cluster NE face (door gaps punched below)
      [176,384,230,350],    // cluster south end-cap (entry beyond)
      [107,276,161,242],    // bath | CL divider
      [137,322,191,288],    // CL | W/D divider
    ],
    windows: [
      [100,70,188,70],   // living glass, west of the balcony
      [213,70,335,70],   // living glass / balcony doors
      [368,70,470,70],   // bedroom glass / balcony door
      [64,108,59,164],   // window on the west wall (leans slightly out)
    ],
    doors: [
      { x:178, y:385, r:30, a0:180, a1:264, gap:[178,385,206,392] },            // entry (on the angled SW face)
      { x:366, y:206, r:28, a0:268, a1:358, gap:[368,205,345,217] },            // bedroom (angled wall)
      { x:391, y:280, r:26, a0:268, a1:358, gap:[391,250,391,280] },            // en-suite bath (from hall)
      { x:354, y:352, r:26, a0:2,   a1:88,  gap:[352,352,378,352] },            // WIC (from hall)
      { x:462, y:205, r:24, a0:2,   a1:92,  gap:[460,205,492,205] },            // bedroom CL
      { x:140, y:208, r:24, a0:-33, a1:57,  gap:[140,208,156,234] },            // guest bath (angled cluster)
      { x:166, y:251, r:22, a0:-33, a1:57,  gap:[166,251,183,276] },            // coat CL (angled cluster)
      { x:196, y:297, r:22, a0:-33, a1:57,  gap:[196,297,212,322] },            // W/D closet (angled cluster)
    ],
    fixtures: [
      { kind:"stairs",   x:342, y:300, w:48,  h:52, rot:90, dir:"up", label:"UP" },
      // angled OPEN galley kitchen (~14°, per the listing): sink island faces the
      // living room — no wall on that side — tall fridge return ties it to the
      // range run along the angled south facade.
      { kind:"island",   x:243, y:302, w:80,  h:40, rot:14 },       // waterfall peninsula w/ sink
      { kind:"counter",  x:217, y:388, w:95,  h:18, rot:14 },       // range run on the angled wall
      { kind:"appliance",x:230, y:385, w:30,  h:14, rot:14, label:"" },  // range / cooktop
      { kind:"counter",  x:314, y:332, w:17,  h:56, rot:14 },       // tall-cabinet return to the peninsula
      { kind:"appliance",x:315, y:336, w:15,  h:22, rot:14, label:"R" }, // fridge in the return
      // angled guest bathroom (in the SW cluster)
      { kind:"tub",      x:81,  y:197, w:30,  h:58, rot:-33 },      // tub along the facade wall
      { kind:"vanity",   x:89,  y:181, w:34,  h:13, rot:-33 },
      { kind:"toilet",   x:134, y:235, rot:-33 },
      // stacked W/D in the cluster's south room
      { kind:"wd",       x:157, y:305, w:34,  h:40, rot:-33, label:"" },
      // en-suite bath: shower in the SW, vanity along the north wall, toilet on the east
      { kind:"shower",   x:395, y:296, w:42,  h:48 },
      { kind:"vanity",   x:444, y:246, w:62,  h:16 },
      { kind:"toilet",   x:487, y:300 },
    ],
    labels: [
      { text:"Primary Bedroom", sub:"11'11\" × 10'0\"", x:455, y:186 },
      { text:"Kitchen",         sub:"9'10\" × 8'2\"",  x:262, y:356 },
      { text:"WIC",             sub:"",                x:382, y:382 },
      { text:"CL",              sub:"",                x:480, y:223 },
      { text:"Bath",            sub:"",                x:450, y:300 },
      { text:"Bath",            sub:"",                x:104, y:224 },
      { text:"CL",              sub:"",                x:148, y:262 },
      { text:"W/D",             sub:"",                x:180, y:302 },
      { text:"Entry",           sub:"",                x:214, y:370 },
    ],
  },

  /* -------------------------------------------------- UPPER / ROOF LEVEL */
  roof: {
    label: "Roof Deck",
    areas: [
      { kind: "outdoor", poly: [[20,40],[440,40],[440,470],[120,470],[20,360]],
        label: "Terrace", dim: "33'6\" × 25'3\"", lx: 200, ly: 175 },
      { kind: "indoor",  poly: [[250,320],[410,320],[410,470],[250,470]],
        label: "", dim: "", lx: 330, ly: 360 },
    ],
    walls: [
      [250,320,410,320],[250,320,250,470],[410,320,410,470],
    ],
    windows: [],
    doors: [
      { x:290, y:320, r:26, a0:92, a1:182, gap:[256,320,290,320] },  // terrace door off the landing
    ],
    fixtures: [
      { kind:"stairs",   x:298, y:352, w:64, h:104, dir:"down", label:"DN" },
      { kind:"planters", x:70,  y:46,  w:160, h:18 },
      { kind:"planters", x:280, y:46,  w:150, h:18 },
      { kind:"planters", x:418, y:140, w:18,  h:130 },
    ],
    labels: [
      { text:"Landing", sub:"office nook", x:274, y:436 },
    ],
  },
};

/* =================== FURNITURE CATALOG ===================
   render = how it's drawn · w,h inches · solid:false = rug/decor (no overlap flag)
*/
window.CATALOG = {
  /* Bedroom */
  bed_queen:    { name:"Queen Bed",        cat:"Bedroom", w:60,  h:80,  fill:"#dcc8aa", render:"bed" },
  bed_king:     { name:"King Bed",         cat:"Bedroom", w:76,  h:80,  fill:"#dcc8aa", render:"bed" },
  nightstand:   { name:"Nightstand",       cat:"Bedroom", w:22,  h:16,  fill:"#a9805a", render:"box" },
  dresser:      { name:"Dresser",          cat:"Bedroom", w:60,  h:20,  fill:"#a9805a", render:"drawers" },
  wardrobe:     { name:"Wardrobe",         cat:"Bedroom", w:48,  h:24,  fill:"#9c7b57", render:"drawers" },

  /* Living */
  sectional:    { name:"Sectional (L)",    cat:"Living",  w:112, h:84,  fill:"#8c9a93", render:"sectional" },
  sofa3:        { name:"3-Seat Sofa",      cat:"Living",  w:84,  h:38,  fill:"#8c9a93", render:"sofa" },
  loveseat:     { name:"Loveseat",         cat:"Living",  w:60,  h:35,  fill:"#8c9a93", render:"sofa" },
  armchair:     { name:"Accent Chair",     cat:"Living",  w:32,  h:32,  fill:"#b08968", render:"armchair" },
  coffee_table: { name:"Coffee Table",     cat:"Living",  w:48,  h:24,  fill:"#7a5c3e", render:"box" },
  side_table:   { name:"Side Table",       cat:"Living",  w:20,  h:20,  fill:"#7a5c3e", render:"round" },
  console_tv:   { name:"Media + TV",       cat:"Living",  w:64,  h:16,  fill:"#5f4634", render:"media" },
  bookshelf:    { name:"Bookshelf",        cat:"Living",  w:36,  h:12,  fill:"#94714c", render:"shelf" },

  /* Dining */
  dining6:      { name:"Dining Table (6)", cat:"Dining",  w:72,  h:38,  fill:"#8a6240", render:"table" },
  dining8:      { name:"Dining Table (8)", cat:"Dining",  w:96,  h:40,  fill:"#8a6240", render:"table" },
  dining_round: { name:"Round Table",      cat:"Dining",  w:54,  h:54,  fill:"#8a6240", render:"round" },
  dining_chair: { name:"Dining Chair",     cat:"Dining",  w:18,  h:20,  fill:"#6b7280", render:"chair" },
  bar_stool:    { name:"Bar Stool",        cat:"Dining",  w:16,  h:16,  fill:"#6b7280", render:"round" },

  /* Office / Storage */
  desk:         { name:"Desk",             cat:"Office",  w:48,  h:24,  fill:"#9c7b57", render:"box" },
  desk_compact: { name:"Compact Desk",     cat:"Office",  w:42,  h:20,  fill:"#9c7b57", render:"box" },
  office_chair: { name:"Rolling Chair",    cat:"Office",  w:24,  h:24,  fill:"#3f4756", render:"round" },
  task_chair:   { name:"Task Chair (Aeron)",cat:"Office", w:27,  h:27,  fill:"#3f4756", render:"round" },
  monitor:      { name:"Monitor",          cat:"Office",  w:20,  h:8,   fill:"#2f3540", render:"box", solid:false },
  file_cabinet: { name:"File Cabinet",     cat:"Office",  w:16,  h:18,  fill:"#6b7280", render:"drawers" },
  wic_shelf:    { name:"Closet Shelving",  cat:"Storage", w:30,  h:14,  fill:"#b8a88f", render:"shelf" },
  wic_island:   { name:"Closet Island",    cat:"Storage", w:40,  h:22,  fill:"#bba98c", render:"drawers" },

  /* Outdoor */
  out_sofa:     { name:"Outdoor Sofa",     cat:"Outdoor", w:78,  h:34,  fill:"#7d8a76", render:"sofa" },
  out_chair:    { name:"Outdoor Chair",    cat:"Outdoor", w:28,  h:28,  fill:"#7d8a76", render:"armchair" },
  out_lounge:   { name:"Chaise Lounge",    cat:"Outdoor", w:28,  h:74,  fill:"#7d8a76", render:"box" },
  out_dining:   { name:"Outdoor Dining",   cat:"Outdoor", w:60,  h:36,  fill:"#8a7a5c", render:"table" },
  out_coffee:   { name:"Outdoor Coffee",   cat:"Outdoor", w:40,  h:22,  fill:"#8a7a5c", render:"box" },
  grill:        { name:"Grill",            cat:"Outdoor", w:30,  h:24,  fill:"#3f4756", render:"box" },

  /* Decor */
  rug_8x10:     { name:"Rug 8×10",         cat:"Decor",   w:96,  h:120, fill:"#d9cfc0", render:"rug",     solid:false },
  rug_6x9:      { name:"Rug 6×9",          cat:"Decor",   w:72,  h:108, fill:"#d9cfc0", render:"rug",     solid:false },
  rug_5x8:      { name:"Rug 5×8",          cat:"Decor",   w:60,  h:96,  fill:"#d9cfc0", render:"rug",     solid:false },
  rug_round:    { name:"Round Rug",        cat:"Decor",   w:84,  h:84,  fill:"#d9cfc0", render:"ruground",solid:false },
  plant:        { name:"Plant",            cat:"Decor",   w:18,  h:18,  fill:"#5b8a5b", render:"plant",   solid:false },
  planter:      { name:"Planter",          cat:"Decor",   w:22,  h:22,  fill:"#6b8e5a", render:"plant",   solid:false },
};

/* =================== LAYOUT BUILDING BLOCKS =================== */
const C = {
  bedroom: [
    // Bed on the INSIDE (west) interior wall — the exterior east wall runs a little
    // off-square and the corner windows take the north/east, so the headboard goes on
    // the true wall. Queen + frame, two nightstands flanking, facing the windows.
    p("rug_8x10",    420, 138),
    p("bed_queen",   408, 138, 90),     // headboard on the west wall, foot toward the windows
    p("nightstand",  384, 96,  90),
    p("nightstand",  384, 180, 90),
  ],
  bedroomDesk: [
    // Same inside-wall queen + two nightstands, plus a compact desk in the NE corner
    // tucked under the corner windows with a task chair (the "Bedroom Office" layout).
    p("rug_8x10",    420, 138),
    p("bed_queen",   408, 138, 90),
    p("nightstand",  384, 96,  90),
    p("nightstand",  384, 180, 90),
    p("desk_compact",466, 82),          // desk in the NE corner under the corner windows
    p("task_chair",  466, 112),         // task chair / Aeron in front
  ],
  wic: [
    p("wic_shelf",   356, 370, 90),     // double-hang along the WIC's west wall…
    p("wic_shelf",   356, 400, 90),
    p("wic_shelf",   404, 370, 90),     // …and the east wall
    p("wic_shelf",   149, 282, -33),    // coat/linen closet in the angled cluster
  ],
  dining: [
    p("rug_5x8",     262, 268),
    p("dining6",     262, 268),
    p("dining_chair",234, 248, 180), p("dining_chair",262, 248, 180), p("dining_chair",290, 248, 180),
    p("dining_chair",234, 288),      p("dining_chair",262, 288),      p("dining_chair",290, 288),
  ],
  balcony: [
    p("out_coffee",  266, 36),
    p("out_chair",   230, 36,  90),
    p("out_chair",   302, 36, -90),
    // cluster of greenery massed in the far-right (east) corner of the balcony
    p("plant",       480, 18),
    p("plant",       480, 42),
    p("plant",       462, 58),
    p("plant",       458, 26),
    p("plant",       440, 44),
    p("plant",       444, 18),
  ],
  livingSectional: [
    // TV zone: wall-mounted TV (media console) on the east wall, L-sectional
    // facing it with the coffee table 16" in front; the angled window wall (NW)
    // stays clear for light — reading chairs sit just inside it, books go on the
    // solid WIC wall (the room's one long interior wall).
    p("console_tv",  360, 130, 90),     // TV mounted on the east wall, above the door
    p("rug_8x10",    240, 162),
    p("sectional",   228, 160, 270),    // L faces east toward the TV
    p("coffee_table",310, 160),         // ~16" seat-to-table gap, centred on the sofa
    p("armchair",    150, 142, -20),    // reading pair by the west windows
    p("armchair",    112, 105,  25),
    p("side_table",  152, 108),
    p("plant",        80,  95),         // greenery at the window corner
    p("bookshelf",   361, 184, 90),     // books on the bedroom wall, below the TV
    p("bookshelf",   350, 270, 90),     // low spine at the hall opening
    p("bookshelf",   133, 180, 57),     // shelf against the angled bath wall
    p("plant",       335, 205),
  ],
  livingTwoSofa: [
    p("rug_8x10",    235, 162),
    p("sofa3",       215, 126),
    p("loveseat",    300, 172, -90),
    p("coffee_table",245, 162),
    p("armchair",    150, 120, 30),
    p("console_tv",  360, 130, 90),
    p("bookshelf",   361, 184, 90),
    p("bookshelf",   350, 270, 90),
    p("plant",       338, 196),
  ],
  livingFacing: [
    p("rug_8x10",    240, 162),
    p("sofa3",       240, 116),         // north sofa, faces in
    p("loveseat",    240, 210, 180),    // south sofa, faces in
    p("coffee_table",240, 162),
    p("armchair",    158, 162, 90),     // end chair toward the TV
    p("console_tv",  360, 130, 90),
    p("bookshelf",   361, 184, 90),
    p("bookshelf",   350, 270, 90),
    p("plant",       338, 196),
  ],
  livingReading: [
    p("rug_8x10",    245, 162),
    p("sofa3",       180, 162, 270),    // faces east toward the TV
    p("armchair",    278, 122, 200),
    p("armchair",    278, 202, 160),
    p("coffee_table",252, 162),
    p("console_tv",  360, 130, 90),
    p("bookshelf",   361, 184, 90),     // books on the bedroom wall…
    p("bookshelf",   350, 270, 90),     // …a spine at the hall opening…
    p("bookshelf",   133, 180, 57),     // …and along the angled bath wall
    p("plant",       330, 118),
  ],
  livingEntertainer: [
    p("rug_8x10",    245, 168),
    p("sectional",   245, 162, 180),
    p("armchair",    130, 120, -30),
    p("armchair",    323, 200, -90),
    p("coffee_table",325, 162),
    p("console_tv",  360, 130, 90),
    p("bookshelf",   350, 270, 90),
    p("plant",       338, 118),
  ],
  diningLarge: [
    p("rug_6x9",     258, 258, 90),
    p("dining8",     258, 258),
    p("dining_chair",228, 236, 180), p("dining_chair",258, 236, 180), p("dining_chair",288, 236, 180),
    p("dining_chair",228, 280),      p("dining_chair",258, 280),      p("dining_chair",288, 280),
    p("dining_chair",210, 258, 90),  p("dining_chair",306, 258, -90),
  ],
  // office INSIDE the enclosed roof landing (the stair-bulkhead room), tucked into
  // the NE corner against the window — sheltered & climate-controlled, not exposed
  roofOffice: [
    p("desk_compact",386, 332),         // 42"×20" — fits the ~48" landing bay with margin
    p("monitor",     386, 328),         // on the desk, against the north wall/window
    p("task_chair",  386, 366),         // Aeron-sized; tucks under, base sits ~14" proud
    p("file_cabinet",398, 392),         // mobile pedestal down the east wall
    p("bookshelf",   402, 420, 90),     // slim shelving down the east wall
  ],
  roofTerrace: [
    // lounge conversation (NW)
    p("rug_round",   150, 150),
    p("dining_round",150, 150),
    p("out_chair",   108, 150,  90), p("out_chair", 192, 150, -90),
    p("out_chair",   150, 108, 180), p("out_chair", 150, 192),
    // sun loungers (W)
    p("out_lounge",  175, 250, 10),
    p("out_lounge",  175, 330, 10),
    // dining (NE)
    p("out_dining",  370, 150),
    p("out_chair",   322, 150,  90), p("out_chair", 418, 150, -90),
    p("out_chair",   370, 104, 180), p("out_chair", 370, 196),
    // grill + greenery
    p("grill",        95, 330),
    p("plant",        60, 250),
    p("planter",     420, 360),
    p("planter",     150,  90),         // lounge backdrop / wood element
  ],
};
// full roof = office nook in the landing + terrace; bedroom-office layout drops the office
C.roof = [ ...C.roofOffice, ...C.roofTerrace ];

/* =================== PRESETS =================== */
const oneBed = (living, dining=C.dining, bedroom=C.bedroom) =>
  [ ...bedroom, ...C.wic, ...living, ...dining, ...C.balcony ];

window.PRESETS = {
  suggested: {
    name: "Feng Shui · Sectional",
    desc: "Recommended — command-position bed, L-sectional + TV wall, dining for 6.",
    main: oneBed(C.livingSectional), roof: [ ...C.roof ],
  },
  twoSofa: {
    name: "L-Sofas",
    desc: "Sofa + loveseat in an L — flexible, easy to rearrange for parties.",
    main: oneBed(C.livingTwoSofa), roof: [ ...C.roof ],
  },
  facing: {
    name: "Facing Sofas",
    desc: "Two sofas across a coffee table — conversation-first, great for hosting.",
    main: oneBed(C.livingFacing), roof: [ ...C.roof ],
  },
  reading: {
    name: "Reading Lounge",
    desc: "Sofa + two armchairs + a wall of books — leans into the book collection.",
    main: oneBed(C.livingReading), roof: [ ...C.roof ],
  },
  entertainer: {
    name: "Entertainer",
    desc: "Sectional, extra lounge chairs and a table for 8 — built for dinners.",
    main: oneBed(C.livingEntertainer, C.diningLarge), roof: [ ...C.roof ],
  },
  bedroomOffice: {
    name: "Bedroom Office",
    desc: "Desk in the bedroom (bed still in command position) — keeps work out of the living room; roof landing left open.",
    main: oneBed(C.livingSectional, C.dining, C.bedroomDesk), roof: [ ...C.roofTerrace ],
  },
};
window.PRESET_ORDER = ["suggested", "twoSofa", "facing", "reading", "entertainer", "bedroomOffice"];

/* the seed layout used on first load / reset */
window.DEFAULT_LAYOUT = { main: window.PRESETS.suggested.main, roof: window.PRESETS.suggested.roof };
