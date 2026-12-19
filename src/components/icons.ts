// Inline SVG icons, copied from the static site.
export const ICONS = {
  logo:
    '<svg viewBox="0 0 171 226" fill="none" aria-hidden="true"><g fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M50.5 119C70.5 83 58 27.5 60 1c8.5 5.5 15.5 85.5 13 119 2.5 33-21 102-22 98.5-.8-2.8 3-57.5 5-84.5l-5.5-15Z"/><path d="M88.5 167C95.3 109 79.667 39.167 71 11.5c6.4 57.6 15.5 122.5 2 213C101.4 191.3 134.5 67 131.5 9c-3.5 11-24 107.5-43 158Z"/><path d="M36.5 130.5C53.7 117.3 130 48.333 166 15.5 143.5 70.5 13.5 176.5 1 162 31 129.6 41.167 60.167 42.5 29.5c5 35.5 3 72-6 101Z"/><path d="M136.5 10c45 62 34.833 124 24 149 2.4-70.8-7.333-100.833-12.5-107-5.5 76-51.5 169.5-58 169.5 26.5-57 50.5-154 46.5-211.5Z"/></g><path d="m96.5 42-3 1.286 3 1.714m15-3-4 1.286 4 1.714" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="101.5" cy="44" r="15" stroke="currentColor" stroke-width="4"/></svg>',
  youtube:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z"/></svg>',
  soundcloud:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0m10 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0"/><path d="M9 17V4h10v13M9 8h10"/></g></svg>',
  tumblr:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 21h4v-4h-4v-6h4V7h-4V3h-4v1a3 3 0 0 1-3 3H6v4h4v6a4 4 0 0 0 4 4"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>',
  bag:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18 6h-2a4 4 0 0 0-8 0H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm-6-2a2 2 0 0 1 2 2h-4a2 2 0 0 1 2-2Zm0 10a4 4 0 0 1-4-4h2a2 2 0 0 0 4 0h2a4 4 0 0 1-4 4Z"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/></svg>',
} as const

export type IconName = keyof typeof ICONS
