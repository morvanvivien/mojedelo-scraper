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
