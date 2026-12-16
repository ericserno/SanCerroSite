export type CalendarStatus =
  | "upcoming"
  | "annual"
  | "needs-support"
  | "past"
  | "tentative";

export type CalendarEvent = {
  id: string;
  title: string;
  summary: string;
  where: string;
  /** Inclusive start in America/Los_Angeles local wall time */
  start: string; // ISO local: 2026-11-26T08:00:00
  end: string;
  allDay?: boolean;
  href?: string;
  status: CalendarStatus;
  category: "race" | "school" | "civic" | "holiday" | "community" | "opening";
  /** Show in ICS feed */
  ics?: boolean;
};

/**
 * Living neighborhood calendar for San Cerro (San Carlos + Del Cerro).
 * Keep dates concrete so ICS subscribe stays useful.
 * Drop events once the end time has passed — do not leave them as status "past".
 */
export const calendarEvents: CalendarEvent[] = [
  {
    id: "chocolate-lore-san-carlos-2026",
    title: "Legends and Lore of Chocolate",
    summary:
      "Marilyn McPhie on chocolate’s history and trivia, with a few samples. The library lists 2:00–3:30pm in the Winer Family Community Room and says walk-ins are welcome. The Oasis page lists 2:00–3:00pm at no charge.",
    where: "San Carlos Library, 7265 Jackson Dr, San Diego 92119",
    start: "2026-12-18T14:00:00",
    end: "2026-12-18T15:30:00",
    href: "https://sandiego.events.mylibrary.digital/event?id=326741",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "lake-murray-bird-walk-2026-12-18",
    title: "Guided Bird Walk at Lake Murray",
    summary:
      "Free walk along the northwest shore, 8:00–10:30am. Winter waterfowl, land birds, and tri-colored blackbirds. Enter at Murray Park Dr and Belle Glade Ave, go past the ballfields, and park in the paved lot on the right. Rain cancels.",
    where: "Lake Murray northwest shore, Murray Park Dr & Belle Glade Ave, San Diego 92119",
    start: "2026-12-18T08:00:00",
    end: "2026-12-18T10:30:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "lake-murray-bird-walk-2026-12-19",
    title: "Beginner Bird Walk at Lake Murray",
    summary:
      "Same northwest-shore walk, set up for beginning birdwatchers. All levels are welcome. 8:00–10:30am. Rain cancels.",
    where: "Lake Murray northwest shore, Murray Park Dr & Belle Glade Ave, San Diego 92119",
    start: "2026-12-19T08:00:00",
    end: "2026-12-19T10:30:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "kumeyaay-campground-crew-2026-12",
    title: "Kumeyaay Lake Campground Crew",
    summary:
      "Third-Saturday volunteer morning with Ranger Brandon. Meet in the day-use lot. Rain cancels. Ages 8+; under 14 with an adult. July and August are off.",
    where: "Kumeyaay Lake Campground day-use lot, 2 Father Junipero Serra Trail, San Diego 92119",
    start: "2026-12-19T08:00:00",
    end: "2026-12-19T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/5fa1ec2a-fa74-42cf-b7cd-af3c9c72f1d4/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "allied-gardens-cookie-party-2026",
    title: "Allied Gardens Cookie Decorating Party",
    summary:
      "Recreation center party with cookie decorating, jumpers, face painting, a DJ, and a photo booth. The city page and flyer do not list a fee.",
    where: "Allied Gardens Recreation Center, 5155 Greenbrier Ave, San Diego 92120",
    start: "2026-12-19T10:00:00",
    end: "2026-12-19T12:00:00",
    href: "https://www.sandiego.gov/park-and-recreation/centers/recctr/allied",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "paws-and-tales-2026-12",
    title: "Paws and Tales at Benjamin Library",
    summary:
      "Kids of all ages can read aloud to San Diego Humane Society canine ambassadors. No registration. Third Saturday of the month.",
    where: "Allied Gardens/Benjamin Library, 5188 Zion Ave, San Diego 92120",
    start: "2026-12-19T11:00:00",
    end: "2026-12-19T12:00:00",
    href: "https://sdhumane.org/event/paws-and-tales-at-allied-gardens-benjamin-branch-library/2026-12-19/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "family-discovery-walk-2026-12",
    title: "Family Discovery Walk: Wildlife Habitats",
    summary:
      "Free third-Saturday walk, best for kids about 5–12, and all ages are welcome. This month is wildlife habitats and why water matters. Meet at the Kumeyaay Lake shade structure near the east restrooms. Rain cancels.",
    where: "Kumeyaay Lake Campground shade structure, 2 Father Junipero Serra Trail, San Diego 92119",
    start: "2026-12-19T13:00:00",
    end: "2026-12-19T14:30:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-invasive-species-2027-01",
    title: "Mission Trails Invasive Species Crew",
    summary:
      "First-Saturday volunteer morning with Ranger Dustin to pull mustard, thistle, and other invasive plants. The crew note welcomes ages 8+ (under 13 with an adult); the signup form says 13+. RSVP for the meeting spot at dfurlong@sandiego.gov or (619) 836-9804. July and August are off.",
    where: "Mission Trails Regional Park, San Diego 92119 (meeting spot sent after RSVP)",
    start: "2027-01-02T08:00:00",
    end: "2027-01-02T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/a0519cbd-f29e-4204-9b08-3aadf058e5d6/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-trail-improvement-2027-01",
    title: "Mission Trails Trail Improvement Crew",
    summary:
      "First-Sunday trail crew with Ranger Cristian Navarro. Ages 18+. The shift table runs 8:30am–12:00pm; the description says until 12:30pm. The meeting spot is emailed. July, August, and September are off.",
    where: "Mission Trails Regional Park, San Diego 92119 (meeting spot emailed)",
    start: "2027-01-03T08:30:00",
    end: "2027-01-03T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/3891d210-455c-4936-a281-fbbc2de3b5d2/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "allied-gardens-crg-2027-01",
    title: "Allied Gardens Community Recreation Group",
    summary:
      "Advisory meeting for recreation programs in Allied Gardens. The November 9, 2026 agenda sets the next meeting for 6:30pm on Monday, January 4, in the Gardens room, when there are agenda items. A January agenda is not posted yet. The location page still says 6:00pm. The end time is not published.",
    where: "Allied Gardens Recreation Center, Gardens room, 5155 Greenbrier Ave, San Diego 92120",
    start: "2027-01-04T18:30:00",
    end: "2027-01-04T20:00:00",
    href: "https://www.sandiego.gov/parks-and-recreation/general-info/boards/crg",
    status: "upcoming",
    category: "civic",
    ics: true,
  },
  {
    id: "benjamin-reiki-2027-01",
    title: "Introduction to Reiki at Benjamin Library",
    summary:
      "Free workshop with Dinel Shah, ages 12 and up. The library says it is a complement to medical care, not a replacement. No registration. First Tuesday of the month; later dates run into the summer.",
    where: "Allied Gardens/Benjamin Library, Community Room, 5188 Zion Ave, San Diego 92120",
    start: "2027-01-05T18:00:00",
    end: "2027-01-05T19:30:00",
    href: "https://sandiego.events.mylibrary.digital/event?id=406578",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-habitat-restoration-2027-01",
    title: "Mission Trails Habitat Restoration Crew",
    summary:
      "Second-Saturday volunteer morning with Ranger Steven: remove invasive plants, add natives, and mulch. Rain cancels. The crew note welcomes ages 8+ (under 13 with an adult); the signup form says 13+. Meeting spot by RSVP. July and August are off.",
    where: "Mission Trails Regional Park, San Diego 92119 (meeting spot sent after RSVP)",
    start: "2027-01-09T08:00:00",
    end: "2027-01-09T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/7cef38a1-eb14-48bf-bd5b-c34053f0ff98/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-discovery-tables-2027-01",
    title: "Mission Trails Discovery Table: Animal Skulls",
    summary:
      "Hands-on animal-skulls table in the Visitor Center lobby. The park calendar runs it 10:00am–1:00pm. The city event calendar lists the series at 10:00am–12:30pm. Second Saturday of the month.",
    where: "Mission Trails Visitor Center, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-09T10:00:00",
    end: "2027-01-09T13:00:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "benjamin-mental-wellness-2027-01",
    title: "Mental Wellness at Benjamin Library",
    summary:
      "Free interactive session with Sofia Puerta Webber on mindfulness and yoga-based tools for everyday mental wellness. The Oasis page lists 6:00–7:00pm at Benjamin Library.",
    where: "Allied Gardens/Benjamin Library, 5188 Zion Ave, San Diego 92120",
    start: "2027-01-12T18:00:00",
    end: "2027-01-12T19:00:00",
    href: "https://san-diego.oasiseverywhere.org/product/mental-wellness-practical-strategies-for-a-healthier-mind-2/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "navajo-cpg-2027-01",
    title: "Navajo Community Planning Group",
    summary:
      "Land-use meeting for Allied Gardens, Del Cerro, Grantville, and San Carlos. Second Thursday, 6:30–8:30pm. August and December are dark, so this is the next meeting on the city schedule. No January agenda is posted yet. The last agenda on the city page is October 8, 2026.",
    where: "Flood Church Community Room, 4772 Alvarado Canyon Rd, San Diego 92120",
    start: "2027-01-14T18:30:00",
    end: "2027-01-14T20:30:00",
    href: "https://www.sandiego.gov/planning/community-plans/navajo/planning-group",
    status: "upcoming",
    category: "civic",
    ics: true,
  },
  {
    id: "san-carlos-crg-2027-01",
    title: "San Carlos/Lake Murray Community Recreation Group",
    summary:
      "Advisory meeting at 6:30pm on the third Wednesday of odd-numbered months. The latest agenda on the city page is November 18, 2026. The end time is not published.",
    where: "San Carlos Recreation Center, 6445 Lake Badin Ave, San Diego 92119",
    start: "2027-01-20T18:30:00",
    end: "2027-01-20T20:00:00",
    href: "https://www.sandiego.gov/park-and-recreation/centers/recctr/sancarlos",
    status: "upcoming",
    category: "civic",
    ics: true,
  },
  {
    id: "mtrp-park-beautification-2027-01",
    title: "Mission Trails Park Beautification Crew",
    summary:
      "Fourth-Saturday volunteer morning with Ranger Elizabeth Delgado. The project site is sent by email. The signup form says 13+; under 18 need a parent waiver, and under 13 need an adult present. July and August are off.",
    where: "Mission Trails Regional Park, San Diego 92119 (project site by email)",
    start: "2027-01-23T08:00:00",
    end: "2027-01-23T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/9406d3f7-b6ec-4268-b693-ddd477ba947a/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "bill-howell-wildflowers-2027-01-24",
    title: "Bill Howell: Wildflowers of Mission Trails",
    summary:
      "Naturalist Bill Howell in the Visitor Center theater, 3:00–4:30pm, on about 70 common wildflowers in the park. This is the first Sunday of a short series. Later Sundays cover wildflowers after a fire, at Lake Murray, and in the desert.",
    where: "Mission Trails Visitor Center, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-24T15:00:00",
    end: "2027-01-24T16:30:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-birding-basics-2027-01",
    title: "Birding Basics at Mission Trails",
    summary:
      "Free bird-identification class with Trail Guide Winona Sollock in Classroom A. Five ways to identify birds, plus how to use a field guide. Last Saturday of the month except November and December. Seating is the first 15 people.",
    where: "Mission Trails Visitor Center, Classroom A, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-30T13:00:00",
    end: "2027-01-30T14:30:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
];

export function getUpcomingEvents(now = new Date()) {
  return [...calendarEvents]
    .filter((e) => new Date(e.end) >= now || e.status === "needs-support")
    .filter((e) => e.status !== "past")
    .sort((a, b) => a.start.localeCompare(b.start));
}

export function getPastEvents(now = new Date()) {
  return [...calendarEvents]
    .filter((e) => new Date(e.end) < now && e.status === "past")
    .sort((a, b) => b.start.localeCompare(a.start));
}

export function getIcsEvents() {
  return calendarEvents.filter((e) => e.ics !== false && e.status !== "past");
}

export function formatEventWhen(event: CalendarEvent) {
  const start = new Date(event.start);
  const end = new Date(event.end);
  const date = start.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  if (event.allDay) return date;
  const startTime = start.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  const endTime = end.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${date} · ${startTime}–${endTime}`;
}
