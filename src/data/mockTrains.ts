// Mock data only — no backend or live API is connected yet.
// Shapes are kept simple so they're easy to swap for a real running-status
// feed later. Station codes follow standard Indian Railways codes.

export type TrainStatus = "on-time" | "delayed" | "boarding";

export type TrainType =
  | "Rajdhani"
  | "Shatabdi"
  | "Vande Bharat"
  | "Duronto"
  | "Superfast";

export interface Train {
  number: string; // 5-digit Indian Railways train number
  name: string;
  type: TrainType;
  zone: string; // originating zone code, e.g. NR, WR, ER
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  platform: string;
  scheduled: string; // "HH:MM"
  etaMinutes: number;
  delayMinutes: number;
  status: TrainStatus;
}

export const mockTrains: Train[] = [
  {
    number: "12951",
    name: "Mumbai Rajdhani Express",
    type: "Rajdhani",
    zone: "WR",
    fromCode: "NDLS",
    fromCity: "New Delhi",
    toCode: "MMCT",
    toCity: "Mumbai Central",
    platform: "1",
    scheduled: "16:25",
    etaMinutes: 4,
    delayMinutes: 0,
    status: "on-time",
  },
  {
    number: "12002",
    name: "Bhopal Shatabdi Express",
    type: "Shatabdi",
    zone: "WCR",
    fromCode: "NDLS",
    fromCity: "New Delhi",
    toCode: "BPL",
    toCity: "Bhopal Jn",
    platform: "3",
    scheduled: "16:32",
    etaMinutes: 15,
    delayMinutes: 12,
    status: "delayed",
  },
  {
    number: "22439",
    name: "Vande Bharat Express",
    type: "Vande Bharat",
    zone: "NR",
    fromCode: "NDLS",
    fromCity: "New Delhi",
    toCode: "VNS",
    toCity: "Varanasi Jn",
    platform: "5",
    scheduled: "16:40",
    etaMinutes: 1,
    delayMinutes: 0,
    status: "boarding",
  },
  {
    number: "12301",
    name: "Howrah Rajdhani Express",
    type: "Rajdhani",
    zone: "ER",
    fromCode: "NDLS",
    fromCity: "New Delhi",
    toCode: "HWH",
    toCity: "Howrah Jn",
    platform: "2",
    scheduled: "16:55",
    etaMinutes: 26,
    delayMinutes: 0,
    status: "on-time",
  },
  {
    number: "12259",
    name: "Sealdah Duronto Express",
    type: "Duronto",
    zone: "ER",
    fromCode: "NDLS",
    fromCity: "New Delhi",
    toCode: "SDAH",
    toCity: "Sealdah",
    platform: "4",
    scheduled: "17:05",
    etaMinutes: 38,
    delayMinutes: 0,
    status: "on-time",
  },
];

export interface RouteStop {
  code: string;
  name: string;
  day: 1 | 2;
  time: string;
  haltMinutes: number | null; // null marks an origin/terminus with no halt
  distanceKm: number;
  state: "done" | "current" | "upcoming";
}

// Per-train route timeline + current running speed, keyed by train number.
// One entry per train in mockTrains, so RouteTimeline can look up whichever
// train is currently selected instead of always showing 22439.
export const trainRoutes: Record<
  string,
  { currentSpeedKmph: number; stops: RouteStop[] }
> = {
  "12951": {
    // Mumbai Rajdhani Express — still at the platform, about to depart.
    currentSpeedKmph: 0,
    stops: [
      {
        code: "NDLS",
        name: "New Delhi",
        day: 1,
        time: "16:25",
        haltMinutes: null,
        distanceKm: 0,
        state: "current",
      },
      {
        code: "KOTA",
        name: "Kota Jn",
        day: 1,
        time: "22:33",
        haltMinutes: 2,
        distanceKm: 465,
        state: "upcoming",
      },
      {
        code: "RTM",
        name: "Ratlam Jn",
        day: 2,
        time: "02:03",
        haltMinutes: 2,
        distanceKm: 797,
        state: "upcoming",
      },
      {
        code: "MMCT",
        name: "Mumbai Central",
        day: 2,
        time: "08:35",
        haltMinutes: null,
        distanceKm: 1384,
        state: "upcoming",
      },
    ],
  },
  "12002": {
    // Bhopal Shatabdi Express — boarding, delayed by 12 min.
    currentSpeedKmph: 0,
    stops: [
      {
        code: "NDLS",
        name: "New Delhi",
        day: 1,
        time: "16:32",
        haltMinutes: null,
        distanceKm: 0,
        state: "current",
      },
      {
        code: "AGC",
        name: "Agra Cantt",
        day: 1,
        time: "18:40",
        haltMinutes: 2,
        distanceKm: 188,
        state: "upcoming",
      },
      {
        code: "JHS",
        name: "Jhansi Jn",
        day: 1,
        time: "21:00",
        haltMinutes: 2,
        distanceKm: 403,
        state: "upcoming",
      },
      {
        code: "BPL",
        name: "Bhopal Jn",
        day: 1,
        time: "23:35",
        haltMinutes: null,
        distanceKm: 707,
        state: "upcoming",
      },
    ],
  },
  "22439": {
    // Vande Bharat Express — already rolling, en route to Kanpur Central.
    currentSpeedKmph: 128,
    stops: [
      {
        code: "NDLS",
        name: "New Delhi",
        day: 1,
        time: "16:40",
        haltMinutes: null,
        distanceKm: 0,
        state: "done",
      },
      {
        code: "CNB",
        name: "Kanpur Central",
        day: 1,
        time: "20:23",
        haltMinutes: 2,
        distanceKm: 440,
        state: "current",
      },
      {
        code: "PRYJ",
        name: "Prayagraj Jn",
        day: 1,
        time: "21:50",
        haltMinutes: 2,
        distanceKm: 633,
        state: "upcoming",
      },
      {
        code: "VNS",
        name: "Varanasi Jn",
        day: 1,
        time: "23:05",
        haltMinutes: null,
        distanceKm: 771,
        state: "upcoming",
      },
    ],
  },
  "12301": {
    // Howrah Rajdhani Express — still at the platform, about to depart.
    currentSpeedKmph: 0,
    stops: [
      {
        code: "NDLS",
        name: "New Delhi",
        day: 1,
        time: "16:55",
        haltMinutes: null,
        distanceKm: 0,
        state: "current",
      },
      {
        code: "CNB",
        name: "Kanpur Central",
        day: 1,
        time: "20:45",
        haltMinutes: 2,
        distanceKm: 440,
        state: "upcoming",
      },
      {
        code: "DHN",
        name: "Dhanbad Jn",
        day: 2,
        time: "04:10",
        haltMinutes: 2,
        distanceKm: 1160,
        state: "upcoming",
      },
      {
        code: "HWH",
        name: "Howrah Jn",
        day: 2,
        time: "09:55",
        haltMinutes: null,
        distanceKm: 1441,
        state: "upcoming",
      },
    ],
  },
  "12259": {
    // Sealdah Duronto Express — still at the platform, about to depart.
    currentSpeedKmph: 0,
    stops: [
      {
        code: "NDLS",
        name: "New Delhi",
        day: 1,
        time: "17:05",
        haltMinutes: null,
        distanceKm: 0,
        state: "current",
      },
      {
        code: "CNB",
        name: "Kanpur Central",
        day: 1,
        time: "21:05",
        haltMinutes: 2,
        distanceKm: 440,
        state: "upcoming",
      },
      {
        code: "GAYA",
        name: "Gaya Jn",
        day: 2,
        time: "02:10",
        haltMinutes: 2,
        distanceKm: 957,
        state: "upcoming",
      },
      {
        code: "SDAH",
        name: "Sealdah",
        day: 2,
        time: "10:20",
        haltMinutes: null,
        distanceKm: 1530,
        state: "upcoming",
      },
    ],
  },
};

// Default train shown before the user selects anything — matches the
// original hardcoded RouteTimeline train.
export const defaultTrainNumber = "22439";

/**
 * Looks up the route timeline for a given train number, and derives the
 * "next stop" + "distance to go" from whichever stop is currently marked
 * `current` in that route (falling back to the first stop).
 */
export function getTrainRoute(trainNumber: string) {
  const route = trainRoutes[trainNumber] ?? trainRoutes[defaultTrainNumber];
  const stops = route.stops;

  const currentIndex = stops.findIndex((stop) => stop.state === "current");
  const currentStop = stops[currentIndex] ?? stops[0];
  const nextStop = stops[currentIndex + 1] ?? stops[stops.length - 1];

  return {
    stops,
    currentSpeedKmph: route.currentSpeedKmph,
    nextStopName: nextStop.name,
    distanceToNextKm: Math.max(0, nextStop.distanceKm - currentStop.distanceKm),
  };
}
