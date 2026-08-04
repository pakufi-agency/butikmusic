# BUTIK — Artist Application → Notion

This is your application form plus a Netlify Function that saves every submission
as a row in your Notion "Artist Applications" database.

## Folder contents
- `index.html` — the form (posts to the function)
- `netlify/functions/submit.js` — serverless function that writes to Notion
- `netlify.toml` — tells Netlify where the function lives
- `package.json` — sets Node 18+ (so `fetch` works in the function)

## One-time setup

### 1. Create a Notion integration + get the token
1. Go to https://www.notion.so/my-integrations → **New integration**.
2. Name it `BUTIK Form`, choose your workspace, submit.
3. Copy the **Internal Integration Secret** (starts with `ntn_` or `secret_`).

### 2. Give the integration access to the database
1. Open the **Artist Applications** database in Notion.
2. Top-right **•••** menu → **Connections** → **Connect to** → pick `BUTIK Form`.
   (Without this step the function gets a "could not find database" error.)

### 3. Deploy to Netlify

**Option A — GitHub (recommended):**
1. Put this folder in a new GitHub repo.
2. In Netlify: **Add new site → Import an existing project → GitHub**, pick the repo.
3. Build command: leave blank. Publish directory: `.`  Functions: auto-detected.
4. Deploy.

**Option B — Netlify CLI:**
```
npm install -g netlify-cli
netlify login
netlify deploy --prod
```
(Run from inside this folder.)

### 4. Add the token as an environment variable
In Netlify: **Site settings → Environment variables → Add a variable**
- Key: `NOTION_TOKEN`
- Value: the secret you copied in step 1

Redeploy (or trigger a deploy) so the variable takes effect.

## Test
Open your site, submit a test application, and check the Notion database for a new row.
If it fails, check **Netlify → Functions → submit → logs** for the exact error.
