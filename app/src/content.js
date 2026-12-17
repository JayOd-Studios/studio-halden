import atelierImage from "./assets/halden-atelier.webp";
import hillImage from "./assets/halden-hill.webp";
import libraryImage from "./assets/halden-library.webp";
import pavilionImage from "./assets/halden-pavilion.webp";
import towerImage from "./assets/halden-tower.webp";
import voiseImage from "./assets/halden-voise.webp";

export const projects = [
  {
    id: "voise",
    title: "Church in Voise",
    kind: "Cultural",
    place: "Voise, NO",
    year: "2019",
    meta: "Cultural · Voise, Norway · 2019",
    copy: "A 12th-century nave had been repaired so often that its walls had stopped agreeing with each other. We kept the stone, replaced the roof and put a single arched opening where the old porch had been, so the light arrives at the same hour it used to.",
    image: voiseImage,
    alt: "A close view of a pale brick church facade with tall vertical windows and a circular window.",
    facts: [
      ["Client", "Voise parish"],
      ["Area", "420 m²"],
      ["Structure", "Stone, glued-laminated timber"],
      ["Status", "Completed 2019"],
      ["Award", "Norsk Arkitekturpris 2021"]
    ]
  },
  {
    id: "hill",
    title: "House on the Hill",
    kind: "Residential",
    place: "Ålesund, NO",
    year: "2022",
    meta: "Residential · Ålesund, Norway · 2022",
    copy: "A house for two people and a lot of weather. Two concrete slabs hold a timber box above the ground, so the slope stays visible beneath the living room and the roof becomes a terrace.",
    image: hillImage,
    alt: "A modern house with wide glass walls and a flat roof, standing in snow.",
    facts: [
      ["Client", "Private"],
      ["Area", "210 m²"],
      ["Structure", "Concrete, spruce"],
      ["Status", "Completed 2022"],
      ["Drawing", "Studio Halden"]
    ]
  },
  {
    id: "atelier",
    title: "Atelier Nord",
    kind: "Workspace",
    place: "Oslo, NO",
    year: "2024",
    meta: "Workspace · Oslo, Norway · 2024",
    copy: "A print workshop in a former garage. Everything that could be reused was: the slab, the steel frame, and the north wall, which gives the presses the flat light they need. New work is limited to a single glazed screen.",
    image: atelierImage,
    alt: "An architecture studio wall pinned with drawings above a white model.",
    facts: [
      ["Client", "Nord Studio"],
      ["Area", "860 m²"],
      ["Structure", "Reused steel, oak"],
      ["Status", "Completed 2024"],
      ["Award", "Treprisen 2024"]
    ]
  },
  {
    id: "library",
    title: "Library at Eid",
    kind: "Public",
    place: "Eid, NO",
    year: "2021",
    meta: "Public · Eid, Norway · 2021",
    copy: "A library that had to fit between two existing walls, with a school on one side and a square on the other. The plan is one long reading room, and a stair that doubles as the auditorium.",
    image: libraryImage,
    alt: "A tall library interior lined with pale timber slats and shelves.",
    facts: [
      ["Client", "Eid municipality"],
      ["Area", "1,450 m²"],
      ["Structure", "CLT, glass"],
      ["Status", "Completed 2021"],
      ["Visitors", "112,000 in the first year"]
    ]
  },
  {
    id: "pavilion",
    title: "Pavilion for a Fjord",
    kind: "Installation",
    place: "Geiranger, NO",
    year: "2023",
    meta: "Installation · Geiranger, Norway · 2023",
    copy: "A summer pavilion built in four days with a local carpentry class. Twelve spruce frames, no fixings below the high-water line, and a bench on the side that stays dry.",
    image: pavilionImage,
    alt: "A small red timber cabin beside a blue fjord below steep green mountains.",
    facts: [
      ["Client", "Geiranger festival"],
      ["Area", "60 m²"],
      ["Structure", "Spruce, galvanised steel"],
      ["Status", "Temporary, 2023"],
      ["Build", "Four days, twelve students"]
    ]
  },
  {
    id: "tower",
    title: "Halden Tower",
    kind: "Adaptive reuse",
    place: "Oslo, NO",
    year: "2026",
    meta: "Adaptive reuse · Oslo, Norway · 2026",
    copy: "A 1962 office tower kept rather than demolished. The concrete frame stays; the facade becomes a deep timber loggia, and the ground floor is opened to the street for the first time.",
    image: towerImage,
    alt: "A tall concrete tower with geometric openings and weathering, seen against a pale sky.",
    facts: [
      ["Client", "Halden Eiendom"],
      ["Area", "3,200 m²"],
      ["Structure", "Existing concrete, new timber"],
      ["Status", "In progress, 2026"],
      ["Carbon", "61% less than a new build"]
    ]
  }
];

export const steps = [
  {
    title: "Walk the site",
    body: "Before drawings, a morning on site: light, wind, noise, and the route people already take through it."
  },
  {
    title: "One model, at 1:200",
    body: "A physical model before a render. It is faster to be wrong in cardboard than in a picture."
  },
  {
    title: "Draw it twice",
    body: "Once for the planning authority, once for the builder. If the two disagree, the design is not finished."
  },
  {
    title: "Stay until it stands",
    body: "Weekly site visits through construction. The last detail is usually decided on a scaffold, not in the office."
  }
];
