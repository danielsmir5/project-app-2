type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

const defaults = { size: 24, color: 'currentColor', strokeWidth: 1.75 };

const svg = (
  children: React.ReactNode,
  { size = 24, color = 'currentColor', strokeWidth = 1.75 }: IconProps
) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke={color} strokeWidth={strokeWidth}
    strokeLinecap="round" strokeLinejoin="round"
  >
    {children}
  </svg>
);

export const IconMoon       = (p: IconProps) => svg(<><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>, p);
export const IconSearch     = (p: IconProps) => svg(<><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>, p);
export const IconChart      = (p: IconProps) => svg(<><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>, p);
export const IconPlay       = (p: IconProps) => svg(<><polygon points="5 3 19 12 5 21 5 3"/></>, p);
export const IconPause      = (p: IconProps) => svg(<><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></>, p);
export const IconPlus       = (p: IconProps) => svg(<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>, p);
export const IconX          = (p: IconProps) => svg(<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>, p);
export const IconCheck      = (p: IconProps) => svg(<><polyline points="20 6 9 17 4 12"/></>, p);
export const IconChevronRight = (p: IconProps) => svg(<><polyline points="9 18 15 12 9 6"/></>, p);
export const IconChevronLeft  = (p: IconProps) => svg(<><polyline points="15 18 9 12 15 6"/></>, p);
export const IconChevronUp    = (p: IconProps) => svg(<><polyline points="18 15 12 9 6 15"/></>, p);
export const IconChevronDown  = (p: IconProps) => svg(<><polyline points="6 9 12 15 18 9"/></>, p);
export const IconBell       = (p: IconProps) => svg(<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>, p);
export const IconClock      = (p: IconProps) => svg(<><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></>, p);
export const IconFlame      = (p: IconProps) => svg(<><path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c2 0 4.5-1 4.5-5.5C15.5 7 13.5 4 12 3c.5 2.5-.5 4-2 5.5S8.5 11 8.5 14.5z"/><path d="M10 18c0 1.1.9 2 2 2s2-.9 2-2"/></>, p);
export const IconTrophy     = (p: IconProps) => svg(<><polyline points="8 21 12 17 16 21"/><line x1="12" y1="17" x2="12" y2="13"/><path d="M17 3H7l2 7a3 3 0 0 0 6 0z"/><path d="M20 3a4 4 0 0 1-3 4"/><path d="M4 3a4 4 0 0 0 3 4"/></>, p);
export const IconCalendar   = (p: IconProps) => svg(<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>, p);
export const IconTrash      = (p: IconProps) => svg(<><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></>, p);
export const IconSettings   = (p: IconProps) => svg(<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>, p);
export const IconSun        = (p: IconProps) => svg(<><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.22" y1="4.22" x2="7.05" y2="7.05"/><line x1="16.95" y1="16.95" x2="19.78" y2="19.78"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.22" y1="19.78" x2="7.05" y2="16.95"/><line x1="16.95" y1="7.05" x2="19.78" y2="4.22"/></>, p);
export const IconSkipForward = (p: IconProps) => svg(<><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></>, p);
export const IconRefresh    = (p: IconProps) => svg(<><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></>, p);
export const IconList       = (p: IconProps) => svg(<><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></>, p);
export const IconDroplet    = (p: IconProps) => svg(<><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></>, p);

/** Task-type icons (filled style, used inside icon badges) */
export const TASK_ICON_MAP: Record<string, (p: IconProps) => JSX.Element> = {
  bed:    (p) => svg(<><path d="M3 12v5h18v-5"/><path d="M3 7v5h18V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><line x1="8" y1="12" x2="8" y2="7"/></>, p),
  coffee: (p) => svg(<><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></>, p),
  shower: (p) => svg(<><path d="M4 4a2 2 0 0 1 2-2 3 3 0 0 1 3 3 3 3 0 0 0 3 3h7"/><path d="M9 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0M9 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/></>, p),
  food:   (p) => svg(<><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><line x1="7" y1="2" x2="7" y2="11"/><path d="M21 15a3 3 0 0 1-3 3m3-3V2s-3 0-3 4v5a3 3 0 0 0 3 4z"/></>, p),
  book:   (p) => svg(<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>, p),
  run:    (p) => svg(<><circle cx="13" cy="4" r="2"/><path d="M5 21l4.5-5.5 3 2.5 2-4L18 19"/><path d="M9 12l-2-5.5 5 1.5 2-3"/></>, p),
  yoga:   (p) => svg(<><circle cx="12" cy="4" r="2"/><path d="M16 8l-4 2-4-2"/><path d="M8 10l-3 5h14l-3-5"/><path d="M8 10l-1 6"/><path d="M16 10l1 6"/></>, p),
  fire:   (p) => svg(<><path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c2 0 4.5-1 4.5-5.5C15.5 7 13.5 4 12 3c.5 2.5-.5 4-2 5.5S8.5 11 8.5 14.5z"/></>, p),
  music:  (p) => svg(<><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>, p),
  walk:   (p) => svg(<><circle cx="12" cy="4" r="2"/><path d="M9 22l1-7-3-3 3-5"/><path d="M15 22l-1-7 3-3-3-5"/><path d="M9 9l6 0"/></>, p),
  pill:   (p) => svg(<><path d="M10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/></>, p),
  pen:    (p) => svg(<><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></>, p),
  laptop: (p) => svg(<><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></>, p),
  heart:  (p) => svg(<><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></>, p),
  target: (p) => svg(<><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>, p),
};

/** Maps old emoji chars to clean task icon keys */
export const EMOJI_TO_KEY: Record<string, keyof typeof TASK_ICON_MAP> = {
  '🛏️': 'bed', '☕': 'coffee', '🚿': 'shower', '🥗': 'food', '🍎': 'food',
  '📚': 'book', '📖': 'book', '🏃': 'run', '🧘': 'yoga', '🔥': 'fire',
  '💪': 'fire', '🎵': 'music', '🚶': 'walk', '💊': 'pill', '✏️': 'pen',
  '📝': 'pen', '💻': 'laptop', '❤️': 'heart', '🎯': 'target', '🏋️': 'fire',
  '🧴': 'shower', '🌅': 'sun', '🌙': 'bed', '🎧': 'music', '⏰': 'clock',
  '🦷': 'pill', '🪴': 'heart', '🍳': 'food', '🧃': 'coffee', '🥤': 'coffee',
  '🌊': 'run',
};

/** Reverse map: icon key → representative emoji char (used when saving new tasks) */
export const EMOJI_FOR_KEY: Record<string, string> = {
  bed: '🛏️', coffee: '☕', shower: '🚿', food: '🍎', book: '📚',
  run: '🏃', yoga: '🧘', fire: '🔥', music: '🎵', walk: '🚶',
  pill: '💊', pen: '✏️', laptop: '💻', heart: '❤️', target: '🎯',
};

/** Renders a task icon: tries SVG map first, falls back to emoji */
export function TaskIcon({ icon, size = 22, color = 'currentColor' }: { icon: string; size?: number; color?: string }) {
  const key = EMOJI_TO_KEY[icon];
  if (key && TASK_ICON_MAP[key]) {
    const IconComp = TASK_ICON_MAP[key];
    return <IconComp size={size} color={color} strokeWidth={1.6} />;
  }
  return <span style={{ fontSize: size * 0.9, lineHeight: 1 }}>{icon}</span>;
}
