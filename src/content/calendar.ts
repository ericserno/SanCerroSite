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
 */
export const calendarEvents: CalendarEvent[] = [
  {
    id: "mtrp-invasive-species-2026-12",
    title: "Invasive Species Crew",
    summary:
      "First-Saturday volunteer morning with Ranger Dustin, pulling mustards, thistles, and other invasive plants. Wear long pants and closed-toe shoes; water, snacks, and gloves are provided. The description welcomes ages 8 and up, with an adult for anyone under 13. The online signup form says 13+. RSVP for the meeting spot.",
    where: "Mission Trails Regional Park, San Diego 92119 — meeting spot by RSVP",
    start: "2026-12-05T08:00:00",
    end: "2026-12-05T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/a0519cbd-f29e-4204-9b08-3aadf058e5d6/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-concert-westwind-2026",
    title: "Concerts in the Park: Westwind Brass",
    summary:
      "Free series finale with Westwind Brass and the Patrick Henry High School band. The park calendar places it in the outdoor amphitheater at the Visitor Center. The city event page lists the same Visitor Center address.",
    where: "Mission Trails Visitor Center amphitheater, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2026-12-05T14:00:00",
    end: "2026-12-05T15:30:00",
    href: "https://www.sandiego.gov/event/concerts-park-mission-trails-regional-park-1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "christmas-on-mt-helix-2026",
    title: "Christmas on Mt. Helix",
    summary:
      "Free holiday afternoon at Mt. Helix Park: Christmas market, food, hot chocolate, kids’ crafts, Santa photos, and caroling. General parking is at Grossmont High School’s lower lot, 1100 Murray Dr, with shuttles to the peak.",
    where: "Mt. Helix Park, 4901 Mt. Helix Dr, La Mesa",
    start: "2026-12-05T15:00:00",
    end: "2026-12-05T20:00:00",
    href: "https://www.mthelixpark.org/christmas",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "merry-bright-fest-2026",
    title: "Merry & Bright Fest",
    summary:
      "Free indoor holiday party for the whole family at the San Carlos Recreation Center. Holiday crafts and a visit from a special guest. Call the center at (619) 527-3443.",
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
    title: "Habitat Restoration Crew",
    summary:
      "Second-Saturday volunteer morning with Ranger Steven: pull invasive plants, plant natives, and mulch. Wear long pants and closed-toe shoes. The description welcomes ages 8 and up, with an adult for anyone under 13. The online signup form says 13+. RSVP for the meeting spot.",
    where: "Mission Trails Regional Park, San Diego 92119 — meeting spot by RSVP",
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
      "Drop-in table in the Visitor Center lobby. Match animals to their tracks. The park calendar lists 10:00am–1:00pm. The city event page lists 10:00am–12:30pm. Second Saturday of the month.",
    where: "Mission Trails Visitor Center, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2026-12-12T10:00:00",
    end: "2026-12-12T13:00:00",
    href: "https://www.sandiego.gov/event/discovery-tables-1-father-junipero-serra-trail",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "la-mesa-holiday-village-2026",
    title: "Holiday in the Village",
    summary:
      "Free 11th annual La Mesa Village holiday day: more than 100 vendors, ice skating, mini golf, a Santa nook, and an elf hunt along La Mesa Blvd between Spring and 4th. Noon–9pm.",
    where: "La Mesa Blvd between Spring St and 4th St, La Mesa",
    start: "2026-12-12T12:00:00",
    end: "2026-12-12T21:00:00",
    href: "https://www.cityoflamesa.gov/m/calendar/event/detail/8951",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "lake-murray-bird-walk-2026-12-18",
    title: "Guided Bird Walk at Lake Murray",
    summary:
      "Friday bird walk along the northwest shore. Winter waterfowl and land birds, including a look for tricolored blackbirds. Bring binoculars if you have them. Canceled if raining. The Saturday walk the next morning is aimed at beginners.",
    where:
      "Lake Murray northwest shore — enter at Murray Park Dr and Belle Glade Ave, past the ballfields, paved lot on the right, San Diego 92119",
    start: "2026-12-18T08:00:00",
    end: "2026-12-18T10:30:00",
    href: "https://mtrp.org/nature-study/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "allied-gardens-cookie-party-2026",
    title: "Cookie Decorating Party",
    summary:
      "Allied Gardens Recreation Center holiday party with cookie decorating, jumpers, face painters, a DJ, and a photobooth. Listed on the rec center page and the December flyer.",
    where: "Allied Gardens Recreation Center, 5155 Greenbrier Ave, San Diego 92120",
    start: "2026-12-19T10:00:00",
    end: "2026-12-19T12:00:00",
    href: "https://www.sandiego.gov/park-and-recreation/centers/recctr/allied",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "lake-murray-bird-walk-2026-12-19",
    title: "Beginner Bird Walk at Lake Murray",
    summary:
      "Saturday bird walk for beginning or newer birdwatchers; all levels welcome. Same northwest-shore meeting spot as Friday. Winter waterfowl and land birds. Bring binoculars if you have them. Canceled if raining.",
    where:
      "Lake Murray northwest shore — enter at Murray Park Dr and Belle Glade Ave, past the ballfields, paved lot on the right, San Diego 92119",
    start: "2026-12-19T08:00:00",
    end: "2026-12-19T10:30:00",
    href: "https://mtrp.org/nature-study/",
    status: "upcoming",
    category: "community",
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
    id: "kumeyaay-campground-crew-2026-12",
    title: "Kumeyaay Lake Campground Crew",
    summary:
      "Third-Saturday volunteer morning with Ranger Brandon. Meet in the day-use lot. Rain cancels. Ages 8 and up; under 14 with an adult. RSVP at bbotticelli@sandiego.gov.",
    where: "Kumeyaay Lake Campground day-use lot, 2 Father Junipero Serra Trail, San Diego 92119",
    start: "2026-12-19T08:00:00",
    end: "2026-12-19T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/5fa1ec2a-fa74-42cf-b7cd-af3c9c72f1d4/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "family-discovery-walk-2026-12",
    title: "Family Discovery Walk: Wildlife Habitats",
    summary:
      "Free third-Saturday Mission Trails walk. This month is how park habitats, especially water, support wildlife. Kids get a nature journal and a sticker. Best for ages about 5–12; all ages welcome. Meet at the Kumeyaay Lake shade structure. Rain cancels. July through September are off.",
    where: "Kumeyaay Lake Campground shade structure, 2 Father Junipero Serra Trail, San Diego 92119",
    start: "2026-12-19T13:00:00",
    end: "2026-12-19T14:30:00",
    href: "https://mtrp.org/nature-study/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-trail-improvement-2027-01",
    title: "Trail Improvement Crew",
    summary:
      "First-Sunday trail work with Ranger Cristian: erosion control, weeds, native planting, and litter. The shift table lists 8:30am–12:00pm; the intro line says until 12:30pm. Ages 18 and up. The meeting spot is emailed before the shift. No December shift is posted.",
    where: "Mission Trails Regional Park, San Diego 92119 — meeting spot emailed",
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
      "Advisory group for recreation in the Navajo area. Meets at 6:30pm on the first Monday of January, March, May, July, September, and November, in the Gardens room, when there are agenda items. A published end time is not listed.",
    where: "Allied Gardens Recreation Center, Gardens room, 5155 Greenbrier Ave, San Diego 92120",
    start: "2027-01-04T18:30:00",
    end: "2027-01-04T20:00:00",
    href: "https://www.sandiego.gov/park-and-recreation/centers/recctr/allied",
    status: "upcoming",
    category: "civic",
    ics: true,
  },
  {
    id: "navajo-cpg-2027-01",
    title: "Navajo Community Planning Group",
    summary:
      "Land-use meeting for Allied Gardens, Del Cerro, Grantville, and San Carlos. Second Thursday, 6:30–8:30pm. August and December are dark, so this is the next regular meeting. The city agendas page does not have a January packet posted yet.",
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
      "Neighbors advise Parks and Recreation on programs, events, and park improvements. Third Wednesday of odd-numbered months at 6:30pm. A published end time is not listed.",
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
    title: "Park Beautification Crew",
    summary:
      "Fourth-Saturday volunteer morning with Ranger Elizabeth Delgado. Projects vary: brush, mulch, walkways, litter, riverbed cleanup, fence repair. No November or December shift is posted. Email edelgado@sandiego.gov for the project site. Under 18 need a parent-signed waiver; under 13 also need an adult along. The online form says 13+.",
    where: "Mission Trails Regional Park, San Diego 92119 — project site by RSVP",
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
