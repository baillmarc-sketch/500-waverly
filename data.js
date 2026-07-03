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
        label: "Living / Dining", dim: "24'11\" × 15'9\"", lx: 330, ly: 200 },
      { kind: "outdoor", poly: [[213,10],[509,10],[509,70],[213,70]],
        label: "Balcony", dim: "24'8\" × 5'0\"", lx: 370, ly: 33 },
    ],
    walls: [
      // primary bedroom box — 10'0" deep to the door, per tape + plan
      [368,70,368,190],[368,190,509,190],
      // angled wall by the stairs — the bedroom door opens here
      [368,190,343,204],
      // bedroom CL (reach-in) over the en-suite, east column
      [455,190,455,230],[455,230,509,230],
      // en-suite bath — narrowed to the east column (x455-509) so the WALK-IN CLOSET
      // fits beside it: bedroom + WIC + bath are ONE suite behind the bedroom's wall
      [455,230,455,346],[455,346,509,346],
      // WIC — inside the suite: below the bedroom, west of the bath, east of the stairs
      [390,190,390,346],[390,346,455,346],
      // stair box — kitchen wraps its west side, hall to the east, WIC below
      [342,300,390,300],[342,300,342,352],[390,300,390,352],
      // guest bath + CL + W/D: a tapered wedge along the SW facade (shallow at the
      // bath, deeper at the closets), matching the plan — not a uniform strip
      [62,204,150,242],     // bath's living-side wall (~23°)
      [178,254,208,270],    // CL block juts NE past the sliding bath door
      [208,270,176,384],    // CL + W/D face toward the entry hall
      [150,242,107,272],    // bath | CL divider (wall to facade)
      [199,302,121,297],    // CL | W/D divider (wall to facade)
    ],
    windows: [
      [100,70,188,70],   // living glass, west of the balcony
      [213,70,296,70],   // living glass (balcony door notch beyond)
      [424,70,470,70],   // bedroom glass
      [509,152,509,186], // bedroom east window
    ],
    doors: [
      { x:178, y:385, r:35, a0:180, a1:264, gap:[178,385,213,394] },            // entry (~36", on the angled SW face)
      { x:300, y:70,  r:32, a0:92,  a1:178, gap:[300,70,334,70] },              // balcony door
      { x:342, y:204, r:30, a0:8,   a1:98,  gap:[368,190,341,205] },            // bedroom (angled wall, swings into the hall)
      { x:408, y:190, r:28, a0:8,   a1:98,  gap:[408,190,438,190] },            // WIC (from the bedroom)
      { x:455, y:288, r:26, a0:182, a1:272, gap:[455,262,455,292] },            // en-suite bath (from the WIC)
      { x:468, y:190, r:24, a0:8,   a1:98,  gap:[468,190,498,190] },            // bedroom CL (reach-in)
      { x:150, y:242, r:0,  a0:0,   a1:0,   gap:[150,242,178,254] },            // guest bath — SLIDING door (r:0)
      { x:204, y:284, r:22, a0:-80, a1:10, gap:[204,284,198,300] },             // coat CL (opens to the entry hall)
      { x:184, y:354, r:22, a0:-80, a1:10, gap:[184,354,179,372] },             // W/D closet (opens to the entry hall)
    ],
    fixtures: [
      { kind:"stairs",   x:342, y:300, w:48,  h:52, rot:90, dir:"up", label:"UP" },
      // angled OPEN galley kitchen (~14°, per the listing): sink island faces the
      // living room — no wall on that side — tall fridge return ties it to the
      // range run along the angled south facade.
      { kind:"island",   x:247, y:316, w:80,  h:40, rot:14 },       // waterfall peninsula — east end meets the return
      { kind:"counter",  x:217, y:388, w:95,  h:18, rot:14 },       // range run on the angled wall
      { kind:"appliance",x:230, y:385, w:30,  h:14, rot:14, label:"" },  // range / cooktop
      { kind:"counter",  x:303, y:343, w:17,  h:56, rot:14 },       // tall-cabinet return: peninsula down to the counter
      { kind:"appliance",x:304, y:352, w:15,  h:22, rot:14, label:"R" }, // fridge in the return
      // guest bathroom (in the tapered SW wedge)
      { kind:"tub",      x:107, y:222, w:28,  h:50, rot:-67 },      // tub along the bath's inner wall
      { kind:"vanity",   x:128, y:234, w:24,  h:12, rot:23 },       // basin against the living-side wall
      { kind:"toilet",   x:122, y:254, rot:-67 },
      // stacked W/D in the cluster's south room
      { kind:"wd",       x:148, y:305, w:34,  h:40, rot:-33, label:"" },
      // en-suite bath (east column): shower at the south, vanity + toilet on the east
      { kind:"shower",   x:463, y:298, w:42,  h:46 },
      { kind:"vanity",   x:495, y:250, w:12,  h:34 },
      { kind:"toilet",   x:474, y:242 },
    ],
    labels: [
      { text:"Primary Bedroom", sub:"11'11\" × 10'0\"", x:438, y:182 },
      { text:"Kitchen",         sub:"9'10\" × 8'2\"",  x:272, y:372 },
      { text:"WIC",             sub:"",                x:421, y:272 },
      { text:"CL",              sub:"",                x:483, y:210 },
      { text:"Bath",            sub:"",                x:478, y:308 },
      { text:"Bath",            sub:"",                x:118, y:240 },
      { text:"CL",              sub:"",                x:160, y:283 },
      { text:"W/D",             sub:"",                x:165, y:336 },
      { text:"Entry",           sub:"",                x:214, y:370 },
    ],
  },

  /* -------------------------------------------------- UPPER / ROOF LEVEL */
  roof: {
    label: "Roof Deck",
    // Sized to the plan: terrace 33'6" × 25'3" at the deepest point beside the
    // bulkhead; angled SW edge; the tall stair bulkhead (96×195) PROTRUDES south
    // of the terrace and stacks directly over the main level's stair shaft.
    areas: [
      { kind: "outdoor", poly: [[125,129],[527,129],[527,377],[432,377],[432,294],[336,294],[336,437],[125,344]],
        label: "Terrace", dim: "33'6\" × 25'3\"", lx: 250, ly: 232 },
      { kind: "indoor",  poly: [[336,294],[432,294],[432,489],[336,489]],
        label: "", dim: "", lx: 384, ly: 470 },
    ],
    walls: [
      [380,294,380,430],   // stair divider inside the bulkhead
    ],
    windows: [
      [344,294,372,294],   // landing window looking over the terrace (water tower)
    ],
    doors: [
      { x:336, y:317, r:26, a0:2, a1:88, gap:[336,317,336,349] },  // terrace door, west wall of the bulkhead
    ],
    fixtures: [
      { kind:"stairs",   x:384, y:302, w:44, h:150, dir:"down", label:"DN" },  // stacks over the lower flight
      { kind:"planters", x:140, y:135, w:100, h:18 },
      { kind:"planters", x:300, y:135, w:100, h:18 },
      { kind:"planters", x:508, y:255, w:18,  h:105 },
    ],
    labels: [
      { text:"Landing", sub:"office nook", x:358, y:392 },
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
  dining_chair: { name:"Dining Chair",     cat:"Dining",  w:18,  h:20,  fill:"#9aa1ab", render:"chair" },
  bar_stool:    { name:"Bar Stool",        cat:"Dining",  w:16,  h:16,  fill:"#9aa1ab", render:"round" },

  /* Office / Storage */
  desk:         { name:"Desk",             cat:"Office",  w:48,  h:24,  fill:"#9c7b57", render:"box" },
  desk_compact: { name:"Compact Desk",     cat:"Office",  w:42,  h:20,  fill:"#9c7b57", render:"box" },
  office_chair: { name:"Rolling Chair",    cat:"Office",  w:24,  h:24,  fill:"#7c8494", render:"round" },
  task_chair:   { name:"Task Chair (Aeron)",cat:"Office", w:27,  h:27,  fill:"#7c8494", render:"round" },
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
  grill:        { name:"Grill",            cat:"Outdoor", w:30,  h:24,  fill:"#7c8494", render:"box" },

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
    // off-square and the windows take the north/east, so the headboard goes on the
    // true wall. Group sits 12" north so the door path stays clear; low dresser
    // under the east window per the design brief.
    p("rug_8x10",    428, 128, 90),
    p("bed_queen",   408, 124, 90),     // headboard on the west wall, foot toward the windows
    p("nightstand",  384, 82,  90),
    p("nightstand",  384, 166, 90),
    p("dresser",     498, 150, 90),     // low dresser under the east window
    p("plant",       398, 84),          // fills the NW glass corner
  ],
  bedroomDesk: [
    // Same inside-wall queen + two nightstands, plus a compact desk in the NE corner
    // tucked under the window with a task chair (the "Bedroom Office" layout).
    p("rug_8x10",    428, 128, 90),
    p("bed_queen",   408, 124, 90),
    p("nightstand",  384, 82,  90),
    p("nightstand",  384, 166, 90),
    p("desk_compact",466, 82),          // desk under the bedroom window
    p("task_chair",  466, 112),         // task chair / Aeron in front
    p("dresser",     498, 150, 90),     // low dresser under the east window
  ],
  wic: [
    p("wic_shelf",   399, 236, 90),     // double-hang along the WIC's west wall…
    p("wic_shelf",   399, 310, 90),
    p("wic_shelf",   446, 232, 90),     // …and the east wall (clear of the bath door)
    p("wic_shelf",   152, 281, -57),    // coat/linen closet in the angled guest cluster
  ],
  dining: [
    // Pulled north of the island so its south side stays a ~27" serving/buffet
    // aisle (the island IS the dinner-party sideboard); 3 north + 2 end chairs,
    // the 6th pulls up from the desk or island side for parties.
    p("rug_5x8",     262, 256, 90),
    p("dining6",     262, 258),
    p("dining_chair",234, 228, 180), p("dining_chair",262, 228, 180), p("dining_chair",290, 228, 180),
    p("dining_chair",216, 258, 90),  p("dining_chair",308, 258, -90),
    p("dining_chair",262, 292),      // 6th seat, south side — pulls up from the buffet aisle for dinners
  ],
  balcony: [
    p("out_coffee",  266, 36),
    p("out_chair",   230, 36,  90),
    p("out_chair",   302, 36, -90),
    // cluster of greenery massed in the far-right (east) corner of the balcony
    p("plant",       480, 22),
    p("plant",       480, 42),
    p("plant",       462, 58),
    p("plant",       458, 26),
    p("plant",       440, 44),
    p("plant",       444, 22),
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
    p("armchair",    150, 145, -20),    // reading pair by the west windows
    p("armchair",    108, 102,  25),
    p("side_table",  150, 105),
    p("plant",        78,  92),         // greenery at the window corner
    p("bookshelf",   361, 184, 90),     // books on the bedroom wall, below the TV
    p("bookshelf",   366, 294),         // backed onto the stair box, facing the hall
    p("bookshelf",   105, 209, 23),     // shelf against the angled bath wall
    p("plant",       335, 205),
  ],
  livingFengShui: [
    // Feng Shui command layout (consultant): the sofa backs WEST — not the SW
    // entry — so arriving chi rides its flank into the room instead of hitting
    // furniture; it faces the TV on the solid bedroom wall. The sculptural lounge
    // chair sits in the NW window light; the "host" chair commands the widest
    // sweep of the room. Bookshelves double as cures at the two poison corners
    // (the stair box and the angled bath face); plants soften both.
    p("console_tv",  360, 150, 90),     // TV on the solid bedroom wall (behind the bed's foot-half)
    p("rug_8x10",    255, 145, 90),
    p("sofa3",       225, 145, 270),    // back west, faces east to the TV
    p("coffee_table",291, 145),         // ~18" off the sofa seat
    p("armchair",    324, 180, 225),    // host seat — widest command of the room
    p("armchair",    125, 128, -25),    // NW window lounge (the shearling chair)
    p("side_table",  102, 162),
    p("bookshelf",   358, 290),         // cures the stair-box corner
    p("bookshelf",   105, 209, 23),     // book run on the angled bath face
    p("plant",        78,  95),         // NW corner (Helpful People) + softens the bay
    p("plant",       340, 286),         // cures the stair-box poison corner
  ],
  livingTwoSofa: [
    // Decorator "Two-Sofa Conversation": sofa + loveseat in an L around a central
    // table, an accent chair closing the third side — conversation-first, TV in view.
    p("console_tv",  360, 130, 90),
    p("rug_8x10",    235, 162),
    p("sofa3",       220, 120),         // north sofa, faces south into the group
    p("loveseat",    298, 168, -90),    // east loveseat, faces west (sees the TV)
    p("armchair",    165, 192, 40),     // SW accent chair closes the U
    p("coffee_table",245, 160),
    p("side_table",  292, 122),         // lamp, between sofa and loveseat
    p("plant",        78,  95),         // NW glass corner
    p("bookshelf",   361, 184, 90),
    p("bookshelf",   366, 294),
    p("bookshelf",   105, 209, 23),     // book run on the angled bath wall
    p("plant",       338, 200),
  ],
  livingFacing: [
    p("rug_8x10",    240, 162),
    p("sofa3",       240, 116),         // north sofa, faces in
    p("loveseat",    240, 200, 180),    // south sofa, faces in
    p("coffee_table",240, 162),
    p("armchair",    158, 162, 90),     // end chair toward the TV
    p("console_tv",  360, 130, 90),
    p("bookshelf",   361, 184, 90),
    p("bookshelf",   366, 294),
    p("plant",       338, 196),
  ],
  livingReading: [
    p("rug_8x10",    245, 162),
    p("sofa3",       180, 162, 270),    // faces east toward the TV
    p("armchair",    278, 122, 200),
    p("armchair",    274, 192, 160),
    p("coffee_table",252, 162),
    p("console_tv",  360, 130, 90),
    p("bookshelf",   361, 184, 90),     // books on the bedroom wall…
    p("bookshelf",   366, 294),         // …backed onto the stair box…
    p("bookshelf",   105, 209, 23),     // …and along the angled bath wall
    p("plant",       330, 118),
  ],
  livingEntertainer: [
    // Decorator "Entertainer for 8": deep sectional + two pull-up lounge chairs.
    p("console_tv",  360, 130, 90),
    p("rug_8x10",    245, 168),
    p("sectional",   245, 162, 180),   // deep L, opens toward TV + room center
    p("armchair",    130, 120, -30),   // NW window lounge
    p("armchair",    330, 190, -90),   // pull-up chair near the dining edge
    p("coffee_table",325, 162),
    p("side_table",  120, 160),        // floor/table lamp corner
    p("plant",        78,  95),
    p("plant",       338, 118),
    p("bookshelf",   361, 184, 90),
    p("bookshelf",   366, 294),
  ],
  diningLarge: [
    // 96" table set for 8 — 5 daily, the south "party row" pulls up from the buffet
    // aisle for dinners (the island's south counter is the sideboard).
    p("rug_6x9",     266, 248, 90),
    p("dining8",     266, 248),
    p("dining_chair",230, 218, 180), p("dining_chair",266, 218, 180), p("dining_chair",302, 218, 180),
    p("dining_chair",206, 248, 90),  p("dining_chair",326, 248, -90),
    p("dining_chair",230, 278),      p("dining_chair",266, 278),      p("dining_chair",302, 278),
  ],
  // office INSIDE the enclosed roof landing (the stair bulkhead), in the west
  // strip beside the down-flight — sheltered & climate-controlled, not exposed
  roofOffice: [
    p("desk_compact",358, 464, 90),     // desk across the south end of the strip
    p("monitor",     352, 464, 90),     // on the desk
    p("task_chair",  358, 428),         // Aeron-sized; tucks under, base sits ~14" proud
    p("file_cabinet",346, 368),         // pedestal against the west wall
    p("bookshelf",   404, 478),         // shelving on the south wall, past the stair
  ],
  roofTerrace: [
    // lounge conversation (NW)
    p("rug_round",   185, 210),
    p("dining_round",185, 210),
    p("out_chair",   143, 210,  90), p("out_chair", 227, 210, -90),
    p("out_chair",   185, 168, 180), p("out_chair", 185, 252),
    // sun loungers (SW, along the angled edge)
    p("out_lounge",  150, 295, 10),
    p("out_lounge",  215, 330, 10),
    // dining (NE)
    p("out_dining",  390, 190),
    p("out_chair",   342, 190,  90), p("out_chair", 438, 190, -90),
    p("out_chair",   390, 144, 180), p("out_chair", 390, 236),
    // grill + greenery
    p("grill",       255, 330),
    p("plant",       135, 240),
    p("planter",     230, 142),
    p("planter",     300, 405),         // by the angled parapet
  ],
};
// full roof = office nook in the landing + terrace; bedroom-office layout drops the office
C.roof = [ ...C.roofOffice, ...C.roofTerrace ];

/* =================== PRESETS =================== */
const oneBed = (living, dining=C.dining, bedroom=C.bedroom) =>
  [ ...bedroom, ...C.wic, ...living, ...dining, ...C.balcony ];

window.PRESETS = {
  suggested: {
    name: "Feng Shui · Command",
    desc: "Consultant's layout — sofa off the entry so chi flows in, host chair commanding the room, dining for 6, poison corners cured.",
    main: oneBed(C.livingFengShui), roof: [ ...C.roof ],
  },
  gallery: {
    name: "Gallery Sectional",
    desc: "Decorator's pick — low bouclé L on the TV wall, shearling chair in the window light, books as a gallery of spines.",
    main: oneBed(C.livingSectional), roof: [ ...C.roof ],
  },
  twoSofa: {
    name: "Two-Sofa Conversation",
    desc: "Sofa + loveseat in an L around a central table, accent chair closing the third side — conversation-first.",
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
    name: "Entertainer for 8",
    desc: "Deep sectional, pull-up lounge chairs and a 96\" table set for 8 — the island is the buffet.",
    main: oneBed(C.livingEntertainer, C.diningLarge), roof: [ ...C.roof ],
  },
  bedroomOffice: {
    name: "Bedroom Office",
    desc: "Desk in the bedroom by the window — keeps work out of the living room; roof landing left open.",
    main: oneBed(C.livingSectional, C.dining, C.bedroomDesk), roof: [ ...C.roofTerrace ],
  },
};
window.PRESET_ORDER = ["suggested", "gallery", "twoSofa", "facing", "reading", "entertainer", "bedroomOffice"];

/* the seed layout used on first load / reset */
window.DEFAULT_LAYOUT = { main: window.PRESETS.suggested.main, roof: window.PRESETS.suggested.roof };
