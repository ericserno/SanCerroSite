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
    id: "mtrp-christmas-eve-planting-2026",
    title: "Christmas Eve Planting at Mission Trails",
    summary:
      "Holiday volunteer planting at the Bushy Hill parking lot, 8:00–10:00am. Ages 14+; kids may come with a parent. Bring a refillable water bottle and clothes that can get dirty.",
    where:
      "Bushy Hill parking lot, Bushy Hill Dr and Father Junipero Serra Trail, San Diego 92119",
    start: "2026-12-24T08:00:00",
    end: "2026-12-24T10:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/5b758312-0563-4285-9e75-0e52f017e1aa/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "trattoria-ciccio-christmas-eve-2026",
    title: "Ciccio Christmas Eve holiday menu",
    summary:
      "Three-course Italian holiday menu, $59 per person, 11:00am–9:00pm. Call (619) 439-6879 to reserve.",
    where: "Trattoria Ciccio, 8622 Lake Murray Blvd, San Diego 92119",
    start: "2026-12-24T11:00:00",
    end: "2026-12-24T21:00:00",
    href: "https://trattoriaciccio.com/menu/",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "trattoria-ciccio-christmas-day-2026",
    title: "Ciccio Christmas Day holiday menu",
    summary:
      "Three-course Italian holiday menu, $59 per person, 11:00am–9:00pm. Call (619) 439-6879 to reserve.",
    where: "Trattoria Ciccio, 8622 Lake Murray Blvd, San Diego 92119",
    start: "2026-12-25T11:00:00",
    end: "2026-12-25T21:00:00",
    href: "https://trattoriaciccio.com/menu/",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "trattoria-ciccio-new-years-eve-2026",
    title: "Ciccio New Year’s Eve holiday menu",
    summary:
      "Three-course Italian holiday menu, $59 per person, 3:00–9:00pm. Call (619) 439-6879 to reserve.",
    where: "Trattoria Ciccio, 8622 Lake Murray Blvd, San Diego 92119",
    start: "2026-12-31T15:00:00",
    end: "2026-12-31T21:00:00",
    href: "https://trattoriaciccio.com/menu/",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "trattoria-ciccio-new-years-day-2027",
    title: "Ciccio New Year’s Day holiday menu",
    summary:
      "Three-course Italian holiday menu, $59 per person, 3:00–9:30pm. Call (619) 439-6879 to reserve.",
    where: "Trattoria Ciccio, 8622 Lake Murray Blvd, San Diego 92119",
    start: "2027-01-01T15:00:00",
    end: "2027-01-01T21:30:00",
    href: "https://trattoriaciccio.com/menu/",
    status: "upcoming",
    category: "holiday",
    ics: true,
  },
  {
    id: "stars-at-mission-trails-2027-01",
    title: "Stars at Mission Trails",
    summary:
      "San Diego Astronomy Association star party on the first Friday of the month. Viewing begins at sunset; sunset on January 1 is about 4:53pm. Telescopes sit at the far end of the Kumeyaay Lake day-use lot. Park in the Bushy Hill lot and walk in. Rain or clouds cancel. Bring a red-light flashlight.",
    where: "Kumeyaay Lake Campground, 2 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-01T16:53:00",
    end: "2027-01-01T20:00:00",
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
    id: "mtrp-raptor-talk-2027-01",
    title: "Raptor Talk with Dr. Bob Gordon",
    summary:
      "Drop in at the Visitor Center lobby on the first Sunday of the month, 9:00am–noon, to meet local falconer Bob Gordon and live birds of prey. Free.",
    where: "Mission Trails Visitor Center, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-03T09:00:00",
    end: "2027-01-03T12:00:00",
    href: "https://mtrp.org/events/",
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
      "Free workshop with Dinel Shah, ages 12 and up. The library says it is a complement to medical care, not a replacement. No registration. First Tuesday of the month.",
    where: "Allied Gardens/Benjamin Library, Community Room, 5188 Zion Ave, San Diego 92120",
    start: "2027-01-05T18:00:00",
    end: "2027-01-05T19:30:00",
    href: "https://sandiego.events.mylibrary.digital/event?id=406578",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "scfol-presale-2027-01",
    title: "San Carlos Friends Members Pre-Sale",
    summary:
      "Friends of the Library members can shop the used-book sale a day early, 1:00–3:00pm. Membership can be signed up that afternoon. Funds buy books, programs, and equipment for the branch.",
    where: "San Carlos Library, 7265 Jackson Dr, San Diego 92119",
    start: "2027-01-08T13:00:00",
    end: "2027-01-08T15:00:00",
    href: "https://sandiego.events.mylibrary.digital/event?id=433378",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-habitat-restoration-2027-01",
    title: "Mission Trails Habitat Restoration Crew",
    summary:
      "Second-Saturday volunteer morning with Ranger Steven: remove invasive plants, add natives, and mulch. Rain cancels. The crew note welcomes ages 8+ (under 13 with an adult); the signup form says 13+. RSVP with Ranger Steven at sblankenship@sandiego.gov or 619-846-8323. July and August are off.",
    where: "Mission Trails Regional Park, San Diego 92119 (meeting spot sent after RSVP)",
    start: "2027-01-09T08:00:00",
    end: "2027-01-09T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/7cef38a1-eb14-48bf-bd5b-c34053f0ff98/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "scfol-booksale-2027-01",
    title: "San Carlos Friends Book Sale",
    summary:
      "Used-book sale from the San Carlos Friends of the Library, 9:30am–3:00pm. Hardbacks, paperbacks, books on CD, and children's books. Walk-ins welcome. First Saturday of the month. The January 2 sale was cancelled.",
    where: "San Carlos Library, 7265 Jackson Dr, San Diego 92119",
    start: "2027-01-09T09:30:00",
    end: "2027-01-09T15:00:00",
    href: "https://sandiego.events.mylibrary.digital/event?id=433375",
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
    id: "mtrp-flute-circle-2027-01",
    title: "Native American Flute Circle",
    summary:
      "Free monthly gathering for flute players and listeners, second Sunday, 1:00–3:00pm at the Visitor Center. All experience levels. No registration.",
    where: "Mission Trails Visitor Center, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-10T13:00:00",
    end: "2027-01-10T15:00:00",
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
      "Land-use meeting for Allied Gardens, Del Cerro, Grantville, and San Carlos. Second Thursday, 6:30–8:30pm. August and December are dark, so this is the next meeting. Meetup lists January 14 at Flood Church. No January agenda is posted yet.",
    where: "Flood Church Community Room, 4772 Alvarado Canyon Rd, San Diego 92120",
    start: "2027-01-14T18:30:00",
    end: "2027-01-14T20:30:00",
    href: "https://www.meetup.com/navajocpg/events/317408558/",
    status: "upcoming",
    category: "civic",
    ics: true,
  },
  {
    id: "kumeyaay-campground-crew-2027-01",
    title: "Kumeyaay Lake Campground Crew",
    summary:
      "Third-Saturday volunteer morning with Ranger Brandon Botticelli. Meet in the day-use lot. Rain cancels. Ages 8+; under 14 with an adult. RSVP at bbotticelli@sandiego.gov. July and August are off.",
    where: "Kumeyaay Lake Campground day-use lot, 2 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-16T08:00:00",
    end: "2027-01-16T12:00:00",
    href: "https://app.betterimpact.com/PublicOrganization/032e2c41-70cc-4ba9-bfc7-74e92ed28d5b/Activity/5fa1ec2a-fa74-42cf-b7cd-af3c9c72f1d4/1",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "paws-and-tales-2027-01",
    title: "Paws and Tales at Benjamin Library",
    summary:
      "Kids of all ages can read aloud to San Diego Humane Society canine ambassadors. No registration. Third Saturday of the month, 11:00am–noon.",
    where: "Allied Gardens/Benjamin Library, 5188 Zion Ave, San Diego 92120",
    start: "2027-01-16T11:00:00",
    end: "2027-01-16T12:00:00",
    href: "https://sdhumane.org/event/paws-and-tales-at-allied-gardens-benjamin-branch-library/2027-01-16/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "family-discovery-walk-2027-01",
    title: "Family Discovery Walk: Sensing Nature",
    summary:
      "Free third-Saturday walk, best for kids about 5–12; all ages welcome. This month is Sensing Nature, with a nature journal and sticker. Meet at the Kumeyaay Lake shade structure. Rain cancels.",
    where: "Kumeyaay Lake Campground shade structure, 2 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-16T13:00:00",
    end: "2027-01-16T14:30:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "mtrp-discovery-table-plant-parts-2027-01",
    title: "Mission Trails Discovery Table: Plant Parts",
    summary:
      "Holiday Discovery Table on Martin Luther King Day. Match plant parts to photos, identify plant parts in common foods, and look inside seeds. Park calendar lists 10:00am–1:00pm in the Visitor Center lobby.",
    where: "Mission Trails Visitor Center, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-18T10:00:00",
    end: "2027-01-18T13:00:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "san-carlos-paws-to-read-2027-01",
    title: "Paws to Read at San Carlos Library",
    summary:
      "Children ages 5–12 read aloud to San Diego Humane Society dogs. Two 30-minute sessions, 2:30–3:00pm and 3:00–3:30pm. Registration required; space is limited. Third Wednesday of the month.",
    where: "San Carlos Library, Winer Family Community Room, 7265 Jackson Dr, San Diego 92119",
    start: "2027-01-20T14:30:00",
    end: "2027-01-20T15:30:00",
    href: "https://sandiego.events.mylibrary.digital/event?id=466894",
    status: "upcoming",
    category: "community",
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
      "Fourth-Saturday volunteer morning with Ranger Elizabeth Delgado. The project site is sent by email. The signup form says 13+; under 18 need a parent waiver, and under 13 need an adult present. Better Impact lists January 23 as the next shift. July and August are off.",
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
      "Naturalist Bill Howell in the Visitor Center theater, 3:00–4:30pm, on wildflowers of Mission Trails. Later Sundays cover wildflowers after a fire, at Lake Murray, and in the desert.",
    where: "Mission Trails Visitor Center, 1 Father Junipero Serra Trail, San Diego 92119",
    start: "2027-01-24T15:00:00",
    end: "2027-01-24T16:30:00",
    href: "https://mtrp.org/events/",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "allied-gardens-yoga-2027-01",
    title: "Free Yoga at Allied Gardens Recreation Center",
    summary:
      "Free yoga class for ages 18+, 2:00–3:00pm. Register at sdrecconnect.com, code 139208. The winter program guide also lists February 26.",
    where: "Allied Gardens Recreation Center, 5155 Greenbrier Ave, San Diego 92120",
    start: "2027-01-29T14:00:00",
    end: "2027-01-29T15:00:00",
    href: "https://www.sandiego.gov/sites/default/files/alliedgardens.pdf",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "benjamin-nature-adventures-2027-01",
    title: "Nature Adventures: Lions, Coyotes, and Bobcats",
    summary:
      "Linda Hawley talks with kids ages 4–9, with an adult, about San Diego's large mammals and gray fox. Community Room, 10:30am–noon. Registration is required or recommended through the library.",
    where: "Allied Gardens/Benjamin Library, Community Room, 5188 Zion Ave, San Diego 92120",
    start: "2027-01-30T10:30:00",
    end: "2027-01-30T12:00:00",
    href: "https://sandiego.events.mylibrary.digital/event?id=458183",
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
  {
    id: "benjamin-aarp-tax-aide-2027-02",
    title: "AARP Tax-Aide at Benjamin Library",
    summary:
      "Free walk-in tax preparation for most low- and middle-income taxpayers, especially people 50+. First session Wednesday, February 3, 9:30am–5:00pm. Wednesdays and Thursdays through April 8, except March 31. No appointments. Bring photo ID, last year's return, W-2s, 1099s, and Social Security cards.",
    where: "Allied Gardens/Benjamin Library, Community Room, 5188 Zion Ave, San Diego 92120",
    start: "2027-02-03T09:30:00",
    end: "2027-02-03T17:00:00",
    href: "https://sandiego.events.mylibrary.digital/event?id=410979",
    status: "upcoming",
    category: "community",
    ics: true,
  },
  {
    id: "san-carlos-besties-valentines-2027",
    title: "Besties Before Valentines",
    summary:
      "Free teen afternoon at San Carlos Recreation Center, ages 12–17, with crafts, games, and goodies while supplies last. Listed on the city winter events flyer.",
    where: "San Carlos Recreation Center, 6445 Lake Badin Ave, San Diego 92119",
    start: "2027-02-11T15:30:00",
    end: "2027-02-11T17:00:00",
    href: "https://www.sandiego.gov/sites/default/files/2026-12/26-27-winter-event-list-flyer-12-1-26.pdf",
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
