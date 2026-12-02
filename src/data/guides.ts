// Library guides. The Library page and the "Keep Reading" links at the foot of
// every guide and case study read from this list, so a new guide only needs
// one entry here (plus its page in src/pages/the-library/).
export const guides = [
  { slug: 'onboarding-guide', icon: 'route', name: 'Starting With a New Bookkeeper', desc: 'What to gather, what you will be asked, and how much of your time onboarding or a cleanup really takes.' },
  { slug: 'month-end-close', icon: 'calendar', name: 'Month-End Close, Explained', desc: 'What a real monthly close includes, why it should be done by a set date, and what you should receive.' },
  { slug: 'books-need-cleanup', icon: 'tools', name: 'Signs Your Books Need a Cleanup', desc: 'The common signs your books are behind or unreliable, what a cleanup involves, and a short self-check.' },
  { slug: 'choosing-a-bookkeeper', icon: 'message', name: 'Choosing a Bookkeeper', desc: 'The questions to ask any bookkeeper or firm before you hire them, and the warning signs to watch for.' },
  { slug: 'year-end-cleanup', icon: 'target', name: 'Year-End Cleanup', desc: 'Catching up a year of books, what one month can realistically cover, and how much of your time it takes.' },
] as const;

export type GuideSlug = (typeof guides)[number]['slug'];
export const guideHref = (slug: GuideSlug) => `/the-library/${slug}/`;

// Which guides to suggest next from each page, most relevant first.
export const related: Record<string, GuideSlug[]> = {
  'onboarding-guide': ['books-need-cleanup', 'month-end-close', 'choosing-a-bookkeeper'],
  'month-end-close': ['books-need-cleanup', 'onboarding-guide', 'year-end-cleanup'],
  'books-need-cleanup': ['year-end-cleanup', 'onboarding-guide', 'month-end-close'],
  'choosing-a-bookkeeper': ['onboarding-guide', 'month-end-close', 'books-need-cleanup'],
  'year-end-cleanup': ['books-need-cleanup', 'onboarding-guide', 'month-end-close'],
  // Case studies
  'keeping-pace-with-growth': ['month-end-close', 'books-need-cleanup', 'choosing-a-bookkeeper'],
  'books-from-scratch': ['onboarding-guide', 'month-end-close', 'year-end-cleanup'],
};
