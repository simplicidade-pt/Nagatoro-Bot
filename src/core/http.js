const DEFAULT_TIMEOUT_MS = 10000;

async function fetchJson(url, options = {}) {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, headers = {}, ...rest } = options;
  const response = await fetch(url, {
    ...rest,
    headers: {
      "User-Agent": "BeaconBot/2.0 (Discord Utility Bot)",
      ...headers,
    },
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText} for ${url}`);
  }

  return response.json();
}

async function fetchRandomRedditImage(subreddits) {
  const subreddit = subreddits[Math.floor(Math.random() * subreddits.length)];
  const data = await fetchJson(
    `https://www.reddit.com/r/${encodeURIComponent(subreddit)}/hot.json?limit=50`
  );

  const posts = (data?.data?.children || [])
    .map((child) => child.data)
    .filter(
      (post) =>
        post &&
        !post.over_18 &&
        !post.stickied &&
        typeof post.url === "string" &&
        /\.(jpg|jpeg|png|gif|webp)$/i.test(post.url)
    );

  if (!posts.length) return null;
  const selected = posts[Math.floor(Math.random() * posts.length)];
  return {
    title: selected.title,
    url: selected.url,
    permalink: `https://reddit.com${selected.permalink}`,
    subreddit: selected.subreddit_name_prefixed,
  };
}

module.exports = { fetchJson, fetchRandomRedditImage };
