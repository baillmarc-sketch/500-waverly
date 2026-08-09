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
        label: "Terrace", dim: "33'6\" × 25'3\"", lx: 285, ly: 95 },
      { kind: "indoor",  poly: [[291,183],[387,183],[387,379],[291,379]],
        label: "", dim: "", lx: 339, ly: 360 },                       // stair bulkhead
    ],
    walls: [
      [291,304,338,304],  // guard stub from the west wall to the stair cheek
      [338,304,338,379],  // stair cheek wall enclosing the lower return flight / void
    ],
    windows: [],          // the plan shows no glazing ticks on the bulkhead
    doors: [
      { x:291, y:208, r:33, a0:2, a1:88, gap:[291,208,291,241] },     // terrace door, bulkhead west wall, swings into the landing
      { x:297, y:304, r:26, a0:92, a1:178, gap:[297,304,323,304] },   // office nook door through the guard stub
    ],
    fixtures: [
      { kind:"stairs",   x:340, y:268, w:34, h:64, dir:"down", label:"DN" }, // descends south — exactly over the lower flight
      { kind:"planters", x:102, y:40,  w:101, h:16 },                 // north parapet, west run
      { kind:"planters", x:369, y:40,  w:98,  h:16 },                 // north parapet, east run
      { kind:"planters", x:449, y:164, w:18,  h:97 },                 // east strip column
    ],
    labels: [
      { text:"Landing", sub:"≈8' ceiling", x:339, y:228 },
      { text:"Nook", sub:"47\" × 75\"", x:314, y:322 },   // owner tape, Aug '26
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

/* =================== SIZES & MEASUREMENTS ===================
   Owner tape-measure walkthrough, Aug '26 (voice memos 3 & 4).
   Each item: name · specs = [[dim-chip, constraint], …] · space = what the
   tape said about the spot · note = extra context. Section-level `tape` is
   raw measurements with no shopping target attached. Rendered by the 📐
   Sizes panel (sizesHTML in app.js), which can also copy it as plain text.
*/
window.MEASUREMENTS = [
  { area:"Living / Dining", icon:"🛋️", items:[
    { name:"Back-wall wall unit / bookcase",
      specs:[
        ["W","~110\" ideal — the full run at the floor is 114\""],
        ["D","sticks out no more than ~30\""],
        ["H","the wall is 10' — go that high, or leave a little space at the top"],
      ],
      space:"Wall ≈131\" wide × 10' tall",
      note:"~110\" keeps the thermostat exposed — but that's solvable regardless." },
    { name:"Living-room credenza",
      specs:[
        ["W","~70\" target · up to ~85\" before it starts to feel big"],
      ],
      space:"Wall ≈130\" wide · super-high ceilings, no issues" },
    { name:"Bar (dining wall, before the bathroom)",
      specs:[
        ["W","~40\"-wide range is ideal — the wall is 54\""],
      ],
      space:"Wall 54\" wide · super-tall ceiling, same as the back wall" },
    { name:"Mid-wall piece (living room)",
      specs:[
        ["W","up to 50\" (the full wall)"],
      ],
      space:"Wall 50\" wide · ceiling even taller than the back wall" },
    { name:"Under the dining window (low console / bench)",
      specs:[
        ["W","up to 101\" (width just under the window)"],
        ["H","under 24\" (height to the window)"],
        ["D","no deeper than 12–14\""],
      ],
      note:"Any deeper and the living room starts to feel crowded." },
  ]},

  { area:"Bedroom", icon:"🛏️", items:[
    { name:"Desk",
      specs:[
        ["W","32–36\" — the spot is ≈53\" wide"],
        ["D","no more than ~20\" total"],
      ],
      space:"≈53\" of wall · super-tall ceiling, same as the back wall" },
    { name:"Anna's dresser",
      specs:[
        ["W","more than 40\", under 60\" — narrower is fine if it's tall"],
        ["D","under 20\" keeps it clear of the desk"],
      ]},
    { name:"Nightstands (pair)",
      specs:[
        ["W","16–22\""],
        ["H","≈27\" to match the bed — 24\"–31\" works (−3\" / +4\")"],
      ]},
  ]},

  { area:"Bathroom", icon:"🛁", items:[
    { name:"Towel rack",
      specs:[
        ["W","~25\" is right · no wider than 30\""],
      ]},
    { name:"Light above the vanity",
      specs:[
        ["W","no wider than 30\""],
      ],
      note:"Three-light fixture, ideally." },
  ],
  tape:[
    "Sink → side wall: ≈9\" wide × 20½\" deep",
    "Vanity height: 34\"",
    "Vanity → toilet: 9½–10\" (call it 9\" to keep it comfortable)",
    "Toilet → wall: 11\"",
  ]},

  { area:"Entry & Utility", icon:"🚪", items:[
    { name:"Valet / shoe bench by the front door",
      specs:[
        ["W","20–22\" — could be a stool"],
        ["H","no higher than ~20-something inches"],
        ["D","8–9\" max"],
      ],
      note:"The little wall next to the front door is 15\" — stay under half of it or the entry feels crowded." },
    { name:"Breaker panel cover",
      specs:[
        ["W","at least 23–24\", no more than 25\""],
        ["H","48\"+ — 70\" tops"],
      ]},
  ]},

  { area:"Kitchen", icon:"🍳", items:[
    { name:"Spice rack (three shelves)",
      specs:[
        ["W","28–36\" looks good — ~34\" tops"],
        ["D","4–4½\" ideal · 5\" is the outside · 6\" feels crowded"],
        ["Shelf","three of them, each at least 3\" tall"],
      ],
      space:"Opening below (trash-can spot): 32½\" W × 16\" D × 36\" H",
      note:"Reference: each spice bottle is 1¾\" wide/deep and the bottle itself is 4\" tall." },
  ]},

  { area:"Stairs & Roof Landing", icon:"🪜", items:[
    { name:"Blinds (top of the stairs)",
      specs:[
        ["W","58\" (opening width)"],
        ["H","44½\" opening — want a little taller"],
        ["D","the metal is 4½\" deep"],
      ],
      note:"Mount on top — can't mount to the back (curtains feel a little crazy). Or ~6–7\"-wide blinds could go into the opening instead." },
  ],
  tape:[
    "Landing floor: 47\" deep × 75\" long (on tile)",
    "Ceiling: ≈8'",
    "Power: one outlet above the door",
    "Terrace door swings out ≈39\"",
  ]},
];

/* =================== LAYOUT BUILDING BLOCKS =================== */
const C = {
  bedroom: [
    // Queen headboard on the inside wall (the living|bedroom divider, x363) —
    // group clears the balcony-door swing (x384-413) and the CL slider (y190).
    p("rug_8x10",    418, 132, 90),
    p("bed_queen",   405, 132, 90),     // headboard flush to the divider, foot to the windows
    p("nightstand",  374, 88,  90),
    p("nightstand",  374, 175, 90),
    p("dresser",     498, 130, 90),     // low dresser under the east window, clear of the slider
    p("plant",       485, 80),
  ],
  bedroomDesk: [
    // Same bed group + compact desk under the north window, east of the balcony door.
    p("rug_8x10",    418, 132, 90),
    p("bed_queen",   405, 132, 90),
    p("nightstand",  374, 88,  90),
    p("nightstand",  374, 175, 90),
    p("desk_compact",460, 82),          // under the bedroom window (x413-467)
    p("task_chair",  460, 112),
    p("dresser",     498, 130, 90),
  ],
  wic: [
    p("wic_shelf",   340, 368, 90),     // double-hang down the WIC west wall…
    p("wic_shelf",   340, 404, 90),
    p("wic_shelf",   408, 390, 90),     // …and the east wall, south of the corridor mouth
    p("wic_shelf",   152, 288, 25),     // coat/linen shelf in the guest-wing CL
  ],
  dining: [
    // North of the island (its counter = the party buffet); 3 north + 2 ends,
    // the 6th pulls up on the island side for dinners.
    p("rug_5x8",     250, 240, 90),
    p("dining6",     250, 242),
    p("dining_chair",218, 213, 180), p("dining_chair",250, 213, 180), p("dining_chair",282, 213, 180),
    p("dining_chair",204, 242, 90),  p("dining_chair",296, 242, -90),
    p("dining_chair",240, 269),
  ],
  balcony: [
    p("out_coffee",  254, 38),
    p("out_chair",   219, 38,  90),
    p("out_chair",   289, 38, -90),
    // greenery massed at the east end, clear of both balcony doors
    p("plant",       470, 25),
    p("plant",       470, 47),
    p("plant",       452, 58),
    p("plant",       448, 28),
    p("plant",       430, 45),
    p("plant",       434, 20),
  ],
  livingFengShui: [
    // Command layout: sofa backs WEST (off the entry path) facing the TV on the
    // divider; host chair with the widest sweep; lounge chair in the NW light;
    // shelves + plants cure the stair corner and the angled guest-bath wall.
    p("console_tv",  355, 130, 90),     // TV on the divider, north of the suite door
    p("rug_8x10",    240, 150, 90),
    p("sofa3",       200, 150, 270),    // back west, faces east
    p("coffee_table",266, 150),
    p("armchair",    320, 178, 225),    // host seat
    p("armchair",    110, 110,  25),    // NW window lounge
    p("side_table",  140, 105),
    p("bookshelf",   355, 196, 90),     // divider, south of the TV
    p("bookshelf",   159, 246, 25),     // along the angled guest-bath wall
    p("plant",        75,  88),
    p("plant",       330, 252),         // softens the stair corner
  ],
  livingSectional: [
    // Gallery Sectional: low L on the TV wall, lounge chair in the window light.
    p("console_tv",  355, 130, 90),
    p("rug_8x10",    240, 150, 90),
    p("sectional",   200, 144, 270),    // L opens east toward the TV
    p("coffee_table",280, 150),
    p("armchair",    100, 105,  25),
    p("side_table",  132, 100),
    p("bookshelf",   355, 196, 90),
    p("bookshelf",   159, 246, 25),
    p("plant",        75,  88),
    p("plant",       330, 252),
  ],
  livingTwoSofa: [
    // Two-sofa conversation L with an accent chair closing the third side.
    p("console_tv",  355, 130, 90),
    p("rug_8x10",    235, 150, 90),
    p("sofa3",       210, 120),         // north sofa faces in
    p("loveseat",    300, 160, -90),    // east loveseat sees the TV
    p("armchair",    160, 196,  40),
    p("coffee_table",245, 158),
    p("side_table",  292, 112),
    p("bookshelf",   355, 196, 90),
    p("bookshelf",   159, 246, 25),
    p("plant",        75,  88),
  ],
  livingFacing: [
    p("rug_8x10",    240, 148, 90),
    p("sofa3",       240, 112),         // north sofa, faces in
    p("loveseat",    240, 178, 180),    // south sofa, faces in
    p("coffee_table",240, 146),
    p("armchair",    158, 146,  90),
    p("console_tv",  355, 130, 90),
    p("bookshelf",   355, 196, 90),
    p("plant",        75,  88),
  ],
  livingReading: [
    p("rug_8x10",    240, 150, 90),
    p("sofa3",       185, 150, 270),    // faces east toward the TV
    p("armchair",    270, 112, 200),
    p("armchair",    275, 180, 160),
    p("coffee_table",243, 150),
    p("console_tv",  355, 130, 90),
    p("bookshelf",   355, 196, 90),
    p("bookshelf",   159, 246, 25),
    p("plant",       322, 100),
  ],
  livingEntertainer: [
    // Deep sectional facing east + pull-up chairs; pairs with the 96" table.
    p("console_tv",  355, 130, 90),
    p("rug_8x10",    235, 150, 90),
    p("sectional",   200, 144, 270),
    p("coffee_table",270, 150),
    p("armchair",    300, 105, 135),
    p("armchair",    320, 190, -90),
    p("plant",        75,  88),
    p("bookshelf",   355, 196, 90),
  ],
  diningLarge: [
    // 96" table for 8 — 5 out daily, the south row pulls up from the buffet aisle.
    p("rug_6x9",     250, 240, 90),
    p("dining8",     250, 242),
    p("dining_chair",214, 212, 180), p("dining_chair",250, 212, 180), p("dining_chair",286, 212, 180),
    p("dining_chair",188, 242, 90),  p("dining_chair",312, 242, -90),
    p("dining_chair",214, 272),      p("dining_chair",250, 272),      p("dining_chair",286, 272),
  ],
  // office in the roof bulkhead's enclosed SW nook (x291-338, y304-379 — taped 47"×75")
  roofOffice: [
    p("desk_compact",302, 352, 90),     // desk down the west wall
    p("monitor",     298, 352, 90),
    p("task_chair",  324, 346),
    p("file_cabinet",330, 370),         // SE corner, clear of the nook door swing
    p("plant",       302, 194),         // greets you at the landing
  ],
  roofTerrace: [
    // lounge conversation (NW, inside the planter runs)
    p("rug_round",   175, 140),
    p("dining_round",175, 140),
    p("out_chair",   133, 140,  90), p("out_chair", 217, 140, -90),
    p("out_chair",   175,  98, 180), p("out_chair", 175, 182),
    // sun loungers along the angled SW parapet
    p("out_lounge",  215, 205, 10),
    p("out_lounge",  270, 250, 10),
    // al-fresco dining (NE)
    p("out_dining",  395, 120),
    p("out_chair",   351, 120,  90), p("out_chair", 439, 120, -90),
    p("out_chair",   395,  78, 180), p("out_chair", 395, 162),
    // grill + greenery
    p("grill",       430, 220),
    p("plant",       110, 215),
    p("planter",     255, 150),
  ],
};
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
