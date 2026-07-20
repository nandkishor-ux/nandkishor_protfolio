const memoryCache = {};

export function fetchWithCache(url) {
  if (memoryCache[url]) {
    return Promise.resolve(memoryCache[url]);
  }

  const cached = sessionStorage.getItem(url);
  if (cached) {
    try {
      const data = JSON.parse(cached);
      memoryCache[url] = data;
      return Promise.resolve(data);
    } catch {}
  }

  return fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(`Failed to fetch ${url}`);
      return r.json();
    })
    .then((data) => {
      memoryCache[url] = data;
      try {
        sessionStorage.setItem(url, JSON.stringify(data));
      } catch {}
      return data;
    });
}
