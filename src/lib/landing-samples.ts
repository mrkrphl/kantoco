/** Fictional one-page samples. Not clients, not live shops. */

export const KANTOCO_PAGE_URL =
  "https://www.facebook.com/profile.php?id=61592665817024";

export const SAMPLE_LABEL = "Sample — made by KantoCo";

export type LandingPhoto = {
  src: string;
  alt: string;
  caption: string;
  author: string;
  sourceHref: string;
  license: string;
  licenseHref: string;
  note?: string;
};

export type LandingShop = {
  theme: "carinderia" | "salon" | "clinic";
  trade: string;
  name: string;
  barangay: string;
  city: string;
  offer: string;
  cta: string;
  listTitle: string;
  listNote: string;
  items: { name: string; detail: string; price: string }[];
  extra?: { title: string; body: string };
  hero: LandingPhoto;
  photos: LandingPhoto[];
  hours: { label: string; time: string }[];
  hoursNote: string;
  streets: { across: string; down: string };
  address: string[];
  mapNote: string;
};

const ccBySa = {
  license: "CC BY-SA 4.0",
  licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
};

const pexels = {
  license: "Pexels License",
  licenseHref: "https://www.pexels.com/license/",
};

export const kantoTuroTuro: LandingShop = {
  theme: "carinderia",
  trade: "Carinderia",
  name: "Kanto Turo-turo",
  barangay: "Barangay Tambo",
  city: "Parañaque",
  offer: "Rice and ulam from 6am. Point at the tray.",
  cta: "Reserve a bilao",
  listTitle: "Today’s tray",
  listNote:
    "Sample prices for this page only. A real shop would use its own board. Not a live menu.",
  items: [
    { name: "Rice", detail: "One cup", price: "₱15" },
    { name: "Pork adobo", detail: "A serving, with sauce", price: "₱80" },
    { name: "Sinigang na baboy", detail: "Sour broth, with rice if you ask", price: "₱95" },
    { name: "Fried fish", detail: "Whatever came in this morning", price: "₱70" },
    { name: "Ginataang kalabasa", detail: "Squash in coconut milk", price: "₱55" },
    {
      name: "Bilao to go",
      detail: "Rice and three ulam. Message ahead.",
      price: "₱480",
    },
  ],
  extra: {
    title: "GCash for bulk orders",
    body: "A bilao, or anything bigger, can be paid by GCash after you message. This sample does not print a real number.",
  },
  hero: {
    src: "/demos/kanto-turo-turo/hero-pots.jpg",
    alt: "Three steel pots of ulam on a carinderia counter, with a ladle and an orange serving spoon",
    caption: "Ulam on the counter",
    author: "Martin Michlmayr",
    sourceHref:
      "https://commons.wikimedia.org/wiki/File:Carinderia_Cebu_City_002.jpg",
    ...ccBySa,
  },
  photos: [
    {
      src: "/demos/kanto-turo-turo/trays.jpg",
      alt: "Steel trays of vegetables, minced ulam, and fried fish on a yellow counter",
      caption: "The tray line",
      author: "Martin Michlmayr",
      sourceHref:
        "https://commons.wikimedia.org/wiki/File:Carinderia_Cebu_City_006.jpg",
      ...ccBySa,
      note: "Cropped to the trays.",
    },
    {
      src: "/demos/kanto-turo-turo/adobo.jpg",
      alt: "Pork adobo with saba banana and green chili in a pan",
      caption: "Pork adobo",
      author: "Chammy17",
      sourceHref:
        "https://commons.wikimedia.org/wiki/File:Adobo_Filipino_style.jpg",
      ...ccBySa,
    },
    {
      src: "/demos/kanto-turo-turo/sinigang.jpg",
      alt: "Bowl of sinigang na baboy with radish, okra, tomato, and greens",
      caption: "Sinigang na baboy",
      author: "Anne Molina",
      sourceHref: "https://commons.wikimedia.org/wiki/File:Sinigang_na_baboy.jpg",
      ...ccBySa,
    },
    {
      src: "/demos/kanto-turo-turo/ginataan.jpg",
      alt: "Ginataang kalabasa, squash and greens in coconut milk, in a pan",
      caption: "Ginataang kalabasa",
      author: "Obsidian Soul",
      sourceHref:
        "https://commons.wikimedia.org/wiki/File:Ginataang_kalabasa_(Philippines).jpg",
      ...ccBySa,
    },
  ],
  hours: [
    { label: "Every day", time: "6:00–14:00" },
    { label: "Last rice", time: "Around 13:30" },
  ],
  hoursNote: "When the trays are empty, the counter is done for the day.",
  streets: { across: "Kalachuchi Lane", down: "Ilog Walk" },
  address: [
    "Kalachuchi Lane, corner of Ilog Walk",
    "Barangay Tambo, Parañaque",
  ],
  mapNote:
    "Sample pin. Kalachuchi Lane and Ilog Walk are made-up streets. This is not a real carinderia and not a live map.",
};

export const cornerSalon: LandingShop = {
  theme: "salon",
  trade: "Salon",
  name: "Corner Salon",
  barangay: "Barangay Moonwalk",
  city: "Parañaque",
  offer: "Walk in, or message to book a chair.",
  cta: "Message to book",
  listTitle: "Services",
  listNote:
    "Sample prices for this page only. A real salon would put up its own board.",
  items: [
    { name: "Women’s cut", detail: "Shampoo and cut", price: "₱180" },
    { name: "Men’s cut", detail: "Scissor cut", price: "₱120" },
    { name: "Blow-dry", detail: "After a wash", price: "₱200" },
    { name: "Hair color, roots", detail: "One process. Ask first.", price: "₱850" },
    { name: "Rebond", detail: "Long hair takes longer", price: "₱1,800" },
    { name: "Manicure", detail: "Plain polish", price: "₱150" },
    { name: "Pedicure", detail: "Plain polish", price: "₱200" },
  ],
  hero: {
    src: "/demos/corner-salon/hero-chair.jpg",
    alt: "Red salon chair in front of a wash basin, no one seated",
    caption: "A free chair",
    author: "Jennifer Latham",
    sourceHref: "https://www.pexels.com/photo/red-armchair-at-hairdresser-9703068/",
    ...pexels,
  },
  photos: [
    {
      src: "/demos/corner-salon/hair.jpg",
      alt: "An adult having wet hair sectioned with a comb during a cut",
      caption: "A cut",
      author: "cottonbro studio",
      sourceHref: "https://www.pexels.com/photo/woman-having-a-haircut-3993446/",
      ...pexels,
    },
    {
      src: "/demos/corner-salon/stations.jpg",
      alt: "A row of empty black salon chairs and round mirrors",
      caption: "The chairs",
      author: "Max Vakhtbovych",
      sourceHref:
        "https://www.pexels.com/photo/leather-chairs-in-front-of-round-mirrors-7750124/",
      ...pexels,
    },
  ],
  hours: [
    { label: "Tuesday to Sunday", time: "10:00–19:00" },
    { label: "Monday", time: "Closed" },
  ],
  hoursNote: "Walk in while a chair is open. Message if you want a set time.",
  streets: { across: "Rosal Walk", down: "Hilera Lane" },
  address: ["Rosal Walk, corner of Hilera Lane", "Barangay Moonwalk, Parañaque"],
  mapNote:
    "Sample pin. Rosal Walk and Hilera Lane are made-up streets. This is not a real salon and not a live map.",
};

export const neighborhoodClinic: LandingShop = {
  theme: "clinic",
  trade: "Clinic",
  name: "Neighborhood Clinic",
  barangay: "Barangay San Dionisio",
  city: "Parañaque",
  offer: "Visit slots, Monday to Saturday.",
  cta: "Message to set a slot",
  listTitle: "Visits",
  listNote:
    "Sample fees for a visit. This page does not name doctors, list HMOs, or make medical claims.",
  items: [
    { name: "Consultation slot", detail: "A first visit", price: "₱400" },
    { name: "Follow-up slot", detail: "If you were here recently", price: "₱250" },
    { name: "Blood pressure check", detail: "A reading, then you go", price: "₱50" },
    { name: "Wound cleaning", detail: "A simple clean and cover", price: "₱150" },
  ],
  hero: {
    src: "/demos/neighborhood-clinic/hero-waiting.jpg",
    alt: "Empty clinic waiting room with blue chairs and a reception counter",
    caption: "Waiting chairs",
    author: "Los Muertos Crew",
    sourceHref: "https://www.pexels.com/photo/waiting-room-in-a-hospital-8459996/",
    ...pexels,
  },
  photos: [
    {
      src: "/demos/neighborhood-clinic/chairs.jpg",
      alt: "Four empty blue chairs and a low table in a clinic waiting room",
      caption: "Seats by the desk",
      author: "Los Muertos Crew",
      sourceHref: "https://www.pexels.com/photo/waiting-room-in-a-hospital-8459996/",
      ...pexels,
      note: "Cropped to the chairs.",
    },
    {
      src: "/demos/neighborhood-clinic/exam-bed.jpg",
      alt: "Empty examination bed with a paper cover in a plain room",
      caption: "The visit room",
      author: "Ivan Babydov",
      sourceHref:
        "https://www.pexels.com/photo/special-medical-bed-in-medical-cabinet-7789647/",
      ...pexels,
    },
  ],
  hours: [
    { label: "Monday to Saturday", time: "8:00–17:00" },
    { label: "Last slot", time: "16:30" },
    { label: "Sunday", time: "Closed" },
  ],
  hoursNote: "Message to set a slot. Walk-ins wait if a chair is free.",
  streets: { across: "Lantern Lane", down: "Patio Court" },
  address: [
    "Lantern Lane, corner of Patio Court",
    "Barangay San Dionisio, Parañaque",
  ],
  mapNote:
    "Sample pin. Lantern Lane and Patio Court are made-up streets. This is not a real clinic and not a live map.",
};
