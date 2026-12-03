# 💍 Piper's page

One-page site: a "who's the showtest, cuwetest gowl in the wold?" gate (accepts Piper / piper / Pipew / pipew, any capitalization), then "what would you like for your engagement?" with **take a trip!** (opens a "trip location suggestions" box) and **get me some jewels!**.

Every answer (including wrong gate guesses and each trip suggestion) is sent to a Google Sheet.

## 1. Set up the Google Sheet (about 5 minutes, once)

1. Make a new Google Sheet (sheets.new). Name it whatever you like.
2. In the sheet: **Extensions → Apps Script**.
3. Delete the code that's there, paste in everything from `apps-script.gs`, and click 💾 Save.
4. Click **Deploy → New deployment**.
   - Click the ⚙️ next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, then **Authorize access** and allow it (Google shows an "unverified app" warning because you wrote the script; choose Advanced → Go to … (unsafe), which is fine since it's your own script).
5. Copy the **Web app URL** (ends in `/exec`).
6. Open `index.html`, find `const ENDPOINT = "";` near the top of the `<script>`, and paste the URL between the quotes.

Answers land in a tab called **Answers** in that sheet.

## 2. Put it online as its own new site

This is a separate repo, so your `isaacnarrett.github.io` site is untouched.

1. On github.com click **+ → New repository**. Name it e.g. `piper`, set it to **Public**, and click **Create repository**. (Free GitHub Pages needs a public repo.)
2. On the new repo's page click **uploading an existing file**, drag in `index.html` (plus `README.md` and `apps-script.gs` if you want them there), and click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then click **Save**.
4. After a minute or two the site is live at **https://isaacnarrett.github.io/piper/** (or whatever you named the repo).

The page has a `noindex` tag, so search engines won't list it, but anyone with the link can open it.

To update it later, open `index.html` in the repo, click ✏️, edit, and commit (or upload a new copy).

## Testing

Open `index.html` in a browser, answer the questions, then check the sheet. If you change `apps-script.gs` later, use **Deploy → Manage deployments → ✏️ → Version: New version** so the same URL picks up the change.
