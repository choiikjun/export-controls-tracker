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
const NEWS_UPDATED = "22 December 2026, 4:31 pm Sydney time";

const NEWS = [
  {
    title: "U.S. House passes chip export control bill 331 to 0",
    sum: "The Export Controls Modernization Act now goes to President Trump, who has not said whether he will sign it. It covers advanced AI chips, chip tracking and chipmaking tools.",
    source: "Yahoo Finance", date: "2026-12-21", place: ["United States"], ind: ["Semiconductor", "IT"],
    url: "https://finance.yahoo.com/markets/article/house-unanimously-passes-export-control-legislation-after-nvidia-hearings-bill-heads-to-trumps-desk-214905125.html"
  },
  {
    title: "China promises \"resolute measures\" over the U.S. chip bill",
    sum: "A Foreign Ministry spokesperson criticised the bill at a briefing on 21 December. No specific countermeasures were announced.",
    source: "Seoul Economic Daily", date: "2026-12-21", place: ["China", "United States"], ind: ["Semiconductor", "IT"],
    url: "https://en.sedaily.com/world/2026/12/21/china-warns-of-resolute-measures-over-us-chip-export-curbs"
  },
  {
    title: "Rare earth truce between the U.S. and China ends on 10 January",
    sum: "China's pause on its October 2025 rare earth export controls runs out that day. Its separate pause on a gallium, germanium and antimony ban runs to 27 January.",
    source: "Asia Times", date: "2026-12-21", place: ["China", "United States"], ind: ["Natural resources", "Semiconductor"],
    url: "https://asiatimes.com/2026/12/us-ai-chip-bill-tightens-squeeze-as-rare-earth-truce-nears-end/"
  },
  {
    title: "Some U.S. space technology to leave the ITAR in June",
    sum: "Satellite separation, docking and servicing technology is among the items coming off the U.S. Munitions List. Comments on the rule close on 19 February.",
    source: "ExecutiveGov", date: "2026-12-21", place: ["United States"], ind: ["Aerospace", "Defence"],
    url: "https://www.executivegov.com/articles/state-department-itar-interim-rule-space-export-controls"
  },
  {
    title: "U.S. blacklists 47 foreign entities over chip diversion fears",
    sum: "The additions to the Entity List include an Indonesian unit of the cloud company Megaspeed. U.S. suppliers generally need a licence to sell to those listed.",
    source: "The National Desk", date: "2026-12-19", place: ["United States"], ind: ["Semiconductor", "IT"],
    url: "https://thenationaldesk.com/news/americas-news-now/commerce-adds-47-foreign-entities-to-export-blacklist-amid-chip-smuggling-concerns"
  }
];
