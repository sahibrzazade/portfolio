export const THEME_STORAGE_KEY = 'theme';
export const MOTION_STORAGE_KEY = 'motion';

export type Theme = 'dark' | 'light';
export type Motion = 'full' | 'reduced';

export const DEFAULT_THEME: Theme = 'dark';

/**
 * Runs synchronously in <head> before first paint.
 *
 * - `data-theme`: <html> is server-rendered with the default theme; a stored
 *   choice overrides it.
 * - `data-motion`: not server-rendered (the server can't know the OS setting);
 *   a stored choice wins, otherwise `prefers-reduced-motion` decides. Without
 *   JS the attribute stays absent and CSS falls back to the media query.
 *
 * Each part has its own try/catch so blocked storage or a missing matchMedia
 * never prevents the other from running.
 */
export const preferencesScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t==="light"||t==="dark")d.setAttribute("data-theme",t)}catch(e){}var m;try{m=localStorage.getItem(${JSON.stringify(
  MOTION_STORAGE_KEY,
)})}catch(e){}if(m!=="full"&&m!=="reduced"){try{m=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"reduced":"full"}catch(e){m="full"}}d.setAttribute("data-motion",m)})()`;
