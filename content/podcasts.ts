export type Highlight = {
  id: string;
  quote: string;
  timestampSec: number;
  podcastId: string;
  episodeId: string;
};

export type Episode = {
  id: string;
  title: string;
  highlights: Highlight[];
};

export type Podcast = {
  id: string;
  title: string;
  host: string;
  description: string;
  episodes: Episode[];
};

export const PODCASTS: Podcast[] = [
  {
    id: 'deepwork',
    title: 'The Deep Work Signal',
    host: 'Marcus Henley',
    description: 'Fictional interviews on focus, craft, and avoiding shallow busywork.',
    episodes: [
      {
        id: 'dw-01',
        title: 'Episode 01: Protecting Attention',
        highlights: [
          {
            id: 'h-dw-01-1',
            quote: 'The quality of your output is bounded by the quality of the hour you give it.',
            timestampSec: 312,
            podcastId: 'deepwork',
            episodeId: 'dw-01',
          },
          {
            id: 'h-dw-01-2',
            quote: 'If you cannot name what you are working on in one sentence, you are not yet working on it.',
            timestampSec: 847,
            podcastId: 'deepwork',
            episodeId: 'dw-01',
          },
        ],
      },
      {
        id: 'dw-02',
        title: 'Episode 02: The Cost of Context Switching',
        highlights: [
          {
            id: 'h-dw-02-1',
            quote: 'Every interruption is a tax paid in the currency of your best thinking.',
            timestampSec: 1105,
            podcastId: 'deepwork',
            episodeId: 'dw-02',
          },
          {
            id: 'h-dw-02-2',
            quote: 'Plan the first ninety minutes before you open anything that can ask you a question.',
            timestampSec: 1892,
            podcastId: 'deepwork',
            episodeId: 'dw-02',
          },
        ],
      },
    ],
  },
  {
    id: 'craftsroom',
    title: 'The Craftsroom',
    host: 'Iris Quan',
    description: 'Fictional conversations with makers about practice, taste, and iteration.',
    episodes: [
      {
        id: 'cr-01',
        title: 'Episode 01: Practice Over Talent',
        highlights: [
          {
            id: 'h-cr-01-1',
            quote: 'Talent decides where you start. Practice decides where you stop.',
            timestampSec: 455,
            podcastId: 'craftsroom',
            episodeId: 'cr-01',
          },
          {
            id: 'h-cr-01-2',
            quote: 'Show the ugly draft. The finished one cannot teach you what the ugly one did.',
            timestampSec: 1203,
            podcastId: 'craftsroom',
            episodeId: 'cr-01',
          },
        ],
      },
      {
        id: 'cr-02',
        title: 'Episode 02: The Taste Gap',
        highlights: [
          {
            id: 'h-cr-02-1',
            quote: 'Your taste will always outrun your ability. Keep working. The gap is the path.',
            timestampSec: 702,
            podcastId: 'craftsroom',
            episodeId: 'cr-02',
          },
        ],
      },
    ],
  },
  {
    id: 'firstprinciples',
    title: 'First Principles Daily',
    host: 'Leon Arroyo',
    description: 'Fictional short-form episodes on learning faster by going to the root.',
    episodes: [
      {
        id: 'fp-01',
        title: 'Episode 01: Ask Why Three Times',
        highlights: [
          {
            id: 'h-fp-01-1',
            quote: 'The first answer is usually a summary of the last person you listened to.',
            timestampSec: 188,
            podcastId: 'firstprinciples',
            episodeId: 'fp-01',
          },
          {
            id: 'h-fp-01-2',
            quote: 'If your reason for doing it survives three honest why-questions, do it.',
            timestampSec: 512,
            podcastId: 'firstprinciples',
            episodeId: 'fp-01',
          },
        ],
      },
      {
        id: 'fp-02',
        title: 'Episode 02: Read The Source',
        highlights: [
          {
            id: 'h-fp-02-1',
            quote: 'Read the source, not the summary of the summary.',
            timestampSec: 244,
            podcastId: 'firstprinciples',
            episodeId: 'fp-02',
          },
        ],
      },
    ],
  },
];

export function getPodcast(id: string): Podcast | undefined {
  return PODCASTS.find((p) => p.id === id);
}

export function getHighlight(id: string): Highlight | undefined {
  for (const p of PODCASTS) {
    for (const e of p.episodes) {
      const h = e.highlights.find((x) => x.id === id);
      if (h) return h;
    }
  }
  return undefined;
}

export function getEpisode(podcastId: string, episodeId: string): Episode | undefined {
  const p = getPodcast(podcastId);
  return p?.episodes.find((e) => e.id === episodeId);
}

export function countHighlights(p: Podcast): number {
  return p.episodes.reduce((n, e) => n + e.highlights.length, 0);
}

export function formatTs(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
