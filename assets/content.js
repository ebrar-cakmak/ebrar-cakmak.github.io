/* =====================================================================
   EDIT ME. Every word, link, place and photo on the site lives here.

   - A value that starts with "TODO" shows on the site as a dashed
     placeholder, so you can see what is still missing.
   - An empty value ("") hides that item.
   - Photos go in the /photos folder; refer to them by file name.
   ===================================================================== */

window.SITE = {
  name: "Ebrar Çakmak",
  eyebrow: "Semiconductor & quantum devices · Optoelectronics",
  coords: "39.93° N, 32.86° E",
  tagline: "I study semiconductor devices: how they are made, how they behave, and why they sometimes don't.",
  role: "Researcher in the Quantum Devices and Nanophotonics Research Group, and Research and Teaching Assistant at Middle East Technical University (METU), Ankara.",
  status: "Applying to PhD programs for 2027 entry.",

  links: {
    email: "ebrar.cakmak22@gmail.com",
    cv: "",        // CV is not shared on the site
    linkedin: "https://www.linkedin.com/in/ebrarcakmak/",
    scholar: "",
    github: ""
  },

  portrait: {
    src: "photos/thermal-portrait.jpg",
    alt: "Self-portrait taken with a thermal camera",
    focus: [47, 47], // where the crosshair sits, in % from left and top
    visible: "",     // a normal photo of you taken in the same frame; adds a "Visible" button
    avatar: "photos/portrait.jpg" // round photo next to "Say hello"
  },

  highlights: [
    { k: "M.Sc. CGPA", v: "4.00 / 4.00" },
    { k: "Oral talk", v: "QSIP 2026, Sète" },
    { k: "B.Sc. CGPA · class rank", v: "3.83 / 4.00 · Top 3.2%" }
  ],

  now: [
    "Preparing two journal manuscripts on MWIR QWIPs.",
    "Teaching labs in METU Electrical and Electronics Engineering.",
    "Applying to PhD programs."
  ],

  /* ---------------- Research ---------------- */
  research: {
    lede: "I work where device physics meets the cleanroom: how a semiconductor heterostructure becomes a working device, and what sets its limits. My current work is on quantum well infrared photodetectors, devices whose response is engineered through quantum confinement in III–V heterostructures.",
    ahead: "Quantum wells taught me to think of a device as an engineered quantum system: confinement sets how it absorbs light, and carrier dynamics set how fast it responds. In my PhD, I'd like to carry that view, together with my fabrication and characterization experience, toward solid-state quantum devices more broadly.",
    cleanroom: {
      title: "From layers to devices",
      text: [
        "I fabricate our infrared photodetectors in the cleanroom, including maskless direct-write lithography.",
        "The III–V heterostructures come from our group's in-house molecular beam epitaxy (MBE) system, so I get to see a device from its epitaxial layers all the way to the measurement bench."
      ],
      skills: [],
      photo: { src: "photos/mbe.jpg", caption: "Our group's MBE system" }
    },
    interests: [
      "Semiconductor device physics",
      "III–V materials, heterostructures and epitaxial growth",
      "Solid-state quantum devices and optoelectronics",
      "Light–matter interactions and carrier dynamics",
      "Infrared photodetectors and imaging",
      "Device design, fabrication and electro-optical characterization"
    ],
    facts: [
      ["Device", "Grating-free AlₓIn₁₋ₓP/InAs MWIR quantum well infrared photodetectors"],
      ["Band", "Mid-wave infrared (MWIR)"],
      ["Group", "Quantum Devices and Nanophotonics Research Group, METU"],
      ["Advisor", "Prof. Cengiz Beşikci"]
    ],
    thesis: {
      title: "Responsivity Roll-Off Characteristics of MWIR Quantum Well Infrared Photodetectors",
      meta: "M.Sc. thesis · METU, 2026",
      advisor: "Advisor: Prof. Cengiz Beşikci",
      paragraphs: [
        "Quantum well infrared photodetectors (QWIPs) are a mature technology in the long-wave infrared but much less explored in the mid-wave band. I study grating-free AlₓIn₁₋ₓP/InAs MWIR QWIPs with different heterostructure designs, from fabrication in the cleanroom to electro-optical characterization.",
        "My thesis focuses on quantum-well recharging: how fast the wells refill after photoexcitation, and how that sets the frequency at which responsivity rolls off. Together with photoconductive gain and conversion efficiency, this roll-off shapes detector bandwidth. I treat it as a design consideration for MWIR QWIPs and study how it changes with bias voltage, temperature and photon flux."
      ]
    },
    process: [
      { k: "Growth", d: "III–V heterostructures, grown by MBE in our group's in-house system.", icon: "layers" },
      { k: "Fabrication", d: "Device fabrication in the cleanroom, including maskless direct-write lithography.", icon: "mask" },
      { k: "Characterization", d: "Spectral responsivity, dark current, noise and frequency response, background-limited performance.", icon: "wave" },
      { k: "Imaging", d: "Infrared imaging with the group's imaging system.", icon: "aperture" }
    ],
    photos: [
      { src: "photos/lab-cryo.jpg", caption: "Suited up for liquid nitrogen" },
      { src: "photos/talk-qsip.jpg", caption: "Talk at QSIP 2026, Sète" }
    ],
    manuscripts: [
      { authors: "Çakmak, E., Beşikci, C.", title: "Responsivity Roll-Off as a Design Consideration for MWIR QWIPs", venue: "Journal manuscript, to be submitted" },
      { authors: "Beşikci, C., Çakmak, E.", title: "High Conversion Efficiency AlₓIn₁₋ₓP/InAs Mid-Wavelength Infrared Quantum Well Infrared Photodetectors", venue: "Journal manuscript, to be submitted" }
    ],
    talks: [
      { authors: "Çakmak, E., Beşikci, C.", title: "Characteristics of MWIR QWIPs on InP Substrates", venue: "Oral presentation, Quantum Structure Infrared Photodetector Conference (QSIP 2026), Sète, France, 14–19 June 2026" },
      { authors: "Beşikci, C., Çakmak, E.", title: "Diffraction-Grating-Free Small-Pitch AlₓIn₁₋ₓP/InAs MWIR QWIPs", venue: "Presented by C. Beşikci, QSIP 2026, Sète, France, 14–19 June 2026" }
    ],
    me: "Çakmak, E."
  },

  /* ---------------- Path ----------------
     tag: Research, Education, Teaching, Talk, Graduation, Next */
  path: [
    { when: "2027 →", what: "PhD", where: "Applying now", note: "Ultimately, I want to spend my academic life questioning, creating, and sharing knowledge.", tag: "Next" },
    { when: "Nov 2026", what: "Graduated with an M.Sc.", where: "Middle East Technical University · CGPA 4.00 / 4.00", note: "Defended my thesis on MWIR quantum well infrared photodetectors in October 2026.", tag: "Graduation" },
    { when: "Jun 2026", what: "Oral talk at QSIP 2026", where: "Sète, France", note: "“Characteristics of MWIR QWIPs on InP Substrates.”", tag: "Talk" },
    { when: "Jan 2025 → now", what: "Teaching Assistant", where: "Electrical and Electronics Engineering, METU", note: "Official appointment: Research Assistant. Courses and labs from analog electronics to photonics.", tag: "Teaching" },
    { when: "2024 – Nov 2026", what: "M.Sc., Electrical and Electronics Engineering", where: "Middle East Technical University · CGPA 4.00 / 4.00", note: "Thesis: Responsivity Roll-Off Characteristics of MWIR Quantum Well Infrared Photodetectors.", tag: "Education" },
    { when: "Nov 2023 → now", what: "Researcher", where: "Quantum Devices and Nanophotonics Research Group, METU", note: "MWIR QWIP device physics, cleanroom fabrication, electro-optical characterization and infrared imaging. Supervisor: Prof. Cengiz Beşikci.", tag: "Research" },
    { when: "Jul – Sep 2023", what: "Undergraduate Researcher", where: "Integrated Circuits Research Group, TU/e, Eindhoven", note: "Designed and analyzed analog amplifiers and successive-approximation-register (SAR) ADCs. Supervisor: Assoc. Prof. Pieter Harpe.", tag: "Research" },
    { when: "2022 – Jun 2025", what: "Minor in Logic and Philosophy of Science", where: "Middle East Technical University · CGPA 4.00 / 4.00", note: "", tag: "Education" },
    { when: "Jul 2022 – Jun 2023", what: "Undergraduate Researcher", where: "ULTRAMEMS Research Group, METU", note: "MEMS memristors and neuromorphic chip design and simulation, in a TÜBİTAK-funded project. Supervisor: Prof. Barış Bayram.", tag: "Research" },
    { when: "2019 – Jun 2024", what: "B.Sc., Electrical and Electronics Engineering", where: "Middle East Technical University · CGPA 3.83 / 4.00", note: "Ranked 12th of 378 fourth-year students (top 3.2%).", tag: "Education" }
  ],
  /* Selected coursework: all with AA */
  coursework: [
    { level: "M.Sc.", items: [
      ["PHYS439", "Physics of Semiconductor Devices I"],
      ["PHYS539", "Optical Properties of Semiconductors"],
      ["EE619", "High Speed Semiconductor Devices and Circuits"],
      ["EE514", "Infrared Devices and Systems"],
      ["PHYS586", "Introduction to Nanooptics"],
      ["MNT502", "Characterization Techniques at the Nanoscale"],
      ["EE510", "Analog Integrated Circuits"]
    ] },
    { level: "B.Sc.", items: [
      ["EE419", "Solid State Devices"],
      ["EE495", "Fundamentals of Photonics"],
      ["EE413", "Introduction to VLSI Design"]
    ] },
    { level: "Minor", items: [
      ["PHIL205", "Basic Philosophy of Science"],
      ["PHIL381–382", "Scientific Method I & II"],
      ["PHIL203", "Modern Logic I"]
    ] }
  ],
  teaching: [
    ["EE311", "Analog Electronics"],
    ["EE348", "Introduction to Logic Design"],
    ["EE412", "Nonlinear Electronics for Communication"],
    ["EE416", "Biomedical Signals, Instrumentation and Measurement"],
    ["EE419", "Solid State Devices"],
    ["EE438", "Optical Communication Systems"],
    ["EE495", "Fundamentals of Photonics"]
  ],
  honors: [
    { year: "2024", title: "Honorable Mention, Undergraduate Capstone Project", note: "For the development of an unmanned ground vehicle (UGV)." },
    { year: "2023", title: "ALES, National Graduate Entrance Examination", note: "Ranked 66th in Quantitative and 92nd in Quantitative–Verbal nationwide (top 0.06–0.08%)." },
    { year: "2019", title: "YKS, National University Entrance Examination", note: "Ranked 1,084th in Math–Science and 1,687th in Math–Literature nationwide (top 0.04–0.07%)." },
    { year: "2019", title: "High School Valedictorian", note: "İbrahim Süheyla İzmirli Science High School, Zonguldak (GPA 98.85 / 100)." }
  ],
  projects: [
    { year: "2024", title: "Capstone: unmanned ground vehicle", note: "Designed as part of a multidisciplinary engineering team." },
    { year: "2022, 2023", title: "NASA International Space Apps Challenge", note: "Built a complete 2D game in Unity in a one-day team challenge." },
    { year: "2022", title: "TEKNOFEST International UAV Competition", note: "Team ranked 12th among 140 finalists." },
    { year: "2021 – 22", title: "AdımODTÜ undergraduate research project", note: "A forest-fire-detection UAV, funded by AdımODTÜ." },
    { year: "2021 – 22", title: "IEEE METU Robotics and Automation Society", note: "IoT project coordinator; robotics competitions." }
  ],
  toolbox: [
    { group: "Fabrication", items: ["Device fabrication", "Lithography", "Maskless direct-write lithography"] },
    { group: "Epitaxial growth", items: ["Experience with MBE growth of III–V semiconductor heterostructures"] },
    { group: "Characterization", items: ["Spectral responsivity", "Dark current", "Noise and frequency response", "Background-limited performance", "Infrared imaging"] },
    { group: "Design & simulation", items: ["MATLAB", "Cadence", "COMSOL Multiphysics"] },
    { group: "Languages", items: ["Turkish (native)", "English (fluent)"] }
  ],

  /* ---------------- Travel ----------------
     countries: names as on the map (e.g. "Czechia", "United Kingdom",
     "United States of America", "Bosnia and Herz.").
     places: one entry per city. lat/lon from any map app.
     date: free text, e.g. "Sep 2025". tag: a short label shown on the place. */
  travel: {
    sidequest: "Side quest: a LEGO passport, stamped full.",
    countries: [
      "Turkey", "Netherlands", "Belgium", "France", "Germany", "Austria", "Hungary",
      "Poland", "Greece", "Finland", "Estonia", "Latvia", "Lithuania",
      "Kazakhstan", "Kyrgyzstan", "Uzbekistan"
    ],
    regions: [
      { id: "mine", label: "My places", box: [-6, 34, 84, 67] },
      { id: "world", label: "World" },
      { id: "europe", label: "Europe", box: [-8, 35, 34, 64] },
      { id: "north", label: "Baltics & Finland", box: [19, 53.5, 30, 61.5] },
      { id: "turkey", label: "Türkiye", box: [25.5, 35.8, 45, 42.5] },
      { id: "asia", label: "Central Asia", box: [55, 37, 82, 52] }
    ],
    places: [
      { city: "Kdz. Ereğli", country: "Turkey", lat: 41.283, lon: 31.42, home: true, tag: "My hometown", photos: [
        { src: "photos/eregli-harbor.jpg", caption: "The harbour at dusk" },
        { src: "photos/eregli-sunset.jpg", caption: "Sunset over the Black Sea" } ] },
      { city: "Ankara", country: "Turkey", lat: 39.93, lon: 32.86, home: true, tag: "Home base: METU", photos: [
        { src: "photos/ankara-mural.jpg", caption: "A mural on my way home" } ] },
      { city: "Amasra", country: "Turkey", lat: 41.746, lon: 32.386, photos: [
        { src: "photos/amasra-sunset.jpg", caption: "Last light over the bay" } ] },
      { city: "Sapanca", country: "Turkey", lat: 40.69, lon: 30.27, photos: [
        { src: "photos/sapanca-lake.jpg", caption: "Lake Sapanca from the hills" } ] },
      { city: "Istanbul", country: "Turkey", lat: 41.01, lon: 28.97, photos: [
        { src: "photos/istanbul-night.jpg", caption: "From above, at night" } ] },
      { city: "Eindhoven", country: "Netherlands", lat: 51.44, lon: 5.479, date: "Summer 2023", note: "Summer research at TU/e.", photos: [
        { src: "photos/eindhoven-catharinakerk.jpg", caption: "Sint-Catharinakerk" } ] },
      { city: "Zaandam", country: "Netherlands", lat: 52.474, lon: 4.817, date: "Summer 2023", photos: [
        { src: "photos/zaandam-windmill.jpg", caption: "Windmills of the Zaan" } ] },
      { city: "Maastricht", country: "Netherlands", lat: 50.849, lon: 5.687, date: "Summer 2023", photos: [
        { src: "photos/maastricht.jpg", caption: "Basilica of Saint Servatius" } ] },
      { city: "Brussels", country: "Belgium", lat: 50.846, lon: 4.352, date: "Summer 2023", photos: [
        { src: "photos/brussels-mont-des-arts.jpg", caption: "Mont des Arts" },
        { src: "photos/brussels-cathedral.jpg", caption: "Cathedral of St. Michael and St. Gudula" },
        { src: "photos/brussels-trex.jpg", caption: "Face to face with a T. rex" } ] },
      { city: "Bruges", country: "Belgium", lat: 51.209, lon: 3.225, date: "Summer 2023", photos: [
        { src: "photos/bruges-ivy.jpg", caption: "Ivy and bridges, from a canal boat" },
        { src: "photos/bruges-bridge.jpg", caption: "Along the canals, by boat" } ] },
      { city: "Cologne", country: "Germany", lat: 50.941, lon: 6.958, date: "Summer 2023", photos: [
        { src: "photos/cologne-rhine.jpg", caption: "The Rhine from the cathedral" } ] },
      { city: "Paris", country: "France", lat: 48.857, lon: 2.341, date: "Summer 2023", photos: [
        { src: "photos/paris-eiffel.jpg", caption: "The tower at night" },
        { src: "photos/paris-sainte-chapelle.jpg", caption: "Sainte-Chapelle" } ] },
      { city: "Sète", country: "France", lat: 43.405, lon: 3.697, date: "Jun 2026", note: "QSIP 2026, where I gave my first conference talk.", photos: [
        { src: "photos/sete-canal.jpg", caption: "Canal Royal" } ] },
      { city: "Montpellier", country: "France", lat: 43.611, lon: 3.877, date: "Jun 2026", photos: [
        { src: "photos/montpellier-facade.jpg" } ] },
      { city: "Rhodes", country: "Greece", lat: 36.322, lon: 28.208, date: "Aug 2024", photos: [
        { src: "photos/rhodes-anthony-quinn.jpg", caption: "Anthony Quinn Bay" } ] },
      { city: "Vienna", country: "Austria", lat: 48.206, lon: 16.365, date: "Mar 2025", photos: [
        { src: "photos/vienna-hofburg.jpg", caption: "Hofburg at dusk" },
        { src: "photos/vienna-aerial.jpg", caption: "Vienna from above" } ] },
      { city: "Budapest", country: "Hungary", lat: 47.498, lon: 19.040, date: "Spring 2025", photos: [
        { src: "photos/budapest-parliament.jpg", caption: "Parliament" },
        { src: "photos/budapest-castle.jpg", caption: "Buda Castle" } ] },
      { city: "Kraków", country: "Poland", lat: 50.062, lon: 19.937, date: "Jul 2025", photos: [
        { src: "photos/krakow-cloth-hall.jpg", caption: "Cloth Hall, blue hour" },
        { src: "photos/krakow-square.jpg", caption: "Main Square at dusk" } ] },
      { city: "Vilnius", country: "Lithuania", lat: 54.687, lon: 25.280, date: "Aug 2025", photos: [
        { src: "photos/vilnius-three-crosses.jpg", caption: "Three Crosses" },
        { src: "photos/mural-monk.jpg", caption: "A street mural" } ] },
      { city: "Trakai", country: "Lithuania", lat: 54.647, lon: 24.934, date: "Aug 2025", photos: [
        { src: "photos/trakai.jpg", caption: "Island castle" } ] },
      { city: "Riga", country: "Latvia", lat: 56.995, lon: 24.30, date: "Aug 2025", photos: [
        { src: "photos/openair-houses.jpg", caption: "Open-air museum" },
        { src: "photos/openair-windmill.jpg", caption: "Windmill in the pines" } ] },
      { city: "Sigulda", country: "Latvia", lat: 57.154, lon: 24.854, date: "Aug 2025", photos: [
        { src: "photos/sigulda-gauja.jpg", caption: "Gauja valley" },
        { src: "photos/sigulda-chairlift.jpg", caption: "Tarzan adventure park, with friends" },
        { src: "photos/sigulda-ropes.jpg", caption: "Up in the trees" } ] },
      { city: "Tallinn", country: "Estonia", lat: 59.437, lon: 24.745, date: "Aug 2025", photos: [
        { src: "photos/tallinn-old-town.jpg", caption: "Old Town from Toompea" },
        { src: "photos/tallinn-nevsky.jpg", caption: "Alexander Nevsky Cathedral" } ] },
      { city: "Helsinki", country: "Finland", lat: 60.169, lon: 24.952, date: "Aug 2025", photos: [
        { src: "photos/helsinki-uspenski.jpg", caption: "Uspenski Cathedral" },
        { src: "photos/helsinki-harbor.jpg", caption: "Along the water" } ] },
      { city: "Almaty", country: "Kazakhstan", lat: 43.238, lon: 76.946, date: "May 2026", photos: [
        { src: "photos/almaty-zenkov.jpg", caption: "Ascension Cathedral" },
        { src: "photos/almaty-medeu.jpg", caption: "Medeu, in the mountains" } ] },
      { city: "Tian Shan", country: "Kyrgyzstan", lat: 41.85, lon: 75.12, date: "May 2026", photos: [
        { src: "photos/yurts-volleyball.jpg", caption: "Volleyball at the yurt camp" },
        { src: "photos/yurts.jpg", caption: "Yurt camp" },
        { src: "photos/riding.jpg", caption: "On horseback" },
        { src: "photos/riding-fog.jpg", caption: "Into the clouds" },
        { src: "photos/hike-river.jpg", caption: "Following the river" } ] },
      { city: "Samarkand", country: "Uzbekistan", lat: 39.655, lon: 66.975, date: "May 2026", photos: [
        { src: "photos/samarkand-dome.jpg", caption: "Registan under storm clouds" },
        { src: "photos/samarkand-tiles.jpg", caption: "Tilework up close" },
        { src: "photos/madrasa-portal.jpg", caption: "A madrasa courtyard" } ] },
      { city: "Tashkent", country: "Uzbekistan", lat: 41.311, lon: 69.24, date: "May 2026", photos: [
        { src: "photos/tashkent-dome.jpg" } ] }
    ]
  },

  /* ---------------- Life ---------------- */
  life: {
    lede: "Off the bench: mountains, horses, snow and ice.",
    hobbies: [
      { title: "Hiking", line: "Long days that end with a view.", photos: ["photos/valley-rock.jpg", "photos/hike-river.jpg"] },
      { title: "Horseback riding", line: "The best way to cross a valley.", photos: ["photos/riding.jpg", "photos/riding-fog.jpg"] },
      { title: "Skiing", line: "Winters belong to the mountains.", photos: ["photos/ski.jpg"] },
      { title: "Ice skating", line: "Edges, spins and the occasional sit-down.", photos: ["photos/skating.jpg"] }
    ],
    also: "Also: bouldering, crochet, clay, journaling, reading philosophy, and photographing everywhere I go.",
    special: { title: "Special mention", src: "photos/suki.jpg", caption: "Suki, my first furry friend, even if only for a little while." },
    quote: { text: "Cogito, ergo sum.", by: "René Descartes", note: "My favourite line. Alongside engineering, I completed a minor in Logic and Philosophy of Science at METU." }
  }
};
