/*
  The AUKUS development section of the Summary tab.
    AUKUS_US and AUKUS_AU  every counted bill: number, title, how far it has got (codes as in ai.js), date introduced,
                 last action, 1 if it has sponsors from both U.S. parties, and what it is about in our own words
    AUKUS_NOTE   what the counts mean, shown under each chart
    AUKUS_LATEST official developments, newest first. go = id of the entry in data.js, or url = an official page
    AUKUS_NEWS   news about AUKUS, newest first, in our own words
  Set AUKUS_CHECKED when both bill counts are refreshed, and AUKUS_NEWS_UPDATED when the news is.
*/
const AUKUS_CHECKED = "2027-01-01";
const AUKUS_NEWS_UPDATED = "2 January 2027, 11 am Sydney time";

const AUKUS_US = [
  ["s1071", "National Defense Authorization Act for Fiscal Year 2026", "law", "2025-03-14", "2025-12-18", 0, "The yearly defence law. Section 1085, the AUKUS Improvement Act, makes it easier to pass U.S. defence items between approved users in Australia and the UK without separate U.S. consent."],
  ["hr7148", "Consolidated Appropriations Act, 2026", "law", "2026-01-20", "2026-02-03", 0, "A government funding law. One part pays for more State Department staff and better facilities in Australia, including to carry out AUKUS."],
  ["hr4233", "AUKUS Reform for Military Optimization and Review (ARMOR) Act", "one", "2025-06-27", "2025-09-03", 1, "Aims to cut AUKUS licensing delays. It would remove some notices to Congress for exempt exports, require reports on fast-track licences, and review the Excluded Technologies List every year for five years."],
  ["hr8800", "National Defense Authorization Act for Fiscal Year 2027 (House)", "one", "2026-05-13", "2026-09-14", 1, "The House version of the 2027 defence bill. It would let Australia buy three in-service Virginia class submarines and narrow what is kept out of the AUKUS licence exemption."],
  ["hr3838", "SPEED and National Defense Authorization Act for Fiscal Year 2026 (House)", "one", "2025-06-09", "2025-09-30", 1, "The House version of the 2026 defence bill. It asked for a report on AUKUS submarines and backed buying defence goods from AUKUS partners. The final law was S. 1071."],
  ["s2296", "National Defense Authorization Act for Fiscal Year 2026 (Senate)", "one", "2025-07-15", "2025-11-12", 0, "The Senate version of the 2026 defence bill. It carried the AUKUS Improvement Act and asked about highly enriched uranium needs. The final law was S. 1071."],
  ["hr8665", "Allied Defense Sales Act", "one", "2026-05-04", "2026-06-09", 1, "Aims to have allies buy U.S. defence equipment together. The State Department would write a strategy and report to Congress. AUKUS is one of the partnerships it mentions."],
  ["hr9086", "Foreign Service Modernization Act", "one", "2026-06-02", "2026-09-17", 0, "Would update how U.S. diplomats are managed. One section requires AUKUS training for those posted to Australia or the UK, or working on AUKUS issues."],
  ["hr8595", "State Department and national security funding bill, 2027", "one", "2026-04-30", "2026-07-29", 0, "Would fund the State Department in 2027. It sets aside money for more staff and facilities in Australia, including to carry out AUKUS."],
  ["hr7006", "Financial services and State Department funding bill, 2026", "one", "2026-01-12", "2026-01-15", 0, "An earlier House funding bill with money for State Department staff in Australia, including for AUKUS. The same wording became law in H.R. 7148."],
  ["s4709", "UNLOCK AUKUS Act (Senate)", "cmte", "2026-06-08", "2026-07-27", 1, "Aims to let more defence technology move freely between the three countries. It would narrow the limit in section 38(l) of the Arms Export Control Act on what the AUKUS exemption covers."],
  ["s2130", "AUKUS Improvement Act of 2025 (Senate)", "cmte", "2025-06-18", "2025-10-30", 1, "Aims to simplify AUKUS defence trade. It would drop some U.S. consent and certification steps for Australia and the UK. A version became law in section 1085 of the 2026 defence law."],
  ["hr3068", "Bill to modify AUKUS defense trade cooperation", "cmte", "2025-04-29", "2025-07-22", 0, "Aims to widen the AUKUS licence exemption, including for some missile technology. It would also end the policy of presuming refusal for sensitive missile exports to close allies."],
  ["s4784", "National Defense Authorization Act for Fiscal Year 2027 (Senate)", "cmte", "2026-06-15", "2026-12-20", 0, "The Senate version of the 2027 defence bill. It would update the Pentagon's AUKUS plan and review security rules that slow AUKUS participants. It was blocked in the Senate on 20 December 2026, 56 to 42."],
  ["hr11244", "National Defense Authorization Act for Fiscal Year 2027 (compromise)", "intro", "2026-12-08", "2026-12-16", 0, "The agreed 2027 defence bill, which would let Australia buy three in-service submarines and narrow the exemption's limits. It failed in the House on 16 December 2026, 205 to 216, when it needed two-thirds."],
  ["hr9517", "UNLOCK AUKUS Act (House)", "intro", "2026-06-29", "2026-06-29", 1, "The House version of S. 4709. It would narrow the limit in the Arms Export Control Act on what can move under the AUKUS exemption."],
  ["hr5013", "AUKUS Improvement Act of 2025 (House)", "intro", "2025-08-22", "2025-08-22", 1, "The House version of S. 2130. It would simplify transfers of U.S. defence items within Australia and the UK. A version became law in the 2026 defence law."],
  ["hr6123", "Promoting Diplomacy with Australia Act", "intro", "2025-11-19", "2025-11-19", 1, "Aims to strengthen the U.S. diplomatic presence in Australia. The State Department would report on the staff and facilities needed, including for AUKUS."],
  ["s4633", "Unmanned and Autonomous Systems Strategy Act", "intro", "2026-05-21", "2026-05-21", 1, "Would require a strategy for military drones and autonomous systems. It would cover joint work with allies, including partners in AUKUS Pillar II."],
  ["s1346", "Defense Quantum Acceleration Act", "intro", "2025-04-08", "2025-04-08", 1, "Aims to speed up military use of quantum technology. The Pentagon would line up its work with Australia and the UK under AUKUS Pillar II."],
  ["s5937", "Extending the Southeast Asia Partnership Expansion Act", "intro", "2026-12-11", "2026-12-11", 0, "Mainly about defence ties in Southeast Asia. It lists the Pentagon's yearly AUKUS report among the reports it deals with."]
];

const AUKUS_AU = [
  ["r7389", "Customs Tariff Amendment (Geelong Treaty Implementation) Act 2025", "law", "2025-10-30", "2025-12-04", 0, "Aims to cut the cost of building SSN-AUKUS submarines with the UK. Goods for use under the Geelong Treaty now enter Australia free of customs duty."],
  ["r7483", "Appropriation Act (No. 1) 2026-2027", "law", "2026-05-12", "2026-06-30", 0, "The yearly budget law. It gives the Australian Submarine Agency about $501 million and the naval nuclear safety regulator about $79 million."],
  ["r7354", "Appropriation Act (No. 1) 2025-2026", "law", "2025-07-30", "2025-10-29", 0, "The budget law for the year before. It gave the Australian Submarine Agency about $209 million and the naval nuclear safety regulator about $26 million."],
  ["r7378", "Defence Amendment (Parliamentary Joint Committee on Defence) Act 2026", "law", "2025-10-08", "2026-03-13", 0, "Sets up a committee of Parliament to oversee Defence. Naval nuclear propulsion information is among the sensitive information with special protection."],
  ["r7398", "Environment Protection Reform Act 2025", "law", "2025-10-30", "2025-12-01", 0, "A wide reform of environmental approvals. It keeps the reactors of nuclear-powered submarines outside its limits on approving nuclear power plants."]
];

const AUKUS_NOTE = {
  US: "Counts bills in the 119th Congress whose text names AUKUS. Six are mainly about AUKUS. The rest have a section or a mention. House and Senate versions count separately. Pending bills lapse on 3 January 2027.",
  AU: "Counts laws of the 48th Parliament whose text names AUKUS, its treaties or nuclear-powered submarines. Bills not yet passed were checked by title and official summary only, and none matched. Most AUKUS law was made earlier."
};

const AUKUS_LATEST = [
  { d: "2026-12-20", j: "US", text: "The Senate version of the 2027 defence bill was blocked, 56 to 42, when it needed 60 votes. The Senate has finished for the year.", go: "us-ndaa27-s" },
  { d: "2026-12-18", j: "AU", text: "41 grants worth more than $17 million went to defence suppliers. Seven support the submarine program.", go: "au-didg" },
  { d: "2026-12-17", place: "United Kingdom", text: "The UK's year in review reports a £600 million Rolls-Royce contract for reactor facilities. It plans to start building its first SSN-AUKUS submarine in late 2027.", url: "https://www.gov.uk/government/news/from-commitment-to-capability-aukus-progress-in-2026" },
  { d: "2026-12-16", j: "US", text: "The 2027 defence bill, which would let Australia buy three in-service submarines, fell short in a House vote.", go: "us-ndaa27-h" },
  { d: "2026-12-16", j: "AU", text: "Michael Ellis was named the next head of the Australian Submarine Agency, from August 2027.", go: "au-asadg" },
  { d: "2026-12-11", j: "AU", text: "The first Australian-made parts for a Virginia class propulsion system were supplied to the U.S. Navy.", go: "au-handwheel" },
  { d: "2026-11-30", j: "AU", text: "A South Australian company won the first direct contract to supply the UK submarine program.", go: "au-mtsa" },
  { d: "2026-10-29", j: "AU", text: "Safeguards rules now take account of the AUKUS Naval Nuclear Propulsion Agreement.", go: "au-nnpregs" },
  { d: "2026-10-27", j: "US", text: "USS Colorado was named the first U.S. submarine to rotate through Western Australia, from late 2027.", go: "us-colorado" },
  { d: "2026-10-23", j: "US", text: "Work began on a Mississippi submarine parts plant that Australia is helping to fund.", go: "us-propulsor" }
];

const AUKUS_NEWS = [
  { d: "2027-01-01", place: "Australia, United Kingdom and United States", title: "AUKUS partners test quantum clocks and sensors so ships can navigate when satellite signals are jammed", source: "Indo-Pacific Defense Forum, via Eurasia Review", url: "https://eurasiareview.com/01012027-aukus-partners-turn-quantum-research-into-maritime-capabilities" },
  { d: "2026-12-24", place: "Australia", title: "Opinion: a retired submariner says the U.S. audit undercuts the Defence Minister's confidence, and calls for a backup plan", source: "Pearls and Irritations", url: "https://pearlsandirritations.com/post/2026/12/marles-festive-reassurance-meets-americas-submarine-reality/" },
  { d: "2026-12-24", place: "United States and Australia", title: "Analysis: U.S. submarine delays put planned sales to Australia at risk as China and Russia build more", source: "Asia Times", url: "https://asiatimes.com/2026/12/us-submarine-delays-colliding-with-china-russia-fleet-surges" },
  { d: "2026-12-23", place: "Australia", title: "New naval shipbuilding plan confirms Osborne will build Australia's nuclear-powered submarines", source: "Defence Ministers", url: "https://www.minister.defence.gov.au/media-releases/2026-12-23/delivering-australias-maritime-future-through-continuous-naval-shipbuilding-sustainment" },
  { d: "2026-12-22", place: "United States and Australia", title: "U.S. auditors say Virginia class submarines are about three years late, adding to doubts about Australia's boats", source: "The Nightly", url: "https://thenightly.com.au/politics/us-government-report-warns-aukus-submarine-program-delays-will-worsen-c-23330577" },
  { d: "2026-12-22", place: "United States and Australia", title: "More than 230 Australians train at Pearl Harbor to maintain nuclear submarines from 2027", source: "The Defense Post", url: "https://thedefensepost.com/2026/12/22/us-navy-australian-nuclear-submarines/" },
];
