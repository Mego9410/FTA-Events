/** Hardcoded Wix Events URLs — edit when events change. */
export const WIX_EVENTS = {
  masterclassBirmingham: "https://www.fta-events.com/event-details/birmingham-3",
  seminarBirmingham: "https://www.fta-events.com/event-details/birmingham-4",
  seminarLondon: "https://www.fta-events.com/event-details/london-5",
  charityGolfDay: "https://www.fta-events.com/event-details/charity-golf-day",
  masterclassLondon: "https://www.fta-events.com/event-details/london-4",
  communicationMasterclass:
    "https://www.fta-events.com/event-details/communication-masterclass",
  padelTournament:
    "https://www.fta-events.com/event-details/fta-padel-tournament-2026",
} as const;

export type StaticEvent = {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel?: string;
  venue: string;
  address?: string;
  wixUrl: string;
  buyLabel?: string;
  past?: boolean;
};

export const MASTERCLASS_EVENTS: StaticEvent[] = [
  {
    id: "birmingham-3",
    title: "Birmingham",
    dateLabel: "Fri 11 Sept",
    timeLabel: "11 Sept 2026, 09:00 – 17:00",
    venue: "Castle Bromwich Hall Hotel",
    address: "Chester Rd, Birmingham B36 9DE, UK",
    wixUrl: WIX_EVENTS.masterclassBirmingham,
    buyLabel: "Buy Tickets",
  },
];

export const SEMINAR_EVENTS: StaticEvent[] = [
  {
    id: "seminar-birmingham",
    title: "Birmingham",
    dateLabel: "Thu 10 Sept",
    timeLabel: "10 Sept 2026, 18:30 – 21:30",
    venue: "Castle Bromwich Hall Hotel",
    address: "Chester Rd, Birmingham B36 9DE, UK",
    wixUrl: WIX_EVENTS.seminarBirmingham,
    buyLabel: "Buy Tickets",
  },
  {
    id: "seminar-london",
    title: "London",
    dateLabel: "Thu 26 Mar",
    timeLabel: "26 Mar 2026, 18:30 – 21:30",
    venue: "Kaya Great Northern Hotel, Kings Cross",
    address: "Pancras Rd, London N1C 4TB, UK",
    wixUrl: WIX_EVENTS.seminarLondon,
    buyLabel: "Details",
    past: false,
  },
];
