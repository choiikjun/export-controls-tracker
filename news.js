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
const NEWS_UPDATED = "1 January 2027, 6 am Sydney time";

const NEWS = [
  {
    title: "Trump will not sign the chip bill, but will let it become law",
    sum: "It is due to become law without his signature on 1 January. He calls it misguided, and says it has cost U.S. farmers planned sales to China. It would bar sales of Nvidia's Blackwell chips to China.",
    source: "AP, via Business Standard", date: "2026-12-28", place: ["United States", "China"], ind: ["Semiconductor", "IT"],
    url: "https://www.business-standard.com/world-news/trump-says-he-won-t-sign-chips-export-bill-but-will-allow-it-to-become-law-126122800059_1.html"
  },
  {
    title: "Trump bans money transfers to Somalia from or through the U.S.",
    sum: "The order also covers U.S. citizens, residents and companies abroad. Payments related to commercial activities can continue until 3 March under a Treasury licence.",
    source: "Al Jazeera", date: "2026-12-31", place: ["United States", "Somalia"], ind: ["All industries"],
    url: "https://www.aljazeera.com/news/2026/12/31/trump-signs-order-banning-money-transfers-to-somalia-from-or-through-us"
  },
  {
    title: "Trump signs law to speed up arms sales to Taiwan",
    sum: "Congress now has 15 days instead of 30 to review qualifying sales. The State Department must also assess a faster way for allies, including Australia and Japan, to pass U.S. equipment to Taiwan.",
    source: "Focus Taiwan", date: "2026-12-31", place: ["United States", "Taiwan"], ind: ["Defence", "Aerospace"],
    url: "https://focustaiwan.tw/politics/202612310005"
  },
  {
    title: "China is expected to start small in answering the U.S. chip bill",
    sum: "Researchers and advisers close to the Chinese government say Beijing will hold its stronger measures in reserve. The U.S. rules arrive in stages, which leaves it room to adjust.",
    source: "Quartz, citing Bloomberg", date: "2026-12-30", place: ["China", "United States"], ind: ["Semiconductor", "Natural resources"],
    url: "https://qz.com/china-retaliation-us-chip-curbs-advisers-123026"
  },
  {
    title: "U.S. chip bill would also reach suppliers in the Netherlands, Japan and South Korea",
    sum: "Allies would get 150 days to match the new limits. Dutch maker ASML could have to stop selling or servicing some older machines in China, and Japan's Tokyo Electron could lose sales.",
    source: "AP, via PBS News", date: "2026-12-28", place: ["United States", "Netherlands", "Japan", "South Korea"], ind: ["Semiconductor"],
    url: "https://www.pbs.org/newshour/world/what-to-know-about-how-new-u-s-chip-export-controls-may-affect-china-and-the-world"
  }
];
