export const TRIP_META = {
  title: "Notre-Dame-des-Bois",
  subtitle: "Réserve internationale de ciel étoilé",
  dates: "May 14 – 16, 2026",
  epigraph:
    "Three days where the sky was closer than the city, and the mountains didn't ask anything of us except to show up.",
};

export const STATS = [
  { value: "3", unit: "days", label: "in the dark sky reserve" },
  { value: "~750", unit: "km", label: "driven in the Ford Edge" },
  { value: "1,065", unit: "m", label: "highest point reached" },
  { value: "∞", unit: "stars", label: "witnessed overhead" },
];

export const DAYS = [
  {
    number: 1,
    date: "May 14",
    weekday: "THU",
    title: "The Arrival",
    color: "#6B8FCC",
    icon: "🚗",
    summary: "Montréal to the Dark Sky Reserve",
    locations: [
      {
        name: "Notre-Dame dans l'Bois",
        lat: 45.329377,
        lng: -71.0716553,
        note: "Checked in. Wood stove, phone in the box, stars overhead.",
        time: "3:00 PM",
      },
      {
        name: "Resto 212",
        lat: 45.3841943,
        lng: -71.0013691,
        note: "First meal in the village. The heart of NDB.",
        time: "6:30 PM",
      },
    ],
  },
  {
    number: 2,
    date: "May 15",
    weekday: "FRI",
    title: "The Summit (in the mist)",
    color: "#7BAE7F",
    icon: "⛰️",
    summary:
      "10.1 km through drizzle and cloud to the chapel — then the Route des Sommets to Lac-Mégantic",
    locations: [
      {
        name: "Mont-Saint-Joseph — summit hike",
        lat: 45.4480919,
        lng: -71.120784,
        note: "10.1 km through the mist. Drizzle on the way up, clouds at the chapel — the mountain earned, not given.",
        time: "9:00 AM",
      },
      {
        name: "Parc des Vétérans",
        lat: 45.5747495,
        lng: -70.8843691,
        note: "48 sculptures along Lac-Mégantic. The Walker of the Stars.",
        time: "3:30 PM",
      },
      {
        name: "Le Fournil du Lac",
        lat: 45.5858964,
        lng: -70.8987183,
        note: "Artisanal pastries after a long hike day.",
        time: "5:00 PM",
      },
      {
        name: "Kaline Resto Pub",
        lat: 45.5920696,
        lng: -70.9091287,
        note: "Best dinner of the trip.",
        time: "6:30 PM",
      },
    ],
  },
  {
    number: 3,
    date: "May 16",
    weekday: "SAT",
    title: "The Clear View",
    color: "#C4956A",
    icon: "🌄",
    summary:
      "The view Friday's clouds hid — Saturday gave it all back in full panorama",
    locations: [
      {
        name: "Mont-Mégantic — summit drive",
        lat: 45.4480919,
        lng: -71.120784,
        note: "The view Friday's clouds hid. 360° panorama into Maine and New Hampshire — clear sky payoff.",
        time: "9:00 AM",
      },
      {
        name: "Charcuterie de Scotstown",
        lat: 45.52525,
        lng: -71.2772873,
        note: "Smoked meats for the road. Best dry sausage in Quebec.",
        time: "12:00 PM",
      },
      {
        name: "Walter-Mackenzie Park",
        lat: 45.52544,
        lng: -71.2750786,
        note: "The off-the-map discovery. River, trails, birds, calm.",
        time: "12:30 PM",
      },
    ],
  },
];

export const MAP_CENTER = [45.48, -71.05];
export const MAP_ZOOM = 10;
