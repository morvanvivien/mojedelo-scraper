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
