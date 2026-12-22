const pending = new Map();

export function fetchWithCache(url) {
  if (!pending.has(url)) {
    pending.set(url, fetch(url, { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to fetch ${url}`);
        return response.json();
      })
      .catch((error) => { pending.delete(url); throw error; }));
  }
  return pending.get(url);
}
