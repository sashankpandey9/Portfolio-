const LEETCODE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        realName
        ranking
        school
        countryName
      }
      submitStats: submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      badges {
        id
        displayName
        icon
        creationDate
      }
      languageProblemCount {
        languageName
        problemsSolved
      }
      userCalendar {
        streak
        totalActiveDays
      }
    }
  }
`;

export default async function handler(req, res) {
  const username =
    (req.query && typeof req.query.username === 'string' && req.query.username) ||
    'Sashank_Pandey009';

  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
        'User-Agent': 'Mozilla/5.0',
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username },
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'Upstream LeetCode request failed' });
    }

    const payload = await response.json();
    const user = payload?.data?.matchedUser;

    if (!user) {
      return res.status(404).json({ error: 'LeetCode user not found' });
    }

    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch LeetCode data',
    });
  }
}
