import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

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

function leetcodeDevProxy(): Plugin {
  return {
    name: 'leetcode-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/leetcode', async (req, res) => {
        try {
          const url = new URL(req.url || '', 'http://localhost');
          const username = url.searchParams.get('username') || 'Sashank_Pandey009';
          const upstream = await fetch('https://leetcode.com/graphql', {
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

          if (!upstream.ok) {
            res.statusCode = 502;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Upstream error' }));
            return;
          }

          const payload = await upstream.json();
          const user = payload?.data?.matchedUser;
          if (!user) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'User not found' }));
            return;
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(user));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Proxy failure',
            }),
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), leetcodeDevProxy()],
});
