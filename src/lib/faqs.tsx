import Link from 'next/link';
import type { FaqItem } from '@/components/faq-list';
import { diveTours, sharedSnorkelTours, type Tour } from '@/lib/catalog';

function minUsd(tours: readonly Tour[]) {
  const amounts = tours.flatMap((tour) => (
    tour.price?.currency === 'USD' && tour.price.unit === 'person' && tour.price.amount > 0
      ? [tour.price.amount]
      : []
  ));
  return amounts.length ? Math.min(...amounts) : null;
}

function aroundUsd(amount: number | null) {
  return amount == null ? null : `$${Math.round(amount)}`;
}

const snorkelFrom = aroundUsd(minUsd(sharedSnorkelTours)) ?? 'the amounts shown on the listings';
const diveFrom = aroundUsd(minUsd(diveTours)) ?? 'the amounts shown on the listings';

export const homeFaqs: FaqItem[] = [
  {
    question: 'Where is Silfra fissure?',
    answer: <p>Silfra is a glacial fissure in Thingvellir National Park, Iceland, between the North American and Eurasian tectonic plates. See <Link href="/getting-there">how to get to Silfra</Link> by self-drive or Reykjavík pickup.</p>,
    plain: 'Silfra is a glacial fissure in Thingvellir National Park, Iceland, between the North American and Eurasian tectonic plates.',
  },
  {
    question: 'Can you snorkel in Silfra?',
    answer: <p>Yes. Shared and private snorkeling tours operate in Silfra. Compare current listings on the <Link href="/snorkeling">Silfra snorkeling</Link> page.</p>,
    plain: 'Yes. Shared and private snorkeling tours operate in Silfra.',
  },
  {
    question: 'Do I need a diving certification to snorkel Silfra?',
    answer: <p>Snorkeling listings do not require scuba certification. Diving listings do. Compare <Link href="/diving">Silfra diving</Link> if you plan to scuba dive, and read <Link href="/requirements">participation requirements</Link> before you book.</p>,
    plain: 'Snorkeling listings do not require scuba certification. Diving listings do.',
  },
  {
    question: 'How much does Silfra snorkeling cost?',
    answer: <p>Shared snorkeling starting prices currently begin around {snorkelFrom}. See the <Link href="/prices">Silfra snorkeling cost</Link> page for dated listing prices.</p>,
    plain: `Shared snorkeling starting prices currently begin around ${snorkelFrom}.`,
  },
  {
    question: 'How do you get to Silfra from Reykjavík?',
    answer: <p>You can drive to Thingvellir and meet the operator, or book a tour with Reykjavík pickup. Adventure Vikings describes the drive from Reykjavík accommodation to Silfra as about 45 minutes. Compare <Link href="/from/reykjavik">Silfra snorkeling from Reykjavík</Link> and <Link href="/self-drive">self-drive tours</Link>.</p>,
    plain: 'You can drive to Thingvellir and meet the operator, or book a tour with Reykjavík pickup. Adventure Vikings describes the drive from Reykjavík accommodation to Silfra as about 45 minutes.',
  },
];

export const toursFaqs: FaqItem[] = [
  {
    question: 'What kinds of Silfra fissure tours can I compare?',
    answer: <p>This catalog lists snorkeling, scuba diving, self-drive meetings, Reykjavík pickup, Golden Circle combinations, other combination days and private trips. Filter the list, or open the dedicated pages for <Link href="/snorkeling">Silfra snorkeling</Link> and <Link href="/diving">Silfra diving</Link>.</p>,
    plain: 'This catalog lists snorkeling, scuba diving, self-drive meetings, Reykjavík pickup, Golden Circle combinations, other combination days and private trips.',
  },
  {
    question: 'Should I book a Silfra tour with pickup or meet at Thingvellir?',
    answer: <p>Self-drive tours are usually shorter because they skip the capital transfer. Pickup tours collect guests in Reykjavík. See <Link href="/getting-there">how to get to Silfra</Link> before you choose.</p>,
    plain: 'Self-drive tours are usually shorter because they skip the capital transfer. Pickup tours collect guests in Reykjavík.',
  },
  {
    question: 'Can I compare two or three Silfra tours side by side?',
    answer: <p>Yes. Use <Link href="/compare">Compare Silfra tours</Link> to check activity, meeting point, suit, photos, duration and starting cost.</p>,
    plain: 'Yes. The comparison page lets you check activity, meeting point, suit, photos, duration and starting cost for up to three tours.',
  },
];

export const snorkelingFaqs: FaqItem[] = [
  {
    question: 'What is included on a Silfra snorkeling tour?',
    answer: <p>Most shared listings include a guide, snorkeling equipment and a thermal suit. Underwater photos, Reykjavík pickup and entrance fees vary by operator. Check each card before you book.</p>,
    plain: 'Most shared listings include a guide, snorkeling equipment and a thermal suit. Underwater photos, Reykjavík pickup and entrance fees vary by operator.',
  },
  {
    question: 'Should I choose a drysuit or wetsuit for Silfra snorkeling?',
    answer: <p>Some operators sell dedicated drysuit or wetsuit tours. Compare the differences on the <Link href="/drysuit-vs-wetsuit">Silfra drysuit vs wetsuit</Link> page.</p>,
    plain: 'Some operators sell dedicated drysuit or wetsuit tours.',
  },
  {
    question: 'How long is Silfra snorkeling?',
    answer: <p>Shared meet-on-location snorkeling tours often last about 2.5 to 3 hours. Adventure Vikings says guests spend around 30–40 minutes in the water. Pickup tours usually last longer because they include the drive.</p>,
    plain: 'Shared meet-on-location snorkeling tours often last about 2.5 to 3 hours. Adventure Vikings says guests spend around 30–40 minutes in the water.',
  },
  {
    question: 'Can I snorkel Silfra without a tour from Reykjavík?',
    answer: <p>Yes. Several shared listings are self-drive tours that meet at Thingvellir. See <Link href="/self-drive">Silfra snorkeling self drive</Link> if you will arrange your own transport.</p>,
    plain: 'Yes. Several shared listings are self-drive tours that meet at Thingvellir.',
  },
];

export const divingFaqs: FaqItem[] = [
  {
    question: 'What certification do I need to dive Silfra?',
    answer: <p>The current diving listings require scuba certification and recent drysuit diving experience. Exact proof differs by operator. Read the listing and the <Link href="/requirements">Silfra diving requirements</Link> before booking.</p>,
    plain: 'The current diving listings require scuba certification and recent drysuit diving experience.',
  },
  {
    question: 'How much does Silfra diving cost?',
    answer: <p>Current diving starting prices begin around {diveFrom} per person. See dated amounts on the <Link href="/prices">tour prices</Link> page.</p>,
    plain: `Current diving starting prices begin around ${diveFrom} per person.`,
  },
  {
    question: 'Can I dive Silfra from Reykjavík?',
    answer: <p>Yes. Current scuba listings include meet-on-location dives at Thingvellir and at least one Reykjavík pickup dive. Compare the meeting point on each card.</p>,
    plain: 'Yes. Current scuba listings include meet-on-location dives at Thingvellir and at least one Reykjavík pickup dive.',
  },
  {
    question: 'Is Silfra diving the same as Silfra snorkeling?',
    answer: <p>No. Snorkeling does not require scuba certification on the current listings. Diving is a separate product with certification and drysuit-experience rules. Compare <Link href="/snorkeling">Silfra snorkeling</Link> if you do not plan to scuba dive.</p>,
    plain: 'No. Snorkeling does not require scuba certification on the current listings. Diving is a separate product with certification and drysuit-experience rules.',
  },
];

export const selfDriveFaqs: FaqItem[] = [
  {
    question: 'Where do self-drive Silfra snorkeling tours meet?',
    answer: <p>Most operators ask guests to park at Thingvellir P5 and walk to the Silfra meeting area. Confirm the exact arrival time on the listing. See <Link href="/getting-there">how to get to Silfra</Link>.</p>,
    plain: 'Most operators ask guests to park at Thingvellir P5 and walk to the Silfra meeting area.',
  },
  {
    question: 'Is self-drive Silfra snorkeling cheaper than a pickup tour?',
    answer: <p>Self-drive tours are usually shorter and skip the Reykjavík transfer, so the starting price is often lower. Parking fees may still apply. Compare dated amounts on the <Link href="/prices">Silfra snorkeling cost</Link> page.</p>,
    plain: 'Self-drive tours are usually shorter and skip the Reykjavík transfer, so the starting price is often lower. Parking fees may still apply.',
  },
  {
    question: 'Do self-drive Silfra tours include underwater photos?',
    answer: <p>Some do and some do not. Check the photo status on each card before you book.</p>,
    plain: 'Some self-drive Silfra tours include underwater photos and some do not.',
  },
];

export const reykjavikFaqs: FaqItem[] = [
  {
    question: 'How long is the drive from Reykjavík to Silfra?',
    answer: <p>Adventure Vikings describes the drive from Reykjavík accommodation to Silfra as about 45 minutes. Pickup tours usually last longer than meet-on-location trips because they include that transfer.</p>,
    plain: 'Adventure Vikings describes the drive from Reykjavík accommodation to Silfra as about 45 minutes.',
  },
  {
    question: 'Do Silfra snorkeling tours from Reykjavík include hotel pickup?',
    answer: <p>Pickup areas differ by operator. Confirm the exact Reykjavík pickup point on the listing you choose.</p>,
    plain: 'Pickup areas differ by operator. Confirm the exact Reykjavík pickup point on the listing you choose.',
  },
  {
    question: 'Can I combine Silfra snorkeling from Reykjavík with the Golden Circle?',
    answer: <p>Yes. Dedicated Golden Circle combinations start in the capital. Compare them on the <Link href="/golden-circle">Golden Circle and Silfra snorkeling</Link> page.</p>,
    plain: 'Yes. Dedicated Golden Circle combinations start in Reykjavík.',
  },
];

export const goldenCircleFaqs: FaqItem[] = [
  {
    question: 'Does a Golden Circle tour always include Silfra snorkeling?',
    answer: <p>No. Some Golden Circle listings visit or stop at Silfra without including snorkeling tickets. North Escape’s private Golden Circle itinerary lists Silfra snorkeling tickets as excluded. Check what the price includes.</p>,
    plain: 'No. Some Golden Circle listings visit or stop at Silfra without including snorkeling tickets.',
  },
  {
    question: 'Are there shared Golden Circle and Silfra snorkeling tours?',
    answer: <p>Yes. Troll Expeditions sells a shared Golden Circle day with Silfra snorkeling and free photos. Two other dedicated combinations on this site are private.</p>,
    plain: 'Yes. Troll Expeditions sells a shared Golden Circle day with Silfra snorkeling and free photos.',
  },
  {
    question: 'Do Golden Circle Silfra tours start in Reykjavík?',
    answer: <p>The dedicated Golden Circle combinations currently listed on this site start in Reykjavík. Confirm pickup details on the listing.</p>,
    plain: 'The dedicated Golden Circle combinations currently listed on this site start in Reykjavík.',
  },
];

export const comboFaqs: FaqItem[] = [
  {
    question: 'What can I combine with Silfra snorkeling?',
    answer: <p>Current combination listings pair Silfra snorkeling with the Golden Circle, the Raufarhólshellir lava tunnel, Sky Lagoon or FlyOver Iceland. See also <Link href="/golden-circle">Golden Circle and Silfra snorkeling</Link>.</p>,
    plain: 'Current combination listings pair Silfra snorkeling with the Golden Circle, a lava tunnel, Sky Lagoon or FlyOver Iceland.',
  },
  {
    question: 'Are Silfra combination tours longer than a Silfra-only snorkel?',
    answer: <p>Yes. Combination tours usually last longer and cost more than a standalone Silfra snorkel. Confirm which extras are included and how you will travel between stops.</p>,
    plain: 'Yes. Combination tours usually last longer and cost more than a standalone Silfra snorkel.',
  },
  {
    question: 'Do combination tours include Reykjavík pickup?',
    answer: <p>Some start in Reykjavík, some are self-drive, and some offer optional transfer. Check the meeting point on each card.</p>,
    plain: 'Some combination tours start in Reykjavík, some are self-drive, and some offer optional transfer.',
  },
];

export const privateFaqs: FaqItem[] = [
  {
    question: 'Are there private Silfra snorkeling tours?',
    answer: <p>Yes. Adventure Vikings sells a private meet-on-location snorkel for up to 6 people. Other private listings on this site are Golden Circle days from Reykjavík.</p>,
    plain: 'Yes. Adventure Vikings sells a private meet-on-location snorkel for up to 6 people. Other private listings on this site are Golden Circle days from Reykjavík.',
  },
  {
    question: 'Is a private Silfra tour priced per person?',
    answer: <p>Private listings are often priced for a group or vehicle, or as a private Golden Circle day. Check the unit on the card rather than assuming a per-person snorkeling price.</p>,
    plain: 'Private listings are often priced for a group or vehicle, or as a private Golden Circle day.',
  },
  {
    question: 'Does every private Silfra tour include snorkeling tickets?',
    answer: <p>No. North Escape’s private Golden Circle itinerary lists Silfra snorkeling tickets as excluded. Confirm whether the water activity is included before you book.</p>,
    plain: 'No. At least one private Golden Circle listing excludes Silfra snorkeling tickets.',
  },
];

export const suitFaqs: FaqItem[] = [
  {
    question: 'Is a drysuit or wetsuit better for Silfra snorkeling?',
    answer: <p>Most shared snorkeling operators on this site include a drysuit. Adventure Vikings also sells dedicated wetsuit tours. A drysuit is worn over clothing; wetsuit listings ask guests to bring a swimsuit and towel.</p>,
    plain: 'Most shared snorkeling operators on this site include a drysuit. Adventure Vikings also sells dedicated wetsuit tours.',
  },
  {
    question: 'Which operators offer Silfra wetsuit snorkeling?',
    answer: <p>Adventure Vikings currently sells separate wetsuit and drysuit snorkeling tours, both from Reykjavík and as meet-on-location trips.</p>,
    plain: 'Adventure Vikings currently sells separate wetsuit and drysuit snorkeling tours.',
  },
  {
    question: 'Can I choose the suit on a private Silfra tour?',
    answer: <p>Private Adventure Vikings combinations list “wetsuit or dry suit,” so the suit is chosen with the operator rather than fixed in the listing title.</p>,
    plain: 'Private Adventure Vikings combinations list a wetsuit or dry suit, so the suit is chosen with the operator.',
  },
];

export const requirementsFaqs: FaqItem[] = [
  {
    question: 'Do I need to know how to swim to snorkel Silfra?',
    answer: <p>Yes. Current snorkeling listings say guests must be able to swim and feel comfortable in water. Several operators also require participants to understand English safety instructions.</p>,
    plain: 'Yes. Current snorkeling listings say guests must be able to swim and feel comfortable in water.',
  },
  {
    question: 'What is the minimum age for Silfra snorkeling?',
    answer: <p>Several current snorkeling listings set a minimum age of 12. Age, height and weight limits still differ by operator, so check the tour you plan to book.</p>,
    plain: 'Several current snorkeling listings set a minimum age of 12. Age, height and weight limits still differ by operator.',
  },
  {
    question: 'Can I wear glasses while snorkeling in Silfra?',
    answer: <p>Glasses usually cannot be worn under the mask. Contact lenses or a prescription mask are the usual alternatives listed by operators.</p>,
    plain: 'Glasses usually cannot be worn under the mask. Contact lenses or a prescription mask are the usual alternatives.',
  },
  {
    question: 'What do I need to dive Silfra?',
    answer: <p>Current diving listings require scuba certification and recent drysuit experience. DIVE.IS and Arctic Adventures publish different proof rules. See the diving section on this page and the <Link href="/diving">Silfra diving</Link> listings.</p>,
    plain: 'Current diving listings require scuba certification and recent drysuit experience. Proof rules differ by operator.',
  },
];

export const pricesFaqs: FaqItem[] = [
  {
    question: 'How much does Silfra snorkeling cost?',
    answer: <p>Shared snorkeling starting prices currently begin around {snorkelFrom} per person. The table on this page shows dated Viator starting prices converted to US dollars.</p>,
    plain: `Shared snorkeling starting prices currently begin around ${snorkelFrom} per person.`,
  },
  {
    question: 'How much does Silfra diving cost?',
    answer: <p>Current diving starting prices begin around {diveFrom} per person. Diving is a separate product from snorkeling.</p>,
    plain: `Current diving starting prices begin around ${diveFrom} per person.`,
  },
  {
    question: 'Are Silfra tour prices per person?',
    answer: <p>Shared snorkeling and diving listings on this site are usually priced per person. Private and vehicle-priced tours are shown with their listing unit. Parking, lunch and optional photos can add to the total.</p>,
    plain: 'Shared snorkeling and diving listings are usually priced per person. Private and vehicle-priced tours use their listing unit.',
  },
];

export const gettingThereFaqs: FaqItem[] = [
  {
    question: 'Where is Silfra and how do I get there?',
    answer: <p>Silfra is inside Thingvellir National Park. Current tours either meet at the fissure or collect guests in Reykjavík.</p>,
    plain: 'Silfra is inside Thingvellir National Park. Current tours either meet at the fissure or collect guests in Reykjavík.',
  },
  {
    question: 'Where do I park for a self-drive Silfra tour?',
    answer: <p>Meet-on-location operators commonly tell guests to park at Thingvellir P5 and walk to the smaller car park with the snorkel and dive vans. Arrive early: several listings ask for 10 to 20 minutes before the start time.</p>,
    plain: 'Meet-on-location operators commonly tell guests to park at Thingvellir P5 and walk to the smaller car park with the snorkel and dive vans.',
  },
  {
    question: 'Is Thingvellir parking included in Silfra tours?',
    answer: <p>Several self-drive listings exclude Thingvellir parking fees. Some snorkeling listings include the Silfra entrance fee. Check the exclusions on the tour you book.</p>,
    plain: 'Several self-drive listings exclude Thingvellir parking fees. Some snorkeling listings include the Silfra entrance fee.',
  },
];

export const bestTimeFaqs: FaqItem[] = [
  {
    question: 'What is the best time of year to snorkel Silfra?',
    answer: <p>Current operator listings sell Silfra snorkeling as a dated activity rather than a single peak month. This site does not publish a best month because the current operator data does not establish one.</p>,
    plain: 'Current operator listings sell Silfra snorkeling as a dated activity rather than a single peak month.',
  },
  {
    question: 'Can you snorkel Silfra in winter?',
    answer: <p>Current listings sell Silfra as a cold-water activity in the seasons they cover. Arctic Adventures notes that winter dive departures may be reduced to one dive if the temperature falls below 0°C. Self-drive listings also warn guests to stick to main roads in winter.</p>,
    plain: 'Current listings sell Silfra as a cold-water activity in the seasons they cover. Winter dive departures may be reduced if the temperature falls below 0°C.',
  },
  {
    question: 'How long are you in the water at Silfra?',
    answer: <p>Adventure Vikings says guests spend around 30–40 minutes in the water. The full tour is longer because it includes fitting the suit and the briefing.</p>,
    plain: 'Adventure Vikings says guests spend around 30–40 minutes in the water.',
  },
];

export const compareFaqs: FaqItem[] = [
  {
    question: 'What should I compare before booking a Silfra tour?',
    answer: <p>Compare snorkeling or diving, self-drive or Reykjavík pickup, suit type, shared or private format, combination stops, underwater photos, duration, starting price and participation requirements.</p>,
    plain: 'Compare snorkeling or diving, meeting point, suit type, shared or private format, combination stops, photos, duration, price and requirements.',
  },
  {
    question: 'How many Silfra tours can I compare at once?',
    answer: <p>You can compare up to three reviewed Silfra tours side by side on this page.</p>,
    plain: 'You can compare up to three reviewed Silfra tours side by side.',
  },
];

export const planFaqs: FaqItem[] = [
  {
    question: 'How does the Silfra trip planner work?',
    answer: <p>Choose snorkeling or diving, self-drive or Reykjavík pickup, shared or private, and a budget. The planner then shows matching reviewed tours. Suit, photos and combination format can still be compared on the tour cards and on <Link href="/tours">Silfra fissure tours</Link>.</p>,
    plain: 'Choose snorkeling or diving, self-drive or Reykjavík pickup, shared or private, and a budget. The planner then shows matching reviewed tours.',
  },
  {
    question: 'Can the planner find Silfra diving tours?',
    answer: <p>Yes. Set Activity to Diving. Current diving listings require scuba certification and recent drysuit experience. Read <Link href="/requirements">Silfra snorkeling and diving requirements</Link> before you book.</p>,
    plain: 'Yes. Set Activity to Diving. Current diving listings require scuba certification and recent drysuit experience.',
  },
];
