// Remembered preferences (theme, language). Storage can be blocked or full;
// the choice then simply lasts until the page is closed.
export const readPreference = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const savePreference = (key, value) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Nothing to do: the page keeps the choice in memory.
  }
};
