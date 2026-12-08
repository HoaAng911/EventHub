import React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

// Comprehensive icon set for EventHub app screens
const iconPaths = {
  menu: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M3 6h18M3 12h18M3 18h18" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  search: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="11" cy="11" r="7" stroke={c} strokeWidth="2" />
      <Path d="M16 16l5 5" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  bell: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M13.73 21a2 2 0 0 1-3.46 0" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  location: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="12" cy="9" r="2.5" stroke={c} strokeWidth="2" />
    </Svg>
  ),
  chevronDown: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M6 9l6 6 6-6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  filter: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 6h16M7 12h10M10 18h4" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  bookmark: (c, s, filled) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'}>
      <Path d="M5 3h14a1 1 0 0 1 1 1v17l-8-4-8 4V4a1 1 0 0 1 1-1z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  back: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5m6-6-6 6 6 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  arrowRight: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12h14m-6-6 6 6-6 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  calendar: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="18" rx="2" stroke={c} strokeWidth="2" />
      <Path d="M16 2v4M8 2v4M3 10h18" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  clock: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={c} strokeWidth="2" />
      <Path d="M12 7v5l3 3" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  profile: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" stroke={c} strokeWidth="2" />
      <Path d="M5 20a7 7 0 0 1 14 0" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  message: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  contact: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke={c} strokeWidth="2" />
      <Path d="M22 6l-10 7L2 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  settings: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="3" stroke={c} strokeWidth="2" />
      <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke={c} strokeWidth="2" />
    </Svg>
  ),
  help: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={c} strokeWidth="2" />
      <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="12" cy="17" r="0.5" fill={c} stroke={c} strokeWidth="1" />
    </Svg>
  ),
  signout: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M16 17l5-5-5-5M21 12H9" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  sports: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={c} strokeWidth="2" />
      <Path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke={c} strokeWidth="2" />
      <Path d="M2 12h20" stroke={c} strokeWidth="2" />
    </Svg>
  ),
  music: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M9 18V5l12-2v13" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="6" cy="18" r="3" stroke={c} strokeWidth="2" />
      <Circle cx="18" cy="16" r="3" stroke={c} strokeWidth="2" />
    </Svg>
  ),
  food: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M6 1v3M10 1v3M14 1v3" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  explore: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" stroke={c} strokeWidth="2" />
      <Path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  events: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="18" rx="2" stroke={c} strokeWidth="2" />
      <Path d="M16 2v4M8 2v4M3 10h18" stroke={c} strokeWidth="2" strokeLinecap="round" />
      <Path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  map: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M8 2v16M16 6v16" stroke={c} strokeWidth="2" />
    </Svg>
  ),
  users: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="9" cy="7" r="4" stroke={c} strokeWidth="2" />
      <Path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  crown: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M2 20h20L19 8l-5 5-2-7-2 7-5-5-3 12z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  plus: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 5v14M5 12h14" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
    </Svg>
  ),
  gift: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="8" width="18" height="4" rx="1" stroke={c} strokeWidth="2" />
      <Path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" stroke={c} strokeWidth="2" />
      <Path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8M16.5 8a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),

  // ===== Icons từ AuthIcon (gộp vào AppIcon để dùng chung) =====
  mail: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M3 5h18v14H3V5Zm0 1 9 7 9-7" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  lock: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M7 10V7a5 5 0 0 1 10 0v3m-12 0h14v10H5V10Z" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  person: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  eye: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M2 12C4.7 8.1 8 6 12 6C16 6 19.3 8.1 22 12C19.3 15.9 16 18 12 18C8 18 4.7 15.9 2 12ZM12 15C10.343 15 9 13.657 9 12C9 10.343 10.343 9 12 9C13.657 9 15 10.343 15 12C15 13.657 13.657 15 12 15Z" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  sort: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M4 6h16M7 12h10M10 18h4" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  addSquare: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="3" width="18" height="18" rx="4" stroke={c} strokeWidth="2" />
      <Path d="M12 8v8M8 12h8" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  // ===== Icons cho FilterScreen =====
  basketball: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={c} strokeWidth="2" />
      <Path d="M5 5l14 14M19 5L5 19" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  music: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M9 18V5l10-2v14" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="6" cy="18" r="3" stroke={c} strokeWidth="2" />
      <Circle cx="16" cy="17" r="3" stroke={c} strokeWidth="2" />
    </Svg>
  ),
  food: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M3 6l6 6m0 0l6-6m-6 6v12" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M9 12l-3 3m9-3l3 3" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  palette: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={c} strokeWidth="2" />
      <Circle cx="8" cy="8" r="1.5" fill={c} />
      <Circle cx="16" cy="8" r="1.5" fill={c} />
      <Circle cx="8" cy="16" r="1.5" fill={c} />
      <Circle cx="16" cy="16" r="1.5" fill={c} />
      <Path d="M12 12v4" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  compass: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={c} strokeWidth="2" />
      <Path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  chevronRight: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M9 6l6 6-6 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  'more-vertical': (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="5" r="1.5" fill={c} />
      <Circle cx="12" cy="12" r="1.5" fill={c} />
      <Circle cx="12" cy="19" r="1.5" fill={c} />
    </Svg>
  ),
  star: (c, s, filled) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'}>
      <Path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" />
    </Svg>
  ),
  checkCircle: (c, s, filled) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="10" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.5" />
      {filled && <Path d="M7.5 12.5l3 3 6-6.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
    </Svg>
  ),
  share: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="18" cy="5" r="3" stroke={c} strokeWidth="2" />
      <Circle cx="6" cy="12" r="3" stroke={c} strokeWidth="2" />
      <Circle cx="18" cy="19" r="3" stroke={c} strokeWidth="2" />
      <Path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" stroke={c} strokeWidth="2" />
    </Svg>
  ),
  link: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  userPlus: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="9" cy="8" r="4" stroke={c} strokeWidth="2" />
      <Path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  target: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="7" stroke={c} strokeWidth="2" />
      <Circle cx="12" cy="12" r="3" fill={c} />
      <Path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  art: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8z" stroke={c} strokeWidth="2" />
      <Circle cx="7.5" cy="11" r="1.3" fill={c} />
      <Circle cx="10" cy="7" r="1.3" fill={c} />
      <Circle cx="15" cy="7.5" r="1.3" fill={c} />
    </Svg>
  ),
  close: (c, s) => (
    <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
      <Path d="M6 6l12 12M18 6L6 18" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
};

export default function AppIcon({ type, color = '#37364A', size = 24, filled = false }) {
  const renderIcon = iconPaths[type];
  if (!renderIcon) return null;
  return renderIcon(color, size, filled);
}
