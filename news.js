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
const NEWS_UPDATED = "25 December 2026, 3 pm Sydney time";

const NEWS = [
  {
    title: "Trump says he will sign the chip export bill, and China warns of a response",
    sum: "The bill tightens limits on advanced chips and chipmaking tools and requires chip tracking. China's embassy called for it to be halted and promised countermeasures. No signing time has been given.",
    source: "Reuters, via Arab News", date: "2026-12-24", place: ["United States", "China"], ind: ["Semiconductor", "IT"],
    url: "https://www.arabnews.com/world/trump-to-sign-bill-restricting-chinas-access-to-ai-chips-beijing-warns-of-countermeasures-3017718"
  },
  {
    title: "U.S. and China extend their trade truce to 10 July 2027",
    sum: "The truce had been due to end on 10 January. It keeps tariffs low and eases some export limits, including on Chinese rare earths. A U.S. official separately told Reuters that it does not cover export controls.",
    source: "Associated Press, via ABC News (U.S.)", date: "2026-12-23", place: ["United States", "China"], ind: ["Natural resources", "Semiconductor"],
    url: "https://abcnews.com/US/wireStory/trump-administration-us-china-agreed-extend-trade-truce-139154848"
  },
  {
    title: "China weighs wider rare earth export limits, or a full ban",
    sum: "The step would answer the U.S. chip bill, two people familiar with the matter say. It could also reach foreign-made chipmaking tools that contain Chinese rare earths. It is not clear whether Beijing has decided.",
    source: "Reuters, via Taipei Times", date: "2026-12-24", place: ["China", "United States"], ind: ["Natural resources", "Semiconductor"],
    url: "https://www.taipeitimes.com/News/biz/archives/2026/12/24/2003869994"
  },
  {
    title: "China fines two Japanese-owned firms $77 million over gallium exports",
    sum: "Units of Shin-Etsu and Santoku shipped gallium without licences, China's commerce ministry says. It is reported to be the largest penalty disclosed under China's 2020 Export Control Law.",
    source: "IntelliNews", date: "2026-12-25", place: ["China", "Japan"], ind: ["Natural resources", "Semiconductor"],
    url: "https://www.intellinews.com/china-hits-japanese-owned-firms-with-77mn-fines-over-unlicensed-gallium-exports/"
  },
  {
    title: "EU's 22nd Russia sanctions package widens export bans",
    sum: "Adopted on 17 December, it adds drone parts, heat-resistant aerospace materials and nickel alloys to the banned exports. Another 19 entities face tighter limits on dual-use goods.",
    source: "Covington", date: "2026-12-22", place: ["European Union", "Russia"], ind: ["Aerospace", "Defence", "Natural resources"],
    url: "https://www.cov.com/en/news-and-insights/insights/2026/12/eu-adopts-22nd-russia-sanctions-package-and-related-belarus-sanctions"
  }
];
