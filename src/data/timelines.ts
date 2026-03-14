/**
 * Study timelines: Acts, Tribulation, OT Prophets, Biblical (Church Age).
 * Content derived from KJV/right-division study charts.
 */

export interface ActsTimelineEntry {
  date: string;
  event: string;
  reference: string;
}

export const actsTimeline: ActsTimelineEntry[] = [
  { date: "29 AD", event: "Ascension", reference: "Acts 1:9-11" },
  { date: "29 AD", event: "Pentecost", reference: "Acts 2" },
  { date: "36 AD", event: "Stoning of Stephen", reference: "Acts 7" },
  { date: "37 AD", event: "Saul's Conversion", reference: "Acts 9" },
  { date: "37~40 AD", event: "Paul in the Desert 3 yrs", reference: "Acts 9:25 & Gal 1:18" },
  { date: "38 AD", event: "Peter to Cornelius", reference: "Acts 10" },
  { date: "41 AD", event: "Saul/Paul Begins Ministry at Antioch", reference: "Acts 11:25-26" },
  { date: "44 AD", event: "Paul & Barnabas' First Journey to Central Turkey", reference: "Acts 13" },
  { date: "51 AD", event: "Jerusalem Council", reference: "Acts 15:1-18 & Gal 2:1-9" },
  { date: "53 AD", event: "Paul on Mars Hill", reference: "Acts 17:22" },
  { date: "60~62 AD", event: "Paul in Prison at Caesarea", reference: "Acts 23:11 & Acts 26:32" },
  { date: "62 AD", event: "Paul Appeals to Rome", reference: "Acts 25:11" },
  { date: "62~66 or 67 AD", event: "Paul in Prison until Martyred", reference: "Acts 28:16 & II Tim 4:6" },
];

export const actsTimelineNote =
  "Paul may have been free a short while between I & II Timothy. All dates are approximate.";

// --- Tribulation Timeline ---

export interface TribulationPhase {
  title: string;
  items: { label: string; refs: string }[];
}

export const tribulationTimeline: TribulationPhase[] = [
  {
    title: "Early events",
    items: [
      { label: "Rapture (to the Air)", refs: "I Cor. 15:51-53, I Thess. 4:13-18, II Thess. 2:1-7" },
      { label: "144,000 Jews sealed", refs: "Rev. 7:1-14" },
      { label: "2 witnesses to Jerusalem", refs: "Rev. 11:3" },
      { label: "Antichrist signs 7-year treaty", refs: "Dan. 9:27a" },
    ],
  },
  {
    title: "Seven Seals",
    items: [
      { label: "1st Seal", refs: "Rev. 6:1, II Thess. 2:8,9, Dan. 9:27a" },
      { label: "2nd Seal – Russian invasion of Israel", refs: "Ezek 38 & 39" },
      { label: "3rd Seal – Famine", refs: "Rev. 6" },
      { label: "4th Seal – 1/4 of population gone", refs: "Rev. 6" },
      { label: "5th Seal – Martyrs in Heaven", refs: "Rev. 6" },
      { label: "6th Seal – Meteors", refs: "Rev. 6" },
    ],
  },
  {
    title: "Mid-point of Tribulation",
    items: [
      { label: "Antichrist defiles temple and turns against the Jews", refs: "Dan. 9:27b & 28" },
      { label: "War in Heaven – Satan cast to earth", refs: "Rev 12:7-12" },
      { label: "2 witnesses killed & resurrected", refs: "Rev. 11:3 & 11" },
    ],
  },
  {
    title: "Seven Trumpets (after 7th Seal)",
    items: [
      { label: "7th Seal & 1st Trumpet", refs: "Rev. 8:1" },
      { label: "2nd Trumpet", refs: "Rev. 8:8" },
      { label: "3rd Trumpet", refs: "Rev. 8:10" },
      { label: "4th Trumpet", refs: "Rev. 8:12" },
      { label: "5th Trumpet", refs: "Rev. 9:1-12" },
      { label: "6th Trumpet", refs: "Rev. 9:13-21" },
      { label: "7th Trumpet", refs: "Rev. 11:15-19" },
    ],
  },
  {
    title: "Seven Vials (Bowls of Wrath)",
    items: [
      { label: "1st Vial (Bowl)", refs: "Rev. 15:1-9 & 16:1,2" },
      { label: "2nd Bowl", refs: "Rev. 16:3" },
      { label: "3rd Bowl", refs: "Rev. 16:4-7" },
      { label: "4th Bowl", refs: "Rev. 16:8,9" },
      { label: "5th Bowl", refs: "Rev. 16:10,11" },
      { label: "6th Bowl", refs: "Rev. 16:12" },
      { label: "7th Bowl – Armageddon", refs: "Rev. 16:17, Rev. 14:14-20, Isaiah 24:1-7, Isaiah 63:3,4" },
    ],
  },
  {
    title: "Final events",
    items: [
      {
        label: "Christ's Second Coming (75 days of Dan. 12 & Matt. 25:31; 1,000 year reign)",
        refs: "Zech 14:1-4, Matt 24:27-31",
      },
    ],
  },
];

export const tribulationRemnantNote =
  "Escaping remnant of Jews – Matt. 24:15-21; a cross-section of society – Rev. 12:6 & 13-16; to Mts. Petra. From Petra, the remnant will respond to His glorious coming and everyone will be saved – John 21:6-11, Isa. 66:7,8, Jer. 31:31, Rom. 11:26,27.";

// --- Old Testament Timeline (what the OT prophets saw) ---

export interface OTTimelineEvent {
  date: string;
  label: string;
  position: "above" | "below";
}

export const otTimelineEvents: OTTimelineEvent[] = [
  { date: "4004 B.C.", label: "Adam", position: "above" },
  { date: "2350 B.C.", label: "Flood", position: "above" },
  { date: "2175 B.C.", label: "Babel", position: "below" },
  { date: "2000 B.C.", label: "Abraham", position: "above" },
  { date: "1500 B.C.", label: "Moses – Law", position: "below" },
  { date: "1000 B.C.", label: "David", position: "above" },
  { date: "606 B.C.", label: "Babylon & Nebuchadnezzar", position: "below" },
  { date: "—", label: "The Cross", position: "above" },
  { date: "—", label: "The Ascension (Psalms 110:1)", position: "below" },
  { date: "—", label: "7 Years of Tribulation", position: "below" },
  { date: "—", label: "2nd Coming", position: "below" },
  { date: "—", label: "1,000 Years of Kingdom", position: "below" },
  { date: "—", label: "Eternity", position: "below" },
];

export const otTimelineCaption =
  "Jew only (with a few exceptions) from Old Testament era to the Cross.";

// --- Biblical Timeline (Church Age view) ---

export interface BiblicalTimelineEvent {
  date: string;
  label: string;
  position: "above" | "below";
}

export const biblicalTimelineEvents: BiblicalTimelineEvent[] = [
  { date: "4004 B.C.", label: "Adam", position: "above" },
  { date: "2350 B.C.", label: "Flood", position: "below" },
  { date: "2175 B.C.", label: "Babel", position: "below" },
  { date: "2000 B.C.", label: "Abraham", position: "below" },
  { date: "1500 B.C.", label: "Moses – Law", position: "below" },
  { date: "1000 B.C.", label: "David", position: "below" },
  { date: "606 B.C.", label: "Babylon & Nebuchadnezzar", position: "below" },
  { date: "—", label: "The Cross", position: "above" },
  { date: "—", label: "The Ascension (Psalms 110:1)", position: "below" },
  { date: "—", label: "Church Age 2000 A.D. ? · Paul's Revelation of the Mysteries", position: "below" },
  { date: "—", label: "Grace", position: "below" },
  { date: "—", label: "Rapture of the Church", position: "above" },
  { date: "—", label: "I Thessalonians 4:13-18", position: "above" },
  { date: "—", label: "7 Years of Tribulation", position: "below" },
  { date: "—", label: "2nd Coming", position: "below" },
  { date: "—", label: "1,000 Years of Kingdom", position: "below" },
  { date: "—", label: "Eternity", position: "below" },
];

export const biblicalTimelineDisclaimer =
  "These are approximate dates for ease of remembering. For more accurate dates, please consult Bishop Ussher.";

export const biblicalTimelineQuote = {
  text: "But when the fulness of the time was come, God sent forth his Son, made of a woman, made under the law, to redeem them that were under the law, that we might receive the adoption of sons.",
  ref: "Galatians 4:4,5",
};
