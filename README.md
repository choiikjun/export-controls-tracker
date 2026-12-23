# Export controls and sanctions tracker

A web page that lists bills, acts, regulations and policy changes on United States and Australian export controls and sanctions, with links to the official sources.

## Files

- `index.html` is the page.
- `data.js` holds the bills, acts, regulations and dates.
- `sales.js` holds the proposed Foreign Military Sales.
- `news.js` holds the news slides on the Summary tab.
- `mtcr.js` holds the MTCR section on the Australia tab. In it, `says` is what a source states and `open` is an open question or the site's own reading.
- `ai.js` holds the artificial intelligence panel on the Summary tab: latest developments, AI news and the Australian AI bills.
- `ai-bills.js` holds the counted U.S. AI bills. A script writes it from the official GovInfo bill status files, so do not edit it by hand.
- `ai-sums.js` holds a short summary of each counted AI bill. It is kept by hand.
- `aukus.js` holds the AUKUS panel on the Summary tab: counted bills with summaries, latest developments and news.
- `fms.js` holds the Foreign Military Sales panel on the Summary tab: counted bills with summaries, latest developments and news. Its sales chart is worked out from `sales.js`.
- `README.md` is this guide.

## Put it online with GitHub Pages

Anyone with the address can see a GitHub Pages site. On a free GitHub account the repository has to be public too.

1. Sign in to GitHub, select **+** at the top right, then **New repository**.
2. Name it, for example `export-controls-tracker`, choose **Public**, and select **Create repository**.
3. Select **uploading an existing file**, drag in `index.html`, `data.js`, `sales.js`, `news.js`, `mtcr.js`, `ai.js`, `ai-bills.js`, `ai-sums.js`, `aukus.js`, `fms.js` and `README.md`, then select **Commit changes**.
4. Open **Settings**, then **Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Choose the `main` branch and the `/ (root)` folder, then select **Save**.
6. Wait a few minutes and reload the Pages screen. It shows your address, which looks like `https://YOUR-USERNAME.github.io/export-controls-tracker/`.

## Automatic updates

From Monday to Saturday, the news slides are refreshed at 6 am and 3 pm Sydney time, and the United States and Australia pages at 6 am. Monday also covers Sunday. Each refresh appears here as a commit. You can still edit the files yourself, and the next refresh keeps your changes.

## Update it yourself

1. Open `data.js` on GitHub and select the pencil icon.
2. Copy an existing entry, change the details, and give it a new `id`. Add `area: "san"` for a sanctions entry, `"fms"` for Foreign Military Sales or `"aukus"` for AUKUS. The top of the file explains each field.
3. Change `CHECKED` to today's date. Review `HEADLINE`, `TOP`, `DATES` and `BY_INDUSTRY`, which feed the Summary tab.
4. Select **Commit changes**. The live page updates within a few minutes.

"In effect", "Starts ..." and comment deadlines are worked out from the dates, so they change by themselves. Bill statuses do not, so update those by hand.
