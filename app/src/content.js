import atelierImage from "./assets/halden-atelier.webp";
import heroImage from "./assets/halden-hero.webp";
import hillImage from "./assets/halden-hill.webp";
import libraryImage from "./assets/halden-library.webp";
import pavilionImage from "./assets/halden-pavilion.webp";
import studioImage from "./assets/halden-studio.webp";
import towerImage from "./assets/halden-tower.webp";
import voiseImage from "./assets/halden-voise.webp";

export { heroImage };

export const heroReferenceCoord = "58°09′N 8°01′E";

export const heroCaption =
  "Church in Voise, 2019. Photograph by Truls Brubakken.";

export const studioPhoto = {
  src: studioImage.src,
  alt: "Hands assembling an architectural model on a desk covered with plans.",
  caption: "Atelier Nord, Oslo. Model study by Ron Lach.",
  credit: "Photograph by Ron Lach."
};

export const filters = [
  { value: "all", label: "All" },
  { value: "houses", label: "Houses" },
  { value: "churches", label: "Churches" },
  { value: "public", label: "Public" }
];

export const projects = [
  {
    id: "voise",
    number: "01",
    title: "Church in Voise",
    type: "Church",
    filter: "churches",
    place: "Voise, NO",
    year: "2019",
    status: "Completed 2019",
    coords: "60°42′N 6°25′E",
    brief:
      "A 12th-century nave had been repaired so often that its walls had stopped agreeing with each other. We kept the stone, replaced the roof and put a single arched opening where the old porch had been, so the light arrives at the same hour it used to.",
    site: "On the north side of the old churchyard, set back from the road and facing the fjord. The nave stands on its original stone footings.",
    area: "420 m²",
    materials: "Stone, glued-laminated timber",
    photographer: "Ani Coloca",
    client: "Voise parish",
    award: "Norsk Arkitekturpris 2021",
    image: voiseImage,
    alt: "A close view of a pale brick church facade with tall vertical windows and a circular window."
  },
  {
    id: "hill",
    number: "02",
    title: "House on the Hill",
    type: "House",
    filter: "houses",
    place: "Ålesund, NO",
    year: "2022",
    status: "Completed 2022",
    coords: "62°28′N 6°09′E",
    brief:
      "A house for two people and a lot of weather. Two concrete slabs hold a timber box above the ground, so the slope stays visible beneath the living room and the roof becomes a terrace.",
    site: "A west-facing slope above the town, with open views over the water and the islands beyond. The approach is a narrow timber path from the road.",
    area: "210 m²",
    materials: "Concrete, spruce",
    photographer: "Tobias Bjørkli",
    client: "Private",
    award: null,
    image: hillImage,
    alt: "A modern house with wide glass walls and a flat roof, standing in snow."
  },
  {
    id: "atelier",
    number: "03",
    title: "Atelier Nord",
    type: "Workspace",
    filter: "workspace",
    place: "Oslo, NO",
    year: "2024",
    status: "Completed 2024",
    coords: "59°54′N 10°45′E",
    brief:
      "A print workshop in a former garage. Everything that could be reused was: the slab, the steel frame, and the north wall, which gives the presses the flat light they need. New work is limited to a single glazed screen.",
    site: "A former garage on a quiet street behind the railway, five minutes from the harbour in central Oslo. The north wall looks onto a small yard.",
    area: "860 m²",
    materials: "Reused steel, oak",
    photographer: "Tima Miroshnichenko",
    client: "Nord Studio",
    award: "Treprisen 2024",
    image: atelierImage,
    alt: "An architecture studio wall pinned with drawings above a white model."
  },
  {
    id: "library",
    number: "04",
    title: "Library at Eid",
    type: "Library",
    filter: "public",
    place: "Eid, NO",
    year: "2021",
    status: "Completed 2021",
    coords: "61°54′N 5°59′E",
    brief:
      "A library that had to fit between two existing walls, with a school on one side and a square on the other. The plan is one long reading room, and a stair that doubles as the auditorium.",
    site: "Between two existing walls on the town square, with the school on one side and the square on the other. The main entrance sits halfway along the lane.",
    area: "1,450 m²",
    materials: "CLT, glass",
    photographer: "Cencial _",
    client: "Eid municipality",
    award: null,
    image: libraryImage,
    alt: "A tall library interior lined with pale timber slats and shelves."
  },
  {
    id: "pavilion",
    number: "05",
    title: "Pavilion for a Fjord",
    type: "Pavilion",
    filter: "public",
    place: "Geiranger, NO",
    year: "2023",
    status: "Temporary, 2023",
    coords: "62°06′N 7°12′E",
    brief:
      "A summer pavilion built in four days with a local carpentry class. Twelve spruce frames, no fixings below the high-water line, and a bench on the side that stays dry.",
    site: "On the shore at Geiranger, below the road and above the high-water line, with the fjord to the west. The timber frames stand directly on the rock.",
    area: "60 m²",
    materials: "Spruce, galvanised steel",
    photographer: "Mikael Mannsheimer",
    client: "Geiranger festival",
    award: null,
    image: pavilionImage,
    alt: "A small red timber cabin beside a blue fjord below steep green mountains."
  },
  {
    id: "tower",
    number: "06",
    title: "Halden Tower",
    type: "Adaptive reuse",
    filter: "public",
    place: "Oslo, NO",
    year: "2026",
    status: "In progress, 2026",
    coords: "59°54′N 10°45′E",
    brief:
      "A 1962 office tower kept rather than demolished. The concrete frame stays; the facade becomes a deep timber loggia, and the ground floor is opened to the street for the first time.",
    site: "On a corner plot in central Oslo, close to the river and a short walk from the city hall. The ground floor opens onto two streets.",
    area: "3,200 m²",
    materials: "Existing concrete, new timber",
    photographer: "Ebenezer Idowu",
    client: "Halden Eiendom",
    award: null,
    image: towerImage,
    alt: "A tall concrete tower with geometric openings and weathering, seen against a pale sky."
  }
];

export const studio = {
  name: "Studio Halden",
  email: "studio@halden.studio",
  phone: "+47 22 44 18 30",
  founded: "2014",
  people: "Seven, including two model-makers",
  studios: "Oslo and Ålesund",
  awards: [
    { label: "Norsk Arkitekturpris 2021", projectId: "voise" },
    { label: "Treprisen 2024", projectId: "atelier" }
  ],
  addresses: [
    {
      city: "Oslo",
      lines: ["Bygdøy allé 12", "0262 Oslo, Norway"],
      phone: "+47 22 44 18 30",
      coords: "59°54′N 10°45′E"
    },
    {
      city: "Ålesund",
      lines: ["Keiser Wilhelms gate 6", "6003 Ålesund, Norway"],
      phone: "+47 70 12 48 60",
      coords: "62°28′N 6°09′E"
    }
  ],
  partners: [
    { role: "Partner", name: "Ingrid Halden" },
    { role: "Partner", name: "Jonas Aas" },
    { role: "Model-maker", name: "Sofie Nesheim" },
    { role: "Model-maker", name: "Henrik Sund" }
  ],
  partnerNote:
    "Seven people in total, across Oslo and Ålesund. The partners stay on every project from the first sketch to handover.",
  photoCredits:
    "Truls Brubakken, Ron Lach, Ani Coloca, Tobias Bjørkli, Tima Miroshnichenko, Cencial _, Mikael Mannsheimer, Ebenezer Idowu"
};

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

