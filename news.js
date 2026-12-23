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
const NEWS_UPDATED = "23 December 2026, 3 pm Sydney time";

const NEWS = [
  {
    title: "Trump has not decided whether to sign the chip export bill",
    sum: "He says he is still looking at it and worries it could push chip shares down. Both chambers passed it without opposition. It would bar licences for top AI chips to companies in China.",
    source: "ABC News (U.S.)", date: "2026-12-22", place: ["United States", "China"], ind: ["Semiconductor", "IT"],
    url: "https://abcnews.com/Politics/trump-noncommittal-signing-chip-export-control-bill-congress/story?id=139132170"
  },
  {
    title: "China threatens countermeasures over the U.S. chip bill",
    sum: "China's Commerce Ministry said it will respond if the U.S. goes ahead, without naming specific steps. The bill now needs President Trump's decision.",
    source: "Forbes", date: "2026-12-22", place: ["China", "United States"], ind: ["Semiconductor", "IT"],
    url: "https://www.forbes.com/sites/siladityaray/2026/12/22/china-threatens-retaliation-after-congress-passes-sweeping-ai-chip-export-curbs/"
  },
  {
    title: "EU and Netherlands object to U.S. chipmaking tool limits",
    sum: "EU leaders say the measures go against members' right to set their own export controls. Dutch company ASML says they could weaken its servicing work in China.",
    source: "Associated Press, via News4JAX", date: "2026-12-22", place: ["European Union", "Netherlands", "United States"], ind: ["Semiconductor"],
    url: "https://www.news4jax.com/business/2026/12/22/european-union-and-the-netherlands-push-back-on-new-us-chip-restrictions-in-latest-trade-dispute/"
  },
  {
    title: "EU's 22nd Russia sanctions package widens export bans",
    sum: "Adopted on 17 December, it adds drone parts, heat-resistant aerospace materials and nickel alloys to the banned exports. Another 19 entities face tighter limits on dual-use goods.",
    source: "Covington", date: "2026-12-22", place: ["European Union", "Russia"], ind: ["Aerospace", "Defence", "Natural resources"],
    url: "https://www.cov.com/en/news-and-insights/insights/2026/12/eu-adopts-22nd-russia-sanctions-package-and-related-belarus-sanctions"
  },
  {
    title: "Rare earth truce between the U.S. and China ends on 10 January",
    sum: "China's pause on its October 2025 rare earth export controls runs out that day. Its separate pause on a gallium, germanium and antimony ban runs to 27 January.",
    source: "Asia Times", date: "2026-12-21", place: ["China", "United States"], ind: ["Natural resources", "Semiconductor"],
    url: "https://asiatimes.com/2026/12/us-ai-chip-bill-tightens-squeeze-as-rare-earth-truce-nears-end/"
  }
];
