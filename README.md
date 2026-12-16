# How to Scrape MojeDelo: Slovenia Job Postings with Employer, Town, Region, Contract Type, Closing Date and Full Text (MojeDelo API)

> **Run it now, no code: [mojedelo-jobs-scraper on the Apify Store](https://apify.com/bibian/mojedelo-jobs-scraper)** &nbsp;|&nbsp; $0.002 per job posting ($2.00 per 1,000) &nbsp;|&nbsp; no login, no browser, no proxy to set up

MojeDelo scraper: prosta delovna mesta and jobs in Slovenia (oglasi za delo) from mojedelo.com with employer, town, region, contract type, closing date and the full text, by keyword, town, region, category or search URL, as JSON, CSV or Excel, with no login. [MojeDelo](https://www.mojedelo.com/) is Slovenia's main job board: according to the Actor's documentation it listed about 3,400 postings from about 750 employers on 11 December 2026. The site shows its postings as a searchable list, not as a file you can download. This guide shows how to export them as a clean dataset instead of writing a scraper: one row per posting with the employer and its MojeDelo page, the town and the statistical region, the contract types and the work time the employer ticked, remote or hybrid work when it is ticked, the job categories, the experience and education asked, the publication and closing dates and the full text. It filters by keyword, town, region, job category, contract type, work time, work mode and publication date, or reads any search address copied from the site. It uses a free-to-try Apify Actor, from the console or from code, with nothing to configure.

Searches this page answers: MojeDelo scraper, MojeDelo API, mojedelo.com scraper, Slovenia job postings dataset, Slovenian jobs data, prosta delovna mesta, oglasi za delo, how to scrape MojeDelo, jobs in Ljubljana data, student work Slovenia, internships Slovenia, jobs by region in Slovenia, monitor new Slovenian jobs daily.

## What you get from the MojeDelo scraper

- **Filter like on the site, or paste a search.** Type keywords (in Slovenian or English) and a town (`Ljubljana`, `Maribor`, `Celje`, `Koper`, `Črnomelj`), pick regions (the 12 statistical regions), job categories (the 31 of the site), contract types, work times and a work mode and a publication window, or paste the address of any search on mojedelo.com (`https://www.mojedelo.com/iskanje-zaposlitve?keyword=serviser`, or the student page `https://www.mojedelo.com/prosta-studentska-delovna-mesta`). Several keywords and towns in one run are merged without duplicates. With nothing typed in, the run reads the whole-site search.
- **What the employer ticked, as fields.** `employmentType` is `full_time`, `part_time`, `temporary`, `contract`, `internship` or `unknown`, and `contractTypes`, `workTime` and `workModes` keep the exact wording of the site (in Slovenian). `remote` is `remote`, `hybrid`, `onsite` or `unknown`: most postings tick no work mode, and `unknown` then means the employer said nothing.
- **Closing date and the full text, on by default.** With **Include full descriptions** the Actor opens each posting and adds `description` as plain text, the closing date (`validThrough`), the contract type, the work time, the experience and the education. It costs one more request per posting (about one second each); off, the run reads 100 postings per request and those details stay empty.
- **Student work and internships.** The contract types of the site include student work (`student_work`), contract work, occasional work of a pensioner and internships, and the student page of the site can be pasted as a search address.
- **A daily watch that charges only for what is new.** Tick `onlyNew`, set `publishedWithin` and schedule the Actor: each run delivers, and bills, only the postings no earlier run of that search delivered.
- **No contact data.** Phone numbers, e-mail addresses and the names of contact persons are removed from the texts, the recruiter's e-mail the site keeps for applications is dropped before anything is saved, and a sole trader named after its owner is left out. Only job postings are collected: never CVs or candidates.

Export the dataset as JSON, CSV or Excel, or read it through the Apify API. A real sample (five postings from a live run on 16 December 2026, 06:36 UTC, the long texts shortened to 300 characters, no personal data) is in [`sample-output.json`](sample-output.json). It comes from the pre-filled input of the Actor (the search page of the whole site).

## Output fields

The unified job fields (the same names as the other job scrapers in this series, following schema.org `JobPosting`) come first; the MojeDelo fields come after them. Fields marked * come from the posting page, which the Actor opens only with **Include full descriptions** (on by default).

| Field | What it is |
|---|---|
| `id`, `sourceId`, `source` | Stable identifier (`mojedelo.com:<id of the posting>`), the id on the site, and `mojedelo.com`; the same from one run to the next |
| `url`, `title` | The public page of the posting and its title as the employer published it |
| `companyName`, `companyUrl`, `confidentialCompany` | The employer and its MojeDelo page; `null` with `true` when the site hides the employer or when it is a sole trader (`s.p.`) named after its owner |
| `locationLabel`, `city`, `region`, `country` | The place of the work as the employer wrote it (a street and town, several towns, "Na terenu"), the town, the statistical region of that town, and `SI` (or the code of the country for the few postings abroad) |
| `regions`, `isNationwide` | Every region the posting covers; empty and `true` when it covers all 12 |
| `remote` | `remote`, `hybrid`, `onsite` or `unknown` (most postings tick no work mode) |
| `employmentType`* | `full_time`, `part_time`, `temporary`, `contract`, `internship` or `unknown`: a permanent contract is full time (part time when the work time says so); fixed-term, student work and occasional work alone are `temporary` |
| `contractTypes`*, `workTime`*, `workModes` | The contract types, the work time and the work modes the employer ticked, as the site writes them |
| `datePosted`, `validThrough`* | The publication date and the closing date as `YYYY-MM-DD` (the day in Slovenia) |
| `experienceLevel`*, `educationLevels`*, `languagesRequired` | The experience asked (`1+ do 3 leta`), the education levels and the language asked |
| `industry`, `categories`, `occupation` | The first job category, all of them, and the occupation the employer picked, as the site writes them |
| `summary`, `description`* | The short text under the title, and the full text as plain text |
| `salaryNote`, `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod` | The pay label (`po dogovoru`: by agreement) and, when a posting states an hourly rate, the numbers in `EUR`; empty almost everywhere |
| `applicationType`, `applyUrl`, `dateRenewed`, `searchUrl`, `scrapedAt` | How to apply (`site`, `external` or `email`), the employer's own application page when there is one, the last renewal, the pasted address the posting came from, and the extraction time |
| `postalCode`, `skills` | Part of the common schema; MojeDelo does not publish them, so they stay empty |

Five real rows from the pre-filled test run (the whole-site search; the texts are Slovenian, as the employers wrote them):

| Title | Employer | Place | Work mode | Contract | Published | Closes |
|---|---|---|---|---|---|---|
| Kolektor Etra v Ljubljani zaposluje! | KOLEKTOR ETRA d.o.o. | Ljubljana | unknown | full time | 2026-12-10 | 2027-01-10 |
| Operater na stroju (m/ž), Tržič | Salax d.o.o. | Tržič | unknown | temporary | 2026-11-20 | 2026-12-20 |
| Merilni tehnik (m/ž) – meritve trdote in medfazna kontrola v proizvodnji | TKG IN PROIZVODNJA VIJAKOV d.o.o. | Ljubljana | unknown | temporary | 2026-12-16 | 2027-01-14 |
| Referent za izdajo in prevzem vozil (m/ž) | SIXT rent-a-car, ANTICUS D.O.O. | Letališče Jožeta Pučnika (Brnik) ter v Ljubljani | onsite | full time | 2026-11-30 | 2026-12-29 |
| Ključavničar – monter strojev in proizvodnih linij (m/ž) | Enoop d.o.o. | Vipava | unknown | full time | 2026-12-16 | 2027-01-09 |

None of the five states a salary (that is the rule on this site, see the notes below), four leave the work mode empty (`unknown`), and the publication dates run from 20 November to 16 December: the order of the site's own search is not by date.

## Use cases

- **Watch who is hiring in Slovenia.** The employer and its MojeDelo page, the town, the region, the job category and the dates of every posting. Employers the site hides, and sole traders named after their owner, are flagged `confidentialCompany`.
- **Feed a job alert or an aggregator.** A stable `id`, the publication date (`datePosted`), the closing date (`validThrough`) and the posting page (`url`) on every row, and `onlyNew` so each scheduled run only pays for fresh postings.
- **Follow student work and internships.** `employmentType` is normalized, `contractTypes` keeps the site's exact wording, and the contract type filter keeps only the contracts you want.
- **Map the labour market by region or sector.** `region`, `regions`, `city`, `industry` and `categories` on every posting, in Slovenian as the site writes them.
- **Copy a search from the site.** Search on mojedelo.com, copy the address bar into **Search URLs** and get what the page lists, page after page.

## Input

| Field | What it does |
|---|---|
| `searchUrls` | Search pages of mojedelo.com (`https://www.mojedelo.com/iskanje-zaposlitve?keyword=skladiščnik&regionIds=<id>,<id>&employmentTypeIds=<id>`) or the student page (`/prosta-studentska-delovna-mesta`). The page number is ignored: the Actor reads every page itself. A filter the Actor does not apply is named in the log; a posting page, an employer page, another site or an address with no search is refused with a clear message. |
| `keywords` | A job title or field in Slovenian or English: `skladiščnik`, `prodajalec`, `serviser`, `developer`. Several keywords: separate them with a comma, the postings that match any of them are kept. |
| `location` | A town: `Ljubljana`, `Maribor`, `Celje`, `Koper`, `Črnomelj` (with or without accents). Several towns: separate them with a comma. A name the site does not know fails with the closest towns. Empty means the whole country. |
| `regions` | The 12 statistical regions: `Osrednjeslovenska`, `Gorenjska`, `Savinjska`, `Podravska`, `Jugovzhodna`, `Pomurska`, `Primorsko-notranjska`, `Goriška`, `Obalno-kraška`, `Posavska`, `Zasavska`, `Koroška`. |
| `categories` | The 31 job categories of the site, as codes: `it`, `production`, `trade`, `transport_logistics`, `hospitality_tourism`, `health_care_social`, `construction_architecture`, `accounting_auditing`... A posting can belong to several. |
| `employmentTypes` | `permanent`, `fixed_term`, `student_work`, `contract_work`, `pensioner_work` or `internship`. A posting can tick several. |
| `workTimes` | `full_time`, `part_time`, `occasional`, `temporary` or `project`. |
| `workMode` | `any`, `remote` (from home), `hybrid`, `remote_or_hybrid` or `onsite`. Only about one posting in five ticks a work mode: the others are left out as soon as you pick one. |
| `publishedWithin` | `any`, `1` (today and yesterday), `2`, `3`, `7`, `14` or `30` days. Applies to pasted addresses too. The site publishes by day. |
| `maxItems` | The run stops once this many postings are saved (default 50, at most 20,000). |
| `onlyNew` | For scheduled runs: skip postings an earlier run of this same search already delivered. The memory is a key-value store in your own Apify account. |
| `includeDescriptions` | On by default: open each posting to add its text, the closing date, the contract type, the work time, the experience and the education. One request per posting. Off: 100 postings per request, and `validThrough`, `employmentType` and `experienceLevel` stay empty. |

The fields make a search of their own when you fill them in next to a pasted address; they do not narrow it (except work mode and `publishedWithin`, which always apply). The filters by region, category, contract type, work time and work mode use the site's own numbers, found on 11 December 2026; an address copied from the site always carries the current ones.

Ready-to-copy inputs. The three searches below were run on the Apify cloud on 16 December 2026 (06:35 to 06:37 UTC) with `maxItems` lowered to 10 and nothing else changed (`onlyNew` included). Each test took one run at the 1 GB the API examples use, so each one paid one start event.

A daily watch of IT postings in the Ljubljana area, charged only for what is new: the last 7 days (set it on a daily schedule; the first run delivers the week, the next ones only what appeared since; 200 is a safety cap). The test returned 10 postings, the quota: the run took 15 seconds and $0.0225 at the free-plan price. All 10 carried the IT category (`Računalništvo, Programiranje, IT`), 5 of them as the first one; all were published on 14 or 15 December; 8 were `full_time` and 2 `temporary`; 8 had Osrednjeslovenska as their region and 2 had none, because the employer wrote a place with two towns (`Ljubljana ali Maribor`, `Kranj / Ljubljana`; both postings list Osrednjeslovenska among their `regions`); the work mode was `unknown` on 8, `onsite` on 1 and `hybrid` on 1; none stated a salary (one carried the label `po dogovoru`, by agreement); all 10 came with their text (about 870 to 5,300 characters), and they take applications on the site (6), on the employer's own page (3) or by e-mail (1; the address itself is never returned). The run reported "10 new, 0 skipped" because no earlier run of this search existed.

```json
{
  "categories": ["it"],
  "regions": ["Osrednjeslovenska"],
  "publishedWithin": "7",
  "onlyNew": true,
  "maxItems": 200
}
```

Sales assistant jobs in Ljubljana, with the full text of each posting (`prodajalec` is Slovenian for sales assistant). This is the input of `examples/run.js` and `examples/run.py` (with `maxItems` at 10). The test returned 10 postings in 16 seconds for $0.0225, all in the Osrednjeslovenska region and published between 3 and 15 December, 8 of them in the trade category and 2 in sales and purchasing; 7 `temporary` (the site's fixed-term contracts) and 3 `full_time`; the work mode was `unknown` on 9 and `onsite` on 1; none stated a salary; all 10 came with their text (about 560 to 2,300 characters). The Python example, started about 45 seconds later, returned the same five first rows.

```json
{
  "keywords": "prodajalec",
  "location": "Ljubljana",
  "maxItems": 100
}
```

A wider export: the search page of the whole site, pasted (this is the pre-filled input of the Actor with a larger cap, and the run behind [`sample-output.json`](sample-output.json)). The test returned 10 postings in 14 seconds for $0.0225, from 8 different employers (one employer posted the same title twice), published between 2 November and 16 December; 8 `full_time` and 2 `temporary`; the work mode was `unknown` on 9 and `onsite` on 1; two covered the whole country (`isNationwide: true`) and four had no single region; none stated a salary; all 10 came with their text (about 450 to 2,300 characters). With the text, the Actor's documentation counts 50 postings in about a minute (one more request per posting, about one second each), so the whole site (about 3,400 postings) takes about an hour; without it, 100 postings come per request and the whole site about a minute.

```json
{
  "searchUrls": [
    "https://www.mojedelo.com/iskanje-zaposlitve"
  ],
  "maxItems": 1000
}
```

## Three ways to use it

### 1. Apify console, no code

1. Open [the Actor page](https://apify.com/bibian/mojedelo-jobs-scraper) and click **Try for free** (a free Apify account is enough). The form is already filled with the search page of the whole site and 50 postings, with the full text.
2. Add keywords, a town, regions, categories, a contract type, a work time or a work mode, or paste a MojeDelo search address, then click **Start**.
3. When the run finishes, open the **Output** tab, then **Export** as CSV, Excel or JSON.
4. For a daily watch, open **Schedules**, create a daily schedule for the Actor, and tick **Only new results** with **Published within** set in the input.

### 2. Apify API with JavaScript

Nothing to install: Node 18 or later has `fetch`.

```bash
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
node examples/run.js
```

```js
// Minimal example: run the mojedelo-jobs-scraper Actor on the Apify API and print five job postings.
// Usage: APIFY_TOKEN=... node run.js   (Node 18 or later, no dependency: it uses the built-in fetch)
const token = process.env.APIFY_TOKEN;
if (!token) {
    console.error('Set the APIFY_TOKEN environment variable first.');
    process.exit(1);
}

const API = 'https://api.apify.com/v2';
const ACTOR = 'bibian~mojedelo-jobs-scraper'; // the API writes owner~name
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

// Sales assistant jobs ("prodajalec" in Slovenian) in Ljubljana, with the full text of each posting. Ten postings keep this test short and cheap: raise maxItems for a real export.
const input = {
    keywords: 'prodajalec',
    location: 'Ljubljana',
    maxItems: 10,
};

async function api(path, options = {}) {
    const response = await fetch(`${API}${path}`, { headers, ...options });
    if (!response.ok) {
        throw new Error(`Apify API answered ${response.status} for ${path}: ${(await response.text()).slice(0, 200)}`);
    }
    return response.json();
}

async function main() {
    // 1024 MB is plenty: the Actor opens no browser (its runs used under 210 MB). Each GB of run memory is one start event.
    let { data: run } = await api(`/acts/${ACTOR}/runs?memory=1024`, { method: 'POST', body: JSON.stringify(input) });
    console.log(`Run ${run.id} started`);

    // The API holds each of these requests for up to 60 seconds while the run is going.
    const finished = ['SUCCEEDED', 'FAILED', 'ABORTED', 'TIMED-OUT'];
    while (!finished.includes(run.status)) {
        ({ data: run } = await api(`/actor-runs/${run.id}?waitForFinish=60`));
    }
    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Run ${run.id} ended with status ${run.status}`);
    }

    const jobs = await api(`/datasets/${run.defaultDatasetId}/items?clean=true&limit=5`);
    console.log(`${jobs.length} job postings`);
    for (const job of jobs) {
        // MojeDelo does not ask employers for a salary, so there is no pay column: the closing date (validThrough) is the one to watch.
        const posted = job.datePosted ?? 'date not stated';
        const closes = job.validThrough ?? 'closing date not stated';
        console.log(`${job.title} | ${job.companyName ?? 'employer hidden'} | ${job.locationLabel ?? 'place not stated'} | ${job.employmentType} | posted ${posted} | closes ${closes}`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
```

The same file is [`examples/run.js`](examples/run.js). If you prefer a client library, the official `apify-client` package does the start and the wait in one call.

### 3. Apify API with Python

```bash
pip install requests
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
python examples/run.py
```

```python
"""Minimal example: run the mojedelo-jobs-scraper Actor on the Apify API and print five job postings.

Usage: APIFY_TOKEN=... python run.py   (pip install requests)
"""
import os
import sys

import requests

token = os.environ.get("APIFY_TOKEN")
if not token:
    sys.exit("Set the APIFY_TOKEN environment variable first.")

API = "https://api.apify.com/v2"
ACTOR = "bibian~mojedelo-jobs-scraper"  # the API writes owner~name
HEADERS = {"Authorization": f"Bearer {token}"}

# Titles carry Slovenian letters (č, š, ž) that the Windows console code page may not print: write UTF-8.
sys.stdout.reconfigure(encoding="utf-8")

# Sales assistant jobs ("prodajalec" in Slovenian) in Ljubljana, with the full text of each posting. Ten postings keep this test short and cheap: raise maxItems for a real export.
run_input = {
    "keywords": "prodajalec",
    "location": "Ljubljana",
    "maxItems": 10,
}


def api(path, **kwargs):
    response = requests.request(headers=HEADERS, url=f"{API}{path}", timeout=90, **kwargs)
    response.raise_for_status()
    return response.json()


# 1024 MB is plenty: the Actor opens no browser (its runs used under 210 MB). Each GB of run memory is one start event.
run = api(f"/acts/{ACTOR}/runs?memory=1024", method="POST", json=run_input)["data"]
print(f"Run {run['id']} started")

# The API holds each of these requests for up to 60 seconds while the run is going.
while run["status"] not in ("SUCCEEDED", "FAILED", "ABORTED", "TIMED-OUT"):
    run = api(f"/actor-runs/{run['id']}?waitForFinish=60", method="GET")["data"]
if run["status"] != "SUCCEEDED":
    sys.exit(f"Run {run['id']} ended with status {run['status']}")

jobs = api(f"/datasets/{run['defaultDatasetId']}/items?clean=true&limit=5", method="GET")
print(f"{len(jobs)} job postings")
for job in jobs:
    # MojeDelo does not ask employers for a salary, so there is no pay column: the closing date (validThrough) is the one to watch.
    posted = job.get("datePosted") or "date not stated"
    closes = job.get("validThrough") or "closing date not stated"
    print(f"{job['title']} | {job.get('companyName') or 'employer hidden'} | {job.get('locationLabel') or 'place not stated'} | {job.get('employmentType')} | posted {posted} | closes {closes}")
```

The same file is [`examples/run.py`](examples/run.py). Never put your token in the code: read it from the `APIFY_TOKEN` environment variable as above. On Windows, the file switches the console output to UTF-8, because titles carry Slovenian letters (č, š, ž) that the default code page may not print.

## Pricing

Pay per result: **$0.002 per job posting** ($2.00 per 1,000 postings), plus a start fee of $0.0025 per GB of run memory, with no monthly subscription. These are the free-plan prices; the higher paid Apify plans get lower ones (the price list the API returned goes down to $0.0016 per posting, $1.60 per 1,000, and $0.002 per GB; the Store page shows the one for your plan). Platform usage is part of that price. A run that saves 100 postings costs about $0.20 plus the start fee. The Actor's default memory is 4 GB, which counts four start events ($0.01) when you start it from the console without changing it; the API examples above ask for 1 GB, one start event, and the test runs used less than 210 MB, because the Actor opens no browser. Apify's free plan includes monthly credits, enough to try it. Prices are those the Apify API returned when this guide was written (16 December 2026); the [Store page](https://apify.com/bibian/mojedelo-jobs-scraper) is the reference.

## Limits and honest notes

- **No salary, almost never.** MojeDelo does not ask employers for a figure: the posting carries a pay label (about 4 % say `po dogovoru`, by agreement, according to the Actor's documentation) and only student postings may carry an hourly rate. None of the 30 test rows had a figure, and one had the label. The salary fields stay empty: the Actor never guesses a number from the text. If you need salaries, this is not the source.
- **The closing date, the contract type and the experience come from the posting page.** They are filled only with **Include full descriptions** on (the default), which costs one request per posting: the three tests above took 14 to 16 seconds for 10 postings. With it off, the run is far faster and `validThrough`, `employmentType` and `experienceLevel` stay empty.
- **The work mode is mostly `unknown`.** Employers tick it on a small share of the postings (about one in five, according to the Actor's documentation): 26 of the 30 test rows were `unknown`, 3 `onsite` and 1 `hybrid`. `unknown` means the employer said nothing; the Actor does not guess it from the text.
- **`temporary` covers more than it says.** A permanent contract is `full_time`; fixed-term, student work and occasional work alone are `temporary`: 11 of the 30 test rows, 7 of the 10 sales assistant postings. `contractTypes` keeps the site's exact wording.
- **`city` can be the employer's own label.** It is the town when the posting names exactly one. In 4 of the 30 test rows it held a two-place label instead (`Ljubljana ali Maribor`, `Kranj / Ljubljana`, `Ljubljana / možnost hibridnega dela`, `Letališče Jožeta Pučnika (Brnik) ter v Ljubljani`), and 4 more rows had no `city` (several towns, the whole country or a street address). Group by `region` or `regions` with care, and read `locationLabel` for what the employer wrote.
- **The site's own order is not by date.** The whole-site search returned postings published between 2 November and 16 December in no date order. Use **Published within** when you want the newest.
- **Slovenian.** Titles, employers, places, categories and contract types are given as the site writes them (a few texts are in English or German); nothing is translated.
- **A moving list.** While a long run reads, employers publish postings and the list moves: a posting can show up twice (it is saved once) and one published after the run passed its page is missed until the next run.
- **Speed.** The list is read 100 postings per request, the posting pages one per second. The Actor's documentation counts 50 postings with their text in about a minute and the whole site in about an hour.
- **No browser, no proxy of yours.** The Actor reads the same public data the site's own pages load, with plain requests, and climbs to the Apify proxies by itself if the site ever refuses it; a block is reported, not passed for "no results".
- **Sole traders are left out.** A sole trader named after its owner (`s.p.`) is returned with `companyName: null` and `confidentialCompany: true`, and its name is removed from the title and the text. A company named after its owner (`d.o.o.`) stays named.
- **Contacts.** Phone numbers, e-mail addresses and contact names that an employer writes in a text are removed on a best-effort basis: a name in a sentence with no contact word around it cannot be told from any other proper noun. The five rows of the sample were checked by hand and by pattern, and hold none.
- **Credit.** MojeDelo is a site of its own operator. The `url` field is the link to the posting on the site.
- This is an unofficial tool, not affiliated with MojeDelo. Check the site's terms and the laws that apply to your use of the data, for example the GDPR.

## FAQ

**Do I need an account, cookies or a proxy?**
No. The Actor reads publicly visible postings through the site's own public data, with no login.

**Can I scrape a single search I made on the site?**
Yes: paste the address of the results page (`mojedelo.com/iskanje-zaposlitve?...`, or the student page) into `searchUrls`. The Actor reads page after page.

**Is there a salary?**
Almost never. MojeDelo does not ask employers for a figure; the salary fields stay empty and `salaryNote` carries the label when there is one (`po dogovoru`).

**Why are `employmentType` and `validThrough` empty?**
They come from the posting page, which the Actor opens only when **Include full descriptions** is on. With it off, `employmentType` is `unknown` and the closing date is empty.

**Why is `remote` mostly `unknown`?**
Employers tick the work mode on a small share of the postings. `unknown` means the employer said nothing.

**Why is `city` empty or odd on some rows?**
Some postings name several towns or the whole country, which is a label and not a town; others carry the employer's own wording. `locationLabel` keeps the text as written.

**How do I get only new postings every day?**
Set `publishedWithin` to a short window, tick `onlyNew` and schedule the Actor daily. Each run delivers, and charges, only what no earlier run of the same search already delivered.

**Can I contact the recruiter through the data?**
No. The Actor collects no recruiter name, e-mail address or phone number. Open the posting `url` to apply.

**Does it return candidates or CVs?**
Never. Only the public job postings are read.

**Which formats can I export?**
JSON, CSV, Excel, XML, HTML table or RSS, from the dataset page or through the API, or integrations such as Google Sheets, webhooks and Zapier.

## Related Actors

- [Karriere.at Scraper · Austria Jobs & Salaries](https://apify.com/bibian/karriere-at-jobs-scraper): job postings from karriere.at, Austria's big job board, with employer, place and state, contract and stated pay in EUR.
- [Infostud Scraper · Serbia Jobs & Salaries](https://apify.com/bibian/infostud-jobs-scraper): job postings from poslovi.infostud.com, Serbia's biggest job board, with company, city, salary when published, contract, remote or hybrid and dates.
- [Profesia.sk Scraper · Slovak Jobs & Salaries](https://apify.com/bibian/profesia-jobs-scraper): job postings from profesia.sk, Slovakia's biggest job board, with company, place, published salary in EUR, remote work, contract and publication dates.

## Feedback

Need another site, filter or field? Open an issue in the Issues tab of the Actor on Apify and say what you need: requests are read, and the most asked ones are built next.
