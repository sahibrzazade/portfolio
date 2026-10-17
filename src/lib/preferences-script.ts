export const THEME_STORAGE_KEY = 'theme';

export type Theme = 'dark' | 'light';

export const DEFAULT_THEME: Theme = 'dark';

/**
 * Runs synchronously in <head> before first paint. <html> is server-rendered
 * with the default theme, so if storage is unavailable nothing changes.
 */
export const preferencesScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
