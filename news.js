/*
  The news slides at the top of the Summary tab. Three to five stories, most important first.
    title   a short headline in your own words
    sum     one or two plain sentences
    source  the publisher's name
    date    the day the story was published (YYYY-MM-DD)
    place   the countries or jurisdictions the story is about, main one first
    ind     labels: Aerospace, Defence, Semiconductor, IT, Pharmaceutical, Natural resources
    url     the address of the story
  Set NEWS_UPDATED to the time of the refresh, in Sydney time.
*/
const NEWS_UPDATED = "31 December 2026, 6 am Sydney time";

const NEWS = [
  {
    title: "Trump will not sign the chip bill, but will let it become law",
    sum: "It is due to become law without his signature on 1 January. He calls it misguided, and says it has cost U.S. farmers planned sales to China. It would bar sales of Nvidia's Blackwell chips to China.",
    source: "AP, via Business Standard", date: "2026-12-28", place: ["United States", "China"], ind: ["Semiconductor", "IT"],
    url: "https://www.business-standard.com/world-news/trump-says-he-won-t-sign-chips-export-bill-but-will-allow-it-to-become-law-126122800059_1.html"
  },
  {
    title: "China is expected to start small in answering the U.S. chip bill",
    sum: "Researchers and advisers close to the Chinese government say Beijing will hold its stronger measures in reserve. The U.S. rules arrive in stages, which leaves it room to adjust.",
    source: "Quartz, citing Bloomberg", date: "2026-12-30", place: ["China", "United States"], ind: ["Semiconductor", "Natural resources"],
    url: "https://qz.com/china-retaliation-us-chip-curbs-advisers-123026"
  },
  {
    title: "Indonesia says it does not re-export Nvidia chips",
    sum: "The U.S. is concerned that chips could be passed on through Indonesia. An Indonesian unit of cloud firm Megaspeed joined a U.S. trade blacklist earlier in December.",
    source: "Reuters, via Yahoo Finance", date: "2026-12-30", place: ["Indonesia", "United States"], ind: ["Semiconductor", "IT"],
    url: "https://finance.yahoo.com/technology/articles/indonesia-says-does-not-export-083339861.html"
  },
  {
    title: "U.S. chip bill would also reach suppliers in the Netherlands, Japan and South Korea",
    sum: "Allies would get 150 days to match the new limits. Dutch maker ASML could have to stop selling or servicing some older machines in China, and Japan's Tokyo Electron could lose sales.",
    source: "AP, via PBS News", date: "2026-12-28", place: ["United States", "Netherlands", "Japan", "South Korea"], ind: ["Semiconductor"],
    url: "https://www.pbs.org/newshour/world/what-to-know-about-how-new-u-s-chip-export-controls-may-affect-china-and-the-world"
  },
  {
    title: "Pentagon takes memory chip maker CXMT off its Chinese military company list",
    sum: "It cites an August court ruling that another company was not given a chance to contest its listing. The report says the list has few immediate legal effects.",
    source: "Bloomberg, via Yahoo Finance", date: "2026-12-28", place: ["United States", "China"], ind: ["Semiconductor", "Defence"],
    url: "https://finance.yahoo.com/technology/ai/articles/us-removes-chinese-memory-linchpin-002331258.html"
  }
];
