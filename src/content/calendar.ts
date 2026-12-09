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
    id: "merry-teen-mas-2026",
    title: "Merry Teen-mas Party",
    summary:
      "Free party for teens ages 12–17 at the San Carlos Recreation Center. Games and prizes while supplies last.",
    where: "San Carlos Recreation Center, 6445 Lake Badin Ave, San Diego 92119",
    start: "2026-12-10T15:30:00",
    end: "2026-12-10T17:00:00",
    href: "https://www.sandiego.gov/event/merry-teen-mas-party-san-carlos-recreation-center",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "merry-and-bright-fest-2026",
    title: "Merry & Bright Fest",
    summary:
      "Free indoor holiday celebration for the whole family. Crafts and a visit from a special guest. No registration is listed.",
    where: "San Carlos Recreation Center, 6445 Lake Badin Ave, San Diego 92119",
    start: "2026-12-11T17:00:00",
    end: "2026-12-11T19:00:00",
    href: "https://www.sandiego.gov/event/merry-bright-fest-san-carlos-recreation-center",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "mtrp-habitat-restoration-2026-12",
    title: "Mission Trails Habitat Restoration Crew",
    summary:
      "Second-Saturday volunteer morning with Ranger Steven: remove invasive plants, add natives, and mulch. Rain cancels. The crew note welcomes ages 8+ (under 13 with an adult); the signup form says 13+. Meeting spot by RSVP.",
    where: "Mission Trails Regional Park, San Diego 92119 (meeting spot sent after RSVP)",
    start: "2026-12-12T08:00:00",
    end: "2026-12-12T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/7cef38a1-eb14-48bf-bd5b-c34053f0ff98/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-discovery-tables-2026-12",
    title: "Mission Trails Discovery Table: Animal Tracks",
    summary:
      "Hands-on animal-tracks table in the Visitor Center lobby. The park calendar runs it 10:00am–1:00pm. The city event calendar lists 10:00am–12:30pm. Second Saturday of the month.",
    where: "Mission Trails Visitor Center, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2026-12-12T10:00:00",
    end: "2026-12-12T13:00:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "la-mesa-holiday-village-2026",
    title: "Holiday in the Village",
    summary:
      "Free La Mesa Village Association street fair — ice skating, mini golf, Santa and Mrs. Claus nooks, an elf hunt, and vendors. La Mesa Boulevard between Spring and 4th. Streets close early Saturday for setup.",
    where: "La Mesa Blvd between Spring St and 4th St, La Mesa",
    start: "2026-12-12T12:00:00",
    end: "2026-12-12T21:00:00",
    href: "https://www.lamesavillageassociation.org/holiday-in-the-village-a-la-mesa-tradition",
    status: "upcoming",
    category: "holiday",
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
      "Third-Saturday volunteer morning with Ranger Brandon. Meet in the day-use lot. Rain cancels. Ages 8+; under 14 with an adult.",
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
      "Recreation center party with cookie decorating, jumpers, face painting, a DJ, and a photo booth.",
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
      "First-Saturday volunteer morning with Ranger Dustin to pull mustard, thistle, and other invasive plants. The crew note welcomes ages 8+ (under 13 with an adult); the signup form says 13+. Meeting spot by RSVP. December 5 has passed; this is the next shift.",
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
      "First-Sunday trail crew with Ranger Cristian. Ages 18+. The shift table runs 8:30am–12:00pm; the description says until 12:30pm. The meeting spot is emailed. No December shift.",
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
      "Advisory meeting for recreation programs in Allied Gardens. 6:30pm on the first Monday of January, March, May, July, September, and November, in the Gardens room, when there are agenda items. No January agenda is posted yet. The end time is not published.",
    where: "Allied Gardens Recreation Center, Gardens room, 5155 Greenbrier Ave, San Diego 92120",
    start: "2027-01-04T18:30:00",
    end: "2027-01-04T20:00:00",
    href: "https://www.sandiego.gov/parks-and-recreation/general-info/boards/crg",
    status: "upcoming",
    category: "civic",
    ics: true,
  },
  {
    id: "navajo-cpg-2027-01",
    title: "Navajo Community Planning Group",
    summary:
      "Land-use meeting for Allied Gardens, Del Cerro, Grantville, and San Carlos. Second Thursday, 6:30–8:30pm. August and December are dark, so this is the next meeting on the city schedule. No January agenda is posted yet.",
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
      "Advisory meeting at 6:30pm on the third Wednesday of odd-numbered months. The end time is not published.",
    where: "San Carlos Recreation Center, 6445 Lake Badin Ave, San Diego 92119",
    start: "2027-01-20T18:30:00",
    end: "2027-01-20T20:00:00",
    href: "https://www.sandiego.gov/location/san-carloslake-murray-community-recreation-group",
    status: "upcoming",
    category: "civic",
    ics: true,
  },
  {
    id: "mtrp-park-beautification-2027-01",
    title: "Mission Trails Park Beautification Crew",
    summary:
      "Fourth-Saturday volunteer morning with Ranger Elizabeth Delgado. The project site is sent by email. The signup form says 13+; under 18 need a parent waiver, and under 13 need an adult present. No December shift.",
    where: "Mission Trails Regional Park, San Diego 92119 (project site by email)",
    start: "2027-01-23T08:00:00",
    end: "2027-01-23T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/9406d3f7-b6ec-4268-b693-ddd477ba947a/1",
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
