export const newsItem = {
  sourceUrl:
    'https://www.bbc.com/weather/articles/c152v24kg5wo?at_medium=RSS&at_campaign=rss',
  headline: 'Warm weekend forecast before Arctic air brings cold spell next week',
  summary:
    'Colder conditions will dominate next week after a brief hit of warmer weather for some this weekend as Matt Taylor explains.',
  updatedLabel: 'Weekend outlook • narrative update',
};

export const tracker = {
  statusLabel: 'Transitioning',
  statusDetail:
    'A brief warm spell is expected to peak around the weekend, before colder Arctic air takes hold next week.',
  impactIndex: 'High',
  shiftIntensityLabel: 'Weekend-to-week change',
  shiftIntensityPct: '78%',
};

export const temperatureBand = {
  weekendHigh: '9–13°C',
  weekendHighNote: 'Warmer windows, especially where cloud breaks.',
  nextWeekLow: '-1–4°C',
  nextWeekLowNote: 'Colder nights likely as Arctic air pushes in.',
  range: '10–17°C',
  rangeNote: 'Typical swing from milder highs to frosty lows.',
};

export const forecastPhases = [
  {
    title: 'Weekend: brief milder pocket',
    window: 'Sat–Sun',
    description:
      'Warmer conditions are expected for some areas, though the weekend can still feel changeable with cooler spells returning in the evenings.',
    metrics: [
      { label: 'Day highs', value: '9–13°C' },
      { label: 'Evening lows', value: '3–7°C' },
      { label: 'Feels-like', value: 'Cool but manageable' },
    ],
  },
  {
    title: 'Sunday night → Monday: changeover',
    window: 'Late Sun–Mon',
    description:
      'A shift toward colder air begins. Expect a noticeable drop in temperatures, with more persistent chill compared to the weekend.',
    metrics: [
      { label: 'Cooling speed', value: 'Fast' },
      { label: 'Overnight lows', value: '1–4°C' },
      { label: 'Outlook', value: 'Increasingly wintry' },
    ],
  },
  {
    title: 'Next week: Arctic air dominates',
    window: 'Tue–Fri',
    description:
      'Colder conditions dominate. Nights can turn frosty in places, and daytime highs may struggle to climb above a low range.',
    metrics: [
      { label: 'Day highs', value: '0–6°C' },
      { label: 'Night lows', value: '-1–4°C' },
      { label: 'Risk vibe', value: 'Frosty & sharp' },
    ],
  },
  {
    title: 'Recovery horizon (placeholder)',
    window: 'Beyond',
    description:
      'After the coldest spell, conditions may begin to moderate gradually, but the transition is less immediate than the weekend-to-week shift.',
    metrics: [
      { label: 'Trend', value: 'Gradual moderation' },
      { label: 'Confidence', value: 'Medium' },
      { label: 'Planning', value: 'Layer-forward' },
    ],
  },
];

export const keyTakeaways = [
  'Weekend conditions trend milder for some areas, but the warmth is not uniform.',
  'Next week is expected to feel colder overall, with more consistent chill in both day and night temperatures.',
  'Plan for a weekend-to-week shift: light layers may suffice now, while warmer insulation is more likely to be needed next week.',
  'Even when daytime highs improve, evenings can still feel chilly—especially where cold air undercuts remaining milder pockets.',
];

// 7-day banded view (illustrative labels aligned to an archetype tracker)
export const weekTimeline = [
  [
    { label: 'Sat', note: 'Milder windows' },
    { label: 'Sun', note: 'Changeable' },
    { label: 'Mon', note: 'Cooling begins' },
    { label: 'Tue', note: 'Arctic influence' },
    { label: 'Wed', note: 'Colder dominates' },
    { label: 'Thu', note: 'Frosty feel' },
    { label: 'Fri', note: 'Still chill' },
  ],
];

export const regionalHighlights = [
  {
    area: 'South & Central',
    label: 'Most likely to see a weekend lift',
    trend: 'Milder → colder',
    bandRange: '8–12°C to -1–4°C',
    bandPct: '74%',
    metrics: [
      { label: 'Weekend highs', value: '10–13°C' },
      { label: 'Weekend nights', value: '4–7°C' },
      { label: 'Next week highs', value: '1–5°C' },
    ],
  },
  {
    area: 'North',
    label: 'Earlier chill, sharper transition',
    trend: 'Cooling first',
    bandRange: '7–11°C to -1–3°C',
    bandPct: '66%',
    metrics: [
      { label: 'Weekend highs', value: '8–11°C' },
      { label: 'Weekend nights', value: '2–5°C' },
      { label: 'Next week lows', value: '-1–3°C' },
    ],
  },
  {
    area: 'Coastal / Isles',
    label: 'Temperatures moderated but still cold next week',
    trend: 'Less swing',
    bandRange: '9–12°C to 1–5°C',
    bandPct: '58%',
    metrics: [
      { label: 'Weekend highs', value: '9–12°C' },
      { label: 'Weekend nights', value: '4–7°C' },
      { label: 'Next week highs', value: '2–6°C' },
    ],
  },
];
// trying
// nudge
