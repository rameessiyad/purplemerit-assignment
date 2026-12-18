// Static sample data for the bookings dashboard (no backend yet).

export type CallKind = "video" | "voice";

/** Where the next call is in time: starts in 8 min, is live right now, or is a couple of hours away. */
export type CallState = "soon" | "live" | "later";

export const callStates: CallState[] = ["soon", "live", "later"];

export const stats = [
  { label: "Total live streams" },
  { label: "Total video calls" },
  { label: "Total audio calls" },
  { label: "Total bookings" },
].map((s) => ({ ...s, value: "1,000", delta: "+12 from last week" }));

export type BookingRequest = {
  id: string;
  name: string;
  kind: CallKind;
  duration: string;
  handle: string;
  history: string;
  fanSince: string;
  /** Short quote shown on the card. */
  preview: string;
  /** Full message shown in the details drawer. */
  message: string;
  price: string;
  respondIn: string;
  when: string;
};

export const requests: BookingRequest[] = [
  {
    id: "priya",
    name: "Priya Sharma",
    kind: "video",
    duration: "30 min",
    handle: "@priya.wellness",
    history: "First-time booking",
    fanSince: "Aug 2026",
    preview: "Excited to chat about my wellness routine — first time booking!",
    message:
      "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.",
    price: "₹1,500",
    respondIn: "22h",
    when: "Thu, Oct 8 · 4:00 – 4:30 PM",
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    kind: "voice",
    duration: "15 min",
    handle: "@rohan.lifts",
    history: "Booked 2 calls before",
    fanSince: "Jun 2026", // placeholder: not shown in the design
    preview: "Quick fitness Q&A, following up on your last reel.",
    message: "Quick fitness Q&A, following up on your last reel.",
    price: "₹800",
    respondIn: "40h",
    when: "Fri, Oct 9 · 11:00 – 11:15 AM",
  },
];

export type UpcomingCall = {
  id: string;
  day: string;
  date: string;
  name: string;
  kind: CallKind;
  summary: string;
  today?: boolean;
};

export const upcoming: UpcomingCall[] = [
  {
    id: "kabir",
    day: "Today",
    date: "5",
    name: "Kabir Singh",
    kind: "video",
    summary: "4:00 – 4:30 PM · Video · 30 min · ₹1,500",
    today: true,
  },
  {
    id: "ananya",
    day: "Wed",
    date: "7",
    name: "Ananya Rao",
    kind: "voice",
    summary: "6:00 – 6:15 PM · Voice · 15 min · ₹800",
  },
  {
    id: "meera",
    day: "Sat",
    date: "10",
    name: "Meera Iyer",
    kind: "video",
    summary: "12:00 – 12:30 PM · Video · 30 min · ₹1,500",
  },
];
