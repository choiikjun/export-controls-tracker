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
const NEWS_UPDATED = "26 December 2026, 3 pm Sydney time";

const NEWS = [
  {
    title: "China vows to retaliate as Trump prepares to sign the chip bill",
    sum: "China's commerce ministry says it will take countermeasures and blames the U.S. for any supply disruption. The bill tightens limits on AI chips and chipmaking tools. Trump says some details are his to decide.",
    source: "AFP, via Arab News", date: "2026-12-25", place: ["China", "United States"], ind: ["Semiconductor", "IT"],
    url: "https://www.arabnews.com/world/china-vows-to-retaliate-against-us-chip-export-controls-3017780"
  },
  {
    title: "U.S. and China extend their trade truce to 10 July 2027",
    sum: "China has confirmed the deal, which should keep rare earths moving and delay the U.S. rule on affiliates of listed companies. Both sides still have to publish the rules that put it into effect.",
    source: "Asia Times", date: "2026-12-25", place: ["United States", "China"], ind: ["Natural resources", "Semiconductor"],
    url: "https://asiatimes.com/2026/12/us-china-trade-truce-extension-dispels-fears-of-rare-earth-ban/"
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
    title: "U.S. chip bill would also raise the stakes for every exporter",
    sum: "The government would get 10 years to bring export control cases. Maximum civil fines would rise to $1.2 million or four times the deal's value, and more officers would check end users abroad.",
    source: "Greenberg Traurig", date: "2026-12-23", place: ["United States"], ind: ["Aerospace", "Defence", "Semiconductor", "IT", "Pharmaceutical", "Natural resources"],
    url: "https://www.gtlaw.com/en/insights/2026/12/us-congress-passes-sweeping-export-controls-modernization-act-of-2026-targeting-ai-chips-and-compute-but-impacting-all-exporters"
  }
];
