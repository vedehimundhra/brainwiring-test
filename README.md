# Brainwiring Test

A thirty-question test that indicates how masculine or feminine someone's
thinking patterns are. Anyone with the link can take it; every response lands
in a Google Sheet only you can open.

Questions adapted from *Why Men Don't Listen & Women Can't Read Maps* by Allan
& Barbara Pease (pp. 59–67). The rating scale is credited there to the
geneticist Anne Moir.

```
  Anyone with the link
          │
          ▼
  index.html  (GitHub Pages — public)
          │   posts the answers
          ▼
  Apps Script web app  (free, runs under your Google account)
          │
          ▼
  Google Sheet  ◄── private to you
```

## What's in here

| File | What it is |
|---|---|
| `index.html` | The whole test — intake, questions, scoring, result screen |
| `questions.js` | The 30 questions and their options |
| `apps-script.gs` | The code you paste into Google Apps Script |

---

## Setup — about ten minutes, once

You need a Google account. Everything below is free.

### Step 1 — Make the spreadsheet

1. Go to **[sheets.new](https://sheets.new)**. A blank spreadsheet opens.
2. Name it something you'll recognise, like `Brainwiring Test responses`.

Leave it open. You don't need to add any columns — the script creates them.

### Step 2 — Add the script

1. In that spreadsheet, click **Extensions** in the top menu, then
   **Apps Script**. A new tab opens with a code editor.
2. You'll see a small amount of starter code, usually
   `function myFunction() { }`. **Select all of it and delete it**, so the
   editor is completely empty.
3. Open `apps-script.gs` from this folder, copy everything in it, and paste it
   into the empty editor.
4. Click the **save icon** (💾) near the top.

### Step 3 — Publish the script so the test can reach it

1. Click the blue **Deploy** button, top right → **New deployment**.
2. Next to "Select type", click the **gear icon** ⚙️ → choose **Web app**.
3. Fill in the form:
   - **Description** — `Brainwiring test collector` (anything you like)
   - **Execute as** — **Me**
   - **Who has access** — **Anyone**
4. Click **Deploy**.

> **"Who has access: Anyone" sounds alarming — it isn't.** It means anyone may
> *send* a response into your sheet. It does **not** let anyone read the sheet.
> The sheet stays as private as any other file in your Drive.

### Step 4 — Approve the permissions

Google will ask you to authorise the script the first time.

1. Click **Authorize access** and choose your Google account.
2. You'll likely see **"Google hasn't verified this app"**. This is normal for
   a script you wrote yourself. Click **Advanced** at the bottom left, then
   **Go to [your project name] (unsafe)**.
3. Click **Allow**.

### Step 5 — Copy the web app URL

After deploying you'll see a **Web app URL** ending in `/exec`. It looks like:

```
https://script.google.com/macros/s/AKfycbx...../exec
```

Click **Copy**.

**Quick check:** paste that URL into a new browser tab. You should see
`{"ok":true,"message":"Brainwiring test endpoint is live."}`. If you do, the
backend is working.

### Step 6 — Tell the test where to send responses

1. Open `index.html` in a text editor.
2. Near the top of the `<script>` section, find this line:

   ```js
   const ENDPOINT = "";
   ```

3. Paste your URL between the quotes:

   ```js
   const ENDPOINT = "https://script.google.com/macros/s/AKfycbx...../exec";
   ```

4. Save the file.

### Step 7 — Put it online

1. Open **GitHub Desktop**. It should show the changed files.
2. Type a short summary in the box at the bottom left, e.g. `Add endpoint`.
3. Click **Commit to main**, then **Push origin**.
4. On github.com, open this repository → **Settings** → **Pages**.
5. Under "Build and deployment", set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`. Click **Save**.
6. Wait a minute or two, then refresh. GitHub shows your live link, which will
   look like `https://vedehimundhra.github.io/brainwiring-test/`.

That link is what you share. Done.

---

## Reading the responses

Open your spreadsheet. A **Responses** tab appears as soon as the first person
finishes. One row per person:

| Column | Holds |
|---|---|
| Received | When it arrived |
| Name | What they typed |
| Gender | `male`, `female` or `other` |
| Scored on | Which scoring table was used |
| Score | Their total |
| Alt score | The other table's total, for anyone who picked "prefer not to say" |
| Band | Masculine-wired, In the overlap, Feminine-wired, etc. |
| A / B / C / Skipped | How many of each they chose |
| Started / Finished | Timestamps, so you can see how long they took |
| Q1 – Q30 | Their individual answers |

Nobody who takes the test can see anyone else's row, or their own once they
close the page.

---

## How the scoring works

From the book's table on p. 66:

| Answer | Male | Female |
|---|---:|---:|
| A | 10 | 15 |
| B | 5 | 5 |
| C | −5 | −5 |
| Didn't reflect me / blank | 5 | 5 |

Totals run from −150 (every answer C) to 300 for men or 450 for women.

| Score | Reading |
|---|---|
| Below 0 | Strongly masculine-wired |
| 0 – 149 | Masculine-wired |
| 150 – 180 | The overlap — no strong bias either way |
| 181 – 300 | Feminine-wired |
| Above 300 | Strongly feminine-wired |

In the book's own sample most men scored 0–180 and most women 150–300.

---

## Notes on what was changed from the book

**Two questions were rewritten** because the originals duplicated another
question almost exactly. Both rewrites keep the same underlying trait and the
same A → C direction, so the scoring is unaffected:

- **Q10** was "you're watching TV and the phone rings", which repeated Q2's
  radio-and-phone scenario. It now asks about holding a conversation in a noisy
  café — the same question about handling two sound sources at once.
- **Q18** was "a friend has a personal problem", which repeated Q7's
  sympathise / refer / solve structure. It now asks how precisely you name
  colours, a trait the test otherwise never touches.

**Two claims from the book were left out.** The original text infers a reader's
sexual orientation from their score — low for a woman, high for a man. That
has no scientific basis and is not reproduced here.

**A caveat appears on the result screen.** The premise that brains sort into
male and female types is disputed by most current neuroscience, which finds
more variation within each group than between them. The test is presented as a
conversation starter, not a measurement.

---

## Troubleshooting

**"Your result is shown above, but it could not be recorded."**
The page reached the end but the save failed. Check, in order:

1. Is `ENDPOINT` in `index.html` filled in, and does it end in `/exec`?
2. Does pasting that URL into a browser return `{"ok":true,...}`?
3. Was the deployment set to **Execute as: Me** and **Who has access: Anyone**?

**Nothing appears in the sheet.**
Make sure you added the script through **Extensions → Apps Script from inside
the spreadsheet**, not as a standalone Apps Script project. A standalone
project has no spreadsheet attached to write to.

**You changed the script and nothing happened.**
Apps Script serves the last *deployed* version, not the last saved one. After
editing, go to **Deploy → Manage deployments**, click the pencil ✏️, set
**Version** to **New version**, and click **Deploy**. The URL stays the same.
