// ============================================================
// Vercel Serverless Function: /api/github
// Returns cached live GitHub profile metrics, recent repositories,
// and latest push timestamp for NotMrRifat (configurable via env).
// ============================================================

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=3600');

  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const username = (process.env.GITHUB_USERNAME || 'NotMrRifat').trim();
  const token = (process.env.GITHUB_TOKEN || '').trim();

  const headers = {
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'OmarFaruk-Portfolio-LiveStatus/1.0'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const [profileRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&direction=desc&per_page=8&type=owner`, { headers }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=10`, { headers })
    ]);

    if (!profileRes.ok) {
      return res.status(profileRes.status).json({
        ok: false,
        error: 'Unable to fetch GitHub profile right now.'
      });
    }

    const profile = await profileRes.json();
    const rawRepos = reposRes.ok ? await reposRes.json() : [];
    const rawEvents = eventsRes.ok ? await eventsRes.json() : [];

    const repos = Array.isArray(rawRepos)
      ? rawRepos
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            name: r.name,
            description: r.description || '',
            language: r.language || 'Code',
            stars: Number(r.stargazers_count || 0),
            forks: Number(r.forks_count || 0),
            pushedAt: r.pushed_at,
            url: r.html_url
          }))
      : [];

    const latestPush = Array.isArray(rawEvents)
      ? rawEvents.find((ev) => ev.type === 'PushEvent')
      : null;

    const totalStars = Array.isArray(rawRepos)
      ? rawRepos.reduce((sum, r) => sum + Number(r.stargazers_count || 0), 0)
      : 0;

    return res.status(200).json({
      ok: true,
      username,
      profileUrl: profile.html_url || `https://github.com/${username}`,
      stats: {
        publicRepos: Number(profile.public_repos || 0),
        followers: Number(profile.followers || 0),
        totalStars,
        lastPushAt: (latestPush && latestPush.created_at) || (repos[0] && repos[0].pushedAt) || profile.updated_at || null,
        lastPushRepo: (latestPush && latestPush.repo && latestPush.repo.name) || null
      },
      repos,
      fetchedAt: new Date().toISOString()
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: 'GitHub live status endpoint encountered an error.'
    });
  }
}
