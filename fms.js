/*
  The Foreign Military Sales section of the Summary tab. U.S. only.
    FMS_BILLS   every counted bill and resolution: number, title, how far it has got (codes as in ai.js, dead = voted down),
                date introduced, last action, 1 if it has sponsors from both parties, and what it is about in our own words
    FMS_REGIONS buyers by region. The sales themselves come from sales.js, so a new sale there appears here too.
                Add a new buyer's country here, or it is shown under Other
    FMS_NOTE    what the counts mean, shown under each chart
    FMS_LATEST  official developments, newest first. go = id of the entry in data.js, or url = an official page
    FMS_NEWS    news about U.S. arms sales, newest first, in our own words
  Set FMS_CHECKED when the bills and sales are refreshed, and FMS_NEWS_UPDATED when the news is.
*/
const FMS_CHECKED = "2026-12-30";
const FMS_NEWS_UPDATED = "1 January 2027, 6 am Sydney time";

const FMS_BILLS = [
  ["s1744", "PORCUPINE Act (Senate)", "law", "2025-05-13", "2026-12-30", 1, "Aims to get U.S. arms to Taiwan sooner. Taiwan would join the close allies whose sales get a shorter, 15-day review in Congress and higher notice thresholds. The President signed it on 30 December."],
  ["hr8665", "Allied Defense Sales Act", "one", "2026-05-04", "2026-06-09", 1, "Aims to have groups of allies buy U.S. defence equipment together. The State Department would write a strategy and report to Congress."],
  ["hr4216", "Made-in-America Defense Act", "one", "2025-06-27", "2025-09-03", 0, "Aims to let buyers get more items directly from companies. It requires regular reviews of the list of items sold only government to government. A version became law in section 1213 of the 2026 defence law."],
  ["hr3613", "Streamlining Foreign Military Sales Act of 2025", "cmte", "2025-05-23", "2025-07-22", 1, "Aims to speed up sales. It would roughly double the dollar values at which Congress must be told, for example from $14 million to $30 million for major equipment."],
  ["hr8649", "Expanding the Defense Industrial Base Sales Act", "cmte", "2026-05-04", "2026-05-13", 0, "Aims to give buyers more choice. Countries could use U.S. military financing to buy directly from American companies, with the Secretary of State's approval."],
  ["hr8661", "Foreign Military Financing Loan Authorization Act of 2026", "cmte", "2026-05-04", "2026-05-13", 0, "Aims to help countries pay for U.S. equipment. The State Department could offer direct loans and loan guarantees."],
  ["s4709", "UNLOCK AUKUS Act (Senate)", "cmte", "2026-06-08", "2026-07-27", 1, "Aims to let more defence technology move freely between the U.S., Australia and the UK. It would narrow a limit in the Arms Export Control Act on the AUKUS exemption."],
  ["hr3068", "Bill to modify AUKUS defense trade cooperation", "cmte", "2025-04-29", "2025-07-22", 0, "Aims to widen the AUKUS licence exemption in the Arms Export Control Act, including for some missile technology."],
  ["s5175", "Fast Tracking European Investment in Ukraine's Defense Act (Senate)", "intro", "2026-07-30", "2026-07-30", 1, "Aims to get arms to Ukraine faster. It would approve in advance the transfer to Ukraine of listed U.S. munitions bought by NATO members and five other partners, including Australia."],
  ["hr10912", "Fast Tracking European Investment in Ukraine's Defense Act (House)", "intro", "2026-10-26", "2026-10-26", 1, "The House version of S. 5175. It would approve in advance the transfer to Ukraine of listed U.S. munitions bought by allies."],
  ["hr10126", "DEMAND Act of 2026", "intro", "2026-08-20", "2026-08-20", 0, "Aims to build enough for both U.S. forces and buyers abroad. The Pentagon would count expected foreign sales when it plans production."],
  ["s5082", "Values in Arms Export Act of 2026", "intro", "2026-07-22", "2026-07-22", 0, "Aims to put human rights at the centre of arms sales. It would add checks on how countries of concern use U.S. equipment."],
  ["hr9517", "UNLOCK AUKUS Act (House)", "intro", "2026-06-29", "2026-06-29", 1, "The House version of S. 4709. It would narrow the limit on what can move under the AUKUS exemption."],
  ["hr7146", "PORCUPINE Act (House)", "intro", "2026-01-16", "2026-01-16", 1, "The House version of S. 1744, which has now passed both chambers."],
  ["hr6405", "Arms Sale Oversight Act", "intro", "2025-12-03", "2025-12-03", 0, "Aims to give Congress more say. House members could force votes on resolutions to block arms sales."],
  ["hr4753", "LEAD Act of 2025 (House)", "intro", "2025-07-23", "2025-07-23", 1, "Aims to make drones easier to sell abroad. Covered drones would be treated like crewed aircraft, not as missile technology."],
  ["s2387", "LEAD Act of 2025 (Senate)", "intro", "2025-07-23", "2025-07-23", 1, "The Senate version of H.R. 4753. Covered drones would be treated like crewed aircraft, not as missile technology."],
  ["hr4481", "ARMS Act", "intro", "2025-07-17", "2025-07-17", 1, "Aims to shorten delivery times. It would change the Special Defense Acquisition Fund, which lets the Pentagon buy items before a foreign order arrives."],
  ["hr3998", "Firearms Congressional Notification Modernization Act", "intro", "2025-06-12", "2025-06-12", 0, "Aims to reduce notices to Congress on firearm exports. The value that triggers one would rise from $1 million to $4 million."],
  ["hr3813", "Special Relationship Military Improvement Act of 2025", "intro", "2025-06-06", "2025-06-06", 0, "Aims to ease defence exports to the UK. It could be exempted from licences without a bilateral agreement, as Canada is."],
  ["hr3582", "No revolving doors in FMS Act of 2025", "intro", "2025-05-23", "2025-05-23", 1, "Aims to prevent conflicts of interest. Former State and Defense staff who worked on foreign military sales would be barred from lobbying on them."],
  ["hr3138", "Foreign Military Sales Reform Act of 2025", "intro", "2025-05-01", "2025-05-01", 0, "Aims to update the dollar values at which Congress must be told about a sale. The $14 million threshold would become $23 million."],
  ["sjres217", "Block a sale to Saudi Arabia: 48 F-35 fighter aircraft", "intro", "2026-09-24", "2026-09-24", 1, "Aims to stop the proposed sale of 48 F-35 fighter aircraft to Saudi Arabia. No vote has been taken on it."],
  ["sjres216", "Block a sale to Saudi Arabia: about 10,000 bombs and guidance kits", "intro", "2026-09-16", "2026-09-16", 1, "Aims to stop the proposed sale of about 10,000 bombs and guidance kits to Saudi Arabia. No vote has been taken on it."],
  ["hjres200", "Block a sale to Turkey: fighter jet engine work", "intro", "2026-07-02", "2026-07-02", 0, "Aims to stop approval of work on F110 fighter jet engines for Turkey. Its title calls this a foreign military sale, but the notice was for a commercial licence. No vote has been taken on it."],
  ["sjres158", "Block a sale to United Arab Emirates: Small Diameter Bombs", "intro", "2026-03-26", "2026-03-26", 0, "Aims to stop the proposed sale of Small Diameter Bombs to the United Arab Emirates. No vote has been taken on it."],
  ["sjres138", "Block a sale to Israel: 12,000 bomb bodies of 1,000 pounds", "dead", "2026-03-19", "2026-04-15", 0, "Aims to stop the proposed sale of 12,000 bomb bodies of 1,000 pounds to Israel. The Senate voted 36 to 63 against taking it up on 15 April 2026."],
  ["sjres137", "Block a sale to Israel: 10,000 bombs of 500 pounds", "intro", "2026-03-19", "2026-03-19", 0, "Aims to stop the proposed sale of 10,000 bombs of 500 pounds to Israel. No vote has been taken on it."],
  ["sjres108", "Block a sale to Ukraine: spare parts for Army vehicles and weapons", "intro", "2026-02-12", "2026-02-12", 0, "Aims to stop the proposed sale of spare parts for Army vehicles and weapons to Ukraine. No vote has been taken on it."],
  ["sjres101", "Block eight sales to Taiwan, including rocket launchers and howitzers", "intro", "2026-01-05", "2026-01-05", 0, "Aims to stop eight proposed sales to Taiwan notified in December 2025, including HIMARS rocket launchers, howitzers and Javelin missiles. No vote has been taken on it."],
  ["sjres54", "Block a sale to United Arab Emirates: six Chinook helicopters", "dead", "2025-05-15", "2025-06-11", 0, "Aims to stop the proposed sale of six Chinook helicopters to the United Arab Emirates. The Senate voted 39 to 56 against taking it up on 11 June 2025."],
  ["hjres97", "Block a sale to United Arab Emirates: six Chinook helicopters", "intro", "2025-05-15", "2025-05-15", 0, "Aims to stop the proposed sale of six Chinook helicopters to the United Arab Emirates. No vote has been taken on it."],
  ["sjres53", "Block a sale to Qatar: eight MQ-9B drones and munitions", "dead", "2025-05-15", "2025-06-11", 0, "Aims to stop the proposed sale of eight MQ-9B drones and munitions to Qatar. The Senate voted 39 to 56 against taking it up on 11 June 2025."],
  ["sjres52", "Block a sale to United Arab Emirates: a parts supply order for Army helicopters", "intro", "2025-05-15", "2025-05-15", 0, "Aims to stop the proposed sale of a parts supply order for Army helicopters to the United Arab Emirates. No vote has been taken on it."],
  ["sjres51", "Block a sale to United Arab Emirates: F-16 parts and munitions support equipment", "intro", "2025-05-15", "2025-05-15", 0, "Aims to stop the proposed sale of F-16 parts and munitions support equipment to the United Arab Emirates. No vote has been taken on it."],
  ["hjres96", "Block a sale to United Arab Emirates: F-16 parts", "intro", "2025-05-15", "2025-05-15", 0, "Aims to stop the proposed sale of F-16 parts to the United Arab Emirates. No vote has been taken on it."],
  ["hjres86", "Block a sale to Israel: a $893 million cost increase on an earlier sale", "intro", "2025-03-31", "2025-03-31", 0, "Aims to stop a $893 million cost increase on an earlier sale to Israel. No vote has been taken on it."],
  ["hjres85", "Block a sale to Israel: 1,000-pound bomb bodies and guidance kits", "intro", "2025-03-31", "2025-03-31", 0, "Aims to stop the proposed sale of 1,000-pound bomb bodies and guidance kits to Israel. No vote has been taken on it."],
  ["hjres83", "Block a sale to Israel: 35,529 bomb bodies of 2,000 pounds", "intro", "2025-03-31", "2025-03-31", 0, "Aims to stop the proposed sale of 35,529 bomb bodies of 2,000 pounds to Israel. No vote has been taken on it."],
  ["hjres84", "Block a sale to Israel: Caterpillar bulldozers", "intro", "2025-03-31", "2025-03-31", 0, "Aims to stop the proposed sale of Caterpillar bulldozers to Israel. No vote has been taken on it."],
  ["sjres35", "Block a sale to Israel: a $893 million cost increase on an earlier sale", "intro", "2025-03-10", "2025-03-10", 0, "Aims to stop a $893 million cost increase on an earlier sale to Israel. No vote has been taken on it."],
  ["sjres34", "Block a sale to Israel: 1,000-pound bomb bodies and guidance kits", "dead", "2025-03-10", "2025-07-30", 0, "Aims to stop the proposed sale of 1,000-pound bomb bodies and guidance kits to Israel. The Senate voted 24 to 73 against taking it up on 30 July 2025."],
  ["sjres33", "Block a sale to Israel: 35,529 bomb bodies of 2,000 pounds", "dead", "2025-03-10", "2025-04-03", 0, "Aims to stop the proposed sale of 35,529 bomb bodies of 2,000 pounds to Israel. The Senate voted 15 to 82 against taking it up on 3 April 2025."],
  ["sjres32", "Block a sale to Israel: Caterpillar bulldozers", "dead", "2025-03-10", "2026-04-15", 0, "Aims to stop the proposed sale of Caterpillar bulldozers to Israel. The Senate voted 40 to 59 against taking it up on 15 April 2026."],
  ["hjres68", "Block a sale to Israel: 10,000 artillery shells", "intro", "2025-03-03", "2025-03-03", 0, "Aims to stop the proposed sale of 10,000 artillery shells to Israel. No vote has been taken on it."],
  ["hjres69", "Block a sale to Israel: Small Diameter Bombs and 500-pound bombs", "intro", "2025-03-03", "2025-03-03", 0, "Aims to stop the proposed sale of Small Diameter Bombs and 500-pound bombs to Israel. No vote has been taken on it."],
  ["hjres71", "Block a sale to Israel: 3,000 Hellfire missiles", "intro", "2025-03-03", "2025-03-03", 0, "Aims to stop the proposed sale of 3,000 Hellfire missiles to Israel. No vote has been taken on it."],
  ["sjres27", "Block a sale to Israel: 10,000 artillery shells", "intro", "2025-02-25", "2025-02-25", 0, "Aims to stop the proposed sale of 10,000 artillery shells to Israel. No vote has been taken on it."],
  ["sjres25", "Block a sale to Israel: 10,000 artillery shells", "intro", "2025-02-25", "2025-02-25", 0, "Aims to stop the proposed sale of 10,000 artillery shells to Israel. No vote has been taken on it."],
  ["sjres26", "Block a sale to Israel: Small Diameter Bombs and 500-pound bombs", "dead", "2025-02-25", "2025-04-03", 0, "Aims to stop the proposed sale of Small Diameter Bombs and 500-pound bombs to Israel. The Senate voted 15 to 83 against taking it up on 3 April 2025."],
  ["sjres20", "Block a sale to Israel: fuzes and charges for 10,000 artillery shells", "intro", "2025-02-20", "2025-02-20", 0, "Aims to stop the proposed sale of fuzes and charges for 10,000 artillery shells to Israel. No vote has been taken on it."],
  ["sjres21", "Block a sale to Israel: Small Diameter Bombs and 500-pound bombs", "intro", "2025-02-20", "2025-02-20", 0, "Aims to stop the proposed sale of Small Diameter Bombs and 500-pound bombs to Israel. No vote has been taken on it."],
  ["sjres22", "Block a sale to Israel: 3,000 Hellfire missiles", "intro", "2025-02-20", "2025-02-20", 0, "Aims to stop the proposed sale of 3,000 Hellfire missiles to Israel. No vote has been taken on it."]
];

const FMS_REGIONS = {
  "Middle East and North Africa": ["Bahrain", "Egypt", "Iraq", "Israel", "Jordan", "Kuwait", "Lebanon", "Morocco", "Oman", "Qatar", "Saudi Arabia", "Tunisia", "United Arab Emirates"],
  "Europe": ["Albania", "Austria", "Belgium", "Bulgaria", "Croatia", "Czech Republic", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Ireland", "Italy", "Latvia", "Lithuania", "Netherlands", "Norway", "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "Turkey", "Ukraine", "United Kingdom"],
  "Indo-Pacific": ["Australia", "India", "Indonesia", "Japan", "Malaysia", "New Zealand", "Pakistan", "Philippines", "Singapore", "South Korea", "Taiwan", "Thailand", "Vietnam"],
  "Americas": ["Argentina", "Brazil", "Canada", "Chile", "Colombia", "Ecuador", "El Salvador", "Mexico", "Peru"]
};

const FMS_NOTE = {
  US: "Counts 119th Congress bills titled for foreign military sales or the Arms Export Control Act, and resolutions to block a sale. Pending ones lapse on 3 January 2027.",
  SALES: "Possible sales notified since January 2026, by the State Department's or DSCA's estimate in U.S. dollars. Final values can be lower. Sales told to Congress but not posted there, such as a package for Israel on 18 December, are not included."
};

const FMS_LATEST = [
  { d: "2026-12-30", text: "The President signed the PORCUPINE Act, which speeds up arms sales to Taiwan.", go: "us-s1744" },
  { d: "2026-12-21", text: "The State Department posted four possible sales: missile warning satellites for Saudi Arabia ($12 billion), two for Canada and one for the UK.", url: "https://www.state.gov/policy-issues/foreign-military-sales" },
  { d: "2026-12-03", text: "Agencies can now ask vendors for prices before a sale is final, to award contracts sooner.", go: "us-samm-26-93" },
  { d: "2026-11-30", text: "New wording on full cost recovery clarifies which support costs buyers can be charged.", go: "us-samm-26-64" },
  { d: "2026-10-30", text: "A possible $2.1 billion sale of Patriot PAC-3 missiles to Ukraine was sent to Congress.", url: "https://www.state.gov/releases/bureau-of-political-military-affairs/2026/10/ukraine-patriot-advanced-capability-3-pac-3-missiles/" },
  { d: "2026-10-23", text: "Requests for drones are now reviewed much like requests for crewed fighter aircraft.", go: "us-samm-26-124" },
  { d: "2026-10-08", text: "A new kind of sales case lets partners invest in U.S. research and testing.", go: "us-samm-26-128" },
  { d: "2026-10-08", text: "A possible $300 million sale to Australia would develop its Tomahawk missile capability.", url: "https://www.state.gov/releases/bureau-of-political-military-affairs/2026/10/australia-tomahawk-capability-development/" },
  { d: "2026-10-06", text: "Time targets for each stage of a sale were set out in one place.", go: "us-samm-26-75" },
  { d: "2026-09-24", text: "Senate resolutions were introduced to block F-35 and bomb kit sales to Saudi Arabia.", go: "us-sjres217" }
];

const FMS_NEWS = [
  { d: "2026-12-31", place: "South Korea and Taiwan", title: "New U.S. law could make it easier for Korea to pass U.S. arms to Taiwan, but Seoul would still decide", source: "Korea JoongAng Daily", url: "https://www.koreajoongangdaily.com/korea/trump-signs-law-to-ease-transfers-of-us-arms-from-korea-other-allies-to-taiwan/13048857" },
  { d: "2026-12-31", place: "Taiwan", title: "A $14 billion arms package for Taiwan stays on hold, and the new law does not force its release", source: "IntelliNews, via Yahoo News", url: "https://www.yahoo.com/news/politics/articles/pentagon-says-china-aims-win-022110605.html" },
  { d: "2026-12-27", place: "Israel", title: "Future of yearly U.S. military aid to Israel is in doubt, as Trump has not committed to its last two years", source: "The Hill, via Yahoo News", url: "https://www.yahoo.com/news/politics/articles/future-us-military-assistance-israel-170000758.html" },
  { d: "2026-12-22", place: "Saudi Arabia", title: "U.S. approves a possible $12 billion missile warning satellite sale as Houthi attacks test Saudi defences", source: "Al Jazeera", url: "https://aljazeera.com/news/2026/12/22/us-approves-12bn-ballistic-warning-system-sale-to-saudi-arabia" },
  { d: "2026-12-22", place: "Taiwan", title: "Congress shortens its review of arms sales to Taiwan, but a $14 billion package stays on hold", source: "IntelliNews, via Yahoo News", url: "https://www.yahoo.com/news/politics/articles/us-congress-gives-taiwan-15-005127777.html" },
  { d: "2026-12-20", place: "Israel", title: "Senior Democrats condemn a nearly $7 billion arms package for Israel sent to Congress over their objections", source: "ABC News", url: "https://www.abc.net.au/news/2026-12-20/7-billion-dollar-us-weapons-sale-to-israel-condemned/107520944" },
];
