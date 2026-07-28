export default [
  {
    id: 1,
    title: "Stellar Temperature Match",
    statements: [
      "Blue stars usually have the highest surface temperatures.",
      "Red stars are cooler on the surface than blue or white stars.",
      "Yellow stars have moderate surface temperatures compared with very hot blue stars."
    ],
    options: [
      { text: "Blue color", statementId: 1, isCorrect: true },
      { text: "Cooler surface glow", statementId: 2, isCorrect: true },
      { text: "Sun-like temperature range", statementId: 3, isCorrect: true },
      { text: "Green atmosphere", statementId: null, isCorrect: false },
      { text: "Frozen core", statementId: null, isCorrect: false },
      { text: "Planetary shadow", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 2,
    title: "Star Distance Match",
    statements: [
      "A light-year measures distance, not time.",
      "Proxima Centauri is the nearest known star to the Sun.",
      "Distant stars can look dim even if they are extremely powerful."
    ],
    options: [
      { text: "Distance light travels in one year", statementId: 1, isCorrect: true },
      { text: "Closest neighboring star", statementId: 2, isCorrect: true },
      { text: "Great luminosity hidden by distance", statementId: 3, isCorrect: true },
      { text: "Small moon orbit", statementId: null, isCorrect: false },
      { text: "Solar eclipse path", statementId: null, isCorrect: false },
      { text: "Planet surface color", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 3,
    title: "Star Life Cycle Match",
    statements: [
      "Stars are born inside huge clouds of gas and dust.",
      "Massive stars often live shorter lives than smaller stars.",
      "Some dying stars can leave behind white dwarfs."
    ],
    options: [
      { text: "Nebula", statementId: 1, isCorrect: true },
      { text: "Fast fuel burning", statementId: 2, isCorrect: true },
      { text: "Dense stellar remnant", statementId: 3, isCorrect: true },
      { text: "Ocean tide", statementId: null, isCorrect: false },
      { text: "Asteroid belt", statementId: null, isCorrect: false },
      { text: "Lunar crater", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 4,
    title: "Brightness Match",
    statements: [
      "Sirius is the brightest star in Earth's night sky.",
      "Magnitude is used to describe how bright a star appears.",
      "A lower magnitude number means a brighter apparent star."
    ],
    options: [
      { text: "Brightest night-sky star", statementId: 1, isCorrect: true },
      { text: "Brightness scale", statementId: 2, isCorrect: true },
      { text: "Negative or low value can mean very bright", statementId: 3, isCorrect: true },
      { text: "Highest mountain", statementId: null, isCorrect: false },
      { text: "Planet ring size", statementId: null, isCorrect: false },
      { text: "Cloud movement", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 5,
    title: "Constellation Match",
    statements: [
      "Orion contains famous stars such as Betelgeuse and Rigel.",
      "The Summer Triangle is formed by Vega, Deneb, and Altair.",
      "Polaris is known for helping observers find north."
    ],
    options: [
      { text: "Hunter constellation", statementId: 1, isCorrect: true },
      { text: "Three-star seasonal pattern", statementId: 2, isCorrect: true },
      { text: "North Star", statementId: 3, isCorrect: true },
      { text: "Southern ocean", statementId: null, isCorrect: false },
      { text: "Red planet", statementId: null, isCorrect: false },
      { text: "Meteor crater", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 6,
    title: "Star Type Match",
    statements: [
      "Red dwarfs are small, cool stars with very long lifetimes.",
      "Blue supergiants are extremely hot, bright, and massive.",
      "Red giants are expanded stars in a later stage of life."
    ],
    options: [
      { text: "Long-lasting small star", statementId: 1, isCorrect: true },
      { text: "Hot massive star", statementId: 2, isCorrect: true },
      { text: "Expanded older star", statementId: 3, isCorrect: true },
      { text: "Ice moon", statementId: null, isCorrect: false },
      { text: "Dust storm", statementId: null, isCorrect: false },
      { text: "Rocky planet", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 7,
    title: "Binary Star Match",
    statements: [
      "Binary stars are two stars bound together by gravity.",
      "Sirius has a white dwarf companion called Sirius B.",
      "Some stars look single from Earth but are actually multiple systems."
    ],
    options: [
      { text: "Two-star orbit", statementId: 1, isCorrect: true },
      { text: "Faint companion of Sirius", statementId: 2, isCorrect: true },
      { text: "Hidden stellar partners", statementId: 3, isCorrect: true },
      { text: "One planet only", statementId: null, isCorrect: false },
      { text: "Comet tail", statementId: null, isCorrect: false },
      { text: "Moon phase", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 8,
    title: "Supernova Match",
    statements: [
      "A supernova is a powerful explosion of a dying massive star.",
      "Supernovae can spread heavy elements into space.",
      "Some supernovae can leave behind neutron stars or black holes."
    ],
    options: [
      { text: "Stellar explosion", statementId: 1, isCorrect: true },
      { text: "Cosmic element scattering", statementId: 2, isCorrect: true },
      { text: "Collapsed remnant", statementId: 3, isCorrect: true },
      { text: "Solar calendar", statementId: null, isCorrect: false },
      { text: "Ice ring", statementId: null, isCorrect: false },
      { text: "Planet sunrise", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 9,
    title: "Star Color Match",
    statements: [
      "Betelgeuse appears reddish because its surface is relatively cool.",
      "Rigel shines blue-white because it is very hot.",
      "The Sun appears yellow-white because it has a moderate surface temperature."
    ],
    options: [
      { text: "Cool red supergiant", statementId: 1, isCorrect: true },
      { text: "Hot blue supergiant", statementId: 2, isCorrect: true },
      { text: "Medium-temperature star", statementId: 3, isCorrect: true },
      { text: "Black ocean", statementId: null, isCorrect: false },
      { text: "Green nebula only", statementId: null, isCorrect: false },
      { text: "Frozen sunlight", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 10,
    title: "Star Research Match",
    statements: [
      "A star's spectrum can reveal its chemical composition.",
      "A star's mass strongly affects its future.",
      "A star's movement can slowly change sky patterns over thousands of years."
    ],
    options: [
      { text: "Chemical fingerprint in light", statementId: 1, isCorrect: true },
      { text: "Life path depends on mass", statementId: 2, isCorrect: true },
      { text: "Proper motion", statementId: 3, isCorrect: true },
      { text: "Ocean current", statementId: null, isCorrect: false },
      { text: "Planetary weather", statementId: null, isCorrect: false },
      { text: "Mountain shadow", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 11,
    title: "Famous Star Match",
    statements: [
      "Vega is part of the Summer Triangle.",
      "Antares is known for its reddish color and connection with Scorpius.",
      "Aldebaran appears as the eye of Taurus."
    ],
    options: [
      { text: "Bright star in Lyra", statementId: 1, isCorrect: true },
      { text: "Red heart of the scorpion", statementId: 2, isCorrect: true },
      { text: "Orange eye of the bull", statementId: 3, isCorrect: true },
      { text: "Tail of a comet", statementId: null, isCorrect: false },
      { text: "Moon ocean", statementId: null, isCorrect: false },
      { text: "Solar wind shield", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 12,
    title: "Cosmic Scale Match",
    statements: [
      "One light-year is about 9.46 trillion kilometers.",
      "A parsec is another unit used for large space distances.",
      "Astronomical units are useful for measuring distances inside star systems."
    ],
    options: [
      { text: "9.46 trillion km", statementId: 1, isCorrect: true },
      { text: "Large interstellar distance unit", statementId: 2, isCorrect: true },
      { text: "Distance scale based on Earth and Sun", statementId: 3, isCorrect: true },
      { text: "Planet color code", statementId: null, isCorrect: false },
      { text: "Moon dust level", statementId: null, isCorrect: false },
      { text: "Meteor speed name", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 13,
    title: "Star Formation Match",
    statements: [
      "Gravity pulls gas and dust together during star formation.",
      "Fusion begins when the core becomes hot and dense enough.",
      "Young stars are often found near nebulae."
    ],
    options: [
      { text: "Collapse of material", statementId: 1, isCorrect: true },
      { text: "Start of stellar energy production", statementId: 2, isCorrect: true },
      { text: "Star-forming cloud region", statementId: 3, isCorrect: true },
      { text: "Frozen asteroid", statementId: null, isCorrect: false },
      { text: "Planetary ring", statementId: null, isCorrect: false },
      { text: "Lunar valley", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 14,
    title: "Navigation Match",
    statements: [
      "Polaris helps identify north in the Northern Hemisphere.",
      "Canopus has been used as an important navigation star.",
      "The Southern Cross helps observers find direction in southern skies."
    ],
    options: [
      { text: "North Star guide", statementId: 1, isCorrect: true },
      { text: "Bright southern navigation reference", statementId: 2, isCorrect: true },
      { text: "Crux sky marker", statementId: 3, isCorrect: true },
      { text: "Desert planet", statementId: null, isCorrect: false },
      { text: "Solar flare color", statementId: null, isCorrect: false },
      { text: "Meteor impact sound", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 15,
    title: "Star Challenge Match",
    statements: [
      "Red dwarfs use fuel slowly.",
      "Massive blue stars use fuel quickly.",
      "White dwarfs no longer produce energy like main-sequence stars."
    ],
    options: [
      { text: "Long-lasting low-energy star", statementId: 1, isCorrect: true },
      { text: "Short-lived bright star", statementId: 2, isCorrect: true },
      { text: "Cooling stellar remnant", statementId: 3, isCorrect: true },
      { text: "Active volcano planet", statementId: null, isCorrect: false },
      { text: "Moon reflection", statementId: null, isCorrect: false },
      { text: "Spacecraft shadow", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 16,
    title: "Star Size Match",
    statements: [
      "Supergiant stars can be hundreds of times larger than the Sun.",
      "White dwarfs are small but extremely dense stellar remnants.",
      "Red dwarfs are smaller and cooler than stars like the Sun."
    ],
    options: [
      { text: "Enormous outer layers", statementId: 1, isCorrect: true },
      { text: "Earth-sized dense remnant", statementId: 2, isCorrect: true },
      { text: "Small cool long-lived star", statementId: 3, isCorrect: true },
      { text: "Ocean planet", statementId: null, isCorrect: false },
      { text: "Meteor dust trail", statementId: null, isCorrect: false },
      { text: "Lunar eclipse shadow", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 17,
    title: "Famous Star Distance Match",
    statements: [
      "Proxima Centauri is about 4.24 light-years away from Earth.",
      "Sirius is about 8.6 light-years away from Earth.",
      "Vega is about 25 light-years away from Earth."
    ],
    options: [
      { text: "Nearest known neighboring star", statementId: 1, isCorrect: true },
      { text: "Bright Dog Star distance", statementId: 2, isCorrect: true },
      { text: "Summer Triangle star distance", statementId: 3, isCorrect: true },
      { text: "1 astronomical unit", statementId: null, isCorrect: false },
      { text: "384,400 kilometers", statementId: null, isCorrect: false },
      { text: "Mars orbit path", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 18,
    title: "Star Energy Match",
    statements: [
      "Stars produce energy through nuclear fusion.",
      "Hydrogen is the main fuel for many stars during their stable stage.",
      "Fusion releases light and heat that travel outward into space."
    ],
    options: [
      { text: "Core energy reaction", statementId: 1, isCorrect: true },
      { text: "Main stellar fuel", statementId: 2, isCorrect: true },
      { text: "Radiation escaping the star", statementId: 3, isCorrect: true },
      { text: "Planet crust movement", statementId: null, isCorrect: false },
      { text: "Comet ice melting", statementId: null, isCorrect: false },
      { text: "Moon phase cycle", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 19,
    title: "Constellation Star Match",
    statements: [
      "Betelgeuse belongs to Orion.",
      "Antares belongs to Scorpius.",
      "Aldebaran belongs to Taurus."
    ],
    options: [
      { text: "Red shoulder of the hunter", statementId: 1, isCorrect: true },
      { text: "Red star in the scorpion", statementId: 2, isCorrect: true },
      { text: "Orange eye of the bull", statementId: 3, isCorrect: true },
      { text: "Swan tail", statementId: null, isCorrect: false },
      { text: "Eagle wing", statementId: null, isCorrect: false },
      { text: "Southern Cross center", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 20,
    title: "Stellar Remnant Match",
    statements: [
      "A white dwarf can form after a Sun-like star loses its outer layers.",
      "A neutron star can form after the collapse of a massive star's core.",
      "A black hole can form when an extremely massive stellar core collapses."
    ],
    options: [
      { text: "Final stage for many medium-sized stars", statementId: 1, isCorrect: true },
      { text: "Ultra-dense collapsed core", statementId: 2, isCorrect: true },
      { text: "Gravity so strong light cannot escape", statementId: 3, isCorrect: true },
      { text: "Bright young nebula only", statementId: null, isCorrect: false },
      { text: "Ice-covered moon", statementId: null, isCorrect: false },
      { text: "Planetary atmosphere", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 21,
    title: "Star Observation Match",
    statements: [
      "Telescopes help reveal stars too faint for the human eye.",
      "Infrared instruments can detect stars hidden behind dust.",
      "Spectroscopes help astronomers study the elements inside stars."
    ],
    options: [
      { text: "More light collection", statementId: 1, isCorrect: true },
      { text: "Dust-penetrating observation", statementId: 2, isCorrect: true },
      { text: "Chemical light analysis", statementId: 3, isCorrect: true },
      { text: "Ocean depth scanner", statementId: null, isCorrect: false },
      { text: "Planetary compass", statementId: null, isCorrect: false },
      { text: "Lunar calendar", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 22,
    title: "Star Motion Match",
    statements: [
      "Stars move through space even if they look fixed from Earth.",
      "Proper motion is the apparent movement of a star across the sky over time.",
      "Constellation shapes can slowly change over thousands of years."
    ],
    options: [
      { text: "Real movement through the galaxy", statementId: 1, isCorrect: true },
      { text: "Slow sky-position shift", statementId: 2, isCorrect: true },
      { text: "Future pattern changes", statementId: 3, isCorrect: true },
      { text: "Ocean waves", statementId: null, isCorrect: false },
      { text: "Planetary rings", statementId: null, isCorrect: false },
      { text: "Solar eclipse", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 23,
    title: "Star Color Example Match",
    statements: [
      "Rigel is a blue-white star.",
      "Betelgeuse is a red supergiant.",
      "Arcturus is an orange-red giant."
    ],
    options: [
      { text: "Hot star in Orion's foot", statementId: 1, isCorrect: true },
      { text: "Cooler giant shoulder of Orion", statementId: 2, isCorrect: true },
      { text: "Bright warm star in Boötes", statementId: 3, isCorrect: true },
      { text: "Green dwarf", statementId: null, isCorrect: false },
      { text: "Purple comet", statementId: null, isCorrect: false },
      { text: "Black moon", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 24,
    title: "Star Visibility Match",
    statements: [
      "Some stars are not visible because they are too faint.",
      "Some stars are hidden by clouds of cosmic dust.",
      "Some bright stars are visible because they are close or very luminous."
    ],
    options: [
      { text: "Low apparent brightness", statementId: 1, isCorrect: true },
      { text: "Blocked starlight", statementId: 2, isCorrect: true },
      { text: "Strong visible glow from Earth", statementId: 3, isCorrect: true },
      { text: "Planet ocean color", statementId: null, isCorrect: false },
      { text: "Asteroid shape", statementId: null, isCorrect: false },
      { text: "Moon crater size", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 25,
    title: "Star System Match",
    statements: [
      "Alpha Centauri is a nearby star system.",
      "Castor appears single but is a multiple-star system.",
      "Capella is a bright multiple-star system in Auriga."
    ],
    options: [
      { text: "Closest bright neighboring system", statementId: 1, isCorrect: true },
      { text: "Gemini star with several stellar members", statementId: 2, isCorrect: true },
      { text: "Golden star system of the Charioteer", statementId: 3, isCorrect: true },
      { text: "Single asteroid", statementId: null, isCorrect: false },
      { text: "Planet-only system", statementId: null, isCorrect: false },
      { text: "Lunar mountain chain", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 26,
    title: "Star Name Meaning Match",
    statements: [
      "Antares is often called the rival of Mars.",
      "Regulus means little king or prince.",
      "Aldebaran is often translated as the follower."
    ],
    options: [
      { text: "Reddish star compared with Mars", statementId: 1, isCorrect: true },
      { text: "Royal star name", statementId: 2, isCorrect: true },
      { text: "Star that follows the Pleiades", statementId: 3, isCorrect: true },
      { text: "Frozen river", statementId: null, isCorrect: false },
      { text: "Silent moon", statementId: null, isCorrect: false },
      { text: "Broken comet", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 27,
    title: "Orion Belt Match",
    statements: [
      "Alnitak is one of the stars of Orion's Belt.",
      "Alnilam is the middle star of Orion's Belt.",
      "Mintaka is also part of Orion's Belt."
    ],
    options: [
      { text: "Eastern belt star", statementId: 1, isCorrect: true },
      { text: "Central belt star", statementId: 2, isCorrect: true },
      { text: "Western belt star", statementId: 3, isCorrect: true },
      { text: "North Star", statementId: null, isCorrect: false },
      { text: "Taurus eye", statementId: null, isCorrect: false },
      { text: "Swan tail", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 28,
    title: "Stellar Temperature Scale Match",
    statements: [
      "A star around 3,000–4,000 K often appears reddish.",
      "A star around 5,500–6,000 K can appear yellow-white.",
      "A star above 10,000 K often appears blue-white."
    ],
    options: [
      { text: "Cool red glow", statementId: 1, isCorrect: true },
      { text: "Sun-like color range", statementId: 2, isCorrect: true },
      { text: "Hot blue-white light", statementId: 3, isCorrect: true },
      { text: "Frozen black core", statementId: null, isCorrect: false },
      { text: "Green surface layer", statementId: null, isCorrect: false },
      { text: "Planet shadow temperature", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 29,
    title: "Research Tool Match",
    statements: [
      "A star catalog helps users compare star names, distances, and types.",
      "A converter helps users understand cosmic distance units.",
      "A research note lets users save their own findings."
    ],
    options: [
      { text: "Organized star information", statementId: 1, isCorrect: true },
      { text: "Light-year and kilometer calculation", statementId: 2, isCorrect: true },
      { text: "Personal astronomy observation text", statementId: 3, isCorrect: true },
      { text: "Weather forecast", statementId: null, isCorrect: false },
      { text: "Ocean route map", statementId: null, isCorrect: false },
      { text: "Mountain height chart", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 30,
    title: "Star Fact Logic Match",
    statements: [
      "A star can look dim because it is very far away.",
      "A star can look bright because it is close to Earth.",
      "A star can look bright because it is extremely luminous."
    ],
    options: [
      { text: "Distance reduces apparent brightness", statementId: 1, isCorrect: true },
      { text: "Nearby light source", statementId: 2, isCorrect: true },
      { text: "Powerful energy output", statementId: 3, isCorrect: true },
      { text: "Planet gravity only", statementId: null, isCorrect: false },
      { text: "Moon dust color", statementId: null, isCorrect: false },
      { text: "Asteroid rotation", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 31,
    title: "Galaxy Match",
    statements: [
      "The Milky Way contains hundreds of billions of stars.",
      "Stars in the Milky Way orbit around the galaxy's center.",
      "The Sun is one of many stars inside the Milky Way."
    ],
    options: [
      { text: "Huge stellar population", statementId: 1, isCorrect: true },
      { text: "Galactic motion", statementId: 2, isCorrect: true },
      { text: "Our local star in the galaxy", statementId: 3, isCorrect: true },
      { text: "Earth's atmosphere", statementId: null, isCorrect: false },
      { text: "Moon's surface", statementId: null, isCorrect: false },
      { text: "Comet's ice tail", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 32,
    title: "Stellar Wind Match",
    statements: [
      "Stars can release streams of charged particles.",
      "Massive stars can have especially strong stellar winds.",
      "The Sun also produces a solar wind."
    ],
    options: [
      { text: "Particle flow from a star", statementId: 1, isCorrect: true },
      { text: "Powerful material loss from hot stars", statementId: 2, isCorrect: true },
      { text: "Charged particles from our star", statementId: 3, isCorrect: true },
      { text: "Planetary rain", statementId: null, isCorrect: false },
      { text: "Mountain wind", statementId: null, isCorrect: false },
      { text: "Lunar dust storm", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 33,
    title: "Star Cluster Match",
    statements: [
      "Open clusters often contain young stars.",
      "Globular clusters are dense groups of ancient stars.",
      "Stars in a cluster often formed from the same gas cloud."
    ],
    options: [
      { text: "Young loose stellar group", statementId: 1, isCorrect: true },
      { text: "Old spherical star group", statementId: 2, isCorrect: true },
      { text: "Shared birthplace", statementId: 3, isCorrect: true },
      { text: "Planet ring fragments", statementId: null, isCorrect: false },
      { text: "Meteor shower trail", statementId: null, isCorrect: false },
      { text: "Ocean island chain", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 34,
    title: "Star Pattern Match",
    statements: [
      "The Big Dipper is part of Ursa Major.",
      "The Southern Cross belongs to Crux.",
      "The Summer Triangle is an asterism, not an official constellation."
    ],
    options: [
      { text: "Northern sky ladle shape", statementId: 1, isCorrect: true },
      { text: "Southern navigation pattern", statementId: 2, isCorrect: true },
      { text: "Recognizable star pattern across constellations", statementId: 3, isCorrect: true },
      { text: "Planetary moon group", statementId: null, isCorrect: false },
      { text: "Comet orbit line", statementId: null, isCorrect: false },
      { text: "Solar flare arc", statementId: null, isCorrect: false }
    ]
  },
  {
    id: 35,
    title: "Star Learning Match",
    statements: [
      "Studying stars helps explain how elements are formed.",
      "Studying stars helps measure cosmic distances.",
      "Studying stars helps understand how galaxies evolve."
    ],
    options: [
      { text: "Cosmic chemical creation", statementId: 1, isCorrect: true },
      { text: "Distance ladder clues", statementId: 2, isCorrect: true },
      { text: "History of stellar populations", statementId: 3, isCorrect: true },
      { text: "Ocean tides only", statementId: null, isCorrect: false },
      { text: "Weather seasons only", statementId: null, isCorrect: false },
      { text: "Mountain erosion only", statementId: null, isCorrect: false }
    ]
  }
]