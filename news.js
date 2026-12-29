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
const NEWS_UPDATED = "29 December 2026, 3 pm Sydney time";

const NEWS = [
  {
    title: "Trump will not sign the chip bill, but will let it become law",
    sum: "It is due to become law without his signature on 1 January. He calls it misguided, and says it has cost U.S. farmers planned sales to China. It would bar sales of Nvidia's Blackwell chips to China.",
    source: "AP, via Business Standard", date: "2026-12-28", place: ["United States", "China"], ind: ["Semiconductor", "IT"],
    url: "https://www.business-standard.com/world-news/trump-says-he-won-t-sign-chips-export-bill-but-will-allow-it-to-become-law-126122800059_1.html"
  },
  {
    title: "China vows to answer the U.S. chip bill, but may keep the trade truce",
    sum: "Its foreign ministry promises countermeasures if the bill takes effect. Analysts say limits on indium phosphide, used in optical links for AI data centres, could be one, because the truce does not cover it.",
    source: "Asia Times", date: "2026-12-28", place: ["China", "United States"], ind: ["Semiconductor", "IT", "Natural resources"],
    url: "https://asiatimes.com/2026/12/china-eyes-payback-for-us-chip-bill-without-breaking-trade-truce/"
  },
  {
    title: "Asian chip stocks fall as the U.S. chip bill heads into law",
    sum: "China's SMIC lost 5.6% and Samsung 2.7% on Monday. China has warned of countermeasures if the bill takes effect, and is reported to be considering wider limits on rare earth exports.",
    source: "Fortune", date: "2026-12-28", place: ["China", "South Korea", "United States"], ind: ["Semiconductor", "Natural resources"],
    url: "https://fortune.com/2026/12/28/asian-chip-stocks-slide-trump-export-control-bill/"
  },
  {
    title: "U.S. and China extend their trade truce to 10 July 2027",
    sum: "China has confirmed the deal, which should keep rare earths moving and delay the U.S. rule on affiliates of listed companies. Both sides still have to publish the rules that put it into effect.",
    source: "Asia Times", date: "2026-12-25", place: ["United States", "China"], ind: ["Natural resources", "Semiconductor"],
    url: "https://asiatimes.com/2026/12/us-china-trade-truce-extension-dispels-fears-of-rare-earth-ban/"
  },
  {
    title: "China fines two Japanese-owned firms $77 million over gallium exports",
    sum: "Units of Shin-Etsu and Santoku shipped gallium without licences, China's commerce ministry says. It is reported to be the largest penalty disclosed under China's 2020 Export Control Law.",
    source: "IntelliNews", date: "2026-12-25", place: ["China", "Japan"], ind: ["Natural resources", "Semiconductor"],
    url: "https://www.intellinews.com/china-hits-japanese-owned-firms-with-77mn-fines-over-unlicensed-gallium-exports/"
  }
];
