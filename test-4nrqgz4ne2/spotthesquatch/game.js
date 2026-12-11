/* Spot the Squatch v0.1.2 - Made by Retrogamingdad (Arthur McConnell). */
(() => {
  // src/scenes.js
  var ITEMS = {
    mug: "Red camp mug",
    smore: "S'more",
    duck: "Rubber duck",
    sock: "Striped sock",
    map: "Trail map",
    binoculars: "Binoculars",
    compass: "Compass",
    boot: "Hiking boot",
    marshmallow: "Marshmallow stick",
    canteen: "Canteen",
    flashlight: "Flashlight",
    hatchet: "Hatchet",
    rod: "Fishing rod",
    basket: "Picnic basket",
    watermelon: "Watermelon",
    frisbee: "Frisbee",
    sandwich: "Sandwich",
    bobber: "Fishing bobber",
    lifering: "Life ring",
    paddle: "Paddle",
    bucket: "Red bucket",
    sunglasses: "Sunglasses",
    strawhat: "Straw hat",
    rangerhat: "Ranger hat",
    camera: "Camera",
    walkie: "Walkie-talkie",
    birdhouse: "Birdhouse",
    net: "Butterfly net",
    harmonica: "Harmonica",
    kite: "Kite",
    firstaid: "First aid kit",
    guitar: "Guitar",
    mushroom: "Mushroom",
    lantern: "Camp lantern",
    thermos: "Thermos",
    beanie: "Knit beanie",
    mitten: "Red mitten",
    whistle: "Whistle",
    keys: "Keys",
    clipboard: "Clipboard",
    skates: "Ice skates",
    pie: "Apple pie",
    gloves: "Work gloves",
    lunchbox: "Lunchbox",
    bandana: "Red bandana"
  };
  var ITEM_SIZE = {
    rod: 2.3,
    paddle: 1.8,
    net: 1.35,
    hatchet: 1.3,
    marshmallow: 2,
    flashlight: 1.1,
    harmonica: 0.95,
    sunglasses: 0.95,
    frisbee: 0.95,
    kite: 1.35,
    guitar: 1.3,
    lifering: 1.1,
    basket: 1.1,
    birdhouse: 1.05,
    mushroom: 1.15,
    canteen: 1.1,
    sock: 1.1,
    lantern: 1.1,
    thermos: 1.05,
    beanie: 1.05,
    mitten: 1.1,
    whistle: 1.25,
    keys: 1.2,
    clipboard: 1.1,
    skates: 1.15,
    pie: 1.05,
    gloves: 1.1,
    lunchbox: 1,
    bandana: 1.15
  };
  var ITEM_SURF = {
    mug: ["table", "deck", "log", "stump", "rock", "blanket", "post"],
    smore: ["table", "log", "stump", "rock", "deck", "blanket"],
    sock: ["ground", "line", "log", "bush", "rock"],
    marshmallow: ["ground", "log", "rock", "blanket"],
    flashlight: ["table", "log", "stump", "rock", "ground", "deck"],
    hatchet: ["stump", "log"],
    canteen: ["table", "log", "stump", "rock", "ground", "deck", "hang", "post"],
    duck: ["rock", "ground", "deck", "blanket", "table", "log"],
    guitar: ["ground", "log", "blanket", "deck"],
    map: ["table", "blanket", "deck", "log", "ground", "stump"],
    binoculars: ["table", "deck", "log", "stump", "rock", "hang", "ground", "post"],
    compass: ["table", "deck", "log", "stump", "rock", "blanket", "ground", "post"],
    boot: ["ground", "log", "deck", "rock", "blanket"],
    basket: ["ground", "blanket", "table", "deck", "log"],
    watermelon: ["ground", "blanket", "table", "deck"],
    frisbee: ["ground", "blanket", "deck"],
    sandwich: ["table", "blanket", "deck", "log", "stump", "rock"],
    bobber: ["deck", "rock", "ground", "table", "log", "post"],
    lifering: ["hang", "deck", "ground"],
    paddle: ["ground", "deck", "log"],
    rod: ["ground", "deck", "log", "blanket"],
    bucket: ["ground", "deck", "rock"],
    sunglasses: ["table", "blanket", "deck", "log", "rock", "stump", "post"],
    strawhat: ["ground", "blanket", "deck", "table", "stump", "log", "hang", "rock", "post"],
    rangerhat: ["table", "stump", "deck", "hang", "log", "ground", "rock", "post"],
    camera: ["table", "deck", "log", "stump", "rock", "hang", "blanket", "post"],
    walkie: ["table", "deck", "log", "stump", "rock", "hang", "ground", "post"],
    birdhouse: ["table", "deck", "stump", "hang", "log", "post"],
    net: ["ground", "log", "deck"],
    harmonica: ["table", "deck", "log", "stump", "rock", "blanket", "post"],
    kite: ["hang", "bush", "ground"],
    firstaid: ["ground", "table", "deck", "log", "stump", "rock", "blanket"],
    mushroom: ["ground", "bush", "stump"],
    teddy: ["ground", "blanket", "table", "deck", "log", "stump", "bush"],
    goldcone: ["ground", "log", "stump", "rock", "bush", "deck"],
    /* v0.1.2 items */
    lantern: ["table", "deck", "log", "stump", "rock", "ground", "hang", "post"],
    thermos: ["table", "deck", "log", "stump", "rock", "ground", "blanket", "post"],
    beanie: ["ground", "deck", "table", "log", "stump", "rock", "hang", "post", "blanket"],
    mitten: ["ground", "deck", "table", "log", "stump", "rock", "hang", "post", "blanket", "bush"],
    whistle: ["table", "deck", "log", "stump", "rock", "hang", "post", "ground", "blanket"],
    keys: ["table", "deck", "log", "stump", "rock", "hang", "post", "ground", "blanket"],
    clipboard: ["table", "deck", "log", "ground", "blanket", "hang"],
    skates: ["ground", "deck", "log", "rock", "hang", "stump"],
    pie: ["table", "deck", "log", "stump", "rock", "blanket"],
    gloves: ["ground", "table", "deck", "log", "stump", "rock", "hang", "post", "blanket"],
    lunchbox: ["table", "deck", "log", "stump", "rock", "ground", "blanket"],
    bandana: ["ground", "table", "deck", "log", "stump", "rock", "hang", "post", "bush", "blanket"]
  };
  var ITEM_REST = { rod: 0.4, paddle: 0.5, net: -0.45, marshmallow: 0.4, guitar: 0.7, hatchet: 0.5, flashlight: 0.1, kite: 0.35, lifering: 0, bobber: 0.2, binoculars: 0.06, boot: 0.1, sock: 0.12, map: 0.05, whistle: 0.2, keys: 0.1, clipboard: 0.08, skates: 0.1, gloves: 0.15, bandana: 0.1, mitten: 0.2 };
  var SURF_SHADOW = { ground: 1, rock: 0.8, log: 0.75, stump: 0.75, table: 0.7, blanket: 0.6, deck: 0.85, post: 0.7, bush: 0.35, hang: 0, line: 0 };
  var POSES = { shush: 1, ranger: 1, map: 1, binoculars: 1, sneak: 0.82, mug: 0.8, fishing: 0.86, lounge: 0.6 };
  var PROPS = ["bush", "fern", "boulder", "grass", "stump", "log", "rocks", "shrub", "crates", "barrel", "armchair", "reeds", "snowbush", "snowrocks", "snowdrift", "woodpile"];
  var TRIP1 = { name: "Out in the Woods", scenes: [
    {
      id: 1,
      key: "campground",
      name: "Campground Chaos",
      blurb: "Tents, campfires and a very sneaky visitor.",
      par: 150,
      tint: ["#ffcf8a", 0.1],
      horizon: 110,
      pool: ["mug", "smore", "sock", "marshmallow", "flashlight", "hatchet", "canteen", "duck", "guitar", "map"],
      decoys: ["teddy"],
      bf: [
        [330, 176, ["shush", "map", "binoculars"], "fern"],
        [1192, 362, ["shush", "sneak", "binoculars"], "bush"],
        [992, 418, ["fishing"], "rocks"],
        [262, 694, ["lounge", "mug"], "grass"],
        [92, 352, ["shush", "map"], "fern"],
        [598, 152, ["map", "binoculars", "mug"], "shrub"],
        [858, 694, ["binoculars", "sneak", "shush"], "bush"]
      ],
      anchors: [
        [300, 345, "ground", "grass"],
        [545, 250, "ground"],
        [800, 166, "ground"],
        [870, 178, "ground"],
        [930, 262, "ground", "grass"],
        [1e3, 300, "ground", "grass"],
        [430, 522, "ground"],
        [650, 562, "ground"],
        [894, 591, "ground", "grass"],
        [480, 640, "ground", "grass"],
        [560, 668, "ground"],
        [1090, 278, "ground"],
        [715, 185, "rock"],
        [262, 534, "rock"],
        [345, 522, "rock"],
        [450, 665, "rock"],
        [1090, 600, "rock"],
        [1160, 400, "rock"],
        [932, 405, "rock"],
        [150, 540, "log"],
        [185, 538, "log"],
        [120, 545, "log"],
        [400, 450, "table"],
        [450, 447, "table"],
        [140, 648, "table"],
        [230, 610, "table"],
        [1005, 515, "table"],
        [965, 505, "table"],
        [1010, 243, "deck"],
        [1060, 245, "deck"],
        [820, 312, "deck"],
        [870, 306, "deck"],
        [230, 280, "line"],
        [130, 262, "line"],
        [300, 262, "line"],
        [1190, 640, "bush", "bush"],
        [1110, 690, "bush", "fern"],
        [60, 640, "bush", "fern"]
      ]
    },
    {
      id: 2,
      key: "picnic",
      name: "Riverside Picnic",
      blurb: "Blankets, ducks and a big furry fisherman.",
      par: 150,
      tint: ["#ffe2a0", 0.08],
      horizon: 120,
      pool: ["basket", "watermelon", "sandwich", "frisbee", "rod", "bobber", "mug", "strawhat", "duck", "sunglasses"],
      decoys: ["teddy"],
      bf: [
        [640, 182, ["shush", "map", "binoculars"], "bush"],
        [62, 244, ["shush", "sneak"], "fern"],
        [1214, 304, ["binoculars", "shush"], "shrub"],
        [182, 518, ["lounge", "mug"], "grass"],
        [808, 244, ["fishing", "map"], "rocks"],
        [1086, 704, ["sneak", "binoculars"], "shrub"],
        [420, 172, ["fishing"], "rocks"]
      ],
      anchors: [
        [92, 528, "blanket"],
        [170, 540, "blanket"],
        [250, 527, "blanket"],
        [340, 505, "blanket"],
        [415, 532, "ground", "grass"],
        [230, 570, "ground", "grass"],
        [420, 590, "ground", "fern"],
        [1110, 493, "ground", "grass"],
        [1180, 478, "ground"],
        [975, 540, "ground", "grass"],
        [610, 238, "ground"],
        [600, 215, "ground"],
        [560, 185, "ground"],
        [880, 322, "ground"],
        [905, 300, "ground"],
        [1180, 262, "ground"],
        [310, 598, "log"],
        [370, 566, "log"],
        [538, 556, "rock"],
        [575, 606, "rock"],
        [246, 270, "rock"],
        [305, 275, "rock"],
        [420, 248, "rock"],
        [894, 432, "rock"],
        [852, 405, "rock"],
        [940, 466, "rock"],
        [978, 278, "rock"],
        [800, 256, "rock"],
        [840, 634, "table"],
        [910, 227, "deck"],
        [1e3, 231, "deck"],
        [1075, 229, "deck"],
        [470, 120, "hang"],
        [750, 330, "bush", "bush"],
        [100, 640, "bush", "fern"]
      ]
    },
    {
      id: 3,
      key: "ranger",
      name: "Forest Ranger Station",
      blurb: "Maps, trucks and paw prints. Big ones.",
      par: 160,
      tint: ["#ffe0a8", 0.08],
      horizon: 110,
      pool: ["rangerhat", "walkie", "compass", "map", "firstaid", "binoculars", "birdhouse", "boot", "mushroom", "camera"],
      decoys: [],
      bf: [
        [82, 212, ["shush", "sneak"], "fern"],
        [1002, 402, ["binoculars", "map"], "fern"],
        [708, 424, ["shush", "sneak"], "shrub"],
        [1166, 244, ["shush", "map", "ranger"], "bush"],
        [522, 172, ["map", "binoculars", "ranger"], "shrub"],
        [232, 652, ["lounge", "mug"], "grass"],
        [1082, 694, ["sneak", "binoculars"], "fern"],
        [170, 642, ["fishing"], "rocks"]
      ],
      anchors: [
        [350, 305, "deck"],
        [590, 272, "deck"],
        [620, 268, "deck"],
        [130, 285, "log"],
        [154, 286, "log"],
        [185, 268, "ground"],
        [225, 335, "ground"],
        [300, 414, "ground", "grass"],
        [523, 475, "ground"],
        [725, 215, "ground"],
        [895, 258, "ground"],
        [690, 520, "ground"],
        [870, 520, "ground"],
        [894, 606, "ground"],
        [110, 452, "rock"],
        [1245, 335, "rock"],
        [270, 608, "rock"],
        [203, 567, "rock"],
        [70, 575, "rock"],
        [770, 660, "rock"],
        [1090, 460, "rock"],
        [305, 553, "stump"],
        [975, 325, "table"],
        [70, 408, "table"],
        [100, 404, "table"],
        [925, 448, "table"],
        [1025, 441, "table"],
        [940, 558, "table"],
        [750, 445, "bush", "bush"],
        [1130, 350, "bush", "fern"],
        [1180, 700, "bush", "fern"]
      ]
    },
    {
      id: 4,
      key: "dock",
      name: "Lakeside Dock",
      blurb: "Boats, bait and a suspicious sunbather.",
      par: 160,
      tint: ["#ffb870", 0.12],
      horizon: 140,
      pool: ["lifering", "paddle", "bobber", "rod", "bucket", "sunglasses", "strawhat", "duck", "canteen", "frisbee"],
      decoys: [],
      bf: [
        [370, 198, ["shush", "sneak"], "bush"],
        [1222, 362, ["fishing", "binoculars"], "rocks"],
        [55, 562, ["shush", "binoculars"], "rocks"],
        [1052, 236, ["lounge", "mug"], null],
        [934, 452, ["fishing"], null],
        [692, 152, ["fishing", "map"], "rocks"],
        [248, 254, ["mug", "shush"], null]
      ],
      anchors: [
        [270, 330, "deck"],
        [330, 332, "deck"],
        [470, 322, "deck"],
        [540, 320, "deck"],
        [600, 315, "deck"],
        [240, 447, "deck"],
        [254, 475, "deck"],
        [323, 460, "deck"],
        [590, 470, "deck"],
        [545, 420, "deck"],
        [800, 325, "deck"],
        [900, 320, "deck"],
        [725, 520, "deck"],
        [825, 478, "deck"],
        [910, 450, "deck"],
        [985, 437, "deck"],
        [1090, 425, "deck"],
        [875, 607, "deck"],
        [500, 236, "rock"],
        [700, 222, "rock"],
        [850, 168, "rock"],
        [225, 652, "rock"],
        [60, 620, "rock"],
        [1209, 400, "rock"],
        [1115, 259, "blanket"],
        [1115, 283, "blanket"],
        [90, 450, "blanket"],
        [150, 455, "blanket"],
        [975, 214, "ground"],
        [1070, 296, "ground"],
        [990, 285, "ground"],
        [30, 650, "ground"],
        [520, 270, "table"],
        [292, 488, "post"],
        [385, 535, "post"],
        [748, 414, "post"],
        [836, 437, "post"],
        [323, 200, "hang"]
      ]
    },
    {
      id: 5,
      key: "trailhead",
      name: "Trailhead Parking Lot",
      blurb: "Boots on, packs up... who parked that?",
      par: 160,
      tint: ["#fff0c0", 0.06],
      horizon: 120,
      pool: ["boot", "map", "canteen", "compass", "camera", "sunglasses", "kite", "flashlight", "binoculars", "sandwich"],
      decoys: ["teddy"],
      bf: [
        [62, 192, ["shush", "binoculars"], "fern"],
        [1236, 504, ["shush", "sneak"], "shrub"],
        [950, 144, ["map", "binoculars"], "boulder"],
        [622, 204, ["shush", "map"], "bush"],
        [1092, 694, ["lounge", "sneak"], "fern"],
        [36, 522, ["shush", "binoculars"], "bush"],
        [822, 604, ["mug", "lounge"], "grass"],
        [762, 124, ["fishing", "map"], "rocks"]
      ],
      anchors: [
        [323, 616, "ground"],
        [350, 552, "ground"],
        [255, 668, "ground"],
        [415, 650, "ground"],
        [390, 470, "ground"],
        [150, 302, "ground"],
        [255, 335, "ground"],
        [555, 168, "ground"],
        [870, 205, "ground"],
        [909, 215, "ground"],
        [1010, 262, "ground"],
        [800, 555, "ground"],
        [786, 614, "ground"],
        [871, 514, "ground"],
        [871, 591, "ground"],
        [1055, 660, "ground"],
        [1101, 475, "ground"],
        [1165, 495, "ground"],
        [980, 190, "rock"],
        [945, 222, "rock"],
        [985, 226, "rock"],
        [1090, 262, "rock"],
        [770, 230, "deck"],
        [963, 545, "table"],
        [1125, 580, "table"],
        [872, 450, "table"],
        [894, 456, "table"],
        [820, 680, "bush", "fern"],
        [1178, 683, "bush", "fern"],
        [791, 278, "hang"]
      ]
    },
    {
      id: 6,
      key: "lookout",
      name: "Pine Ridge Lookout Tower",
      blurb: "Trip finale: a ranger who looks... hairy.",
      par: 170,
      tint: ["#e8f2ff", 0.05],
      horizon: 210,
      pool: ["binoculars", "camera", "harmonica", "net", "kite", "rangerhat", "compass", "mushroom", "firstaid", "canteen"],
      decoys: ["teddy"],
      finale: "ranger",
      bf: [
        [262, 334, ["ranger"], "rocks"],
        [642, 334, ["ranger"], "shrub"],
        [1202, 334, ["ranger"], "fern"],
        [142, 602, ["ranger"], "grass"],
        [842, 424, ["ranger"], "rocks"],
        [1042, 642, ["ranger"], "shrub"],
        [462, 412, ["ranger"], "rocks"]
      ],
      anchors: [
        [130, 302, "deck"],
        [300, 307, "deck"],
        [680, 150, "deck"],
        [720, 152, "deck"],
        [900, 475, "deck"],
        [948, 479, "deck"],
        [60, 335, "rock"],
        [690, 335, "rock"],
        [254, 385, "rock"],
        [455, 495, "rock"],
        [370, 610, "rock"],
        [820, 600, "rock"],
        [770, 516, "rock"],
        [848, 630, "rock"],
        [1060, 575, "rock"],
        [300, 518, "table"],
        [340, 512, "table"],
        [205, 565, "table"],
        [995, 468, "table"],
        [235, 592, "ground", "grass"],
        [323, 614, "ground"],
        [565, 615, "ground"],
        [585, 560, "ground"],
        [492, 452, "ground"],
        [740, 615, "ground"],
        [794, 560, "ground"],
        [686, 652, "ground"],
        [890, 625, "ground"],
        [817, 668, "ground"],
        [160, 700, "bush", "fern"],
        [1100, 690, "bush", "fern"],
        [420, 452, "ground"],
        [393, 640, "ground"],
        [500, 600, "ground"],
        [710, 690, "ground"],
        [907, 688, "ground"]
      ]
    }
  ] };
  var TRIP2 = { name: "Deep in the Wild", scenes: [
    {
      id: 7,
      key: "gorge",
      name: "Thundering Falls Gorge",
      blurb: "Mist, rainbows and a very damp mystery.",
      par: 160,
      tint: ["#fff0d0", 0.06],
      horizon: 170,
      pool: ["thermos", "whistle", "boot", "compass", "canteen", "bandana", "mushroom", "sunglasses", "binoculars", "strawhat"],
      decoys: ["teddy"],
      bf: [
        [60, 610, ["shush", "binoculars"], "fern"],
        [1235, 640, ["sneak", "shush"], "shrub"],
        [330, 416, ["binoculars", "map"], "boulder"],
        [1130, 520, ["sneak", "shush"], "bush"],
        [190, 366, ["map", "binoculars"], "fern"],
        [655, 332, ["shush", "sneak"], "rocks"],
        [1150, 702, ["lounge", "shush"], "rocks"],
        [450, 332, ["sneak", "shush"], "shrub"]
      ],
      anchors: [
        [140, 319, "table"],
        [185, 320, "table"],
        [300, 323, "post"],
        [381, 322, "post"],
        [452, 477, "post"],
        [580, 459, "post"],
        [667, 453, "post"],
        [712, 452, "post"],
        [450, 548, "deck"],
        [560, 534, "deck"],
        [650, 515, "deck"],
        [700, 507, "deck"],
        [735, 498, "deck"],
        [300, 580, "ground"],
        [330, 612, "ground"],
        [400, 640, "ground"],
        [460, 600, "ground"],
        [430, 580, "ground"],
        [360, 690, "ground"],
        [250, 690, "ground", "fern"],
        [600, 690, "ground"],
        [345, 414, "rock"],
        [50, 583, "rock"],
        [110, 586, "rock"],
        [225, 607, "rock"],
        [280, 650, "rock"],
        [900, 452, "rock"],
        [890, 525, "rock"],
        [780, 495, "rock"],
        [820, 503, "rock"],
        [1070, 570, "rock"],
        [1050, 462, "rock"],
        [1120, 392, "rock"],
        [1215, 420, "rock"],
        [1040, 622, "rock"],
        [965, 660, "rock"],
        [560, 598, "log"],
        [620, 612, "log"],
        [700, 633, "log"],
        [765, 652, "log"],
        [865, 630, "stump"],
        [60, 640, "bush", "fern"],
        [150, 690, "bush", "fern"],
        [1180, 520, "bush", "bush"],
        [1230, 640, "bush", "fern"],
        [262, 252, "hang"],
        [80, 377, "hang"]
      ]
    },
    {
      id: 8,
      key: "swamp",
      name: "Foggy Bayou Boardwalk",
      blurb: "Lanterns, lily pads and something big in the fog.",
      par: 165,
      tint: ["#d4e4c4", 0.13],
      horizon: 200,
      cover: ["reeds"],
      haze: [170, 185, 165],
      pool: ["lantern", "binoculars", "boot", "bucket", "paddle", "rod", "bobber", "duck", "camera", "sunglasses"],
      decoys: ["teddy"],
      bf: [
        [1215, 560, ["shush", "sneak"], "reeds"],
        [1120, 690, ["shush", "binoculars"], "reeds"],
        [160, 374, ["sneak", "shush"], "fern"],
        [612, 308, ["map", "mug"], "crates"],
        [1090, 338, ["sneak", "shush"], "reeds"],
        [470, 640, ["lounge", "sneak"], "reeds"],
        [1e3, 442, ["fishing", "mug"], null]
      ],
      anchors: [
        [60, 555, "deck"],
        [130, 520, "deck"],
        [200, 490, "deck"],
        [330, 445, "deck"],
        [400, 430, "deck"],
        [460, 410, "deck"],
        [520, 395, "deck"],
        [580, 378, "deck"],
        [680, 378, "deck"],
        [800, 372, "deck"],
        [850, 372, "deck"],
        [920, 370, "deck"],
        [980, 368, "deck"],
        [360, 312, "deck"],
        [470, 308, "deck"],
        [560, 305, "deck"],
        [880, 440, "deck"],
        [950, 432, "deck"],
        [480, 268, "table"],
        [540, 268, "table"],
        [410, 262, "table"],
        [264, 527, "post"],
        [411, 446, "post"],
        [475, 414, "post"],
        [548, 379, "post"],
        [331, 387, "post"],
        [215, 402, "post"],
        [813, 320, "post"],
        [865, 309, "post"],
        [901, 316, "post"],
        [1013, 342, "post"],
        [400, 650, "log"],
        [470, 638, "log"],
        [540, 625, "log"],
        [680, 590, "log"],
        [250, 327, "stump"],
        [60, 390, "ground"],
        [130, 385, "ground"],
        [190, 372, "ground"],
        [1180, 342, "ground"],
        [60, 640, "bush", "reeds"],
        [1170, 520, "bush", "reeds"],
        [1220, 600, "bush", "reeds"],
        [1150, 660, "bush", "reeds"],
        [430, 194, "hang"],
        [590, 192, "hang"]
      ]
    },
    {
      id: 9,
      key: "logging",
      name: "Old Timber Camp",
      blurb: "Sawdust, steam engines and a very tall lumberjack.",
      par: 165,
      tint: ["#ffd08a", 0.1],
      horizon: 200,
      pool: ["gloves", "lunchbox", "thermos", "bandana", "hatchet", "lantern", "harmonica", "mug", "sandwich", "keys"],
      decoys: ["teddy"],
      bf: [
        [600, 700, ["sneak", "shush"], "barrel"],
        [1240, 520, ["sneak", "shush"], "woodpile"],
        [160, 366, ["sneak", "shush"], "crates"],
        [720, 340, ["binoculars", "shush"], "crates"],
        [660, 300, ["map", "shush"], "shrub"],
        [1010, 350, ["shush", "sneak"], "barrel"],
        [880, 690, ["lounge", "shush"], "stump"],
        [300, 690, ["sneak", "binoculars"], "bush"]
      ],
      anchors: [
        [330, 610, "ground"],
        [450, 650, "ground"],
        [560, 615, "ground"],
        [500, 520, "ground"],
        [180, 700, "ground"],
        [420, 680, "ground"],
        [870, 495, "ground"],
        [740, 660, "ground"],
        [690, 540, "ground"],
        [150, 350, "ground"],
        [250, 352, "ground"],
        [600, 315, "ground"],
        [580, 280, "ground"],
        [625, 250, "ground"],
        [350, 498, "stump"],
        [400, 495, "stump"],
        [183, 528, "stump"],
        [520, 628, "stump"],
        [675, 585, "stump"],
        [1210, 607, "stump"],
        [540, 492, "table"],
        [585, 494, "table"],
        [770, 570, "table"],
        [900, 580, "table"],
        [950, 565, "table"],
        [1095, 582, "table"],
        [864, 306, "table"],
        [60, 555, "log"],
        [110, 575, "log"],
        [160, 592, "log"],
        [1180, 540, "log"],
        [1230, 555, "log"],
        [830, 333, "deck"],
        [920, 337, "deck"],
        [970, 334, "deck"],
        [300, 272, "deck"],
        [350, 270, "deck"],
        [880, 235, "hang"],
        [950, 232, "hang"],
        [1250, 650, "bush", "fern"],
        [30, 670, "bush", "fern"],
        [75, 700, "bush", "fern"],
        [1010, 655, "rock"],
        [1165, 648, "rock"]
      ]
    },
    {
      id: 10,
      key: "office",
      name: "Ranger Station Office",
      blurb: "Maps on the wall and big paw prints on the rug.",
      par: 170,
      tint: ["#ffc880", 0.1],
      horizon: 60,
      cover: [],
      pool: ["clipboard", "keys", "whistle", "rangerhat", "compass", "binoculars", "walkie", "flashlight", "firstaid", "camera"],
      decoys: ["teddy"],
      bf: [
        [700, 332, ["ranger", "shush"], "crates"],
        [330, 690, ["sneak", "shush"], "armchair"],
        [1250, 380, ["shush", "sneak"], "barrel"],
        [880, 350, ["sneak", "binoculars"], "barrel"],
        [160, 440, ["shush", "map"], "crates"],
        [800, 700, ["ranger", "lounge"], "armchair"],
        [590, 312, ["ranger", "map"], "armchair"]
      ],
      anchors: [
        [45, 340, "table"],
        [190, 330, "table"],
        [235, 320, "table"],
        [215, 226, "table"],
        [300, 223, "table"],
        [830, 212, "table"],
        [950, 222, "table"],
        [280, 268, "table"],
        [290, 305, "table"],
        [500, 62, "table"],
        [470, 140, "table"],
        [461, 201, "table"],
        [400, 72, "table"],
        [585, 60, "hang"],
        [790, 262, "blanket"],
        [825, 258, "blanket"],
        [862, 278, "table"],
        [930, 298, "table"],
        [1020, 298, "table"],
        [1130, 330, "table"],
        [180, 430, "deck"],
        [120, 470, "deck"],
        [250, 500, "deck"],
        [230, 575, "deck"],
        [295, 615, "table"],
        [440, 520, "deck"],
        [470, 610, "deck"],
        [560, 660, "deck"],
        [780, 520, "deck"],
        [830, 560, "deck"],
        [840, 640, "deck"],
        [445, 478, "table"],
        [500, 500, "table"],
        [580, 415, "table"],
        [1040, 500, "blanket"],
        [1110, 545, "blanket"],
        [1180, 585, "blanket"],
        [1010, 570, "blanket"],
        [1100, 630, "blanket"],
        [90, 520, "blanket"],
        [140, 580, "blanket"],
        [200, 625, "blanket"],
        [1e3, 416, "post"],
        [871, 528, "post"],
        [85, 447, "post"]
      ]
    },
    {
      id: 11,
      key: "night",
      name: "Midnight Campfire",
      blurb: "Marshmallows, moonlight and glowing eyes in the trees.",
      par: 170,
      tint: ["#7f95d8", 0.2],
      dim: 0.8,
      horizon: 250,
      haze: [40, 60, 110],
      pool: ["flashlight", "thermos", "smore", "sock", "map", "canteen", "harmonica", "beanie", "mug", "compass"],
      decoys: ["teddy"],
      bf: [
        [90, 620, ["sneak", "shush"], "fern"],
        [1220, 600, ["shush", "sneak"], "bush"],
        [1020, 425, ["sneak", "shush"], "shrub"],
        [800, 700, ["lounge", "sneak"], "rocks"],
        [900, 322, ["binoculars", "shush"], "rocks"],
        [560, 300, ["sneak", "shush"], "bush"],
        [1190, 380, ["shush", "map"], "fern"]
      ],
      anchors: [
        [220, 486, "table"],
        [440, 625, "ground"],
        [260, 650, "ground"],
        [390, 650, "ground"],
        [780, 620, "ground"],
        [860, 650, "ground"],
        [960, 660, "ground"],
        [790, 398, "ground"],
        [900, 398, "ground"],
        [150, 495, "ground"],
        [492, 560, "rock"],
        [585, 548, "rock"],
        [900, 690, "rock"],
        [1050, 652, "rock"],
        [810, 335, "rock"],
        [750, 340, "rock"],
        [270, 462, "log"],
        [490, 435, "log"],
        [150, 552, "log"],
        [200, 566, "log"],
        [255, 582, "log"],
        [870, 490, "table"],
        [900, 520, "table"],
        [1e3, 530, "table"],
        [1060, 520, "table"],
        [820, 552, "table"],
        [1070, 570, "table"],
        [1110, 580, "table"],
        [835, 418, "stump"],
        [146, 285, "line"],
        [200, 294, "line"],
        [258, 303, "line"],
        [230, 235, "hang"],
        [295, 218, "hang"],
        [1e3, 232, "hang"],
        [1070, 232, "hang"],
        [1120, 213, "hang"],
        [1200, 600, "bush", "fern"],
        [1150, 690, "bush", "fern"],
        [40, 620, "bush", "fern"],
        [30, 700, "bush", "fern"]
      ]
    },
    {
      id: 12,
      key: "snow",
      name: "Snowed-In Cabin",
      blurb: "Trip finale: cocoa, snow and a very fuzzy neighbor.",
      par: 175,
      tint: ["#dce8ff", 0.08],
      horizon: 330,
      cover: ["snowdrift"],
      haze: [215, 228, 245],
      finale: "mug",
      pool: ["mitten", "beanie", "skates", "thermos", "pie", "keys", "lantern", "gloves", "boot", "sunglasses"],
      decoys: ["teddy"],
      bf: [
        [1170, 600, ["mug"], "snowbush"],
        [330, 700, ["mug"], "snowdrift"],
        [215, 470, ["mug"], "snowdrift"],
        [1010, 640, ["mug"], "woodpile"],
        [480, 452, ["mug"], "snowrocks"],
        [60, 560, ["mug"], "snowbush"],
        [780, 600, ["mug"], "snowdrift"]
      ],
      anchors: [
        [690, 475, "deck"],
        [740, 490, "deck"],
        [780, 470, "deck"],
        [620, 520, "deck"],
        [640, 545, "deck"],
        [855, 456, "table"],
        [667, 427, "table"],
        [905, 490, "post"],
        [1055, 456, "post"],
        [794, 475, "post"],
        [1225, 400, "post"],
        [980, 322, "hang"],
        [1080, 314, "hang"],
        [1100, 400, "hang"],
        [400, 640, "ground"],
        [300, 575, "ground"],
        [200, 690, "ground"],
        [469, 610, "ground"],
        [561, 691, "ground"],
        [500, 540, "ground"],
        [690, 640, "ground"],
        [430, 480, "ground"],
        [140, 520, "ground"],
        [177, 456, "ground"],
        [215, 398, "ground"],
        [330, 410, "ground"],
        [940, 680, "ground"],
        [1120, 652, "ground"],
        [1175, 615, "stump"],
        [155, 570, "stump"],
        [250, 430, "log"],
        [975, 574, "log"],
        [940, 583, "log"],
        [495, 455, "bush", "snowbush"],
        [275, 665, "bush", "snowbush"],
        [1010, 690, "bush", "snowbush"],
        [30, 640, "bush", "snowbush"],
        [1215, 560, "bush", "snowbush"]
      ]
    }
  ] };
  var TRIPS = [TRIP1, TRIP2];
  var ALL_SCENES = TRIP1.scenes.concat(TRIP2.scenes);

  // src/place.js
  var SW = 2560;
  var SH = 1440;
  var K = 2;
  var FAIR = { minVisible: 0.5, minDim: 34, minArea: 1400, margin: 16, minSpacing: 64 };
  function rng(seed) {
    let a = seed >>> 0 || 1;
    return () => {
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var lerp = (a, b, t) => a + (b - a) * t;
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function shuffle(arr, R) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(R() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  var iw = (i) => i.w || i.width;
  var ih = (i) => i.h || i.height;
  var depth = (sc, y) => clamp((y - sc.horizon) / (720 - sc.horizon), 0, 1);
  function sizeItem(sc, key, y, mul, img) {
    const S2 = lerp(24, 37, depth(sc, y)) * (ITEM_SIZE[key] || 1) * (mul || 1) * K;
    const r = iw(img) / ih(img);
    let w = S2 * Math.sqrt(r), h = S2 / Math.sqrt(r);
    const md = Math.min(w, h);
    if (md < 40) {
      w *= 40 / md;
      h *= 40 / md;
    }
    return { w, h };
  }
  function sizeBf(sc, pose, y, mul, img) {
    const h = lerp(50, 92, depth(sc, y)) * (POSES[pose] || 1) * (mul || 1) * K;
    return { w: h * iw(img) / ih(img), h };
  }
  function occluder(prop, o, R, img, frac) {
    const b = bbox(o), ph = b.h * frac, sc = ph / ih(img), pw = iw(img) * sc;
    const side = b.w > b.h * 1.1 ? R() < 0.5 ? -1 : 1 : (R() - 0.5) * 0.6;
    return { key: prop, x: o.x + side * b.w * 0.28, y: (o.ay != null ? o.ay : o.y) + b.h * 0.05, w: pw, h: ph, flip: R() < 0.5 };
  }
  var MASKS = {};
  function maskOf(key, img) {
    if (MASKS[key]) return MASKS[key];
    const gw = 24, gh = Math.max(8, Math.round(24 * ih(img) / iw(img)));
    const c = document.createElement("canvas");
    c.width = gw;
    c.height = gh;
    const g2 = c.getContext("2d", { willReadFrequently: true });
    g2.drawImage(img, 0, 0, gw, gh);
    const d = g2.getImageData(0, 0, gw, gh).data, cells = [];
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) if (d[(y * gw + x) * 4 + 3] > 90) cells.push([x / gw, y / gh, (x + 1) / gw, (y + 1) / gh]);
    return MASKS[key] = cells;
  }
  function seat(o, img, rot0, hang) {
    const cells = maskOf(o.key, img), r = o.flip ? -rot0 : rot0, c = Math.cos(r), s = Math.sin(r);
    let maxY = -1e9, minY = 1e9;
    const pts = [];
    for (const [x0, y0, x1, y1] of cells) for (const [fx, fy] of [[x0, y1], [x1, y1], [x0, y0], [x1, y0]]) {
      let lx = (fx - 0.5) * o.w;
      if (o.flip) lx = -lx;
      const ly = (fy - 1) * o.h;
      const X = lx * c - ly * s, Y = lx * s + ly * c;
      pts.push([X, Y]);
      if (Y > maxY) maxY = Y;
      if (Y < minY) minY = Y;
    }
    o.rot = r;
    o.y = hang ? o.ay - minY : o.ay - maxY;
    const ext = maxY - minY, lowCut = maxY - Math.max(3, ext * 0.14);
    let sx = 0, n = 0, lo = 1e9, hi = -1e9;
    for (const [X, Y] of pts) if (Y >= lowCut) {
      sx += X;
      n++;
      if (X < lo) lo = X;
      if (X > hi) hi = X;
    }
    const cx = n ? sx / n : 0, half = n ? (hi - lo) / 2 : o.w * 0.3;
    o.sh = { dx: cx, rx: Math.max(o.w * 0.2, half * 1.1 + o.w * 0.08), ext };
  }
  function makeItem(sc, w, sp, R, IMG2) {
    const img = IMG2[w.key], hang = sp[2] === "hang" || sp[2] === "line";
    const mul = (sp[4] || 1) * (w.kind === "cone" ? 1.1 : 1) * (hang ? 0.92 : 1);
    const s = sizeItem(sc, w.key, sp[1], mul, img);
    const o = { id: w.kind === "item" ? w.key : w.kind + ":" + w.key, kind: w.kind, key: w.key, name: w.kind === "cone" ? "Golden pinecone" : w.kind === "decoy" ? "Teddy bear" : ITEMS[w.key], x: sp[0] * K, ay: sp[1] * K, y: sp[1] * K, w: s.w, h: s.h, flip: R() < 0.5, spot: sp, surf: sp[2] };
    let rest = hang ? (R() - 0.5) * 0.1 : (ITEM_REST[w.key] || 0) * (sp[2] === "table" || sp[2] === "deck" || sp[2] === "post" ? 0.8 : 1) + (R() - 0.5) * 0.16;
    if (w.key === "hatchet" && sp[2] === "stump") rest = 0.05;
    seat(o, img, rest, hang);
    o.shadow = SURF_SHADOW[sp[2]] != null ? SURF_SHADOW[sp[2]] : 0.8;
    const cov = sc.cover || ["grass", "fern"], occKey = sp[3] || (sp[2] === "ground" && cov.length && R() < 0.4 ? cov.length === 1 || R() < 0.7 ? cov[0] : cov[1] : null);
    if (occKey && !hang) o.occ = occluder(occKey, o, R, IMG2[occKey], occKey === "grass" || occKey === "snowdrift" ? 0.4 : sp[2] === "bush" ? 0.5 : 0.42);
    return o;
  }
  function layout(sc, seed, IMG2, nList) {
    const R = rng(seed);
    const list = shuffle(sc.pool, R).slice(0, nList || 6);
    const rest = sc.pool.filter((k) => !list.includes(k));
    const clutter = shuffle(rest, R).slice(0, 3);
    const objs = [];
    const b = sc.bf[Math.floor(R() * sc.bf.length)];
    const pose = b[2][Math.floor(R() * b[2].length)];
    const bimg = IMG2["bf-" + pose];
    const bs = sizeBf(sc, pose, b[1], b[4], bimg);
    const bf = { id: "bigfoot", kind: "bf", key: "bf-" + pose, pose, name: "Bigfoot", x: b[0] * K, y: b[1] * K, w: bs.w, h: bs.h, flip: R() < 0.5, spot: b };
    bf.ay = bf.y;
    bf.sh = { dx: 0, rx: bf.w * 0.34 };
    bf.shadow = 0.85;
    bf.surf = "ground";
    if (b[3]) bf.occ = occluder(b[3], bf, R, IMG2[b[3]], 0.5);
    objs.push(bf);
    const want = [...list.map((k) => ({ key: k, kind: "item" })), ...clutter.map((k) => ({ key: k, kind: "clutter" })), ...(sc.decoys || []).map((k) => ({ key: k, kind: "decoy" })), { key: "goldcone", kind: "cone" }];
    const anchors = shuffle(sc.anchors, R);
    const surfOk = (key, a) => (ITEM_SURF[key] || ["ground"]).includes(a[2]);
    want.forEach((w) => {
      w.n = anchors.filter((a) => surfOk(w.key, a)).length + R() * 0.5;
    });
    want.sort((a, b2) => a.n - b2.n);
    const used = [[b[0], b[1], 70]];
    for (const w of want) {
      let placed = false;
      for (let i = 0; i < anchors.length && !placed; i++) {
        const sp = anchors[i];
        if (!sp || !surfOk(w.key, sp)) continue;
        if (used.some(([x, y, d]) => Math.hypot(x - sp[0], y - sp[1]) < Math.max(d, FAIR.minSpacing / K * 1))) continue;
        const o = makeItem(sc, w, sp, R, IMG2);
        objs.push(o);
        used.push([sp[0], sp[1], 34]);
        anchors[i] = null;
        placed = true;
      }
      if (!placed && w.kind === "item") return null;
    }
    return { objs, list, bf, seed };
  }
  function bbox(o) {
    const r = o.rot || 0;
    if (!r) return { x: o.x - o.w / 2, y: o.y - o.h, w: o.w, h: o.h };
    const c = Math.cos(r), s = Math.sin(r);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [px, py] of [[-o.w / 2, 0], [o.w / 2, 0], [o.w / 2, -o.h], [-o.w / 2, -o.h]]) {
      const X = o.x + px * c - py * s, Y = o.y + px * s + py * c;
      x0 = Math.min(x0, X);
      x1 = Math.max(x1, X);
      y0 = Math.min(y0, Y);
      y1 = Math.max(y1, Y);
    }
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function toSprite(o, qx, qy) {
    const r = -(o.rot || 0), c = Math.cos(r), s = Math.sin(r), dx = qx - o.x, dy = qy - o.y;
    let X = dx * c - dy * s + o.w / 2;
    const Y = dx * s + dy * c + o.h;
    if (o.flip) X = o.w - X;
    return { x: X, y: Y };
  }
  function entries(objs) {
    const e = [];
    for (const o of objs) {
      const z = o.ay != null ? o.ay : o.y;
      e.push({ z, o, prop: false });
      if (o.occ) e.push({ z: z + 0.5, o: o.occ, prop: true, owner: o });
    }
    e.sort((a, b) => a.z - b.z);
    return e;
  }
  var isTarget = (o) => o.kind === "item" || o.kind === "bf";
  var vc = null;
  function visibility(o, ents, IMG2) {
    const bb = bbox(o), res = 0.5;
    const cw = Math.max(4, Math.ceil(bb.w * res)), ch = Math.max(4, Math.ceil(bb.h * res));
    if (!vc) vc = document.createElement("canvas");
    vc.width = cw;
    vc.height = ch;
    const g2 = vc.getContext("2d", { willReadFrequently: true });
    g2.clearRect(0, 0, cw, ch);
    const draw = (q, comp2) => {
      g2.globalCompositeOperation = comp2;
      g2.save();
      g2.translate((q.x - bb.x) * res, (q.y - bb.y) * res);
      if (q.rot) g2.rotate(q.rot);
      if (q.flip) g2.scale(-1, 1);
      g2.drawImage(IMG2[q.key], -q.w / 2 * res, -q.h * res, q.w * res, q.h * res);
      g2.restore();
    };
    draw(o, "source-over");
    const total = count(g2, cw, ch).n;
    const me = ents.findIndex((e) => e.o === o);
    for (let i = me + 1; i < ents.length; i++) {
      const q = ents[i].o, b = bbox(q);
      if (b.x > bb.x + bb.w || b.x + b.w < bb.x || b.y > bb.y + bb.h || b.y + b.h < bb.y) continue;
      draw(q, "destination-out");
    }
    g2.globalCompositeOperation = "source-over";
    const c = count(g2, cw, ch);
    return {
      frac: total ? c.n / total : 0,
      area: c.n / (res * res),
      minDim: Math.min(c.w, c.h) / res,
      tap: c.n ? { x: bb.x + c.tx / res, y: bb.y + c.ty / res } : null,
      total
    };
  }
  function count(g2, w, h) {
    const d = g2.getImageData(0, 0, w, h).data;
    let n = 0, x0 = w, x1 = -1, y0 = h, y1 = -1, sx = 0, sy = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 110) {
      n++;
      sx += x;
      sy += y;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    if (!n) return { n: 0, w: 0, h: 0, tx: 0, ty: 0 };
    const cx = sx / n, cy = sy / n;
    let best = 1e9, tx = cx, ty = cy;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (d[(y * w + x) * 4 + 3] > 200) {
      const dd = (x - cx) ** 2 + (y - cy) ** 2;
      if (dd < best) {
        best = dd;
        tx = x + 0.5;
        ty = y + 0.5;
      }
    }
    return { n, w: x1 - x0 + 1, h: y1 - y0 + 1, tx, ty };
  }
  function checkLayout(L, IMG2) {
    const ents = entries(L.objs), out = [];
    const T = L.objs.filter((o) => isTarget(o) || o.kind === "cone");
    for (const o of T) {
      const b = bbox(o), v = visibility(o, ents, IMG2);
      const inB = b.x >= FAIR.margin && b.y >= FAIR.margin && b.x + b.w <= SW - FAIR.margin && b.y + b.h <= SH - FAIR.margin;
      let overlap = false;
      for (const q of T) {
        if (q === o) continue;
        const c = bbox(q);
        if (b.x < c.x + c.w - 2 && b.x + b.w > c.x + 2 && b.y < c.y + c.h - 2 && b.y + b.h > c.y + 2) overlap = true;
      }
      const ok2 = inB && !overlap && v.frac >= FAIR.minVisible && v.minDim >= FAIR.minDim && v.area >= FAIR.minArea;
      out.push({ id: o.id, kind: o.kind, ok: ok2, inBounds: inB, overlap, frac: +v.frac.toFixed(3), minDim: Math.round(v.minDim), area: Math.round(v.area), tap: v.tap, w: Math.round(o.w), h: Math.round(o.h) });
    }
    return { ok: out.every((r) => r.ok), targets: out };
  }
  function fairLayout(sc, seed, IMG2) {
    for (let i = 0; i < 160; i++) {
      const s = seed + i * 7919 >>> 0, L = layout(sc, s, IMG2);
      if (!L) continue;
      const c = checkLayout(L, IMG2);
      if (c.ok) {
        L.tries = i + 1;
        L.check = c;
        return L;
      }
    }
    throw new Error("no fair layout for scene " + sc.id);
  }

  // src/audio.js
  var MUSIC_TRACKS = { woods: null };
  var ctx = null;
  var master;
  var sfxBus;
  var musicBus;
  var ambBus;
  var comp;
  var noiseBuf = null;
  var pinkBuf = null;
  var S = { sfx: true, music: true, amb: true, unlocked: false, suspended: false, scene: "campground" };
  var musicTimer = null;
  var musicEl = null;
  var ambNodes = [];
  var ambTimers = [];
  var musicStep = 0;
  var nextNoteT = 0;
  var AMB_GAIN = 0.6;
  var MUSIC_GAIN = 0.28;
  function initAudio() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 8;
    comp.ratio.value = 4;
    comp.attack.value = 4e-3;
    comp.release.value = 0.18;
    master = ctx.createGain();
    master.gain.value = 0.9;
    sfxBus = ctx.createGain();
    musicBus = ctx.createGain();
    ambBus = ctx.createGain();
    sfxBus.gain.value = S.sfx ? 1 : 0;
    musicBus.gain.value = S.music ? MUSIC_GAIN : 0;
    ambBus.gain.value = S.amb ? AMB_GAIN : 0;
    sfxBus.connect(comp);
    musicBus.connect(comp);
    ambBus.connect(comp);
    comp.connect(master);
    master.connect(ctx.destination);
    window.BBAudioOut = master;
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    let seed = 12345;
    for (let i = 0; i < len; i++) {
      seed = seed * 1103515245 + 12345 & 2147483647;
      d[i] = seed / 1073741823 - 1;
    }
    pinkBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const p = pinkBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = d[i];
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      p[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    }
    return ctx;
  }
  function unlockAudio() {
    initAudio();
    if (!ctx) return;
    if (ctx.state === "suspended" && !S.suspended) ctx.resume().catch(() => {
    });
    if (!S.unlocked) {
      S.unlocked = true;
      startAmbience(S.scene);
      startMusic();
    }
  }
  function setSfx(on) {
    S.sfx = on;
    if (sfxBus) sfxBus.gain.value = on ? 1 : 0;
  }
  function setAmb(on) {
    S.amb = on;
    if (ambBus) ambBus.gain.value = on ? AMB_GAIN : 0;
  }
  function setMusic(on) {
    S.music = on;
    if (musicBus) musicBus.gain.value = on ? musicEl ? 0.9 : MUSIC_GAIN : 0;
    if (musicEl) musicEl.muted = !on;
  }
  function suspendAudio() {
    S.suspended = true;
    try {
      ctx && ctx.suspend();
    } catch (_) {
    }
    if (musicEl) musicEl.pause();
  }
  function resumeAudio() {
    S.suspended = false;
    try {
      ctx && ctx.resume();
    } catch (_) {
    }
    if (musicEl && S.music) musicEl.play().catch(() => {
    });
  }
  var now = () => ctx.currentTime;
  var ok = () => ctx && S.unlocked && ctx.state !== "closed";
  function noise(t, dur, { type = "bandpass", f = 1e3, q = 1, gain = 0.5, attack = 2e-3, f2 = null, pink = false, dest = sfxBus, rate = 1 } = {}) {
    const src = ctx.createBufferSource();
    src.buffer = pink ? pinkBuf : noiseBuf;
    src.playbackRate.value = rate;
    src.loop = true;
    const fl = ctx.createBiquadFilter();
    fl.type = type;
    fl.frequency.setValueAtTime(f, t);
    fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.exponentialRampToValueAtTime(gain, t + attack);
    g2.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    src.connect(fl);
    fl.connect(g2);
    g2.connect(dest);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.05);
    return g2;
  }
  function tone(t, dur, { type = "sine", f = 200, f2 = null, gain = 0.4, attack = 3e-3, dest = sfxBus, curve = "exp" } = {}) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) {
      if (curve === "exp") o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
      else o.frequency.linearRampToValueAtTime(f2, t + dur);
    }
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.exponentialRampToValueAtTime(gain, t + attack);
    g2.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    o.connect(g2);
    g2.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.05);
    return o;
  }
  function bell(t, f, gain, dur) {
    for (const [m, g2] of [[1, 1], [2, 0.42], [2.76, 0.22], [5.4, 0.08]]) tone(t, dur * (m > 2 ? 0.6 : 1), { f: f * m, gain: gain * g2, attack: 3e-3 });
  }
  var SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  function find(combo) {
    if (!ok()) return;
    const t = now(), step = SCALE[Math.min(SCALE.length - 1, Math.max(0, (combo || 1) - 1))];
    const f = 659 * Math.pow(2, step / 12);
    noise(t, 0.05, { type: "bandpass", f: 2200, q: 1.5, gain: 0.18 });
    tone(t, 0.08, { type: "sine", f: 380, f2: 760, gain: 0.25 });
    bell(t + 0.03, f, 0.14, 0.9);
    bell(t + 0.11, f * 1.5, 0.09, 0.8);
    for (let i = 0; i < 5; i++) tone(t + 0.12 + i * 0.035, 0.12, { f: f * 2 * (1 + i * 0.12), gain: 0.025 });
  }
  function stamp() {
    if (!ok()) return;
    const t = now();
    tone(t, 0.12, { f: 150, f2: 70, gain: 0.35 });
    noise(t, 0.06, { type: "lowpass", f: 900, gain: 0.3 });
  }
  function cone() {
    if (!ok()) return;
    const t = now();
    [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => bell(t + i * 0.06, 784 * Math.pow(2, s / 12), 0.07, 0.9));
    noise(t, 1.2, { type: "highpass", f: 6e3, gain: 0.05, attack: 0.2 });
  }
  function voice(t, dur, f0, f1, { formants = [[650, 6], [1100, 7], [2400, 9]], gain = 0.35, vibrato = 0, breath = 0.15, type = "sawtooth" } = {}) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    if (vibrato) {
      const l = ctx.createOscillator();
      l.frequency.value = 6.5;
      const lg = ctx.createGain();
      lg.gain.value = vibrato;
      l.connect(lg);
      lg.connect(o.frequency);
      l.start(t);
      l.stop(t + dur + 0.05);
    }
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.exponentialRampToValueAtTime(gain, t + 0.04);
    g2.gain.setValueAtTime(gain, t + dur * 0.6);
    g2.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    const mix = ctx.createGain();
    mix.gain.value = 1;
    for (const [f, q] of formants) {
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = f;
      bp.Q.value = q;
      o.connect(bp);
      bp.connect(mix);
    }
    const ws = ctx.createWaveShaper();
    const c = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = i / 128 - 1;
      c[i] = Math.tanh(x * 2.2);
    }
    ws.curve = c;
    mix.connect(ws);
    ws.connect(g2);
    g2.connect(sfxBus);
    o.start(t);
    o.stop(t + dur + 0.05);
    if (breath) noise(t, dur, { type: "bandpass", f: 900, q: 1.2, gain: breath, attack: 0.03 });
  }
  function bigfootFound() {
    if (!ok()) return;
    const t = now();
    voice(t, 0.75, 120, 175, { gain: 0.4, formants: [[600, 4], [1e3, 5], [2500, 7]], vibrato: 7, breath: 0.2 });
    tone(t, 0.6, { f: 70, f2: 50, gain: 0.3 });
    for (let i = 0; i < 3; i++) voice(t + 0.82 + i * 0.17, 0.13, 210 - i * 12, 170 - i * 10, { gain: 0.26, formants: [[420, 6], [800, 7], [2300, 9]], breath: 0.06 });
    [523, 659, 784, 1047].forEach((f, i) => bell(t + 0.5 + i * 0.07, f, 0.07, 0.8));
  }
  function hmm() {
    if (!ok()) return;
    const t = now();
    voice(t, 0.45, 115, 135, { gain: 0.12, formants: [[350, 7], [900, 8], [2300, 9]], breath: 0.04 });
    noise(t + 0.1, 0.5, { type: "bandpass", f: 2600, q: 0.8, gain: 0.05, attack: 0.1 });
  }
  function wrong() {
    if (!ok()) return;
    const t = now();
    tone(t, 0.14, { type: "triangle", f: 330, f2: 300, gain: 0.12 });
    tone(t + 0.12, 0.2, { type: "triangle", f: 262, f2: 220, gain: 0.11 });
    noise(t, 0.08, { type: "lowpass", f: 600, gain: 0.08 });
  }
  function decoy() {
    if (!ok()) return;
    const t = now();
    tone(t, 0.12, { type: "sine", f: 520, f2: 440, gain: 0.12 });
    tone(t + 0.13, 0.22, { type: "sine", f: 440, f2: 330, gain: 0.1 });
  }
  function twinkle() {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < 8; i++) tone(t + i * 0.07, 0.25, { f: 1568 * Math.pow(2, SCALE[i % 6] / 12), gain: 0.04 });
    noise(t, 0.6, { type: "highpass", f: 5e3, gain: 0.03, attack: 0.1 });
  }
  function whoosh() {
    if (!ok()) return;
    noise(now(), 0.45, { type: "bandpass", f: 400, f2: 1800, q: 1.2, gain: 0.14, attack: 0.12 });
  }
  function radar() {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < 3; i++) tone(t + i * 0.28, 0.22, { f: 880, f2: 1320, gain: 0.08 });
  }
  function tick() {
    if (!ok()) return;
    tone(now(), 0.05, { type: "square", f: 1200, gain: 0.03 });
  }
  function timeUp() {
    if (!ok()) return;
    const t = now();
    [523, 466, 392, 330].forEach((f, i) => tone(t + i * 0.15, 0.3, { type: "triangle", f, gain: 0.14 }));
  }
  function click() {
    if (!ok()) return;
    const t = now();
    tone(t, 0.07, { type: "sine", f: 700, f2: 1e3, gain: 0.16 });
    tone(t, 0.04, { type: "triangle", f: 1500, gain: 0.04 });
  }
  function star(i) {
    if (!ok()) return;
    const f = [784, 988, 1175][i] || 1175;
    bell(now(), f, 0.2, 1);
  }
  function fanfare() {
    if (!ok()) return;
    const t = now();
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => {
      tone(t + i * 0.1, 0.4, { type: "triangle", f, gain: 0.13 });
      tone(t + i * 0.1, 0.4, { type: "sine", f: f * 2, gain: 0.035 });
    });
    noise(t + 0.6, 1, { type: "highpass", f: 7e3, gain: 0.04, attack: 0.05 });
  }
  function loopNoise(buf, type, f, q, gain, lfoF, lfoAmt, fLfoF, fLfoAmt) {
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const fl = ctx.createBiquadFilter();
    fl.type = type;
    fl.frequency.value = f;
    fl.Q.value = q;
    const g2 = ctx.createGain();
    g2.gain.value = gain;
    src.connect(fl);
    fl.connect(g2);
    g2.connect(ambBus);
    src.start(0, Math.random());
    const nodes = [src];
    if (lfoF) {
      const l = ctx.createOscillator();
      l.frequency.value = lfoF;
      const lg = ctx.createGain();
      lg.gain.value = lfoAmt;
      l.connect(lg);
      lg.connect(g2.gain);
      l.start();
      nodes.push(l);
    }
    if (fLfoF) {
      const l = ctx.createOscillator();
      l.frequency.value = fLfoF;
      const lg = ctx.createGain();
      lg.gain.value = fLfoAmt;
      l.connect(lg);
      lg.connect(fl.frequency);
      l.start();
      nodes.push(l);
    }
    return nodes;
  }
  function every(fn, min, max) {
    const run = () => {
      if (ctx && !S.suspended && ctx.state === "running") {
        try {
          fn(now() + 0.05);
        } catch (_) {
        }
      }
      ambTimers.push(setTimeout(run, min + Math.random() * (max - min)));
    };
    ambTimers.push(setTimeout(run, 400 + Math.random() * 1200));
  }
  var AMB = {
    campground: { wind: 0.16, fire: true, water: 0.04, crowd: 0.5, birds: 1 },
    picnic: { wind: 0.12, water: 0.14, crowd: 0.6, birds: 1, ducks: true },
    ranger: { wind: 0.18, crowd: 0.3, birds: 1.3, woodpecker: true },
    dock: { wind: 0.14, lap: true, water: 0.05, crowd: 0.6, birds: 0.7 },
    trailhead: { wind: 0.16, crowd: 0.7, birds: 1, doors: true },
    lookout: { wind: 0.38, crowd: 0.25, birds: 0.5, eagle: true },
    gorge: { wind: 0.14, water: 0.34, crowd: 0.2, birds: 0.9, eagle: true },
    swamp: { wind: 0.06, lap: true, water: 0.06, birds: 0.6, ducks: true },
    logging: { wind: 0.14, crowd: 0.35, birds: 0.9, woodpecker: true },
    office: { wind: 0.03, fire: true, crowd: 0.3, doors: true },
    night: { wind: 0.07, fire: true, water: 0.06, crowd: 0.25 },
    snow: { wind: 0.34, fire: true, crowd: 0.12, birds: 0.25 }
  };
  function stopAmbience() {
    for (const n of ambNodes) {
      try {
        n.stop();
      } catch (_) {
      }
      try {
        n.disconnect();
      } catch (_) {
      }
    }
    ambNodes = [];
    for (const t of ambTimers) clearTimeout(t);
    ambTimers = [];
  }
  function setScene(name) {
    S.scene = name;
    if (S.unlocked && ctx) {
      stopAmbience();
      startAmbience(name);
    }
  }
  function startAmbience(name) {
    if (!ctx) return;
    const a = AMB[name] || AMB.campground;
    ambNodes.push(...loopNoise(pinkBuf, "lowpass", 520, 0.4, a.wind, 0.09, a.wind * 0.5, 0.05, 260));
    ambNodes.push(...loopNoise(noiseBuf, "bandpass", 3800, 0.7, 0.012, 0.13, 0.01));
    if (a.water) ambNodes.push(...loopNoise(noiseBuf, "bandpass", 1500, 0.5, a.water, 0.7, a.water * 0.3, 0.31, 500));
    if (a.fire) {
      ambNodes.push(...loopNoise(pinkBuf, "lowpass", 240, 0.7, 0.05, 0.4, 0.02));
      every((t) => {
        for (let i = 0; i < 1 + (Math.random() * 4 | 0); i++) noise(t + Math.random() * 0.25, 0.012 + Math.random() * 0.02, { type: "bandpass", f: 1500 + Math.random() * 3500, q: 3, gain: 0.05 + Math.random() * 0.08, dest: ambBus });
      }, 120, 700);
    }
    if (a.lap) every((t) => noise(t, 0.9 + Math.random() * 0.6, { type: "lowpass", f: 700, f2: 300, gain: 0.07, attack: 0.35, pink: true, dest: ambBus }), 1600, 3200);
    if (a.crowd) every((t) => {
      const f = 140 + Math.random() * 120, n = 2 + (Math.random() * 4 | 0);
      for (let i = 0; i < n; i++) {
        const tt = t + i * (0.12 + Math.random() * 0.1);
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(f * (0.9 + Math.random() * 0.3), tt);
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 500 + Math.random() * 700;
        bp.Q.value = 5;
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 1200;
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(1e-4, tt);
        g2.gain.exponentialRampToValueAtTime(0.012 * a.crowd, tt + 0.04);
        g2.gain.exponentialRampToValueAtTime(1e-4, tt + 0.16);
        o.connect(bp);
        bp.connect(lp);
        lp.connect(g2);
        g2.connect(ambBus);
        o.start(tt);
        o.stop(tt + 0.2);
      }
      if (Math.random() < 0.15) {
        for (let i = 0; i < 4; i++) tone(t + 0.6 + i * 0.1, 0.08, { type: "triangle", f: 380 + Math.random() * 80, gain: 0.01 * a.crowd, dest: ambBus });
      }
    }, 700, 2200);
    if (a.birds) every((t) => {
      const kind = Math.random();
      if (kind < 0.5) {
        const f = 2600 + Math.random() * 1500;
        for (let i = 0; i < 2 + (Math.random() * 3 | 0); i++) tone(t + i * 0.13, 0.1, { f, f2: f * (1.25 + Math.random() * 0.2), gain: 0.03, dest: ambBus });
      } else if (kind < 0.8) {
        tone(t, 0.35, { f: 1900, f2: 1400, gain: 0.025, dest: ambBus, curve: "lin" });
        tone(t + 0.42, 0.3, { f: 2100, f2: 1500, gain: 0.02, dest: ambBus, curve: "lin" });
      } else {
        for (let i = 0; i < 6; i++) tone(t + i * 0.05, 0.04, { f: 4200 + Math.random() * 600, gain: 0.018, dest: ambBus });
      }
    }, 2200 / a.birds, 6500 / a.birds);
    if (a.ducks) every((t) => {
      for (let i = 0; i < 2 + (Math.random() * 2 | 0); i++) {
        const tt = t + i * 0.18;
        tone(tt, 0.12, { type: "sawtooth", f: 520, f2: 380, gain: 0.012, dest: ambBus });
        noise(tt, 0.12, { type: "bandpass", f: 1300, q: 4, gain: 0.02, dest: ambBus });
      }
    }, 5e3, 11e3);
    if (a.woodpecker) every((t) => {
      for (let i = 0; i < 9; i++) noise(t + i * 0.055, 0.02, { type: "bandpass", f: 1800, q: 5, gain: 0.05, dest: ambBus });
    }, 7e3, 15e3);
    if (a.eagle) every((t) => tone(t, 0.9, { type: "sine", f: 2400, f2: 1700, gain: 0.025, dest: ambBus, curve: "lin" }), 7e3, 14e3);
    if (a.doors) every((t) => {
      tone(t, 0.09, { f: 110, f2: 60, gain: 0.05, dest: ambBus });
      noise(t, 0.07, { type: "lowpass", f: 700, gain: 0.04, dest: ambBus });
    }, 6e3, 14e3);
  }
  var PROG = [[-3, 0, 4], [-7, -3, 0], [0, 4, 7], [-5, -1, 2]];
  var MEL = [9, null, 12, null, 11, 9, 7, null, 4, null, 7, 9, null, 7, 4, null];
  function pluck(t, midi, gain, dur, bright) {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    const o = ctx.createOscillator();
    o.type = "triangle";
    o.frequency.value = f;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = f * (bright ? 3.99 : 2.003);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(bright ? 5e3 : 3e3, t);
    lp.frequency.exponentialRampToValueAtTime(700, t + dur);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(1e-4, t);
    g2.gain.exponentialRampToValueAtTime(gain, t + 5e-3);
    g2.gain.exponentialRampToValueAtTime(1e-4, t + dur);
    const g22 = ctx.createGain();
    g22.gain.value = bright ? 0.18 : 0.25;
    o.connect(lp);
    o2.connect(g22);
    g22.connect(lp);
    lp.connect(g2);
    g2.connect(musicBus);
    o.start(t);
    o2.start(t);
    o.stop(t + dur + 0.05);
    o2.stop(t + dur + 0.05);
  }
  function startMusic() {
    if (!ctx || musicTimer || musicEl) return;
    if (MUSIC_TRACKS.woods) {
      try {
        musicEl = new Audio(MUSIC_TRACKS.woods);
        musicEl.loop = true;
        musicEl.volume = 0.5;
        musicEl.muted = !S.music;
        try {
          const node = ctx.createMediaElementSource(musicEl);
          node.connect(musicBus);
          musicBus.gain.value = S.music ? 0.9 : 0;
        } catch (_) {
        }
        musicEl.play().catch(() => {
        });
        return;
      } catch (_) {
        musicEl = null;
      }
    }
    const spb = 60 / 100 / 2;
    nextNoteT = ctx.currentTime + 0.1;
    musicTimer = setInterval(() => {
      if (!ctx || ctx.state !== "running") return;
      while (nextNoteT < ctx.currentTime + 0.25) {
        const bar = Math.floor(musicStep / 8) % 4, st = musicStep % 8, ch = PROG[bar], root = 57;
        if (st % 2 === 0) pluck(nextNoteT, root - 12 + ch[0] + (st === 4 ? 7 : 0), 0.13, 0.5);
        if (st === 1 || st === 3 || st === 5 || st === 7) pluck(nextNoteT, root + ch[(st >> 1) % 3], 0.05, 0.3);
        const m = MEL[musicStep % 16];
        if (m != null && Math.floor(musicStep / 16) % 4 !== 3) pluck(nextNoteT, 69 + m, 0.055, 0.7, true);
        musicStep++;
        nextNoteT += spb;
      }
    }, 60);
  }

  // src/save.js
  var CLOUD_KEY = "spotTheSquatch_v1";
  var LOCAL_KEY = "spotTheSquatch_local";
  try {
    const q = new URLSearchParams(location.search).get("savekey");
    if (q && /^[A-Za-z0-9_]+$/.test(q)) LOCAL_KEY = q;
  } catch (_) {
  }
  var DEFAULT_KEYS = {
    up: ["KeyW", "ArrowUp"],
    down: ["KeyS", "ArrowDown"],
    left: ["KeyA", "ArrowLeft"],
    right: ["KeyD", "ArrowRight"],
    zoomIn: ["Equal", "NumpadAdd"],
    zoomOut: ["Minus", "NumpadSubtract"],
    select: ["Space", "Enter"],
    hint: ["KeyH", ""],
    fit: ["KeyF", ""],
    target: ["Tab", ""],
    map: ["KeyM", ""],
    pause: ["Escape", "KeyP"]
  };
  var SETTINGS = { music: true, sfx: true, amb: true, vib: true, outlines: false, reduced: false, left: false };
  function freshSave() {
    return { v: 1, stars: {}, best: {}, bestTime: {}, done: {}, cones: {}, plays: 0, settings: Object.assign({}, SETTINGS), keys: JSON.parse(JSON.stringify(DEFAULT_KEYS)), seenHelp: false };
  }
  var SAVE = freshSave();
  var STORE = { mode: "local", cloudOk: false, err: "" };
  function sanitize(o) {
    const s = freshSave();
    if (!o || typeof o !== "object") return s;
    for (const k of ["stars", "best", "bestTime"]) if (o[k] && typeof o[k] === "object") {
      for (const [a, b] of Object.entries(o[k])) if (/^\d+$/.test(a)) s[k][a] = Math.max(0, Number(b) || 0);
    }
    for (const k of ["done", "cones"]) if (o[k] && typeof o[k] === "object") {
      for (const [a, b] of Object.entries(o[k])) if (/^\d+$/.test(a)) s[k][a] = !!b;
    }
    for (const id in s.stars) s.stars[id] = Math.min(3, Math.round(s.stars[id]));
    s.plays = Math.max(0, Math.floor(Number(o.plays) || 0));
    s.seenHelp = !!o.seenHelp;
    if (o.settings) {
      for (const k of Object.keys(s.settings)) if (typeof o.settings[k] === "boolean") s.settings[k] = o.settings[k];
    }
    if (o.keys) {
      for (const k of Object.keys(s.keys)) if (Array.isArray(o.keys[k])) s.keys[k] = [String(o.keys[k][0] || ""), String(o.keys[k][1] || "")];
    }
    return s;
  }
  function merge(a, b) {
    const m = sanitize(a), n = sanitize(b);
    for (const id in n.stars) m.stars[id] = Math.max(m.stars[id] || 0, n.stars[id]);
    for (const id in n.best) m.best[id] = Math.max(m.best[id] || 0, n.best[id]);
    for (const id in n.bestTime) m.bestTime[id] = m.bestTime[id] ? Math.min(m.bestTime[id], n.bestTime[id]) : n.bestTime[id];
    for (const id in n.done) m.done[id] = m.done[id] || n.done[id];
    for (const id in n.cones) m.cones[id] = m.cones[id] || n.cones[id];
    m.plays = Math.max(m.plays, n.plays);
    m.seenHelp = m.seenHelp || n.seenHelp;
    return m;
  }
  function readLocal() {
    try {
      const v = localStorage.getItem(LOCAL_KEY);
      return v ? JSON.parse(v) : null;
    } catch (_) {
      return null;
    }
  }
  function apply(o) {
    const s = sanitize(o);
    for (const k of Object.keys(SAVE)) delete SAVE[k];
    Object.assign(SAVE, s);
  }
  async function loadSave() {
    apply(readLocal());
    const S2 = window.BBStorage;
    if (!S2 || !S2.active) {
      STORE.mode = "local";
      return;
    }
    STORE.mode = "cloud";
    const r = await tryCloud();
    if (!r) {
      STORE.mode = "cloud-offline";
      retryLater();
    }
  }
  async function tryCloud() {
    const S2 = window.BBStorage;
    let r;
    try {
      r = await S2.hydrate([CLOUD_KEY]);
    } catch (e) {
      r = { ok: false, err: String(e) };
    }
    if (!r || !r.ok) {
      STORE.err = r && r.err || "read failed";
      return false;
    }
    let cloud = null;
    try {
      cloud = r.values[CLOUD_KEY] ? JSON.parse(r.values[CLOUD_KEY]) : null;
    } catch (_) {
      cloud = null;
    }
    let pend = null;
    try {
      const p = S2.cacheGet ? await S2.cacheGet(CLOUD_KEY) : null;
      pend = p ? JSON.parse(p) : null;
    } catch (_) {
    }
    let m = merge(cloud, SAVE);
    if (pend) m = merge(m, pend);
    if (cloud && cloud.settings) m.settings = sanitize(cloud).settings;
    if (cloud && cloud.keys) m.keys = sanitize(cloud).keys;
    apply(m);
    STORE.cloudOk = true;
    STORE.mode = "cloud";
    S2.enableWrites();
    persist();
    return true;
  }
  var retries = 0;
  function retryLater() {
    if (retries++ > 12) return;
    setTimeout(async () => {
      if (!await tryCloud()) retryLater();
    }, 8e3);
  }
  function persist() {
    const json = JSON.stringify(SAVE);
    try {
      localStorage.setItem(LOCAL_KEY, json);
    } catch (_) {
    }
    const S2 = window.BBStorage;
    if (S2 && S2.active) {
      if (STORE.cloudOk) S2.set(CLOUD_KEY, json);
      if (S2.cacheSet) S2.cacheSet(CLOUD_KEY, json);
    }
  }
  function eraseSave() {
    const keep = { settings: SAVE.settings, keys: SAVE.keys };
    apply(Object.assign(freshSave(), keep));
    persist();
  }

  // src/main.js
  var VERSION = "0.1.2";
  var ITCH = window.BBTARGET === "itch";
  var QS = new URLSearchParams(location.search);
  var cv = document.getElementById("c");
  var g = cv.getContext("2d");
  var W = 800;
  var H = 600;
  var DPR = 1;
  var SAFE = { top: 0, right: 0, bottom: 0, left: 0 };
  var FONT = '"Trebuchet MS","Segoe UI",system-ui,Arial,sans-serif';
  var SCENES = ALL_SCENES;
  var tripOf = (id) => Math.max(0, TRIPS.findIndex((t) => t.scenes.some((q) => q.id === id)));
  var runHost = () => {
    try {
      return !!(window.BBAds && window.BBAds.isRunHost && window.BBAds.isRunHost());
    } catch (_) {
      return false;
    }
  };
  var clamp2 = (v, a, b) => Math.max(a, Math.min(b, v));
  var lerp2 = (a, b, t) => a + (b - a) * t;
  var ease = (t) => 1 - Math.pow(1 - clamp2(t, 0, 1), 3);
  function resize() {
    SAFE = Object.assign({ top: 0, right: 0, bottom: 0, left: 0 }, window.BBSafe || {});
    DPR = Math.min(QS.get("dpr") ? Number(QS.get("dpr")) : 2, window.devicePixelRatio || 1);
    W = Math.max(200, innerWidth);
    H = Math.max(200, innerHeight);
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    cv.style.width = W + "px";
    cv.style.height = H + "px";
    if (G && G.cam) clampCam();
  }
  var IMG = {};
  var SPRITES = ["bf-shush", "bf-mug", "bf-ranger", "bf-fishing", "bf-map", "bf-sneak", "bf-lounge", "bf-binoculars", "teddy", "goldcone", ...PROPS, ...Object.keys(ITEMS)];
  function loadImg(name, src) {
    return new Promise((r) => {
      const i = new Image();
      i.onload = () => {
        IMG[name] = i;
        r();
      };
      i.onerror = () => {
        console.error("missing image " + src);
        r();
      };
      i.src = src;
    });
  }
  function loadImages() {
    const p = [loadImg("keyart", "assets/keyart.jpg")];
    for (const s of SCENES) {
      p.push(loadImg("thumb-" + s.key, "assets/scenes/" + s.key + "-thumb.jpg"));
    }
    for (const n of SPRITES) p.push(loadImg(n, "assets/sprites/" + n + ".png"));
    return Promise.all(p);
  }
  function loadBg(key) {
    return IMG["bg-" + key] ? Promise.resolve() : loadImg("bg-" + key, "assets/scenes/" + key + ".jpg");
  }
  var ALPHA = {};
  function alphaOf(key) {
    if (ALPHA[key]) return ALPHA[key];
    const im = IMG[key], c = mk(im.width, im.height), x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data, a = new Uint8Array(c.width * c.height);
    for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3];
    return ALPHA[key] = { w: c.width, h: c.height, a };
  }
  function mk(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.ceil(w));
    c.height = Math.max(1, Math.ceil(h));
    return c;
  }
  function rr(x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  var G = {
    screen: "loading",
    prev: "title",
    t: 0,
    btns: [],
    focus: 0,
    press: null,
    rebind: null,
    msg: null,
    ad: null,
    lastInput: "pointer",
    sc: null,
    L: null,
    ents: [],
    found: {},
    sel: 0,
    mode: "relaxed",
    time: 0,
    bonusTime: 0,
    expired: false,
    mistakes: 0,
    hints: 0,
    score: 0,
    combo: 0,
    lastFindT: -99,
    hintCharges: 1,
    hintMeter: 0,
    hintLvl: {},
    hintFx: null,
    radar: null,
    parts: [],
    fly: [],
    rings: [],
    xs: [],
    cam: null,
    glide: null,
    vel: { x: 0, y: 0 },
    pointers: /* @__PURE__ */ new Map(),
    pinch: null,
    lastTap: null,
    cursor: null,
    showMap: true,
    clearT: -1,
    result: null,
    scenesSinceAd: 0,
    lastAdT: 0,
    hmmT: -99,
    banner: null,
    coneFound: false,
    briefId: 1,
    settingsReturn: "title"
  };
  window.BBLifecycle = {
    pause() {
      if (G.screen === "play") openPause();
      suspendAudio();
    },
    back() {
      return goBack();
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (G.screen === "play") openPause();
      suspendAudio();
    } else resumeAudio();
  });
  addEventListener("resize", resize);
  resize();
  function vib(ms) {
    if (!SAVE.settings.vib) return;
    try {
      if (window.BBHaptics && window.BBHaptics.available) window.BBHaptics.play(ms > 40 ? "heavy" : "light");
      else if (navigator.vibrate) navigator.vibrate(ms);
    } catch (_) {
    }
  }
  function track(name, data) {
    try {
      window.BBAnalytics && window.BBAnalytics.recordCustomEvent(name, data || {});
    } catch (_) {
    }
  }
  var KEYNAME = { Space: "Space", Enter: "Enter", Escape: "Esc", ShiftLeft: "L-Shift", ShiftRight: "R-Shift", ControlLeft: "L-Ctrl", ArrowLeft: "\u2190", ArrowRight: "\u2192", ArrowUp: "\u2191", ArrowDown: "\u2193", Tab: "Tab", Backspace: "Bksp", Equal: "=/+", Minus: "-", NumpadAdd: "Num +", NumpadSubtract: "Num -" };
  var keyName = (c) => !c ? "-" : KEYNAME[c] || c.replace(/^Key/, "").replace(/^Digit/, "").replace(/^Numpad/, "Num ");
  var unlocked = (id) => id === 1 || !!SAVE.done[id - 1];
  var totalStars = () => SCENES.reduce((s, l) => s + (SAVE.stars[l.id] || 0), 0);
  var reduced = () => SAVE.settings.reduced;
  function U() {
    return clamp2(Math.min(W / 430, H / 600), 0.62, 1.9);
  }
  function playLayout() {
    const u = U(), land = W > H * 1.05;
    const left = SAFE.left, right = SAFE.right, top = SAFE.top, bot = SAFE.bottom;
    const hud = 58 * u;
    if (land) {
      const lw = clamp2(W * 0.19, 132, 250);
      const lx = SAVE.settings.left ? left : W - right - lw;
      const R = { x: SAVE.settings.left ? left + lw : left, y: 0, w: W - lw - left - right, h: H };
      return { land, R, list: { x: lx, y: top, w: lw, h: H - top - bot }, hud, top };
    }
    const lh = clamp2(H * 0.19, 112, 190);
    return { land, R: { x: 0, y: 0, w: W, h: H - lh - bot }, list: { x: left, y: H - lh - bot, w: W - left - right, h: lh }, hud, top };
  }
  var PL = playLayout();
  function minS() {
    return Math.max(PL.R.w / SW, PL.R.h / SH);
  }
  function maxS() {
    return Math.max(minS() * 4, 1.25);
  }
  function clampCam() {
    if (!G.cam) return;
    PL = playLayout();
    const c = G.cam, R = PL.R;
    c.s = clamp2(c.s, minS(), maxS());
    const padT = (PL.hud + PL.top) / c.s, pad = 10 / c.s;
    const hw = R.w / 2 / c.s, hh = R.h / 2 / c.s;
    const x0 = hw - pad, x1 = SW - hw + pad, y0 = hh - padT, y1 = SH - hh + pad;
    c.x = x0 > x1 ? SW / 2 : clamp2(c.x, x0, x1);
    c.y = y0 > y1 ? SH / 2 : clamp2(c.y, y0, y1);
  }
  var s2w = (x, y) => ({ x: G.cam.x + (x - PL.R.x - PL.R.w / 2) / G.cam.s, y: G.cam.y + (y - PL.R.y - PL.R.h / 2) / G.cam.s });
  var w2s = (x, y) => ({ x: PL.R.x + PL.R.w / 2 + (x - G.cam.x) * G.cam.s, y: PL.R.y + PL.R.h / 2 + (y - G.cam.y) * G.cam.s });
  function zoomAt(sx, sy, ns) {
    const before = s2w(sx, sy);
    G.cam.s = clamp2(ns, minS(), maxS());
    const after = s2w(sx, sy);
    G.cam.x += before.x - after.x;
    G.cam.y += before.y - after.y;
    clampCam();
  }
  function glideTo(x, y, s, dur) {
    if (reduced()) {
      G.cam.x = x;
      G.cam.y = y;
      G.cam.s = clamp2(s, minS(), maxS());
      clampCam();
      return;
    }
    G.glide = { x0: G.cam.x, y0: G.cam.y, s0: G.cam.s, x, y, s: clamp2(s, minS(), maxS()), t: 0, dur: dur || 0.9 };
  }
  function fitScene() {
    glideTo(SW / 2, SH / 2, minS(), 0.6);
    whoosh();
  }
  function placeholderAd(label, secs) {
    return new Promise((res) => {
      G.ad = { label, until: G.t + (secs || 1.6), dur: secs || 1.6, res };
    });
  }
  async function rewarded(kind, name) {
    if (ITCH) return true;
    const Ads = window.BBAds;
    if (runHost()) {
      suspendAudio();
      let ok2 = false;
      try {
        ok2 = !!await Ads.showRewarded({ adDisplayId: kind, adDisplayName: name });
      } catch (_) {
        ok2 = false;
      }
      resumeAudio();
      G.lastAdT = G.t;
      G.scenesSinceAd = 0;
      if (!ok2) G.msg = { text: "No ad available right now. Try again soon!", until: G.t + 2.5 };
      return ok2;
    }
    await placeholderAd("Rewarded ad (placeholder outside RUN)", 1.6);
    G.lastAdT = G.t;
    G.scenesSinceAd = 0;
    return true;
  }
  async function maybeInterstitial() {
    if (ITCH) return;
    if (G.scenesSinceAd < 3 || G.t - G.lastAdT < 75) return;
    G.scenesSinceAd = 0;
    G.lastAdT = G.t;
    if (runHost()) {
      suspendAudio();
      try {
        await window.BBAds.showInterstitial({ adDisplayId: "between_scenes", adDisplayName: "Between Scenes" });
      } catch (_) {
      }
      resumeAudio();
      return;
    }
    await placeholderAd("Ad break (placeholder outside RUN)", 1.2);
  }
  var adBadge = () => ITCH ? "FREE" : "AD";
  function setScreen(s) {
    if (s !== G.screen) {
      G.prev = G.screen;
      G.screen = s;
      G.focus = 0;
      G.press = null;
      G.rebind = null;
    }
  }
  function openPause() {
    if (G.screen !== "play") return;
    setScreen("pause");
  }
  function goBack() {
    const s = G.screen;
    if (G.ad) return true;
    if (s === "play") {
      openPause();
      return true;
    }
    if (s === "pause" || s === "bonus") {
      setScreen("play");
      return true;
    }
    if (s === "timeup") return true;
    if (s === "brief") {
      setScreen("map");
      return true;
    }
    if (s === "result") {
      leaveResult(() => setScreen("map"));
      return true;
    }
    if (s === "map" || s === "howto" || s === "credits") {
      setScreen(s === "howto" && G.howtoReturn === "pause" ? "pause" : "title");
      return true;
    }
    if (s === "settings") {
      setScreen(G.settingsReturn);
      return true;
    }
    if (s === "controls" || s === "confirm") {
      setScreen("settings");
      return true;
    }
    return false;
  }
  async function leaveResult(next) {
    await maybeInterstitial();
    next();
  }
  function hex(c) {
    const n = parseInt(c.slice(1), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function gradeSprite(c, sc, o, gs, hang) {
    const w = c.width, h = c.height, x = c.getContext("2d", { willReadFrequently: true }), im = x.getImageData(0, 0, w, h), d = im.data;
    const tc = hex(sc.tint[0]), ta = Math.min(0.3, sc.tint[1] * 1.7) * gs, dep = clamp2(((o.ay != null ? o.ay : o.y) / 2 - sc.horizon) / (720 - sc.horizon), 0, 1);
    const hz = (1 - dep) * 0.12 * gs * (sc.haze ? 1.5 : 1), haze = sc.haze || [150, 168, 150], sat = 1 - 0.2 * gs, con = 1 - 0.12 * gs, br = (1 - 0.07 * gs) * (sc.dim ? 1 - (1 - sc.dim) * gs : 1);
    for (let py = 0; py < h; py++) {
      const fy = py / h, ao = hang ? 1 : 1 - 0.17 * gs * clamp2((fy - 0.5) / 0.5, 0, 1);
      for (let px = 0; px < w; px++) {
        const i = (py * w + px) * 4;
        if (!d[i + 3]) continue;
        let r = d[i], gg = d[i + 1], b = d[i + 2];
        const l = 0.3 * r + 0.59 * gg + 0.11 * b;
        r = l + (r - l) * sat;
        gg = l + (gg - l) * sat;
        b = l + (b - l) * sat;
        r = ((r - 120) * con + 120) * br * ao;
        gg = ((gg - 120) * con + 120) * br * ao;
        b = ((b - 120) * con + 120) * br * ao;
        r = r * (1 - ta) + tc[0] * 0.8 * ta;
        gg = gg * (1 - ta) + tc[1] * 0.8 * ta;
        b = b * (1 - ta) + tc[2] * 0.8 * ta;
        r = r * (1 - hz) + haze[0] * hz;
        gg = gg * (1 - hz) + haze[1] * hz;
        b = b * (1 - hz) + haze[2] * hz;
        d[i] = r < 0 ? 0 : r > 255 ? 255 : r;
        d[i + 1] = gg < 0 ? 0 : gg > 255 ? 255 : gg;
        d[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
      }
    }
    x.putImageData(im, 0, 0);
  }
  function prepSprite(o, tint, sc) {
    const im = IMG[o.key], w = im.width, h = im.height, pad = Math.ceil(Math.max(w, h) * 0.05) + 2;
    const c = mk(w, h), x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(im, 0, 0);
    const gs = o.kind === "bf" ? 0.55 : o.prop ? 0.7 : 1;
    gradeSprite(c, sc, o, gs, o.surf === "hang" || o.surf === "line");
    o.cv = c;
    if (o.kind === "item" || o.kind === "bf") {
      const oc = mk(w + pad * 2, h + pad * 2), y = oc.getContext("2d");
      const sil = mk(w, h), sx = sil.getContext("2d");
      sx.drawImage(im, 0, 0);
      sx.globalCompositeOperation = "source-in";
      sx.fillStyle = "#fff";
      sx.fillRect(0, 0, w, h);
      const r = pad * 0.7;
      for (let a = 0; a < 16; a++) y.drawImage(sil, pad + Math.cos(a / 16 * Math.PI * 2) * r, pad + Math.sin(a / 16 * Math.PI * 2) * r);
      y.globalCompositeOperation = "destination-out";
      y.drawImage(sil, pad, pad);
      o.outline = oc;
      o.pad = pad;
    }
  }
  async function startScene(id, seed, mode) {
    const sc = SCENES.find((s) => s.id === id);
    if (!sc) return;
    G.screen = "loading";
    await loadBg(sc.key);
    seed = seed != null ? seed : QS.get("seed") ? Number(QS.get("seed")) : Math.floor(Math.random() * 1e9);
    const L = fairLayout(sc, seed, IMG);
    for (const o of L.objs) {
      prepSprite(o, sc.tint, sc);
      if (o.occ) {
        o.occ.prop = true;
        o.occ.ay = o.occ.y;
        prepSprite(o.occ, sc.tint, sc);
      }
    }
    Object.assign(G, {
      sc,
      L,
      ents: entries(L.objs),
      found: {},
      sel: 0,
      mode: mode || "relaxed",
      time: 0,
      bonusTime: 0,
      expired: false,
      mistakes: 0,
      hints: 0,
      score: 0,
      combo: 0,
      lastFindT: -99,
      hintCharges: 1,
      hintMeter: 0,
      hintLvl: {},
      hintFx: null,
      radar: null,
      parts: [],
      fly: [],
      rings: [],
      xs: [],
      glide: null,
      vel: { x: 0, y: 0 },
      clearT: -1,
      result: null,
      banner: null,
      coneFound: false,
      lastTap: null,
      hmmT: G.t + 8
    });
    G.targets = [L.bf, ...L.list.map((k) => L.objs.find((o) => o.id === k))];
    G.cam = { x: SW / 2, y: SH / 2, s: 0.01 };
    PL = playLayout();
    G.cam.s = minS();
    clampCam();
    G.cursor = { x: PL.R.x + PL.R.w / 2, y: PL.R.y + PL.R.h / 2 };
    setScene(sc.key);
    setScreen("play");
    G.banner = { text: "Find Bigfoot and " + L.list.length + " lost items!", t: G.t, dur: 2.6 };
    track("scene_start", { scene: id, mode: G.mode, seed: L.seed });
  }
  function isFound(o) {
    return !!G.found[o.id];
  }
  function allFound() {
    return G.targets.every(isFound);
  }
  function starsNow() {
    if (G.expired) return 0;
    if (G.hints === 0 && G.mistakes <= 2) return 3;
    if (G.hints <= 1 && G.mistakes <= 5) return 2;
    return 1;
  }
  function timeLeft() {
    return G.sc.par + G.bonusTime - G.time;
  }
  function finishScene() {
    const sc = G.sc, stars2 = starsNow(), id = sc.id;
    const tb = G.mode === "timed" ? Math.max(0, Math.round(timeLeft() * 8)) : Math.max(0, Math.round((sc.par - G.time) * 4));
    const score = Math.max(0, G.score + tb);
    const prevBest = SAVE.best[id] || 0, newBest = score > prevBest;
    SAVE.done[id] = true;
    SAVE.stars[id] = Math.max(SAVE.stars[id] || 0, stars2);
    SAVE.best[id] = Math.max(prevBest, score);
    if (!SAVE.bestTime[id] || G.time < SAVE.bestTime[id]) SAVE.bestTime[id] = Math.round(G.time);
    if (G.coneFound) SAVE.cones[id] = true;
    SAVE.plays++;
    persist();
    G.scenesSinceAd++;
    G.result = { stars: stars2, score, timeBonus: tb, newBest, time: G.time, mistakes: G.mistakes, hints: G.hints, cone: G.coneFound, t: G.t };
    setScreen("result");
    fanfare();
    track("scene_clear", { scene: id, stars: stars2, mode: G.mode, time: Math.round(G.time), mistakes: G.mistakes, hints: G.hints });
  }
  function hitObj(o, qx, qy, rUnits) {
    const b = bbox(o);
    if (qx < b.x - rUnits || qx > b.x + b.w + rUnits || qy < b.y - rUnits || qy > b.y + b.h + rUnits) return false;
    const al = alphaOf(o.key), kx = al.w / o.w, ky = al.h / o.h;
    const pts = [[0, 0]];
    for (let i = 0; i < 8; i++) pts.push([Math.cos(i * Math.PI / 4) * rUnits, Math.sin(i * Math.PI / 4) * rUnits]);
    for (const [dx, dy] of pts) {
      const p = toSprite(o, qx + dx, qy + dy);
      const lx = Math.floor(p.x * kx), ly = Math.floor(p.y * ky);
      if (lx >= 0 && ly >= 0 && lx < al.w && ly < al.h && al.a[ly * al.w + lx] > 60) return true;
    }
    return false;
  }
  function tapAt(sx, sy) {
    if (G.screen !== "play" || G.clearT >= 0) return;
    const R = PL.R;
    if (sx < R.x || sx > R.x + R.w || sy < R.y || sy > R.y + R.h) return;
    const q = s2w(sx, sy), r = 9 / G.cam.s;
    const lt = G.lastTap;
    const objs = G.L.objs;
    const target = G.targets.find((o) => !isFound(o) && hitObj(o, q.x, q.y, r));
    if (target) {
      G.lastTap = null;
      return doFind(target, sx, sy);
    }
    if (G.targets.some((o) => isFound(o) && hitObj(o, q.x, q.y, r))) {
      G.lastTap = null;
      return;
    }
    const cone2 = objs.find((o) => o.kind === "cone" && !G.coneFound && hitObj(o, q.x, q.y, r));
    if (cone2) {
      G.lastTap = null;
      return doCone(cone2, sx, sy);
    }
    if (lt && G.t - lt.t < 0.34 && Math.hypot(lt.x - sx, lt.y - sy) < 34) {
      if (lt.miss) {
        G.mistakes = Math.max(0, G.mistakes - 1);
        G.score += 25;
        G.xs = G.xs.filter((x) => x !== lt.x0);
      }
      G.lastTap = null;
      zoomAt(sx, sy, G.cam.s * 1.8);
      whoosh();
      return;
    }
    const other = objs.find((o) => (o.kind === "clutter" || o.kind === "decoy") && hitObj(o, q.x, q.y, r * 0.5));
    const x0 = { x: q.x, y: q.y, t: G.t };
    G.xs.push(x0);
    G.mistakes++;
    G.score -= 25;
    G.combo = 0;
    vib(20);
    if (other && other.kind === "decoy") {
      decoy();
      G.msg = { text: "Just a teddy bear... not Bigfoot!", until: G.t + 2 };
    } else if (other) {
      wrong();
      G.msg = { text: other.name + " - not on the list.", until: G.t + 1.6 };
    } else wrong();
    G.lastTap = { x: sx, y: sy, t: G.t, miss: true, x0 };
  }
  function doFind(o, sx, sy) {
    G.found[o.id] = G.t;
    const quick = G.t - G.lastFindT < 6;
    G.combo = quick ? G.combo + 1 : 1;
    G.lastFindT = G.t;
    const pts = (o.kind === "bf" ? 300 : 100) + (G.combo > 1 ? 50 * (G.combo - 1) : 0);
    G.score += pts;
    const b = bbox(o);
    G.rings.push({ x: o.x, y: b.y + b.h / 2, r: Math.max(b.w, b.h) * 0.6, t: G.t });
    sparkle(o.x, b.y + b.h / 2, o.kind === "bf" ? 36 : 20, o.kind === "bf" ? "#ffe28a" : "#fff6c0");
    const idx = G.targets.indexOf(o), slot = listSlot(idx);
    G.fly.push({ o, x0: sx, y0: sy, x1: slot.x + slot.w * 0.22, y1: slot.y + slot.h / 2, t: G.t, dur: reduced() ? 0.01 : 0.65, idx });
    G.pop = { text: "+" + pts + (G.combo > 1 ? "  combo x" + G.combo : ""), x: sx, y: sy - 30, t: G.t };
    if (o.kind === "bf") {
      bigfootFound();
      vib(60);
      G.banner = { text: "You spotted Bigfoot!", t: G.t, dur: 2.2, big: true };
    } else {
      find(G.combo);
      vib(25);
    }
    setTimeout(() => stamp(), 600);
    if (G.hintFx && G.hintFx.o === o) G.hintFx = null;
    if (G.radar && o.kind === "bf") G.radar = null;
    if (G.targets[G.sel] && isFound(G.targets[G.sel])) {
      const n = G.targets.findIndex((t) => !isFound(t));
      if (n >= 0) G.sel = n;
    }
    if (allFound()) {
      G.clearT = G.t;
      if (!reduced()) confetti();
    }
  }
  function doCone(o, sx, sy) {
    G.coneFound = true;
    G.found[o.id] = G.t;
    G.score += 500;
    cone();
    vib(30);
    const b = bbox(o);
    sparkle(o.x, b.y + b.h / 2, 30, "#ffd23a");
    G.rings.push({ x: o.x, y: b.y + b.h / 2, r: Math.max(b.w, b.h) * 0.7, t: G.t, gold: true });
    G.banner = { text: "Secret! Golden pinecone +500", t: G.t, dur: 2 };
  }
  function sparkle(x, y, n, color) {
    if (reduced()) n = Math.ceil(n / 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 200;
      G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, t: G.t, life: 0.6 + Math.random() * 0.6, size: 3 + Math.random() * 5, color, star: Math.random() < 0.5, world: true });
    }
  }
  function confetti() {
    const cols = ["#ff6b6b", "#ffd23a", "#6bd36b", "#4fb6ff", "#c88cff", "#ff9f43"];
    for (let i = 0; i < 120; i++) G.parts.push({ x: Math.random() * W, y: -20 - Math.random() * H * 0.4, vx: (Math.random() - 0.5) * 80, vy: 80 + Math.random() * 160, t: G.t, life: 3 + Math.random() * 1.5, size: 5 + Math.random() * 6, color: cols[i % cols.length], rot: Math.random() * 6, conf: true });
  }
  var HINT_RECHARGE = 45;
  var HINT_MAX = 3;
  function hintTarget() {
    const t = G.targets[G.sel];
    return t && !isFound(t) ? t : G.targets.find((o) => !isFound(o));
  }
  function useHint(paid) {
    if (G.screen !== "play" && G.screen !== "bonus") return;
    const o = hintTarget();
    if (!o) return;
    if (!paid) {
      if (G.hintCharges <= 0) {
        setScreen("bonus");
        return;
      }
      G.hintCharges--;
    }
    const lvl = Math.min(3, (G.hintLvl[o.id] || 0) + 1);
    G.hintLvl[o.id] = lvl;
    G.hints++;
    const b = bbox(o), cx = o.x, cy = b.y + b.h / 2;
    const R = lvl === 1 ? 300 : lvl === 2 ? 150 : Math.max(b.w, b.h) * 0.75;
    const a = Math.random() * Math.PI * 2, off = lvl === 3 ? 0 : R * (0.25 + Math.random() * 0.4);
    const fx = { o, lvl, x: cx + Math.cos(a) * off, y: cy + Math.sin(a) * off, r: R, t: G.t, dur: lvl === 3 ? 8 : 6 };
    G.hintFx = fx;
    if (G.screen === "bonus") setScreen("play");
    const vis = Math.min(PL.R.w, PL.R.h) / (R * 2.6);
    glideTo(fx.x, fx.y, Math.max(G.cam.s, Math.min(vis, maxS())), 1);
    twinkle();
    whoosh();
    if (lvl >= 2) {
      for (let i = 0; i < 14; i++) G.parts.push({ firefly: true, x: G.cam.x + (Math.random() - 0.5) * 400, y: G.cam.y + (Math.random() - 0.5) * 300, tx: cx + (Math.random() - 0.5) * R * 0.6, ty: cy + (Math.random() - 0.5) * R * 0.6, t: G.t + i * 0.08, life: 3.2, world: true, size: 4, color: "#fff7a0" });
    }
    track("hint", { scene: G.sc.id, lvl, paid: !!paid });
  }
  async function bonus(kind) {
    const names = { extra_hint: "Extra Hint", bigfoot_radar: "Bigfoot Radar", time_boost: "Time Boost" };
    const ok2 = await rewarded(kind, names[kind]);
    if (!ok2) return;
    track("rewarded", { kind, scene: G.sc && G.sc.id });
    if (kind === "extra_hint") {
      setScreen("play");
      useHint(true);
    } else if (kind === "bigfoot_radar") {
      if (!isFound(G.L.bf)) {
        G.radar = { t: G.t, dur: 8 };
        G.hints++;
        radar();
      }
      setScreen("play");
    } else if (kind === "time_boost") {
      G.bonusTime += 30;
      G.expired = false;
      setScreen("play");
      G.banner = { text: "+30 seconds!", t: G.t, dur: 1.6 };
    }
  }
  var HELD = /* @__PURE__ */ new Set();
  function inBtn(b, x, y) {
    return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  }
  function btnAt(x, y) {
    for (let i = G.btns.length - 1; i >= 0; i--) if (!G.btns[i].disabled && inBtn(G.btns[i], x, y)) return G.btns[i];
    return null;
  }
  function inR(x, y) {
    const R = PL.R;
    return x >= R.x && x <= R.x + R.w && y >= R.y && y <= R.y + R.h;
  }
  function pinchInfo() {
    const p = [...G.pointers.values()];
    return { d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), mx: (p[0].x + p[1].x) / 2, my: (p[0].y + p[1].y) / 2 };
  }
  cv.addEventListener("pointerdown", (e) => {
    unlockAudio();
    cv.focus();
    G.lastInput = "pointer";
    const x = e.clientX, y = e.clientY;
    if (G.ad) return;
    const b = btnAt(x, y);
    if (b && G.pointers.size === 0) {
      G.press = { id: b.id, x, y };
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (_) {
      }
      return;
    }
    if (G.screen === "play" && G.cam) {
      if (mapRect() && inBtn(mapRect(), x, y) && G.pointers.size === 0) {
        mapJump(x, y);
        G.mapDrag = e.pointerId;
        try {
          cv.setPointerCapture(e.pointerId);
        } catch (_) {
        }
        return;
      }
      const li = listAt(x, y);
      if (li >= 0 && G.pointers.size === 0) {
        G.sel = li;
        click();
        return;
      }
      if (!inR(x, y) && G.pointers.size === 0) return;
      G.pointers.set(e.pointerId, { x, y, x0: x, y0: y, t0: G.t, moved: G.pointers.size > 0, lx: x, ly: y, lt: performance.now() });
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (_) {
      }
      G.glide = null;
      G.vel = { x: 0, y: 0 };
      if (G.pointers.size === 2) {
        for (const p of G.pointers.values()) p.moved = true;
        const pi = pinchInfo();
        G.pinch = { d0: pi.d, s0: G.cam.s, mx: pi.mx, my: pi.my };
      }
    }
  });
  cv.addEventListener("pointermove", (e) => {
    if (G.mapDrag === e.pointerId) {
      mapJump(e.clientX, e.clientY);
      return;
    }
    const p = G.pointers.get(e.pointerId);
    if (!p) return;
    const x = e.clientX, y = e.clientY;
    if (G.pinch && G.pointers.size >= 2) {
      p.x = x;
      p.y = y;
      const pi = pinchInfo();
      zoomAt(G.pinch.mx, G.pinch.my, G.pinch.s0 * pi.d / Math.max(10, G.pinch.d0));
      G.cam.x -= (pi.mx - G.pinch.mx) / G.cam.s;
      G.cam.y -= (pi.my - G.pinch.my) / G.cam.s;
      G.pinch.mx = pi.mx;
      G.pinch.my = pi.my;
      G.pinch.s0 = G.cam.s;
      G.pinch.d0 = pi.d;
      clampCam();
      return;
    }
    if (!p.moved && Math.hypot(x - p.x0, y - p.y0) > 9) p.moved = true;
    if (p.moved) {
      const dx = x - p.x, dy = y - p.y;
      G.cam.x -= dx / G.cam.s;
      G.cam.y -= dy / G.cam.s;
      clampCam();
      const tnow = performance.now(), dt = Math.max(1, tnow - p.lt) / 1e3;
      G.vel = { x: lerp2(G.vel.x, dx / dt, 0.4), y: lerp2(G.vel.y, dy / dt, 0.4) };
      p.lt = tnow;
    }
    p.x = x;
    p.y = y;
  });
  function endPointer(e, cancel) {
    if (G.mapDrag === e.pointerId) {
      G.mapDrag = null;
      return;
    }
    const x = e.clientX, y = e.clientY;
    if (G.press) {
      const b = btnAt(x, y);
      const id = G.press.id;
      G.press = null;
      if (!cancel && b && b.id === id) {
        click();
        b.on && b.on();
      }
      return;
    }
    const p = G.pointers.get(e.pointerId);
    if (!p) return;
    G.pointers.delete(e.pointerId);
    if (G.pointers.size < 2) G.pinch = null;
    if (cancel) return;
    if (!p.moved && G.pointers.size === 0 && G.t - p.t0 < 0.6) tapAt(x, y);
    else if (p.moved && G.pointers.size === 0 && !reduced()) {
      if (performance.now() - p.lt > 90) G.vel = { x: 0, y: 0 };
    } else G.vel = { x: 0, y: 0 };
  }
  cv.addEventListener("pointerup", (e) => endPointer(e, false));
  cv.addEventListener("pointercancel", (e) => endPointer(e, true));
  cv.addEventListener("contextmenu", (e) => e.preventDefault());
  cv.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (G.screen !== "play" || !G.cam) return;
    G.glide = null;
    zoomAt(e.clientX, e.clientY, G.cam.s * Math.exp(-clamp2(e.deltaY, -120, 120) * 22e-4));
  }, { passive: false });
  cv.addEventListener("dblclick", (e) => e.preventDefault());
  function navFocus(dx, dy) {
    const list = G.btns.filter((b) => !b.disabled && !b.noFocus);
    if (!list.length) return;
    const cur = list[clamp2(G.focus, 0, list.length - 1)];
    const cx = cur.x + cur.w / 2, cy = cur.y + cur.h / 2;
    let best = null, bd = 1e9;
    for (const b of list) {
      if (b === cur) continue;
      const bx = b.x + b.w / 2 - cx, by = b.y + b.h / 2 - cy;
      const along = bx * dx + by * dy;
      if (along <= 4) continue;
      const across = Math.abs(bx * dy - by * dx);
      const s = along + across * 2.2;
      if (s < bd) {
        bd = s;
        best = b;
      }
    }
    if (best) {
      G.focus = list.indexOf(best);
      click();
    }
  }
  function activateFocus() {
    const list = G.btns.filter((b2) => !b2.disabled && !b2.noFocus);
    const b = list[clamp2(G.focus, 0, list.length - 1)];
    if (b) {
      click();
      b.on && b.on();
    }
  }
  var MENU_SCREENS = /* @__PURE__ */ new Set(["title", "map", "brief", "pause", "result", "settings", "controls", "howto", "credits", "confirm", "bonus", "timeup"]);
  function cycleTarget(d) {
    const n = G.targets.length;
    for (let i = 1; i <= n; i++) {
      const j = (G.sel + d * i + n * 4) % n;
      if (!isFound(G.targets[j])) {
        G.sel = j;
        click();
        return;
      }
    }
  }
  function selectAtCursor() {
    const c = G.cursor;
    tapAt(c.x, c.y);
  }
  function toggleMap() {
    G.showMap = !G.showMap;
    click();
  }
  addEventListener("keydown", (e) => {
    unlockAudio();
    G.lastInput = "key";
    if (G.rebind) {
      e.preventDefault();
      if (e.code === "Escape") {
        G.rebind = null;
        return;
      }
      const act = G.rebind;
      for (const k of Object.keys(SAVE.keys)) SAVE.keys[k] = SAVE.keys[k].map((c) => c === e.code ? "" : c);
      SAVE.keys[act][0] = e.code;
      G.rebind = null;
      persist();
      click();
      return;
    }
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.code)) e.preventDefault();
    HELD.add(e.code);
    if (G.ad) return;
    const b = SAVE.keys, is = (act) => b[act].includes(e.code);
    if (G.screen === "play") {
      if (e.repeat) return;
      if (is("pause")) {
        openPause();
        return;
      }
      if (is("select")) {
        selectAtCursor();
        return;
      }
      if (is("hint")) {
        useHint(false);
        return;
      }
      if (is("fit")) {
        fitScene();
        return;
      }
      if (is("target")) {
        cycleTarget(e.shiftKey ? -1 : 1);
        return;
      }
      if (is("map")) {
        toggleMap();
        return;
      }
      return;
    }
    if (MENU_SCREENS.has(G.screen)) {
      if (e.repeat && !/^Arrow/.test(e.code)) return;
      if (e.code === "Escape" || e.code === "Backspace") {
        click();
        goBack();
        return;
      }
      if (is("left") || e.code === "ArrowLeft") navFocus(-1, 0);
      else if (is("right") || e.code === "ArrowRight") navFocus(1, 0);
      else if (is("up") || e.code === "ArrowUp") navFocus(0, -1);
      else if (is("down") || e.code === "ArrowDown" || e.code === "Tab") navFocus(0, 1);
      else if (e.code === "Enter" || e.code === "Space") activateFocus();
    }
  });
  addEventListener("keyup", (e) => HELD.delete(e.code));
  addEventListener("blur", () => HELD.clear());
  var held = (act) => SAVE.keys[act].some((c) => c && HELD.has(c));
  var PAD = { prev: [], navT: 0 };
  function pollPad(dt) {
    let p = null;
    try {
      p = window.BBPad && window.BBPad.get();
    } catch (_) {
    }
    if (!p) {
      let pads = [];
      try {
        pads = navigator.getGamepads ? navigator.getGamepads() : [];
      } catch (_) {
      }
      p = pads && Array.from(pads).find((x) => x && x.connected);
    }
    if (!p) return;
    const bt = (i) => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > 0.5));
    const val = (i) => p.buttons[i] ? Number(p.buttons[i].value) || (p.buttons[i].pressed ? 1 : 0) : 0;
    const down = (i) => bt(i) && !PAD.prev[i];
    const ax = p.axes || [0, 0, 0, 0];
    const dz = (v) => Math.abs(v || 0) > 0.2 ? v : 0;
    const lx = dz(ax[0]), ly = dz(ax[1]), rx = dz(ax[2]), ry = dz(ax[3]);
    const any = [0, 1, 2, 3, 4, 5, 9, 12, 13, 14, 15].some(down) || lx || ly || rx || ry;
    if (any) {
      unlockAudio();
      G.lastInput = "pad";
    }
    if (G.ad) {
      PAD.prev = p.buttons.map((_, i) => bt(i));
      return;
    }
    if (G.screen === "play" && G.cam) {
      if (lx || ly) {
        G.glide = null;
        G.cam.x += lx * 900 * dt / G.cam.s;
        G.cam.y += ly * 900 * dt / G.cam.s;
        clampCam();
      }
      const cx = rx + (bt(15) ? 1 : 0) - (bt(14) ? 1 : 0), cy = ry + (bt(13) ? 1 : 0) - (bt(12) ? 1 : 0);
      if (cx || cy) moveCursor(cx * 520 * dt, cy * 520 * dt);
      const z = val(7) - val(6);
      if (Math.abs(z) > 0.08) {
        G.glide = null;
        zoomAt(G.cursor.x, G.cursor.y, G.cam.s * Math.exp(z * 1.8 * dt));
      }
      if (down(0)) selectAtCursor();
      if (down(1)) fitScene();
      if (down(2)) useHint(false);
      if (down(3)) toggleMap();
      if (down(4)) cycleTarget(-1);
      if (down(5)) cycleTarget(1);
      if (down(9)) openPause();
      if (down(8)) setScreen("bonus");
    } else if (MENU_SCREENS.has(G.screen)) {
      PAD.navT -= dt;
      const dx = (bt(15) ? 1 : 0) - (bt(14) ? 1 : 0) || Math.sign(lx), dy = (bt(13) ? 1 : 0) - (bt(12) ? 1 : 0) || Math.sign(ly);
      if ((dx || dy) && PAD.navT <= 0) {
        navFocus(dx, dx ? 0 : dy);
        PAD.navT = 0.22;
      } else if (!dx && !dy) PAD.navT = 0;
      if (down(0)) activateFocus();
      if (down(1)) goBack();
      if (down(9) && G.screen === "pause") setScreen("play");
    }
    PAD.prev = p.buttons.map((_, i) => bt(i));
  }
  function moveCursor(dx, dy) {
    const R = PL.R, c = G.cursor, m = 40;
    c.x += dx;
    c.y += dy;
    if (c.x < R.x + m) {
      G.cam.x -= (R.x + m - c.x) / G.cam.s;
      c.x = R.x + m;
    }
    if (c.x > R.x + R.w - m) {
      G.cam.x += (c.x - (R.x + R.w - m)) / G.cam.s;
      c.x = R.x + R.w - m;
    }
    const top = R.y + PL.hud + PL.top + 10;
    if (c.y < top) {
      G.cam.y -= (top - c.y) / G.cam.s;
      c.y = top;
    }
    if (c.y > R.y + R.h - m) {
      G.cam.y += (c.y - (R.y + R.h - m)) / G.cam.s;
      c.y = R.y + R.h - m;
    }
    G.glide = null;
    clampCam();
  }
  function update(dt) {
    G.t += dt;
    if (G.msg && G.t > G.msg.until) G.msg = null;
    if (G.ad && G.t >= G.ad.until) {
      const r = G.ad.res;
      G.ad = null;
      r();
    }
    pollPad(dt);
    if (G.screen === "play" && G.cam) {
      PL = playLayout();
      const kx = (held("right") ? 1 : 0) - (held("left") ? 1 : 0), ky = (held("down") ? 1 : 0) - (held("up") ? 1 : 0);
      if (kx || ky) {
        G.glide = null;
        G.cam.x += kx * 760 * dt / G.cam.s;
        G.cam.y += ky * 760 * dt / G.cam.s;
        clampCam();
      }
      const kz = (held("zoomIn") ? 1 : 0) - (held("zoomOut") ? 1 : 0);
      if (kz) {
        G.glide = null;
        zoomAt(G.cursor.x, G.cursor.y, G.cam.s * Math.exp(kz * 1.7 * dt));
      }
      if (G.pointers.size === 0 && (Math.abs(G.vel.x) > 5 || Math.abs(G.vel.y) > 5)) {
        G.cam.x -= G.vel.x * dt / G.cam.s;
        G.cam.y -= G.vel.y * dt / G.cam.s;
        G.vel.x *= Math.pow(0.04, dt);
        G.vel.y *= Math.pow(0.04, dt);
        clampCam();
      }
      if (G.glide) {
        const gl = G.glide;
        gl.t += dt;
        const k = ease(gl.t / gl.dur);
        G.cam.s = lerp2(gl.s0, gl.s, k);
        G.cam.x = lerp2(gl.x0, gl.x, k);
        G.cam.y = lerp2(gl.y0, gl.y, k);
        clampCam();
        if (gl.t >= gl.dur) G.glide = null;
      }
      if (G.clearT < 0) {
        G.time += dt;
        if (G.hintCharges < HINT_MAX) {
          G.hintMeter += dt / HINT_RECHARGE;
          if (G.hintMeter >= 1) {
            G.hintMeter = 0;
            G.hintCharges++;
          }
        } else G.hintMeter = 0;
        if (G.mode === "timed" && !G.expired) {
          const tl = timeLeft();
          if (tl <= 10 && Math.floor(tl + dt) !== Math.floor(tl) && tl > 0) tick();
          if (tl <= 0) {
            timeUp();
            setScreen("timeup");
          }
        }
        const bf = G.L.bf;
        if (!isFound(bf) && G.cam.s > minS() * 2 && G.t > G.hmmT) {
          const p = w2s(bf.x, bf.y - bf.h / 2);
          if (inR(p.x, p.y) && Math.hypot(p.x - (PL.R.x + PL.R.w / 2), p.y - (PL.R.y + PL.R.h / 2)) < Math.min(PL.R.w, PL.R.h) * 0.45) {
            hmm();
            G.hmmT = G.t + 25;
          }
        }
      } else if (G.t - G.clearT > 1.6 && !G.fly.length) finishScene();
    }
    if (G.screen === "play" || G.screen === "result") {
      for (const p of G.parts) {
        if (p.firefly) continue;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += (p.conf ? 30 : 260) * dt;
        if (p.conf) p.rot += dt * 4;
      }
      G.parts = G.parts.filter((p) => G.t - p.t < p.life);
      G.fly = G.fly.filter((f) => G.t - f.t < f.dur);
      G.rings = G.rings.filter((r) => G.t - r.t < 0.8);
      G.xs = G.xs.filter((x) => G.t - x.t < 0.7);
      if (G.hintFx && G.t - G.hintFx.t > G.hintFx.dur) G.hintFx = null;
      if (G.radar && G.t - G.radar.t > G.radar.dur) G.radar = null;
    }
  }
  function screenT() {
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function worldT() {
    const R = PL.R, c = G.cam;
    g.setTransform(DPR * c.s, 0, 0, DPR * c.s, DPR * (R.x + R.w / 2 - c.x * c.s), DPR * (R.y + R.h / 2 - c.y * c.s));
  }
  function text(s, x, y, size, color, align, opt) {
    opt = opt || {};
    g.font = `${opt.w || 900} ${size}px ${FONT}`;
    g.textAlign = align || "center";
    g.textBaseline = opt.base || "middle";
    if (opt.max) {
      let sz = size;
      while (g.measureText(s).width > opt.max && sz > 8) {
        sz -= 1;
        g.font = `${opt.w || 900} ${sz}px ${FONT}`;
      }
    }
    if (opt.stroke !== false) {
      g.lineJoin = "round";
      g.lineWidth = opt.lw || Math.max(2, size * 0.16);
      g.strokeStyle = opt.sc || "rgba(35,18,4,.9)";
      g.strokeText(s, x, y);
    }
    g.fillStyle = color || "#fff";
    g.fillText(s, x, y);
    g.textBaseline = "alphabetic";
  }
  function wrap(s, x, y, maxW, size, color, align, opt) {
    opt = Object.assign({ w: 700, lw: 3 }, opt || {});
    g.font = `${opt.w} ${size}px ${FONT}`;
    const words = s.split(" "), lines = [];
    let cur = "";
    for (const wd of words) {
      const t = cur ? cur + " " + wd : wd;
      if (g.measureText(t).width > maxW && cur) {
        lines.push(cur);
        cur = wd;
      } else cur = t;
    }
    if (cur) lines.push(cur);
    for (const l of lines) {
      text(l, x, y, size, color, align, opt);
      y += size * 1.3;
    }
    return y;
  }
  function panel(x, y, w, h, title) {
    const u = U();
    g.save();
    g.shadowColor = "rgba(0,0,0,.45)";
    g.shadowBlur = 24 * u;
    g.shadowOffsetY = 8 * u;
    const gr = g.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, "rgba(46,82,52,.96)");
    gr.addColorStop(1, "rgba(24,46,30,.96)");
    rr(x, y, w, h, 22 * u);
    g.fillStyle = gr;
    g.fill();
    g.restore();
    rr(x + 1.5, y + 1.5, w - 3, h - 3, 21 * u);
    g.strokeStyle = "rgba(255,240,200,.25)";
    g.lineWidth = 2;
    g.stroke();
    if (title) {
      const th = 46 * u, tw = Math.min(w * 0.86, Math.max(w * 0.6, title.length * 17 * u));
      const tg = g.createLinearGradient(0, y - th / 2, 0, y + th / 2);
      tg.addColorStop(0, "#ffcb52");
      tg.addColorStop(1, "#f08a24");
      rr(x + (w - tw) / 2, y - th / 2, tw, th, th / 2);
      g.fillStyle = tg;
      g.fill();
      g.strokeStyle = "#7a3a0a";
      g.lineWidth = 3;
      g.stroke();
      text(title, x + w / 2, y + 1, 24 * u, "#fff", "center", { max: tw - 20 * u });
    }
  }
  var STY = {
    green: ["#8fe25f", "#46ad3c", "#2a7426"],
    orange: ["#ffc04a", "#f3801f", "#a94f12"],
    blue: ["#69c2ff", "#2f86dc", "#1b5296"],
    purple: ["#c99bff", "#8a52e0", "#56309a"],
    grey: ["#c9c9c9", "#8e8e8e", "#5a5a5a"],
    dark: ["#4d6b55", "#33503b", "#1f3326"],
    glass: ["rgba(40,60,45,.72)", "rgba(20,34,24,.78)", "rgba(0,0,0,.35)"]
  };
  function button(id, x, y, w, h, label, on, opt) {
    opt = opt || {};
    const b = { id, x, y, w, h, on, disabled: !!opt.disabled, noFocus: !!opt.noFocus };
    G.btns.push(b);
    const list = G.btns.filter((q) => !q.disabled && !q.noFocus);
    const focused = !b.disabled && !b.noFocus && list.indexOf(b) === G.focus && G.lastInput !== "pointer";
    const pressed = G.press && G.press.id === id;
    const st = STY[b.disabled ? "grey" : opt.style || "orange"], lip = Math.max(3, h * 0.09), off = pressed ? lip * 0.7 : 0;
    const r = opt.round ? h / 2 : Math.min(h * 0.32, 18);
    g.save();
    if (!pressed) {
      g.shadowColor = "rgba(0,0,0,.35)";
      g.shadowBlur = 8;
      g.shadowOffsetY = 4;
    }
    rr(x, y + lip, w, h - lip, r);
    g.fillStyle = st[2];
    g.fill();
    g.restore();
    const gr = g.createLinearGradient(0, y + off, 0, y + off + h - lip);
    gr.addColorStop(0, st[0]);
    gr.addColorStop(1, st[1]);
    rr(x, y + off, w, h - lip, r);
    g.fillStyle = gr;
    g.fill();
    g.save();
    rr(x, y + off, w, h - lip, r);
    g.clip();
    g.fillStyle = "rgba(255,255,255,.18)";
    g.fillRect(x, y + off, w, (h - lip) * 0.42);
    g.restore();
    rr(x, y + off, w, h - lip, r);
    g.strokeStyle = "rgba(0,0,0,.35)";
    g.lineWidth = 1.5;
    g.stroke();
    if (focused) {
      g.save();
      g.shadowColor = "#fff";
      g.shadowBlur = 14;
      rr(x - 3, y - 3 + off, w + 6, h - lip + 6, r + 3);
      g.strokeStyle = `rgba(255,255,255,${0.7 + 0.3 * Math.sin(G.t * 6)})`;
      g.lineWidth = 3;
      g.stroke();
      g.restore();
    }
    const cy = y + off + (h - lip) / 2;
    if (opt.icon) opt.icon(x + w / 2, cy, Math.min(w, h - lip));
    else text(label, x + w / 2 + (opt.badge ? -h * 0.32 : 0), cy + 1, opt.size || Math.min(h * 0.42, 26 * U()), "#fff", "center", { max: w - (opt.badge ? h * 1.1 : 14) });
    if (opt.badge) {
      const bw = h * 0.62, bx = x + w - bw - h * 0.16, by = cy - bw * 0.36;
      rr(bx, by, bw, bw * 0.72, 6);
      g.fillStyle = opt.badge === "FREE" ? "#2c9d3b" : "#222";
      g.fill();
      if (opt.badge === "FREE") text("FREE", bx + bw / 2, by + bw * 0.37, bw * 0.3, "#fff", "center", { stroke: false });
      else {
        g.fillStyle = "#fff";
        g.beginPath();
        g.moveTo(bx + bw * 0.38, by + bw * 0.16);
        g.lineTo(bx + bw * 0.68, by + bw * 0.36);
        g.lineTo(bx + bw * 0.38, by + bw * 0.56);
        g.fill();
      }
    }
    return b;
  }
  function starShape(x, y, r, fill, stroke) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
      g.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = Math.max(1.5, r * 0.12);
      g.lineJoin = "round";
      g.stroke();
    }
  }
  function stars(cx, y, n, r, max) {
    for (let i = 0; i < (max || 3); i++) starShape(cx + (i - 1) * r * 2.3, y, r, i < n ? "#ffd23a" : "rgba(255,255,255,.18)", i < n ? "#8a5200" : "rgba(0,0,0,.3)");
  }
  function spriteIcon(key, cx, cy, size) {
    const im = IMG[key];
    if (!im) return;
    const k = size / Math.max(im.width, im.height);
    g.drawImage(im, cx - im.width * k / 2, cy - im.height * k / 2, im.width * k, im.height * k);
  }
  function iconPause(x, y, s) {
    g.fillStyle = "#fff";
    g.fillRect(x - s * 0.18, y - s * 0.22, s * 0.13, s * 0.44);
    g.fillRect(x + s * 0.05, y - s * 0.22, s * 0.13, s * 0.44);
  }
  function iconFit(x, y, s) {
    g.strokeStyle = "#fff";
    g.lineWidth = s * 0.08;
    const a = s * 0.22, b = s * 0.1;
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      g.beginPath();
      g.moveTo(x + dx * a, y + dy * (a - b));
      g.lineTo(x + dx * a, y + dy * a);
      g.lineTo(x + dx * (a - b), y + dy * a);
      g.stroke();
    }
  }
  function iconMap(x, y, s) {
    g.strokeStyle = "#fff";
    g.lineWidth = s * 0.07;
    g.strokeRect(x - s * 0.24, y - s * 0.17, s * 0.48, s * 0.34);
    g.fillStyle = "rgba(255,255,255,.8)";
    g.fillRect(x - s * 0.08, y - s * 0.07, s * 0.16, s * 0.12);
  }
  function iconFull(x, y, s) {
    iconFit(x, y, s);
  }
  function iconLens(x, y, s, fill) {
    g.save();
    g.lineCap = "round";
    g.strokeStyle = "#5a3210";
    g.lineWidth = s * 0.14;
    g.beginPath();
    g.moveTo(x + s * 0.12, y + s * 0.12);
    g.lineTo(x + s * 0.3, y + s * 0.3);
    g.stroke();
    g.fillStyle = "rgba(200,235,255,.35)";
    g.beginPath();
    g.arc(x - s * 0.04, y - s * 0.04, s * 0.22, 0, 7);
    g.fill();
    if (fill != null) {
      g.save();
      g.beginPath();
      g.arc(x - s * 0.04, y - s * 0.04, s * 0.22, 0, 7);
      g.clip();
      g.fillStyle = "rgba(255,214,90,.85)";
      const hh = s * 0.44 * clamp2(fill, 0, 1);
      g.fillRect(x - s * 0.3, y - s * 0.04 + s * 0.22 - hh, s * 0.6, hh);
      g.restore();
    }
    g.strokeStyle = "#fff";
    g.lineWidth = s * 0.07;
    g.beginPath();
    g.arc(x - s * 0.04, y - s * 0.04, s * 0.22, 0, 7);
    g.stroke();
    g.restore();
  }
  function logo(cx, cy, s) {
    g.save();
    g.translate(cx, cy);
    g.rotate(-0.035);
    const draw = (str, y, size, c1, c2) => {
      g.font = `900 ${size}px ${FONT}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.lineJoin = "round";
      g.lineWidth = size * 0.34;
      g.strokeStyle = "#1e1205";
      g.strokeText(str, 0, y + size * 0.08);
      g.lineWidth = size * 0.2;
      g.strokeStyle = "#5a3410";
      g.strokeText(str, 0, y);
      const gr = g.createLinearGradient(0, y - size / 2, 0, y + size / 2);
      gr.addColorStop(0, c1);
      gr.addColorStop(1, c2);
      g.fillStyle = gr;
      g.fillText(str, 0, y);
    };
    draw("SPOT THE", -s * 0.34, s * 0.42, "#e8fbff", "#7cc8ff");
    draw("SQUATCH", s * 0.2, s * 0.7, "#fff2a8", "#ff9a1e");
    g.restore();
  }
  function menuBg(dim) {
    const K2 = IMG.keyart;
    if (K2) {
      const k = Math.max(W / K2.width, H / K2.height);
      g.drawImage(K2, (W - K2.width * k) / 2, (H - K2.height * k) / 2, K2.width * k, K2.height * k);
    } else {
      g.fillStyle = "#1d3a24";
      g.fillRect(0, 0, W, H);
    }
    if (dim) {
      g.fillStyle = `rgba(8,20,12,${dim})`;
      g.fillRect(0, 0, W, H);
    }
  }
  function backBtn(on) {
    const u = U();
    return button("back", 14 * u + SAFE.left, 14 * u + SAFE.top, 104 * u, 50 * u, "BACK", on || goBack, { style: "blue" });
  }
  function fmtTime(t) {
    t = Math.max(0, Math.floor(t));
    return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  }
  function drawShadow(o) {
    const sh = o.sh;
    if (!sh || !o.shadow) return;
    const cx = o.x + sh.dx, cy = o.ay, rx = sh.rx, ry = Math.max(4, rx * 0.2), k = o.shadow;
    g.save();
    g.globalCompositeOperation = "multiply";
    g.translate(cx, cy);
    const blob = (ox, oy, rxx, ryy, a) => {
      g.save();
      g.translate(ox, oy);
      g.scale(1, ryy / rxx);
      const gr = g.createRadialGradient(0, 0, rxx * 0.1, 0, 0, rxx);
      gr.addColorStop(0, `rgba(40,30,18,${a})`);
      gr.addColorStop(0.6, `rgba(52,42,26,${a * 0.5})`);
      gr.addColorStop(1, "rgba(60,50,30,0)");
      g.fillStyle = gr;
      g.beginPath();
      g.arc(0, 0, rxx, 0, 7);
      g.fill();
      g.restore();
    };
    blob(rx * 0.25, ry * 0.25, rx * 1.55, ry * 1.5, 0.5 * k);
    blob(0, 0, rx * 1.05, ry * 0.8, 0.8 * k);
    g.restore();
  }
  function drawObj(o, found) {
    if (!o.prop) drawShadow(o);
    let sc = 1;
    if (found) {
      const k = (G.t - found) / 0.35;
      if (k < 1) sc = 1 + Math.sin(k * Math.PI) * 0.3;
    }
    g.save();
    g.translate(o.x, o.y);
    if (o.rot) g.rotate(o.rot);
    g.scale(sc * (o.flip ? -1 : 1), sc);
    if (o.surf === "hang") {
      g.strokeStyle = "rgba(40,30,20,.75)";
      g.lineWidth = Math.max(1.5, o.w * 0.035);
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(0, -o.h - o.w * 0.1);
      g.lineTo(0, -o.h * 0.9);
      g.stroke();
    }
    g.drawImage(o.cv || IMG[o.key], -o.w / 2, -o.h, o.w, o.h);
    g.restore();
  }
  function drawOutline(o, color, alpha) {
    if (!o.outline) return;
    const im = IMG[o.key], k = o.w / im.width, p = o.pad * k;
    g.save();
    g.globalAlpha = alpha;
    g.translate(o.x, o.y);
    if (o.rot) g.rotate(o.rot);
    if (o.flip) g.scale(-1, 1);
    if (color) {
      g.shadowColor = color;
      g.shadowBlur = 12;
    }
    g.drawImage(o.outline, -o.w / 2 - p, -o.h - p, o.w + p * 2, o.h + p * 2);
    g.restore();
  }
  function drawScene() {
    const R = PL.R, bg = IMG["bg-" + G.sc.key];
    g.save();
    screenT();
    g.beginPath();
    g.rect(R.x, R.y, R.w, R.h);
    g.clip();
    worldT();
    g.imageSmoothingQuality = "high";
    if (bg) g.drawImage(bg, 0, 0, SW, SH);
    for (const e of G.ents) {
      drawObj(e.prop ? Object.assign(e.o, { prop: true }) : e.o, e.prop ? 0 : G.found[e.o.id]);
    }
    if (G.demoLabels) {
      g.save();
      g.font = "700 22px sans-serif";
      for (const o of G.L.objs) {
        g.fillStyle = "#ff2d2d";
        g.beginPath();
        g.arc(o.x, o.ay, 4, 0, 7);
        g.fill();
        g.lineWidth = 4;
        g.strokeStyle = "#000";
        g.strokeText(o.lab, o.x + 6, o.ay + 22);
        g.fillStyle = "#fff";
        g.fillText(o.lab, o.x + 6, o.ay + 22);
      }
      g.restore();
    }
    for (const o of G.targets) {
      if (isFound(o)) drawOutline(o, "#ffd23a", 0.75);
      else if (SAVE.settings.outlines) drawOutline(o, null, 0.35 + 0.1 * Math.sin(G.t * 3));
    }
    if (G.hintFx) {
      const h = G.hintFx, k = G.t - h.t, a = Math.min(1, k * 3) * Math.min(1, (h.dur - k) * 1.5);
      if (h.lvl < 3) {
        const gr = g.createRadialGradient(h.x, h.y, h.r * 0.2, h.x, h.y, h.r);
        gr.addColorStop(0, `rgba(255,240,160,${0})`);
        gr.addColorStop(0.75, `rgba(255,230,120,${0.22 * a})`);
        gr.addColorStop(1, "rgba(255,230,120,0)");
        g.fillStyle = gr;
        g.beginPath();
        g.arc(h.x, h.y, h.r, 0, 7);
        g.fill();
        g.strokeStyle = `rgba(255,245,190,${0.8 * a})`;
        g.lineWidth = 3 / G.cam.s * 2;
        g.setLineDash([14 / G.cam.s, 10 / G.cam.s]);
        g.lineDashOffset = -G.t * 40 / G.cam.s;
        g.beginPath();
        g.arc(h.x, h.y, h.r * (0.96 + 0.03 * Math.sin(G.t * 4)), 0, 7);
        g.stroke();
        g.setLineDash([]);
      } else drawOutline(h.o, "#ffe066", a * (0.7 + 0.3 * Math.sin(G.t * 6)));
    }
    if (G.radar) {
      const bf = G.L.bf, k = G.t - G.radar.t, cx = bf.x + 40 * Math.sin(G.radar.t * 7), cy = bf.y - bf.h / 2 + 30 * Math.cos(G.radar.t * 5);
      for (let i = 0; i < 3; i++) {
        const ph = (k * 0.8 + i / 3) % 1;
        g.strokeStyle = `rgba(120,230,255,${(1 - ph) * 0.8})`;
        g.lineWidth = 4 / G.cam.s * 1.5;
        g.beginPath();
        g.arc(cx, cy, 60 + ph * 220, 0, 7);
        g.stroke();
      }
    }
    for (const r of G.rings) {
      const k = (G.t - r.t) / 0.8;
      g.strokeStyle = r.gold ? `rgba(255,210,60,${1 - k})` : `rgba(255,255,255,${1 - k})`;
      g.lineWidth = (6 * (1 - k) + 1) / G.cam.s * 1.4;
      g.beginPath();
      g.arc(r.x, r.y, r.r * (0.6 + k * 0.9), 0, 7);
      g.stroke();
    }
    for (const x of G.xs) {
      const k = (G.t - x.t) / 0.7, s = (14 + 10 * k) / G.cam.s;
      g.save();
      g.globalAlpha = 1 - k;
      g.strokeStyle = "#ff4d4d";
      g.lineWidth = 5 / G.cam.s;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(x.x - s, x.y - s);
      g.lineTo(x.x + s, x.y + s);
      g.moveTo(x.x + s, x.y - s);
      g.lineTo(x.x - s, x.y + s);
      g.stroke();
      g.strokeStyle = `rgba(255,120,120,${0.6 * (1 - k)})`;
      g.lineWidth = 2 / G.cam.s;
      g.beginPath();
      g.arc(x.x, x.y, s * 1.6 * (0.5 + k), 0, 7);
      g.stroke();
      g.restore();
    }
    for (const p of G.parts) {
      if (!p.world) continue;
      const k = (G.t - p.t) / p.life;
      if (k < 0) continue;
      let x = p.x, y = p.y;
      if (p.firefly) {
        const e2 = ease(k * 1.4);
        x = lerp2(p.x, p.tx, e2) + Math.sin(G.t * 5 + p.tx) * 18 * (1 - e2);
        y = lerp2(p.y, p.ty, e2) + Math.cos(G.t * 4 + p.ty) * 14;
      }
      const sz = p.size / G.cam.s * (p.firefly ? 1.4 : 1);
      g.save();
      g.globalAlpha = p.firefly ? Math.min(1, (1 - k) * 2) * (0.6 + 0.4 * Math.sin(G.t * 12 + p.tx)) : 1 - k;
      if (p.firefly) {
        g.shadowColor = "#fff59a";
        g.shadowBlur = 10;
      }
      if (p.star) starShape(x, y, sz * 1.4, p.color);
      else {
        g.fillStyle = p.color;
        g.beginPath();
        g.arc(x, y, sz, 0, 7);
        g.fill();
      }
      g.restore();
    }
    g.restore();
    screenT();
    if (G.radar) {
      const bf = G.L.bf, p = w2s(bf.x, bf.y - bf.h / 2);
      if (!inR(p.x, p.y)) {
        const cx = R.x + R.w / 2, cy = R.y + R.h / 2, a = Math.atan2(p.y - cy, p.x - cx), d = Math.min(R.w, R.h) * 0.38;
        g.save();
        g.translate(cx + Math.cos(a) * d, cy + Math.sin(a) * d);
        g.rotate(a);
        g.fillStyle = "rgba(120,230,255,.9)";
        g.strokeStyle = "#0b3a4a";
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(26, 0);
        g.lineTo(-14, -18);
        g.lineTo(-6, 0);
        g.lineTo(-14, 18);
        g.closePath();
        g.fill();
        g.stroke();
        g.restore();
      }
    }
  }
  function listSlot(i) {
    const L = PL.list, n = G.targets ? G.targets.length : 7, u = U();
    if (PL.land) {
      const top = L.y + 46 * u, h = Math.min(64 * u, (L.h - 52 * u) / n);
      return { x: L.x + 8, y: top + i * h, w: L.w - 16, h: h - 4 };
    }
    const cols = Math.ceil(n / 2), cw = L.w / cols, rh = (L.h - 30 * u) / 2;
    return { x: L.x + i % cols * cw + 4, y: L.y + 26 * u + Math.floor(i / cols) * rh, w: cw - 8, h: rh - 4 };
  }
  function listAt(x, y) {
    if (!G.targets) return -1;
    for (let i = 0; i < G.targets.length; i++) {
      const s = listSlot(i);
      if (inBtn(s, x, y)) return i;
    }
    return -1;
  }
  function mapRect() {
    if (!G.showMap || G.screen !== "play") return null;
    const R = PL.R, u = U();
    const w = clamp2(R.w * 0.2, 96, 210), h = w * SH / SW;
    return { x: SAVE.settings.left && PL.land ? R.x + R.w - w - 10 : R.x + 10, y: R.y + R.h - h - 10 - (PL.land ? SAFE.bottom : 0), w, h };
  }
  function mapJump(x, y) {
    const m = mapRect();
    if (!m) return;
    G.glide = null;
    G.vel = { x: 0, y: 0 };
    G.cam.x = (x - m.x) / m.w * SW;
    G.cam.y = (y - m.y) / m.h * SH;
    clampCam();
  }
  function drawList() {
    const L = PL.list, u = U();
    const gr = g.createLinearGradient(L.x, 0, L.x + L.w, 0);
    gr.addColorStop(0, "rgba(24,44,30,.94)");
    gr.addColorStop(1, "rgba(34,60,40,.94)");
    g.fillStyle = gr;
    g.fillRect(PL.land ? L.x : 0, PL.land ? 0 : L.y, PL.land ? L.w : W, PL.land ? H : H - L.y);
    g.fillStyle = "rgba(255,230,160,.25)";
    if (PL.land) g.fillRect(SAVE.settings.left ? L.x + L.w - 2 : L.x, 0, 2, H);
    else g.fillRect(0, L.y, W, 2);
    const nf = G.targets.filter(isFound).length;
    text("FIND  " + nf + "/" + G.targets.length, L.x + L.w / 2, L.y + (PL.land ? 24 : 13) * u, (PL.land ? 18 : 14) * u, "#ffe08a");
    if (PL.land) {
      const last2 = listSlot(G.targets.length - 1), y0 = last2.y + last2.h + 14 * u;
      if (L.y + L.h - y0 > 60 * u) {
        text(G.sc.name, L.x + L.w / 2, y0 + 10 * u, 13 * u, "#ffe08a", "center", { w: 800, lw: 3, max: L.w - 16 });
        text((G.mode === "timed" ? "Timed" : "Relaxed") + "  \u2022  Misses " + G.mistakes + "  \u2022  Hints " + G.hints, L.x + L.w / 2, y0 + 30 * u, 11.5 * u, "#cde", "center", { w: 700, lw: 3, max: L.w - 16 });
        stars(L.x + L.w / 2, y0 + 52 * u, starsNow(), 8 * u);
        if (G.coneFound) spriteIcon("goldcone", L.x + L.w - 20 * u, y0 + 52 * u, 18 * u);
      }
    }
    G.targets.forEach((o, i) => {
      const s = listSlot(i), f = isFound(o), sel = i === G.sel && !f;
      rr(s.x, s.y, s.w, s.h, 10 * u);
      g.fillStyle = sel ? "rgba(255,214,90,.28)" : f ? "rgba(0,0,0,.22)" : "rgba(255,255,255,.08)";
      g.fill();
      if (sel) {
        g.strokeStyle = "#ffd65a";
        g.lineWidth = 2;
        g.stroke();
      }
      const flying = G.fly.find((q) => q.idx === i);
      const ic = Math.min(s.h * 0.86, s.w * 0.36);
      g.save();
      if (f && !flying) g.globalAlpha = 0.45;
      if (!flying) spriteIcon(o.key, s.x + ic * 0.62, s.y + s.h / 2, ic);
      g.restore();
      const label = o.kind === "bf" ? "BIGFOOT" : o.name;
      text(label, s.x + ic * 1.25, s.y + s.h / 2, clamp2(s.h * 0.3, 9, 17 * u), f ? "#9bb59f" : o.kind === "bf" ? "#ffd65a" : "#fff", "left", { w: 800, max: s.w - ic * 1.3 - 4, lw: 3 });
      if (f && !flying) {
        const k = clamp2((G.t - G.found[o.id] - 0.6) / 0.25, 0, 1), cx = s.x + ic * 0.62, cy = s.y + s.h / 2, r = ic * 0.42 * (1.6 - 0.6 * ease(k));
        if (k > 0) {
          g.save();
          g.globalAlpha = ease(k);
          g.strokeStyle = "#3fd36b";
          g.lineWidth = Math.max(3, ic * 0.1);
          g.lineCap = "round";
          g.beginPath();
          g.moveTo(cx - r * 0.55, cy);
          g.lineTo(cx - r * 0.1, cy + r * 0.45);
          g.lineTo(cx + r * 0.65, cy - r * 0.5);
          g.stroke();
          g.restore();
        }
        g.strokeStyle = "rgba(160,190,165,.7)";
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(s.x + ic * 1.25, s.y + s.h / 2);
        g.lineTo(s.x + s.w - 6, s.y + s.h / 2);
        g.stroke();
      }
    });
  }
  function drawHUD() {
    const u = U(), R = PL.R, top = PL.top + 8 * u, bh = 46 * u;
    button("pause", R.x + 10 * u + (PL.land ? 0 : SAFE.left), top, bh, bh, "", openPause, { style: "glass", icon: iconPause, noFocus: true });
    const rx = R.x + R.w - 10 * u - (PL.land ? 0 : SAFE.right);
    button("fit", rx - bh, top, bh, bh, "", fitScene, { style: "glass", icon: iconFit, noFocus: true });
    button("mapbtn", rx - bh * 2 - 8 * u, top, bh, bh, "", toggleMap, { style: G.showMap ? "blue" : "glass", icon: iconMap, noFocus: true });
    const hb = button("hint", rx - bh * 3.6 - 16 * u, top, bh * 1.6, bh, "", () => useHint(false), { style: G.hintCharges > 0 ? "orange" : "glass", noFocus: true, icon: (x, y, s) => {
      iconLens(x - s * 0.35, y, s * 0.95, G.hintCharges > 0 ? 1 : G.hintMeter);
      text(String(G.hintCharges), x + s * 0.32, y + 1, s * 0.42, "#fff");
    } });
    button("bonus", hb.x - bh * 0.9 - 6 * u, top + bh * 0.12, bh * 0.9, bh * 0.76, "+", () => setScreen("bonus"), { style: "purple", noFocus: true, size: 22 * u });
    const mid = (R.x + 10 * u + bh + hb.x - bh * 0.9 - 6 * u) / 2;
    const timed = G.mode === "timed" && !G.expired, tl = timed ? timeLeft() : G.time;
    const tw = Math.min(170 * u, Math.max(70 * u, hb.x - bh * 0.9 - (R.x + bh + 30 * u)));
    if (tw > 60) {
      rr(mid - tw / 2, top + 4 * u, tw, bh - 8 * u, (bh - 8 * u) / 2);
      g.fillStyle = "rgba(15,28,18,.72)";
      g.fill();
      text((timed ? "\u23F3 " : "") + fmtTime(tl), mid, top + bh / 2, 19 * u, timed && tl < 15 ? "#ff8a6a" : "#fff", "center", { max: tw - 10 });
    }
    const m = mapRect();
    if (m) {
      g.save();
      g.shadowColor = "rgba(0,0,0,.5)";
      g.shadowBlur = 8;
      rr(m.x - 3, m.y - 3, m.w + 6, m.h + 6, 8);
      g.fillStyle = "rgba(15,28,18,.85)";
      g.fill();
      g.restore();
      const th = IMG["thumb-" + G.sc.key];
      if (th) g.drawImage(th, m.x, m.y, m.w, m.h);
      const c = G.cam, vw = R.w / c.s, vh = R.h / c.s;
      g.strokeStyle = "#ffe08a";
      g.lineWidth = 2;
      g.strokeRect(m.x + (c.x - vw / 2) / SW * m.w, m.y + (c.y - vh / 2) / SH * m.h, vw / SW * m.w, vh / SH * m.h);
      G.btns.push({ id: "minimap", x: m.x, y: m.y, w: m.w, h: m.h, noFocus: true, on: null, disabled: true });
    }
    if (G.lastInput !== "pointer" && G.cursor) {
      const c = G.cursor;
      g.save();
      g.strokeStyle = "#fff";
      g.lineWidth = 3;
      g.shadowColor = "#000";
      g.shadowBlur = 4;
      g.beginPath();
      g.arc(c.x, c.y, 16, 0, 7);
      g.moveTo(c.x - 26, c.y);
      g.lineTo(c.x - 8, c.y);
      g.moveTo(c.x + 8, c.y);
      g.lineTo(c.x + 26, c.y);
      g.moveTo(c.x, c.y - 26);
      g.lineTo(c.x, c.y - 8);
      g.moveTo(c.x, c.y + 8);
      g.lineTo(c.x, c.y + 26);
      g.stroke();
      g.restore();
    }
    for (const f of G.fly) {
      const k = ease((G.t - f.t) / f.dur), s = lerp2(80, 34, k) * u;
      g.save();
      g.globalAlpha = 1;
      spriteIcon(f.o.key, lerp2(f.x0, f.x1, k), lerp2(f.y0, f.y1, k) - Math.sin(k * Math.PI) * 50 * u, s);
      g.restore();
    }
    if (G.pop && G.t - G.pop.t < 1) {
      const k = G.t - G.pop.t;
      g.save();
      g.globalAlpha = 1 - k;
      text(G.pop.text, G.pop.x, G.pop.y - k * 40 * u, 20 * u, "#ffe08a");
      g.restore();
    }
    if (G.banner) {
      const b = G.banner, k = G.t - b.t;
      if (k > b.dur) G.banner = null;
      else {
        const a = Math.min(1, k * 4) * Math.min(1, (b.dur - k) * 3);
        g.save();
        g.globalAlpha = a;
        const y = R.y + R.h * 0.22, fs = (b.big ? 30 : 22) * u;
        g.font = `900 ${fs}px ${FONT}`;
        const w = Math.min(R.w - 20, g.measureText(b.text).width + 50 * u);
        rr(R.x + R.w / 2 - w / 2, y - fs * 0.9, w, fs * 1.8, fs * 0.9);
        g.fillStyle = b.big ? "rgba(120,60,10,.85)" : "rgba(15,30,20,.8)";
        g.fill();
        text(b.text, R.x + R.w / 2, y, fs, b.big ? "#ffe08a" : "#fff", "center", { max: w - 20 });
        g.restore();
      }
    }
    for (const p of G.parts) {
      if (!p.conf) continue;
      const k = (G.t - p.t) / p.life;
      g.save();
      g.globalAlpha = 1 - k * k;
      g.translate(p.x, p.y);
      g.rotate(p.rot);
      g.fillStyle = p.color;
      g.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      g.restore();
    }
  }
  function toggleFs() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen({ navigationUI: "hide" }).catch(() => {
      });
    } catch (_) {
    }
  }
  function drawTitle() {
    const u = U();
    menuBg(0);
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, "rgba(10,30,50,.35)");
    gr.addColorStop(0.5, "rgba(0,0,0,0)");
    gr.addColorStop(1, "rgba(8,20,10,.7)");
    g.fillStyle = gr;
    g.fillRect(0, 0, W, H);
    const land = W > H;
    const ls = Math.min(W * (land ? 0.2 : 0.3), H * 0.2, 190);
    const lx = land ? W * 0.3 : W / 2, ly = land ? H * 0.24 : H * 0.17;
    logo(lx, ly, ls);
    text("Find Bigfoot hiding in plain sight!", lx, ly + ls * 0.78, Math.max(13, ls * 0.13), "#fff", "center", { w: 800, max: W * 0.9 });
    const bw = Math.min(280 * u, W * 0.7), bh = 56 * u, gap = 12 * u;
    let y = land ? H * 0.46 : H * 0.42;
    const bx = lx - bw / 2;
    button("play", bx, y, bw, bh * 1.15, "PLAY", () => setScreen("map"), { style: "green", size: 30 * u });
    y += bh * 1.15 + gap;
    button("howto", bx, y, bw, bh, "HOW TO PLAY", () => {
      G.howtoReturn = "title";
      setScreen("howto");
    }, { style: "blue" });
    y += bh + gap;
    button("settings", bx, y, bw / 2 - gap / 2, bh, "SETTINGS", () => {
      G.settingsReturn = "title";
      setScreen("settings");
    }, { style: "orange", size: 18 * u });
    button("credits", bx + bw / 2 + gap / 2, y, bw / 2 - gap / 2, bh, "CREDITS", () => setScreen("credits"), { style: "orange", size: 18 * u });
    y += bh + gap;
    button("fs", W - 62 * u - SAFE.right, 12 * u + SAFE.top, 50 * u, 50 * u, "", toggleFs, { style: "glass", icon: iconFull, noFocus: true });
    text("Made by Retrogamingdad", lx, Math.min(H - 22 * u - SAFE.bottom, y + 20 * u), 17 * u, "#ffe08a");
    text("v" + VERSION + (ITCH ? " web" : ""), W - 10 - SAFE.right, H - 12 - SAFE.bottom, 11 * u, "rgba(255,255,255,.7)", "right", { w: 700, lw: 2 });
  }
  function drawMap() {
    const u = U();
    menuBg(0.62);
    backBtn();
    if (G.tripIdx == null) {
      const f = SCENES.find((q) => unlocked(q.id) && !SAVE.done[q.id]) || SCENES[SCENES.length - 1];
      G.tripIdx = tripOf(f.id);
    }
    const T = TRIPS[G.tripIdx], list = T.scenes;
    text("TRIP " + (G.tripIdx + 1) + ": " + T.name.toUpperCase(), W / 2, 36 * u + SAFE.top, 22 * u, "#ffe08a", "center", { max: W - 260 * u });
    text("\u2605 " + totalStars() + " / " + SCENES.length * 3, W - 20 * u - SAFE.right, 36 * u + SAFE.top, 18 * u, "#ffd23a", "right");
    const tw = Math.min(130 * u, (W - 40 * u) / 2 - 6 * u), th0 = 30 * u, ty = 58 * u + SAFE.top;
    TRIPS.forEach((t, ti) => button("trip" + (ti + 1), W / 2 + (ti - TRIPS.length / 2) * (tw + 8 * u) + 4 * u, ty, tw, th0, "TRIP " + (ti + 1), () => {
      G.tripIdx = ti;
    }, { style: ti === G.tripIdx ? "green" : "dark", size: 15 * u }));
    const land = W > H * 1.1, cols = land ? 3 : 2, rows = Math.ceil(list.length / cols);
    const top = 98 * u + SAFE.top, bottom = H - 44 * u - SAFE.bottom, gap = 12 * u;
    let cw = (W - 30 * u - gap * (cols - 1)) / cols, ch = (bottom - top - gap * (rows - 1)) / rows;
    cw = Math.min(cw, ch * 1.45);
    ch = Math.min(ch, cw / 1.3);
    const x0 = (W - (cw * cols + gap * (cols - 1))) / 2;
    list.forEach((s, i) => {
      const x = x0 + i % cols * (cw + gap), y = top + Math.floor(i / cols) * (ch + gap), un = unlocked(s.id);
      const prev = SCENES.find((q) => q.id === s.id - 1);
      const b = button("scene" + s.id, x, y, cw, ch, "", () => {
        if (un) {
          G.briefId = s.id;
          G.tripIdx = tripOf(s.id);
          G.mode = "relaxed";
          setScreen("brief");
        } else G.msg = { text: "Finish " + (prev ? prev.name : "the last scene") + " to unlock!", until: G.t + 2 };
      }, { style: "dark", icon: () => {
      } });
      const th = IMG["thumb-" + s.key], ih2 = ch * 0.68, pad = 6 * u;
      g.save();
      rr(x + pad, y + pad, cw - pad * 2, ih2, 10 * u);
      g.clip();
      if (th) g.drawImage(th, x + pad, y + pad, cw - pad * 2, ih2);
      if (!un) {
        g.fillStyle = "rgba(0,0,0,.6)";
        g.fillRect(x, y, cw, ch);
      }
      g.restore();
      text(s.id + ". " + s.name, x + cw / 2, y + pad + ih2 + (ch - ih2 - pad) * 0.32, Math.min(15 * u, ch * 0.09), un ? "#fff" : "#aaa", "center", { max: cw - 12 });
      if (un) stars(x + cw / 2, y + pad + ih2 + (ch - ih2 - pad) * 0.68, SAVE.stars[s.id] || 0, Math.min(9 * u, ch * 0.055));
      else {
        g.fillStyle = "#ddd";
        const lx = x + cw / 2, ly = y + pad + ih2 / 2, ls = ih2 * 0.18;
        rr(lx - ls, ly - ls * 0.3, ls * 2, ls * 1.6, 4);
        g.fill();
        g.strokeStyle = "#ddd";
        g.lineWidth = ls * 0.3;
        g.beginPath();
        g.arc(lx, ly - ls * 0.3, ls * 0.65, Math.PI, 0);
        g.stroke();
      }
      if (SAVE.cones[s.id]) spriteIcon("goldcone", x + cw - 18 * u, y + 18 * u, 22 * u);
      if (s.finale) text("FINALE", x + 34 * u, y + 18 * u, 11 * u, "#ffd23a");
    });
    text("More trips (Town & Fair, Big City and beyond) are coming soon!", W / 2, H - 22 * u - SAFE.bottom, 13 * u, "#cde", "center", { w: 700, lw: 3, max: W - 20 });
  }
  function drawBrief() {
    const u = U(), s = SCENES.find((q) => q.id === G.briefId);
    menuBg(0.6);
    backBtn();
    const pw = Math.min(W - 24 * u, 620 * u), ph = Math.min(H - 90 * u, 470 * u), px = (W - pw) / 2, py = Math.max(76 * u, (H - ph) / 2 + 20 * u);
    panel(px, py, pw, ph, s.name.toUpperCase());
    const land = pw > ph * 1.1, th = IMG["thumb-" + s.key];
    let y = py + 40 * u;
    const tw = land ? pw * 0.46 : pw - 40 * u, thh = tw * 9 / 16;
    if (th) {
      g.save();
      rr(px + 20 * u, y, tw, thh, 12 * u);
      g.clip();
      g.drawImage(th, px + 20 * u, y, tw, thh);
      g.restore();
    }
    const tx = land ? px + 40 * u + tw : px + 20 * u, ty = land ? y : y + thh + 12 * u, tW = land ? pw - tw - 60 * u : pw - 40 * u;
    let yy = wrap(s.blurb, tx, ty + 8 * u, tW, 15 * u, "#ffe08a", "left");
    yy = wrap("Find Bigfoot and 6 lost items. Every play shuffles where they hide!", tx, yy + 4 * u, tW, 13 * u, "#fff", "left");
    if (SAVE.best[s.id]) yy = wrap("Best: " + SAVE.best[s.id] + " pts  \u2022  " + fmtTime(SAVE.bestTime[s.id] || 0), tx, yy + 4 * u, tW, 13 * u, "#cde", "left");
    stars(tx + 30 * u, yy + 14 * u, SAVE.stars[s.id] || 0, 10 * u);
    const iy0 = Math.max(land ? y + thh + 14 * u : yy + 34 * u, yy + 34 * u), by0 = py + ph - 74 * u;
    if (by0 - iy0 > 50 * u) {
      text("Hiding somewhere in this scene:", px + 20 * u, iy0 + 8 * u, 13 * u, "#cde", "left", { w: 700, lw: 3 });
      const keys = ["bf-" + (s.finale || "shush"), ...s.pool], n = keys.length, avail = pw - 40 * u;
      const sz = Math.min(46 * u, avail / n - 6 * u, by0 - iy0 - 30 * u);
      keys.forEach((k, i) => {
        const cx = px + 20 * u + avail / n * (i + 0.5);
        g.fillStyle = "rgba(255,255,255,.07)";
        rr(cx - sz * 0.55, iy0 + 22 * u, sz * 1.1, sz * 1.1, 8);
        g.fill();
        spriteIcon(k, cx, iy0 + 22 * u + sz * 0.55, sz * 0.92);
      });
    }
    const by = py + ph - 64 * u, bw = (pw - 60 * u) / 3;
    const timedOk = !!SAVE.done[s.id];
    button("relaxed", px + 20 * u, by, bw, 50 * u, "RELAXED", () => {
      G.mode = "relaxed";
    }, { style: G.mode === "relaxed" ? "green" : "dark", size: 16 * u });
    button("timed", px + 30 * u + bw, by, bw, 50 * u, timedOk ? "TIMED " + fmtTime(s.par) : "TIMED (clear first)", () => {
      if (timedOk) G.mode = "timed";
    }, { style: G.mode === "timed" ? "green" : "dark", size: 15 * u, disabled: !timedOk });
    button("start", px + 40 * u + bw * 2, by, bw, 50 * u, "START", () => startScene(s.id, null, G.mode), { style: "orange", size: 20 * u });
    if (G.focus === 0 && G.lastInput !== "pointer" && !G.briefFocused) {
      G.briefFocused = true;
    }
  }
  function drawPause() {
    const u = U();
    drawScene();
    drawList();
    g.fillStyle = "rgba(0,0,0,.55)";
    g.fillRect(0, 0, W, H);
    const pw = Math.min(W - 30 * u, 340 * u), bh = 52 * u, gap = 10 * u, ph = 5 * (bh + gap) + 50 * u, px = (W - pw) / 2, py = Math.max(40 * u, (H - ph) / 2);
    panel(px, py, pw, ph, "PAUSED");
    let y = py + 38 * u;
    const x = px + 22 * u, w = pw - 44 * u;
    button("resume", x, y, w, bh, "RESUME", () => setScreen("play"), { style: "green" });
    y += bh + gap;
    button("restart", x, y, w, bh, "RESTART (NEW SHUFFLE)", () => startScene(G.sc.id, null, G.mode), { style: "orange", size: 17 * u });
    y += bh + gap;
    button("psettings", x, y, w, bh, "SETTINGS", () => {
      G.settingsReturn = "pause";
      setScreen("settings");
    }, { style: "blue" });
    y += bh + gap;
    button("phowto", x, y, w, bh, "HOW TO PLAY", () => {
      G.howtoReturn = "pause";
      setScreen("howto");
    }, { style: "blue" });
    y += bh + gap;
    button("quit", x, y, w, bh, "TRIP MAP", () => setScreen("map"), { style: "orange" });
  }
  function drawBonus() {
    const u = U();
    drawScene();
    drawList();
    g.fillStyle = "rgba(0,0,0,.55)";
    g.fillRect(0, 0, W, H);
    const pw = Math.min(W - 30 * u, 380 * u), bh = 54 * u, gap = 10 * u, rows = G.mode === "timed" ? 4 : 3, ph = rows * (bh + gap) + 86 * u, px = (W - pw) / 2, py = Math.max(40 * u, (H - ph) / 2);
    panel(px, py, pw, ph, "NEED A HAND?");
    let y = py + 36 * u;
    const x = px + 22 * u, w = pw - 44 * u;
    text(G.hintCharges > 0 ? "Free hints ready: " + G.hintCharges : "Next free hint in " + Math.ceil((1 - G.hintMeter) * HINT_RECHARGE) + " s", W / 2, y + 6 * u, 14 * u, "#cde", "center", { w: 700, lw: 3 });
    y += 26 * u;
    button("b_hint", x, y, w, bh, "EXTRA HINT", () => bonus("extra_hint"), { style: "orange", badge: adBadge(), size: 18 * u });
    y += bh + gap;
    button("b_radar", x, y, w, bh, isFound(G.L.bf) ? "BIGFOOT FOUND!" : "BIGFOOT RADAR", () => bonus("bigfoot_radar"), { style: "blue", badge: adBadge(), size: 18 * u, disabled: isFound(G.L.bf) });
    y += bh + gap;
    if (G.mode === "timed") {
      button("b_time", x, y, w, bh, "+30 SECONDS", () => bonus("time_boost"), { style: "purple", badge: adBadge(), size: 18 * u });
      y += bh + gap;
    }
    button("b_close", x, y, w, bh, "KEEP LOOKING", () => setScreen("play"), { style: "green", size: 18 * u });
    text("Hints lower the star rating, ads or not.", W / 2, py + ph - 14 * u, 12 * u, "#cde", "center", { w: 700, lw: 3, max: pw - 20 });
  }
  function drawTimeUp() {
    const u = U();
    drawScene();
    drawList();
    g.fillStyle = "rgba(0,0,0,.6)";
    g.fillRect(0, 0, W, H);
    const pw = Math.min(W - 30 * u, 380 * u), bh = 54 * u, gap = 10 * u, ph = 3 * (bh + gap) + 80 * u, px = (W - pw) / 2, py = Math.max(40 * u, (H - ph) / 2);
    panel(px, py, pw, ph, "TIME'S UP!");
    let y = py + 40 * u;
    const x = px + 22 * u, w = pw - 44 * u;
    text("Bigfoot is still out there...", W / 2, y + 4 * u, 15 * u, "#fff", "center", { w: 700 });
    y += 28 * u;
    button("t_boost", x, y, w, bh, "+30 SECONDS", () => bonus("time_boost"), { style: "orange", badge: adBadge(), size: 18 * u });
    y += bh + gap;
    button("t_keep", x, y, w, bh, "KEEP SEARCHING (NO STARS)", () => {
      G.expired = true;
      setScreen("play");
    }, { style: "blue", size: 15 * u });
    y += bh + gap;
    button("t_quit", x, y, w, bh, "TRIP MAP", () => setScreen("map"), { style: "dark", size: 18 * u });
  }
  function drawResult() {
    const u = U(), bgI = IMG["bg-" + G.sc.key];
    if (bgI) {
      const k2 = Math.max(W / bgI.width, H / bgI.height);
      g.drawImage(bgI, (W - bgI.width * k2) / 2, (H - bgI.height * k2) / 2, bgI.width * k2, bgI.height * k2);
    } else drawScene();
    g.fillStyle = "rgba(0,0,0,.5)";
    g.fillRect(0, 0, W, H);
    const r = G.result, s = G.sc, pw = Math.min(W - 24 * u, 460 * u), ph = Math.min(H - 30 * u, (330 + (r.stars === 0 ? 22 : 0) + (r.cone ? 30 : 0)) * u), px = (W - pw) / 2, py = Math.max(30 * u, (H - ph) / 2 + 10 * u);
    panel(px, py, pw, ph, "SCENE CLEAR!");
    const k = G.t - r.t;
    let y = py + 52 * u;
    for (let i = 0; i < 3; i++) {
      const show = k > 0.35 + i * 0.35;
      const sc2 = show ? ease((k - 0.35 - i * 0.35) * 3) : 0;
      if (show && !r["s" + i] && i < r.stars) {
        r["s" + i] = 1;
        star(i);
      }
      starShape(W / 2 + (i - 1) * 54 * u, y + 14 * u, 22 * u * (i < r.stars ? 0.6 + 0.4 * sc2 : 1), i < r.stars && show ? "#ffd23a" : "rgba(255,255,255,.18)", i < r.stars && show ? "#8a5200" : null);
    }
    y += 50 * u;
    if (r.stars === 0) {
      text("Time ran out - no stars this time", W / 2, y, 14 * u, "#ffb59a");
      y += 22 * u;
    }
    const rows = [["Time", fmtTime(r.time)], ["Wrong taps", String(r.mistakes)], ["Hints used", String(r.hints)], ["Time bonus", "+" + r.timeBonus], ["Score", String(r.score) + (r.newBest ? "  NEW BEST!" : "")]];
    const fs = Math.max(10 * u, Math.min(16 * u, (ph - 230 * u - (r.cone ? 30 * u : 0) - (r.stars === 0 ? 22 * u : 0)) / rows.length / 1.25));
    for (const [a, b] of rows) {
      text(a, px + 40 * u, y, fs, "#cde", "left", { w: 700, lw: 3 });
      text(b, px + pw - 40 * u, y, fs, a === "Score" ? "#ffe08a" : "#fff", "right");
      y += fs * 1.45;
    }
    if (r.cone) {
      spriteIcon("goldcone", px + 52 * u, y + 2 * u, 22 * u);
      text("Secret golden pinecone found!", px + 70 * u, y + 2 * u, 13 * u, "#ffd23a", "left", { w: 800, lw: 3 });
    }
    const by = py + ph - 64 * u, nxt = SCENES.find((q) => q.id === s.id + 1), bw = (pw - 60 * u) / 3;
    button("r_map", px + 20 * u, by, bw, 50 * u, "MAP", () => leaveResult(() => setScreen("map")), { style: "blue", size: 18 * u });
    button("r_replay", px + 30 * u + bw, by, bw, 50 * u, "REPLAY", () => leaveResult(() => startScene(s.id, null, G.mode)), { style: "orange", size: 18 * u });
    button("r_next", px + 40 * u + bw * 2, by, bw, 50 * u, nxt ? "NEXT" : "DONE", () => leaveResult(() => {
      if (nxt) {
        G.briefId = nxt.id;
        G.tripIdx = tripOf(nxt.id);
        G.mode = "relaxed";
        setScreen("brief");
      } else setScreen("map");
    }), { style: "green", size: 18 * u });
    for (const p of G.parts) {
      if (!p.conf) continue;
      const kk = (G.t - p.t) / p.life;
      g.save();
      g.globalAlpha = 1 - kk * kk;
      g.translate(p.x, p.y);
      g.rotate(p.rot);
      g.fillStyle = p.color;
      g.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      g.restore();
    }
  }
  function toggleRow(id, label, val, on, x, y, w, h) {
    button(id, x, y, w, h, label + ": " + (val ? "ON" : "OFF"), on, { style: val ? "green" : "grey", size: Math.min(17 * U(), h * 0.38) });
  }
  function drawSettings() {
    const u = U();
    if (G.settingsReturn === "pause" && G.sc) {
      drawScene();
      g.fillStyle = "rgba(0,0,0,.6)";
      g.fillRect(0, 0, W, H);
    } else menuBg(0.55);
    backBtn();
    const S2 = SAVE.settings;
    const rowsList = [
      ["music", "MUSIC", S2.music, () => {
        S2.music = !S2.music;
        setMusic(S2.music);
        persist();
      }],
      ["sfx", "SOUNDS", S2.sfx, () => {
        S2.sfx = !S2.sfx;
        setSfx(S2.sfx);
        persist();
      }],
      ["amb", "AMBIENCE", S2.amb, () => {
        S2.amb = !S2.amb;
        setAmb(S2.amb);
        persist();
      }],
      ["vib", "VIBRATION", S2.vib, () => {
        S2.vib = !S2.vib;
        persist();
      }],
      ["outlines", "TARGET OUTLINES", S2.outlines, () => {
        S2.outlines = !S2.outlines;
        persist();
      }],
      ["reduced", "REDUCED MOTION", S2.reduced, () => {
        S2.reduced = !S2.reduced;
        persist();
      }],
      ["left", "LIST ON LEFT", S2.left, () => {
        S2.left = !S2.left;
        persist();
      }]
    ];
    const n = rowsList.length + 2, avail = H - 120 * u - SAFE.top - SAFE.bottom, cols = avail < n * 52 * u && W > 560 ? 2 : 1;
    const per = Math.ceil(n / cols), bh = clamp2(avail / per - 8 * u, 34 * u, 50 * u), gap = 8 * u;
    const pw = Math.min(W - 30 * u, (cols === 2 ? 720 : 400) * u), ph = per * (bh + gap) + 60 * u, px = (W - pw) / 2, py = Math.max(76 * u + SAFE.top, (H - ph) / 2 + 20 * u);
    panel(px, py, pw, ph, "SETTINGS");
    const cw = (pw - 48 * u - (cols - 1) * 14 * u) / cols;
    const at = (i) => ({ x: px + 24 * u + Math.floor(i / per) * (cw + 14 * u), y: py + 36 * u + i % per * (bh + gap) });
    rowsList.forEach((r, i) => {
      const p2 = at(i);
      toggleRow(r[0], r[1], r[2], r[3], p2.x, p2.y, cw, bh);
    });
    let p = at(rowsList.length);
    button("controls", p.x, p.y, cw, bh, "CONTROLS / KEYS", () => setScreen("controls"), { style: "blue", size: Math.min(17 * u, bh * 0.38) });
    p = at(rowsList.length + 1);
    button("erase", p.x, p.y, cw, bh, "ERASE SAVE", () => setScreen("confirm"), { style: "orange", size: Math.min(17 * u, bh * 0.38) });
    text(STORE.mode === "cloud" ? "Progress saves to your RUN account" : STORE.mode === "cloud-offline" ? "Cloud save offline - retrying" : "Progress saves on this device", W / 2, py + ph - 12 * u, 12 * u, "#cde", "center", { w: 700, lw: 3 });
  }
  var ACTIONS = [
    ["up", "Pan up"],
    ["down", "Pan down"],
    ["left", "Pan left"],
    ["right", "Pan right"],
    ["zoomIn", "Zoom in"],
    ["zoomOut", "Zoom out"],
    ["select", "Select at cursor"],
    ["hint", "Hint"],
    ["fit", "Fit scene"],
    ["target", "Next target"],
    ["map", "Minimap"],
    ["pause", "Pause"]
  ];
  function drawControls() {
    const u = U();
    menuBg(0.6);
    backBtn();
    const cols = W > 700 ? 2 : 1, per = Math.ceil(ACTIONS.length / cols);
    const pw = Math.min(W - 24 * u, (cols === 2 ? 860 : 520) * u), rh = clamp2((H - 250 * u) / per - 6 * u, 24, 40 * u), gap = 6 * u, ph = per * (rh + gap) + 150 * u, px = (W - pw) / 2, py = Math.max(76 * u, (H - ph) / 2 + 16 * u);
    panel(px, py, pw, ph, "CONTROLS");
    const cw = (pw - 48 * u - (cols - 1) * 20 * u) / cols;
    ACTIONS.forEach(([act, label], i) => {
      const x = px + 24 * u + Math.floor(i / per) * (cw + 20 * u), y2 = py + 36 * u + i % per * (rh + gap);
      text(label, x, y2 + rh / 2, Math.min(15 * u, rh * 0.45), "#fff", "left", { w: 700, lw: 3, max: cw * 0.42 });
      const k = SAVE.keys[act];
      const waiting = G.rebind === act;
      button("k_" + act, x + cw * 0.45, y2, cw * 0.55, rh, waiting ? "PRESS A KEY..." : keyName(k[0]) + (k[1] ? "  /  " + keyName(k[1]) : ""), () => {
        G.rebind = act;
      }, { style: waiting ? "purple" : "dark", size: Math.min(14 * u, rh * 0.42) });
    });
    let y = py + 36 * u + per * (rh + gap);
    button("kreset", px + 24 * u, y + 4 * u, pw - 48 * u, 40 * u, "RESET TO DEFAULTS", () => {
      SAVE.keys = JSON.parse(JSON.stringify(DEFAULT_KEYS));
      persist();
    }, { style: "orange", size: 16 * u });
    y += 58 * u;
    text("Click a key to change it (Esc cancels).", W / 2, y, 13 * u, "#cde", "center", { w: 700, lw: 3, max: pw - 30 * u });
    y += 19 * u;
    text("Controller: left stick pans, right stick / D-pad moves the cursor, LT/RT zoom, A select,", W / 2, y, 12 * u, "#cde", "center", { w: 700, lw: 3, max: pw - 30 * u });
    y += 16 * u;
    text("X hint, Y minimap, B fit scene, LB/RB targets, Start pause, Back = bonus menu.", W / 2, y, 12 * u, "#cde", "center", { w: 700, lw: 3, max: pw - 30 * u });
  }
  function drawConfirm() {
    const u = U();
    menuBg(0.6);
    const pw = Math.min(W - 30 * u, 400 * u), ph = 210 * u, px = (W - pw) / 2, py = (H - ph) / 2;
    panel(px, py, pw, ph, "ERASE SAVE?");
    text("This removes all stars, scores and pinecones.", W / 2, py + 70 * u, 15 * u, "#fff", "center", { w: 700, max: pw - 30 * u });
    text("Settings and keys are kept.", W / 2, py + 96 * u, 14 * u, "#cde", "center", { w: 700, lw: 3 });
    const bh = 52 * u;
    button("no", px + 20 * u, py + ph - bh - 20 * u, pw / 2 - 30 * u, bh, "KEEP", () => setScreen("settings"), { style: "green" });
    button("yes", px + pw / 2 + 10 * u, py + ph - bh - 20 * u, pw / 2 - 30 * u, bh, "ERASE", () => {
      eraseSave();
      setScreen("settings");
    }, { style: "orange" });
  }
  function drawHowTo() {
    const u = U();
    if (G.howtoReturn === "pause" && G.sc) {
      drawScene();
      g.fillStyle = "rgba(0,0,0,.65)";
      g.fillRect(0, 0, W, H);
    } else menuBg(0.6);
    backBtn();
    const pw = Math.min(W - 24 * u, 600 * u), ph = Math.min(H - 90 * u, 520 * u), px = (W - pw) / 2, py = Math.max(76 * u, (H - ph) / 2 + 20 * u);
    panel(px, py, pw, ph, "HOW TO PLAY");
    const fs = clamp2(Math.min(15 * u, ph / 26), 9, 21), mw = pw - 44 * u;
    let y = py + 42 * u;
    y = wrap("Bigfoot loves sneaking into busy places. Find him and every item on the list!", px + 22 * u, y, mw, fs, "#ffe08a", "left");
    y = wrap("Pinch or scroll to zoom, drag to look around, tap to pick. Double-tap zooms in. Wrong taps cost points and stars, so look closely.", px + 22 * u, y + fs * 0.3, mw, fs, "#fff", "left");
    y = wrap("Hints: the magnifier fills up over time (one free hint every 45 s). Each hint on the same target gets stronger: a glow area, then fireflies, then an outline. The + button has bonus help (extra hint, Bigfoot radar, +30 s in Timed mode).", px + 22 * u, y + fs * 0.3, mw, fs, "#fff", "left");
    y = wrap("3 stars: no hints and 2 or fewer wrong taps. Every replay shuffles the hiding spots. Look for a secret golden pinecone in each scene!", px + 22 * u, y + fs * 0.3, mw, fs, "#fff", "left");
    y = wrap("Keyboard: WASD / arrows pan, + / - zoom, Space or Enter picks at the cursor, H hint, F fit scene, Tab next target, M minimap, Esc pause. Change keys in Settings > Controls. Controllers work too.", px + 22 * u, y + fs * 0.4, mw, fs * 0.92, "#cde", "left");
  }
  function drawCredits() {
    const u = U();
    menuBg(0.6);
    backBtn();
    const pw = Math.min(W - 24 * u, 520 * u), ph = Math.min(H - 90 * u, 430 * u), px = (W - pw) / 2, py = Math.max(76 * u, (H - ph) / 2 + 20 * u);
    panel(px, py, pw, ph, "CREDITS");
    let y = py + 54 * u;
    const fs = Math.min(15 * u, ph / 23);
    text("Made by Retrogamingdad", W / 2, y, 24 * u, "#ffe08a");
    y += 38 * u;
    for (const [a, b] of [["Game design", "Arthur McConnell (Retro Gaming Dad)"], ["Art", "Painted scenes and sprites made for Retro Gaming Dad"], ["Sound", "All effects and ambience synthesized in the game"], ["Music", "Placeholder loop - AudioHero track coming"], ["Version", "v" + VERSION + (ITCH ? " (web)" : "")]]) {
      text(a, W / 2, y, fs * 0.9, "#9fd8a0", "center", { w: 700, lw: 3 });
      y += fs * 1.2;
      text(b, W / 2, y, fs, "#fff", "center", { w: 700, lw: 3, max: pw - 30 * u });
      y += fs * 1.75;
    }
  }
  function drawAdOverlay() {
    if (!G.ad) return;
    const u = U();
    g.fillStyle = "rgba(0,0,0,.82)";
    g.fillRect(0, 0, W, H);
    text(G.ad.label, W / 2, H / 2 - 20 * u, 20 * u, "#fff", "center", { max: W - 30 * u });
    const k = 1 - (G.ad.until - G.t) / G.ad.dur;
    g.fillStyle = "#ffc04a";
    g.fillRect(W / 2 - 100 * u, H / 2 + 14 * u, 200 * u * clamp2(k, 0, 1), 8 * u);
  }
  function drawLoading() {
    g.fillStyle = "#1d3a24";
    g.fillRect(0, 0, W, H);
    const u = U();
    logo(W / 2, H * 0.42, Math.min(W * 0.2, 140));
    text("Loading...", W / 2, H * 0.64, 20 * u, "#fff");
    text("Made by Retrogamingdad", W / 2, H - 30 * u, 15 * u, "#ffe08a");
  }
  function render() {
    G.btns = [];
    screenT();
    g.clearRect(0, 0, W, H);
    switch (G.screen) {
      case "loading":
        drawLoading();
        break;
      case "title":
        drawTitle();
        break;
      case "map":
        drawMap();
        break;
      case "brief":
        drawBrief();
        break;
      case "play":
        PL = playLayout();
        drawScene();
        drawList();
        drawHUD();
        break;
      case "demo":
        PL = playLayout();
        drawScene();
        break;
      case "pause":
        drawPause();
        break;
      case "bonus":
        drawBonus();
        break;
      case "timeup":
        drawTimeUp();
        break;
      case "result":
        drawResult();
        break;
      case "settings":
        drawSettings();
        break;
      case "controls":
        drawControls();
        break;
      case "confirm":
        drawConfirm();
        break;
      case "howto":
        drawHowTo();
        break;
      case "credits":
        drawCredits();
        break;
    }
    if (G.msg) {
      const u = U();
      g.font = `800 ${16 * u}px ${FONT}`;
      const w = Math.min(W - 20, g.measureText(G.msg.text).width + 40 * u);
      rr(W / 2 - w / 2, H - 96 * u, w, 36 * u, 18 * u);
      g.fillStyle = "rgba(10,20,14,.85)";
      g.fill();
      text(G.msg.text, W / 2, H - 78 * u, 16 * u, "#fff", "center", { max: w - 20 });
    }
    drawAdOverlay();
  }
  var last = performance.now();
  function frame(ts) {
    const dt = Math.min(0.05, Math.max(0, (ts - last) / 1e3));
    last = ts;
    try {
      update(dt);
      render();
    } catch (e) {
      console.error(e);
    }
    requestAnimationFrame(frame);
  }
  async function boot() {
    requestAnimationFrame(frame);
    try {
      await Promise.race([window.BBReady || Promise.resolve(), new Promise((r) => setTimeout(r, 8e3))]);
    } catch (_) {
    }
    await Promise.all([loadImages(), loadSave()]);
    setMusic(SAVE.settings.music);
    setSfx(SAVE.settings.sfx);
    setAmb(SAVE.settings.amb);
    setScreen("title");
    track("boot", { v: VERSION, target: ITCH ? "itch" : "run" });
    const sid = Number(QS.get("scene"));
    if (sid >= 1 && sid <= SCENES.length && QS.get("play") === "1") startScene(sid, QS.get("seed") ? Number(QS.get("seed")) : null, QS.get("mode") || "relaxed");
  }
  async function demoScene(id, seed) {
    const sc = SCENES.find((s) => s.id === id);
    await loadBg(sc.key);
    const R = rng(seed || 7), keys = Object.keys(ITEM_SURF), objs = [];
    let n = 0;
    for (const sp of sc.anchors) {
      const ok2 = keys.filter((k) => ITEM_SURF[k].includes(sp[2]) && IMG[k]);
      const key = ok2[(n++ * 7 + Math.floor(R() * 5)) % ok2.length];
      const o = makeItem(sc, { key, kind: "clutter" }, sp, R, IMG);
      o.lab = n - 1 + "";
      objs.push(o);
    }
    G.demoLabels = !!window.__DEMO_LABELS;
    for (const o of objs) {
      prepSprite(o, sc.tint, sc);
      if (o.occ) {
        o.occ.prop = true;
        o.occ.ay = o.occ.y;
        prepSprite(o.occ, sc.tint, sc);
      }
    }
    Object.assign(G, { sc, L: { objs, list: [], bf: objs[0] }, ents: entries(objs), found: {}, targets: [], screen: "demo", mode: "relaxed", cam: { x: SW / 2, y: SH / 2, s: 0.5 }, hintFx: null, radar: null, parts: [], fly: [], rings: [], xs: [], banner: null });
    PL = playLayout();
    G.cam.s = minS();
    clampCam();
    return objs.map((o) => o.key + "@" + o.spot[2]);
  }
  window.__SQ = {
    demo: demoScene,
    setCam: (x, y, s) => {
      G.cam.x = x;
      G.cam.y = y;
      G.cam.s = s;
      clampCam();
      return { ...G.cam, min: minS(), max: maxS(), R: { ...PL.R } };
    },
    G,
    SCENES,
    version: VERSION,
    FAIR,
    start: (id, seed, mode) => startScene(id, seed, mode),
    screen: () => G.screen,
    state: () => ({ screen: G.screen, scene: G.sc && G.sc.id, found: Object.keys(G.found), mistakes: G.mistakes, hints: G.hints, score: G.score, time: G.time, result: G.result, save: SAVE, store: STORE.mode, cam: G.cam && { ...G.cam }, minS: G.cam && minS(), maxS: G.cam && maxS(), charges: G.hintCharges }),
    click(id) {
      const b = G.btns.find((x) => x.id === id);
      if (!b || !b.on) return false;
      b.on();
      return true;
    },
    buttons: () => G.btns.map((b) => ({ id: b.id, x: b.x, y: b.y, w: b.w, h: b.h, disabled: b.disabled })),
    check: (id, seed) => {
      const sc = SCENES.find((s) => s.id === id);
      const L = fairLayout(sc, seed, IMG);
      return { seedUsed: L.seed, tries: L.tries, check: L.check, list: L.list, bf: { pose: L.bf.pose, x: L.bf.x, y: L.bf.y } };
    },
    rawCheck: (id, seed) => {
      const sc = SCENES.find((s) => s.id === id);
      const L = layout(sc, seed, IMG);
      return L ? checkLayout(L, IMG) : null;
    },
    // where to tap (screen coords) for a target after centring the camera on it at max zoom
    focusTarget(id) {
      const L = G.L, o = G.L.objs.find((q) => q.id === id);
      const c = L.check.targets.find((t) => t.id === id);
      G.glide = null;
      G.vel = { x: 0, y: 0 };
      G.cam.s = maxS();
      G.cam.x = c.tap.x;
      G.cam.y = c.tap.y;
      clampCam();
      const p = w2s(c.tap.x, c.tap.y);
      return { x: p.x, y: p.y, s: G.cam.s, name: o.name };
    },
    targets: () => G.targets.map((o) => o.id),
    objs: () => G.L.objs.map((o) => ({ id: o.id, kind: o.kind, key: o.key, x: o.x, y: o.y, w: o.w, h: o.h, occ: o.occ ? o.occ.key : null })),
    w2s: (x, y) => w2s(x, y),
    fit: () => {
      G.cam.s = minS();
      G.cam.x = SW / 2;
      G.cam.y = SH / 2;
      clampCam();
    }
  };
  boot();
})();
