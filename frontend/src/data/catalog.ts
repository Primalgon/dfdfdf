/**
 * The library, from brief.content.catalog.
 *
 * Two rules govern this file. It holds no prices — every plan carries the whole
 * catalogue, and any figure on the page comes from useProducts(). And it holds
 * no artwork URLs: brief.content.media is empty, so each title carries a `hue`
 * instead and the poster is composed from the direction's own tokens. That is
 * why nothing here needs a photograph, and why no likeness is implied
 * (brief.design.avoid rules out invented poster art with real faces).
 */

export interface Episode {
  number: number;
  title: string;
  runtimeMinutes: number;
  summary: string;
}

export interface Season {
  number: number;
  label: string;
  episodes: Episode[];
}

export interface Title {
  slug: string;
  name: string;
  kind: 'series' | 'film';
  collection: string;
  genres: string[];
  year: number;
  maturity: string;
  logline: string;
  synopsis: string;
  /** Poster base hue, 0–360. The only visual instruction a title carries. */
  hue: number;
  /** Films only. */
  runtimeMinutes?: number;
  /** Series only. */
  seasons?: Season[];
}

export interface Collection {
  id: string;
  label: string;
}

export const collections: Collection[] = [
  { id: 'originals', label: 'Reelroom Originals' },
  { id: 'drama', label: 'Drama' },
  { id: 'documentary', label: 'Documentary' },
  { id: 'comedy', label: 'Comedy' },
  { id: 'thriller', label: 'Thriller' },
];

export const titles: Title[] = [
  {
    slug: 'the-long-quiet',
    name: 'The Long Quiet',
    kind: 'series',
    collection: 'originals',
    genres: ['Drama', 'Mystery'],
    year: 2026,
    maturity: '16+',
    hue: 208,
    logline: "A lighthouse keeper's radio picks up a broadcast from a station that closed thirty years ago.",
    synopsis:
      "Eight weeks into a solitary posting on a stretch of coast nobody visits, Mara starts receiving a nightly transmission with her own name in it. The series follows her attempt to trace the signal without leaving the island, and the slow discovery that the station's last operator made exactly the same attempt.",
    seasons: [
      {
        number: 1,
        label: 'Season 1',
        episodes: [
          { number: 1, title: 'Signal', runtimeMinutes: 52, summary: 'Mara logs an unscheduled transmission and files it as interference.' },
          { number: 2, title: 'Two Miles Out', runtimeMinutes: 48, summary: 'The broadcast repeats, and this time it answers her.' },
          { number: 3, title: "The Keeper's Log", runtimeMinutes: 51, summary: 'A logbook from 1996 records the same frequency, in the same hand.' },
          { number: 4, title: 'Low Tide', runtimeMinutes: 55, summary: 'The supply boat is late, and the island stops being a choice.' },
          { number: 5, title: 'Nightwatch', runtimeMinutes: 49, summary: 'Mara stops sleeping in order to hear the whole loop.' },
          { number: 6, title: 'The Long Quiet', runtimeMinutes: 63, summary: 'The transmission stops, and Mara has to decide what that means.' },
        ],
      },
    ],
  },
  {
    slug: 'salt-and-iron',
    name: 'Salt and Iron',
    kind: 'series',
    collection: 'originals',
    genres: ['Drama', 'Historical'],
    year: 2025,
    maturity: '16+',
    hue: 24,
    logline: 'Two rival shipbuilding families are forced to share one dry dock through a single hard winter.',
    synopsis:
      'A coastal yard has enough work for one firm and two families who have not spoken in a generation. When the winter contract goes to neither of them alone, they are given a choice between a shared berth and no berth at all. Told over one season of short days and long shifts.',
    seasons: [
      {
        number: 1,
        label: 'Season 1',
        episodes: [
          { number: 1, title: 'The Tender', runtimeMinutes: 57, summary: 'The contract lands and neither yard can fulfil it alone.' },
          { number: 2, title: 'Shared Berth', runtimeMinutes: 54, summary: 'Two crews, one dock, and a rota nobody agrees with.' },
          { number: 3, title: 'Frost', runtimeMinutes: 50, summary: 'A cold snap stops the work and starts the argument.' },
          { number: 4, title: 'Keel', runtimeMinutes: 52, summary: 'The first joint pour goes badly enough to matter.' },
          { number: 5, title: 'Launch Day', runtimeMinutes: 66, summary: 'The hull goes in the water, and the families find out what they built.' },
        ],
      },
      {
        number: 2,
        label: 'Season 2',
        episodes: [
          { number: 1, title: 'Second Contract', runtimeMinutes: 55, summary: 'Success brings a bigger order and an older grudge.' },
          { number: 2, title: 'The Apprentice', runtimeMinutes: 51, summary: 'A new hire belongs to both families and neither.' },
          { number: 3, title: 'Draught', runtimeMinutes: 53, summary: 'A miscalculation surfaces halfway through the build.' },
          { number: 4, title: 'Slipway', runtimeMinutes: 61, summary: 'The yard decides whether it stays one yard.' },
        ],
      },
    ],
  },
  {
    slug: 'harborline',
    name: 'Harborline',
    kind: 'series',
    collection: 'thriller',
    genres: ['Thriller', 'Crime'],
    year: 2026,
    maturity: '18+',
    hue: 268,
    logline: 'A customs inspector notices that one container has cleared the same port four times without ever leaving it.',
    synopsis:
      "The paperwork is perfect, which is the problem. Following the container means following the people who sign for it, and the inspector's own department has signed more than once.",
    seasons: [
      {
        number: 1,
        label: 'Season 1',
        episodes: [
          { number: 1, title: 'Manifest', runtimeMinutes: 58, summary: 'A routine audit turns up the same serial number four times.' },
          { number: 2, title: 'Bonded', runtimeMinutes: 54, summary: 'The container has a legal reason to stay. Several of them.' },
          { number: 3, title: 'Chain of Custody', runtimeMinutes: 56, summary: 'Every signature leads somewhere internal.' },
          { number: 4, title: 'Quay 9', runtimeMinutes: 52, summary: 'Someone moves the container while the inspection is being scheduled.' },
          { number: 5, title: 'Clearance', runtimeMinutes: 59, summary: 'The audit becomes an investigation, and the investigator becomes the subject.' },
          { number: 6, title: 'Harborline', runtimeMinutes: 64, summary: 'The container is opened on camera.' },
        ],
      },
    ],
  },
  {
    slug: 'cartography-of-rivers',
    name: 'Cartography of Rivers',
    kind: 'series',
    collection: 'documentary',
    genres: ['Documentary', 'Nature'],
    year: 2025,
    maturity: 'All ages',
    hue: 172,
    logline: 'Six rivers, followed from source to sea, by the people who live along them.',
    synopsis:
      'Each episode walks one river end to end and hands the camera to the people who work it: a lock keeper, a ferry pilot, a fisheries officer, a bridge engineer. No presenter, no score over the water.',
    seasons: [
      {
        number: 1,
        label: 'Season 1',
        episodes: [
          { number: 1, title: 'Source', runtimeMinutes: 44, summary: 'A spring on a hillside and the first mile of current.' },
          { number: 2, title: 'The Lock Keeper', runtimeMinutes: 46, summary: 'Forty years of raising and lowering the same water.' },
          { number: 3, title: 'Floodplain', runtimeMinutes: 42, summary: 'What a river does with the land it is lent.' },
          { number: 4, title: 'The Crossing', runtimeMinutes: 45, summary: 'A ferry that has run since before the road.' },
          { number: 5, title: 'Tidal Reach', runtimeMinutes: 43, summary: 'Where the sea begins to answer back.' },
          { number: 6, title: 'Mouth', runtimeMinutes: 48, summary: 'The last mile, and what arrives at it.' },
        ],
      },
    ],
  },
  {
    slug: 'quiet-hours',
    name: 'Quiet Hours',
    kind: 'series',
    collection: 'drama',
    genres: ['Drama'],
    year: 2024,
    maturity: '16+',
    hue: 320,
    logline: 'A night-shift nurse and a night-shift baker keep meeting at the only place open between shifts.',
    synopsis:
      "Two people whose working lives sit outside everyone else's, in a city that only overlaps with them for twenty minutes a day. Six half-hours, each set entirely between three and four in the morning.",
    seasons: [
      {
        number: 1,
        label: 'Season 1',
        episodes: [
          { number: 1, title: 'Three Fifteen', runtimeMinutes: 32, summary: 'A shared table because there is only one.' },
          { number: 2, title: 'Proof', runtimeMinutes: 30, summary: 'The dough needs the same hours the ward does.' },
          { number: 3, title: 'Handover', runtimeMinutes: 33, summary: 'A shift runs long and the hour is missed.' },
          { number: 4, title: 'Day Off', runtimeMinutes: 31, summary: 'Neither of them knows what to do with daylight.' },
          { number: 5, title: 'Rota', runtimeMinutes: 29, summary: 'The schedule changes without asking either of them.' },
          { number: 6, title: 'Quiet Hours', runtimeMinutes: 36, summary: 'One of them moves to days.' },
        ],
      },
    ],
  },
  {
    slug: 'night-shift-kitchen',
    name: 'Night Shift Kitchen',
    kind: 'series',
    collection: 'comedy',
    genres: ['Comedy'],
    year: 2026,
    maturity: '12+',
    hue: 46,
    logline: 'The overnight crew of a motorway service station believe they are running a restaurant.',
    synopsis:
      'Between midnight and six there are four staff, one deep fryer and a clientele of lorry drivers and stranded wedding guests. The crew treat every order as a tasting menu. Nobody has told them not to.',
    seasons: [
      {
        number: 1,
        label: 'Season 1',
        episodes: [
          { number: 1, title: 'Covers', runtimeMinutes: 27, summary: 'A coach party arrives at 2am and the crew call it service.' },
          { number: 2, title: 'The Critic', runtimeMinutes: 26, summary: 'A regular writes a review nobody asked for.' },
          { number: 3, title: 'Stock Take', runtimeMinutes: 28, summary: 'Head office counts the freezer.' },
          { number: 4, title: 'Wedding Party', runtimeMinutes: 29, summary: 'Forty guests, one microwave, no plan.' },
          { number: 5, title: 'Six A.M.', runtimeMinutes: 31, summary: 'The day shift arrives to something unrecognisable.' },
        ],
      },
    ],
  },
  {
    slug: 'field-recordings',
    name: 'Field Recordings',
    kind: 'series',
    collection: 'documentary',
    genres: ['Documentary', 'Music'],
    year: 2026,
    maturity: 'All ages',
    hue: 96,
    logline: 'Musicians record one piece in the place that produced it, with no studio and no second take.',
    synopsis:
      'A quarry, a stairwell, a ferry terminal, an empty reservoir. Each episode is one musician, one location chosen for how it sounds, and one performance recorded live.',
    seasons: [
      {
        number: 1,
        label: 'Season 1',
        episodes: [
          { number: 1, title: 'Quarry', runtimeMinutes: 38, summary: 'A brass ensemble in a working slate quarry.' },
          { number: 2, title: 'Stairwell', runtimeMinutes: 35, summary: 'Fourteen floors of reverb and one voice.' },
          { number: 3, title: 'Terminal', runtimeMinutes: 37, summary: 'A string trio between sailings.' },
          { number: 4, title: 'Reservoir', runtimeMinutes: 41, summary: 'A drained reservoir, and a piano lowered into it.' },
        ],
      },
    ],
  },
  {
    slug: 'closing-time-comedy-hour',
    name: 'Closing Time Comedy Hour',
    kind: 'series',
    collection: 'comedy',
    genres: ['Comedy', 'Stand-up'],
    year: 2026,
    maturity: '16+',
    hue: 8,
    logline: 'Stand-up recorded in venues after the audience has gone home, for the staff who stayed.',
    synopsis:
      'Each episode is one comedian, one empty room, and a crowd made up of bar staff, sound engineers and cleaners. The material is the same. The reaction is not.',
    seasons: [
      {
        number: 1,
        label: 'Season 1',
        episodes: [
          { number: 1, title: 'Last Orders', runtimeMinutes: 34, summary: 'A comedy club at 1am, chairs already stacked.' },
          { number: 2, title: 'Load Out', runtimeMinutes: 33, summary: 'A theatre crew heckles from the lighting rig.' },
          { number: 3, title: 'Lock Up', runtimeMinutes: 36, summary: 'The last set before the keys turn.' },
        ],
      },
    ],
  },
  {
    slug: 'the-understudy',
    name: 'The Understudy',
    kind: 'film',
    collection: 'originals',
    genres: ['Drama'],
    year: 2026,
    maturity: '12+',
    hue: 340,
    runtimeMinutes: 118,
    logline: 'A second-cast actor gets one night in the lead and decides to play it as written rather than as rehearsed.',
    synopsis:
      'Eleven years into covering the same role, Ines finally goes on. She has ninety minutes of stage time and a director in the stalls who has never watched her work. What she does with the third act is not what anyone was expecting.',
  },
  {
    slug: 'eight-minutes-of-light',
    name: 'Eight Minutes of Light',
    kind: 'film',
    collection: 'documentary',
    genres: ['Documentary', 'Science'],
    year: 2025,
    maturity: 'All ages',
    hue: 40,
    runtimeMinutes: 96,
    logline: 'A year inside a solar observatory, told through the people who work the night side of the sun.',
    synopsis:
      'The observatory runs continuously and so do the people in it. The film stays with a rotating crew of four through a full cycle, from a quiet spring to the storm season that everything else in the building is built for.',
  },
  {
    slug: 'the-cartwright-inheritance',
    name: 'The Cartwright Inheritance',
    kind: 'film',
    collection: 'thriller',
    genres: ['Thriller'],
    year: 2024,
    maturity: '16+',
    hue: 250,
    runtimeMinutes: 107,
    logline: 'Three siblings have one weekend in the family house to agree on what to do with it.',
    synopsis:
      'The will requires unanimity and the house requires a decision. Over two days the siblings discover that the estate is not the only thing that was left undivided.',
  },
  {
    slug: 'second-language',
    name: 'Second Language',
    kind: 'film',
    collection: 'drama',
    genres: ['Drama'],
    year: 2025,
    maturity: '12+',
    hue: 150,
    runtimeMinutes: 101,
    logline: 'A court interpreter starts hearing the case she is translating rather than the words.',
    synopsis:
      "Her job is to disappear into other people's sentences. Over one long hearing she finds she cannot, and what she does about it costs her the only work she has ever been good at.",
  },
];

export const getTitle = (slug: string): Title | undefined =>
  titles.find((t) => t.slug === slug);

export const titlesInCollection = (id: string): Title[] =>
  id === 'all' ? titles : titles.filter((t) => t.collection === id);

export const collectionLabel = (id: string): string =>
  collections.find((c) => c.id === id)?.label ?? id;

/** "6 episodes" or "1h 58m" — whichever the title actually has. */
export function titleLength(t: Title): string {
  if (t.kind === 'film' && t.runtimeMinutes) {
    const h = Math.floor(t.runtimeMinutes / 60);
    const m = t.runtimeMinutes % 60;
    return h ? `${h}h ${m}m` : `${m}m`;
  }
  const seasons = t.seasons ?? [];
  const episodes = seasons.reduce((n, s) => n + s.episodes.length, 0);
  if (seasons.length > 1) return `${seasons.length} seasons · ${episodes} episodes`;
  return `${episodes} episode${episodes === 1 ? '' : 's'}`;
}
