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
  /* -------------------------------------------------- LOWER / MAIN LEVEL
     Re-traced from scratch off the Compass plan @ 1.38 px/inch, owner tape
     overrides applied (living 24'11" wide, bedroom 11'11" x 10'0" to the CL).
     Origin: bedroom NE interior corner = (509,70); balcony along the top.   */
  main: {
    label: "Main Level",
    areas: [
      { kind: "indoor",
        poly: [[61,70],[509,70],[509,335],[415,335],[415,436],[363,436],[363,419],[324,419],[22,295],[61,211]],
        //     NW      NE       suite SE  bath SW   WIC SE    WIC S-step step-N  kitchen S  entry/SW  wing NW
        label: "Living / Dining", dim: "24'11\" × 15'9\"", lx: 195, ly: 150 },
      { kind: "outdoor", poly: [[205,10],[500,10],[500,70],[205,70]],
        label: "Balcony", dim: "24'8\" × 5'0\"", lx: 352, ly: 38 },
    ],
    walls: [
      [363,70,363,260],   // living|bedroom divider (suite door gap painted out at y216-248)
      [363,260,377,260],  // jog from divider to the corridor wall
      [377,260,377,340],  // stair-shaft east wall / suite corridor west wall
      [333,340,377,340],  // stair mid-landing south wall = WIC north wall
      [333,340,333,393],  // WIC west wall (kitchen fridge column backs onto it)
      [333,393,324,419],  // angled return, WIC wall down to the kitchen facade corner
      [415,190,509,190],  // bedroom south wall = CL front (69" slider gap in it)
      [415,190,415,335],  // suite west wall: CL + bath vs corridor/WIC (bath slider gap in it)
      [415,230,509,230],  // CL | en-suite bath divider
      [61,211,194,274],   // guest-bath north wall, angled along the living room (slider gap in it)
      [194,274,157,350],  // guest CL + W/D east wall, corner down to the entry's north jamb
      [142,249,113,332],  // guest bath | CL divider (perpendicular to the facade)
      [125,299,174,315],  // guest CL | W/D divider (parallel to the facade)
    ],
    windows: [
      [97,70,170,70],     // living glass, west of the balcony
      [209,70,255,70],    // balcony-front glass, west run
      [281,70,322,70],    // balcony-front glass, east run (to the living balcony door)
      [413,70,467,70],    // bedroom north window (under the balcony's east end)
      [509,150,509,185],  // bedroom east window
    ],
    doors: [
      { x:185, y:362, r:30, a0:203, a1:293, gap:[157,350,185,362] }, // ENTRY — 30" on the angled SW facade, swings in
      { x:322, y:70,  r:28, a0:5,   a1:90,  gap:[322,70,350,70] },   // balcony door, living side (west of the pier)
      { x:413, y:70,  r:29, a0:92,  a1:178, gap:[384,70,413,70] },   // balcony door, bedroom side (east of the pier)
      { x:363, y:248, r:32, a0:272, a1:355, gap:[363,216,363,248] }, // PRIMARY SUITE door in the divider, swings into the suite
      { x:431, y:190, r:0,  a0:0,   a1:0,   gap:[431,190,500,190] }, // bedroom CL — 69" sliding pair facing the bedroom
      { x:415, y:237, r:0,  a0:0,   a1:0,   gap:[415,237,415,264] }, // en-suite bath — pocket/slider off the suite corridor
      { x:113, y:235, r:0,  a0:0,   a1:0,   gap:[113,235,137,247] }, // guest bath — slider in the angled living-side wall
      { x:179, y:305, r:26, a0:-65, a1:25,  gap:[190,281,179,305] }, // guest CL — swings east into the entry vestibule
      { x:164, y:336, r:25, a0:-64, a1:26,  gap:[175,314,164,336] }, // W/D closet — swings east into the entry vestibule
    ],
    fixtures: [
      // stair: straight flight, entered from the living/kitchen side at the north,
      // ascending SOUTH to the mid-landing (switchback continues in the roof bulkhead)
      { kind:"stairs",   x:334, y:262, w:43, h:78, rot:180, dir:"up", label:"UP" },
      // kitchen — CONNECTED U at the wing's 22° angle (owner photos):
      { kind:"island",   x:254, y:290, w:66,  h:41, rot:22 },             // waterfall peninsula, sink faces the living room
      { kind:"appliance",x:288, y:305, w:24,  h:20, rot:22, label:"DW" }, // dishwasher at the peninsula's east end
      { kind:"counter",  x:305, y:339, w:16,  h:34, rot:22 },             // tall return tying peninsula → fridge column
      { kind:"appliance",x:311, y:360, w:15,  h:30, rot:22, label:"R" },  // tall fridge column, recessed against the WIC wall
      { kind:"counter",  x:190, y:363, w:125, h:25, rot:22 },             // range run along the angled facade
      { kind:"appliance",x:210, y:353, w:30,  h:24, rot:22, label:"" },   // range / cooktop
      { kind:"appliance",x:255, y:373, w:22,  h:16, rot:22, label:"MIC" },// microwave east of the range
      // guest bath (angled wing): tub on the NW wall, basin + toilet on the facade
      { kind:"tub",      x:47,  y:218, w:30,  h:60, rot:25 },
      { kind:"vanity",   x:60,  y:287, w:30,  h:16, rot:22 },
      { kind:"toilet",   x:101, y:306, rot:202 },
      // stacked W/D in the wing's south room
      { kind:"wd",       x:118, y:306, w:28,  h:30, rot:22, label:"" },
      // en-suite: shower full-width at the south, vanity + toilet on the east wall
      { kind:"shower",   x:423, y:300, w:59,  h:35 },
      { kind:"vanity",   x:482, y:262, w:27,  h:26 },
      { kind:"toilet",   x:488, y:247, rot:90 },
    ],
    labels: [
      { text:"Primary Bedroom", sub:"11'11\" × 10'0\"", x:436, y:125 },
      { text:"Kitchen",         sub:"9'10\" × 8'2\"",   x:258, y:344 },
      { text:"WIC",             sub:"",                 x:374, y:390 },
      { text:"CL",              sub:"",                 x:462, y:210 },
      { text:"Bath",            sub:"",                 x:443, y:282 },
      { text:"Bath",            sub:"",                 x:97,  y:262 },
      { text:"CL",              sub:"",                 x:160, y:287 },
      { text:"W/D",             sub:"",                 x:146, y:331 },
      { text:"Entry",           sub:"",                 x:196, y:330 },
    ],
  },

  /* -------------------------------------------------- UPPER / ROOF LEVEL
     Same coordinate frame as main (registered via the stair flight), so the
     bulkhead provably stacks: DN flight 340-374 x 268-332 sits inside the
     lower UP flight 334-377 x 262-340.                                       */
  roof: {
    label: "Roof Deck",
    areas: [
      { kind: "outdoor",
        poly: [[93,33],[473,33],[473,266],[387,266],[387,183],[291,183],[291,328],[93,230]],
        //     NW      NE       SE        band W    bulk NE   bulk NW   bulk SW→  angled parapet
        label: "Terrace", dim: "33'6\" × 25'3\"", lx: 200, ly: 125 },
      { kind: "indoor",  poly: [[291,183],[387,183],[387,379],[291,379]],
        label: "", dim: "", lx: 339, ly: 360 },                       // stair bulkhead
    ],
    walls: [
      [291,306,338,306],  // guard stub from the west wall to the stair cheek
      [338,306,338,379],  // stair cheek wall enclosing the lower return flight / void
    ],
    windows: [],          // the plan shows no glazing ticks on the bulkhead
    doors: [
      { x:291, y:208, r:33, a0:2, a1:88, gap:[291,208,291,241] },     // terrace door, bulkhead west wall, swings into the landing
    ],
    fixtures: [
      { kind:"stairs",   x:340, y:268, w:34, h:64, dir:"down", label:"DN" }, // descends south — exactly over the lower flight
      { kind:"planters", x:102, y:40,  w:101, h:16 },                 // north parapet, west run
      { kind:"planters", x:369, y:40,  w:98,  h:16 },                 // north parapet, east run
      { kind:"planters", x:449, y:164, w:18,  h:97 },                 // east strip column
    ],
    labels: [
      { text:"Landing", sub:"", x:339, y:228 },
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
