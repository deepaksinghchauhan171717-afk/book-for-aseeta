export type EventItem = {
  id: string;
  title: string;
  category: string;
  venue: string;
  dateISO: string;
  price: number;
  description: string;
  banner: string;
};

export const EVENTS: EventItem[] = [
  {
    id: "pune-indie-night",
    title: "Pune Indie Music Night",
    category: "Concert",
    venue: "Balewadi High Street Arena, Pune",
    dateISO: "2026-12-28T19:30:00+05:30",
    price: 499,
    description: "An evening of live indie bands, acoustic sets, and food stalls.",
    banner: "/event-banners/indie-night.svg",
  },
  {
    id: "standup-koregaon",
    title: "Late Night Stand-Up Comedy",
    category: "Comedy",
    venue: "Koregaon Park Studio, Pune",
    dateISO: "2026-12-29T20:00:00+05:30",
    price: 349,
    description: "Two hours of sharp stand-up featuring local Pune comics.",
    banner: "/event-banners/stand-up.svg",
  },
  {
    id: "tech-meetup-dighi",
    title: "AI & Web Builders Meetup",
    category: "Workshop",
    venue: "Dighi Hills Community Hall, Pune",
    dateISO: "2026-12-30T11:00:00+05:30",
    price: 199,
    description: "Hands-on session covering Next.js, AI tools, and live demos.",
    banner: "/event-banners/builders-meetup.svg",
  },
  {
    id: "new-year-eve-baner",
    title: "New Year's Eve Rooftop Gala",
    category: "Party",
    venue: "Baner Sky Lounge, Pune",
    dateISO: "2026-12-31T21:00:00+05:30",
    price: 1299,
    description: "Ring in 2027 with DJ sets, rooftop views, and unlimited snacks.",
    banner: "/event-banners/rooftop-gala.svg",
  },
];

export function formatIST(dateISO: string): string {
  const date = new Date(dateISO);
  if (Number.isNaN(date.getTime())) return "Invalid Date";

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const getPart = (type: Intl.DateTimeFormatPartTypes) => {
    const value = parts.find((part) => part.type === type)?.value;
    if (!value) throw new Error(`Missing ${type} in formatted event date.`);
    return value;
  };
  const hour = Number(getPart("hour"));
  const displayHour = hour % 12 || 12;
  const period = hour >= 12 ? "PM" : "AM";
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  return `${Number(getPart("day"))} ${months[Number(getPart("month")) - 1]} ${getPart("year")}, ${displayHour}:${getPart("minute")} ${period}`;
}
