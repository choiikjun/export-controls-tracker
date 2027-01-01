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
const NEWS_UPDATED = "2 January 2027, 11 am Sydney time";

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
    title: "China vows to respond to a U.S. law that bans Chinese cars",
    sum: "The Connected Vehicle Security Act, signed on 30 December, blocks vehicles and related technology tied to China, Russia, Iran or North Korea through 2042. Beijing has not said what it will do.",
    source: "ANI, via The Tribune", date: "2027-01-01", place: ["China", "United States"], ind: ["IT"],
    url: "https://www.tribuneindia.com/news/world/chinas-commerce-ministry-warns-of-retaliation-after-us-signs-15-year-ban-on-chinese-cars/amp/?utm=relatedarticles"
  },
  {
    title: "Chinese chipmakers still rely on foreign machines as U.S. limits approach",
    sum: "Company records show heavy use of Dutch and Japanese equipment and service engineers. The chip bill gives Washington 150 days, which can be extended, to restrict that equipment.",
    source: "Reuters, via Business Standard", date: "2027-01-01", place: ["China", "Netherlands", "Japan", "United States"], ind: ["Semiconductor"],
    url: "https://www.business-standard.com/world-news/china-s-chip-industry-remains-reliant-on-foreign-equipment-as-us-curbs-loom-127010100163_1.html"
  }
];
