# Brainwiring Test

A thirty-question test that indicates how masculine or feminine someone's
thinking patterns are. Anyone with the link can take it; every response lands
in a Google Sheet only you can open.

Questions adapted from *Why Men Don't Listen & Women Can't Read Maps* by Allan
& Barbara Pease (pp. 59–67). The rating scale is credited there to the
geneticist Anne Moir.

There are two ways to run it. They share the same 30 questions and produce
identical scores, so you can use either or both.

| | **A — the web test** | **B — the Google Form** |
|---|---|---|
| Taker sees their score | **Yes**, with the reading | No |
| Looks like | A designed page you control | A standard Google Form |
| Setup | ~10 min, a few steps | Paste one script, press Run |
| Responses land in | A Google Sheet | A Google Sheet |
| Scoring | In the page, then saved | By a trigger, as each reply arrives |

Option B exists because Google Forms **cannot do this scoring itself** — its
quiz feature gives fixed points per answer, but answer A is worth 10 for men
and 15 for women, and answer C is worth minus five, which Forms refuses. So
the form collects raw answers and a script does the arithmetic.

```
  A:  anyone ──► index.html (GitHub Pages) ──► Apps Script ──► Sheet
                      │
                      └── shows them their result

  B:  anyone ──► Google Form ──────────────────► Sheet
                                                   │
                                                   └── trigger scores each row
```

## What's in here

| File | What it is |
|---|---|
| `index.html` | The web test — intake, questions, scoring, result screen |
| `questions.js` | The 30 questions. **The single source of truth.** |
| `apps-script.gs` | Backend for option A |
| `create-form.gs` | Builds the whole Google Form for option B |

---

# Option A — the web test

About ten minutes, once.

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

GitHub Pages is already switched on for this repository, so you only need to
push your change.

1. Open **GitHub Desktop**. It will show `index.html` as changed.
2. Type a short summary in the box at the bottom left, e.g. `Add endpoint`.
3. Click **Commit to main**, then **Push origin**.
4. Wait a minute for GitHub to rebuild.

The live test is at **https://vedehimundhra.github.io/brainwiring-test/** —
that link is what you share. Done.

---

# Option B — the Google Form

One script, run once. It builds the form, creates the response spreadsheet,
and sets up the scoring — you do not have to add 30 questions by hand.

### Step 1 — Make a script project

1. Go to **[script.new](https://script.new)**. An empty Apps Script editor opens.
2. Delete whatever starter code is in it, so the editor is empty.
3. Open `create-form.gs` from this folder, copy all of it, and paste it in.
4. Click the **save icon** (💾). Give the project a name if it asks.

### Step 2 — Run it

1. In the toolbar, make sure the function dropdown says **buildForm**
   (not `onFormSubmit` — that one runs by itself).
2. Click **Run**.
3. Google will ask for permissions the first time. Click **Review permissions**,
   pick your account, then **Advanced** → **Go to [project name] (unsafe)** →
   **Allow**. This is normal for a script you wrote yourself.

### Step 3 — Take the links

When it finishes, open **Execution log** at the bottom of the editor. It
prints three links:

- **Share this link** — the live form. This is what you send people.
- **Responses** — the spreadsheet, private to you.
- **Edit the form** — to change the wording or add a question.

That's it. Every reply arrives in the spreadsheet already scored.

> **Only run `buildForm` once.** Running it again builds a second, separate
> form and a second spreadsheet. If you do it by accident, just delete the
> extras from your Drive.

---

## Reading the responses

Open your spreadsheet. One row per person, whichever option they used.
Option A writes to a **Responses** tab; option B writes to the tab the form
creates, with the scored columns added to the right of the answers.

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

**The form has no scores in it.**
The trigger only exists if `buildForm` created it. Check **Triggers** (the
clock icon in the Apps Script sidebar) — there should be one for
`onFormSubmit`. Rows submitted before the trigger existed stay unscored.

**You changed the script and nothing happened.**
Apps Script serves the last *deployed* version, not the last saved one. After
editing, go to **Deploy → Manage deployments**, click the pencil ✏️, set
**Version** to **New version**, and click **Deploy**. The URL stays the same.
