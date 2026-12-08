"use strict";
(function(){
const IMG={"hero_collage":"/assets/hero_collage.0c4c1df4.jpg","camp_god":"/assets/camp_god.d2dd4973.jpg","camp_future":"/assets/camp_future.9e2e7079.jpg","camp_body":"/assets/camp_body.81377edf.jpg","moon_detail":"/assets/moon_detail.d09c6dfd.jpg","spines_stack":"/assets/spines_stack.6982189f.jpg","life_body":"/assets/life_body.4bbd963b.jpg","life_god":"/assets/life_god.2fabce7c.jpg","life_future":"/assets/life_future.ae1726a8.jpg","desk_god":"/assets/desk_god.51e15911.jpg","still_god":"/assets/still_god.5e6d02f4.jpg","belongs_body":"/assets/belongs_body.17ebee8b.jpg","belongs_future":"/assets/belongs_future.ece12b44.jpg","belongs_god":"/assets/belongs_god.b56d2b46.jpg","cover_body":"/assets/cover_body.ef711b9f.webp","cover_future":"/assets/cover_future.5f3e6886.webp","cover_god":"/assets/cover_god.2eb1f9f1.webp","spread_daily_body":"/assets/spread_daily_body.4f31809d.jpg","spread_daily_future":"/assets/spread_daily_future.ab3ae554.jpg","spread_daily_god":"/assets/spread_daily_god.45bcf9f5.jpg","spread_deep_body":"/assets/spread_deep_body.c3f14e0d.jpg","spread_deep_future":"/assets/spread_deep_future.4b7ceb1f.jpg","spread_deep_god":"/assets/spread_deep_god.bd7e2559.jpg","spread_full_body":"/assets/spread_full_body.7a49d94c.jpg","spread_full_future":"/assets/spread_full_future.043b4cbb.jpg","spread_full_god":"/assets/spread_full_god.b96f410f.jpg","spread_review_body":"/assets/spread_review_body.f87c489f.jpg","spread_review_future":"/assets/spread_review_future.7360772f.jpg","spread_review_god":"/assets/spread_review_god.c3f26cb0.jpg","trio_covers":"/assets/trilogy-menu.webp","wrap_body":"/assets/wrap_body.1db9d785.jpg","wrap_future":"/assets/wrap_future.ac1e3d55.jpg","wrap_god":"/assets/wrap_god.d9cba3b1.jpg"};
const ROUTES=[{"id":"home","path":"/","title":"Letters to God | Prayer journals dated to the moon","desc":"Hardcover prayer journals that turn with the moon. One command of Jesus a week, 48 in all, printed to order with your name and your start date.","img":"trio_covers"},{"id":"shop","path":"/shop/","title":"Shop the journals | Letters to God","desc":"Three hardcover journals and a set, from $28. Each is printed to order with your name and dates set to the real phases of the moon.","img":"trio_covers"},{"id":"pdp-god","path":"/books/letters-to-god/","title":"Letters to God, Volume I | Letters to God","desc":"A moon-dated prayer journal for honest letters to God, with a command of Jesus and a writing prompt each week. From $28.","img":"cover_god"},{"id":"pdp-future","path":"/books/letters-to-future-me/","title":"Letters to Future Me, Volume II | Letters to God","desc":"A moon-dated journal of letters to your future self. Record what you hoped for and how you changed, one week at a time. From $28.","img":"cover_future"},{"id":"pdp-body","path":"/books/letters-to-my-body/","title":"Letters to My Body, Volume III | Letters to God","desc":"A moon-dated prayer journal that helps you put what you carry in your body into words. From $28.","img":"cover_body"},{"id":"pdp-set","path":"/books/the-trilogy/","title":"The trilogy, all three volumes | Letters to God","desc":"All three volumes at twelve moons each: one year, three ways to write it. $129 for three separate books, against $144 apart.","img":"trio_covers"},{"id":"about","path":"/about/","title":"About | Letters to God","desc":"Letters to God is a NO PARADE journal from Bayonne, New Jersey. Why procession not parade, why the moon, why 48 commands, why three volumes.","img":"trio_covers"},{"id":"faqs","path":"/faqs/","title":"FAQs | Letters to God","desc":"Answers on personalizing, start dates, the 48 commands, shipping and returns.","img":"trio_covers"},{"id":"delivery","path":"/delivery-and-returns/","title":"Delivery and returns | Letters to God","desc":"How printing and shipping work, what to expect, and what we do if something arrives wrong.","img":"trio_covers"},{"id":"terms","path":"/terms/","title":"Terms of sale | Letters to God","desc":"The terms that apply to orders placed on this store.","img":"trio_covers"},{"id":"privacy","path":"/privacy/","title":"Privacy | Letters to God","desc":"What we collect, who handles it, and how to ask us to delete it.","img":"trio_covers"},{"id":"contact","path":"/contact/","title":"Contact | Letters to God","desc":"Write to us about an order, a gift, a bulk purchase or anything else.","img":"trio_covers"},{"id":"thank-you","path":"/thank-you/","title":"Thank you | Letters to God","desc":"Your order is in. Here is what happens next.","img":"trio_covers","noindex":true}];
const FAQ=[{"group":"Ordering and personalizing","items":[{"q":"Is every copy really different?","a":"Yes. Your name is printed on the belongs-to page, and every station is dated to the real phases of the moon, counted from your start date in your time zone. Two people who order on different days hold different books."},{"q":"How do I choose a start date?","a":"Pick the day you would like to begin. Your first station is the next New Moon on or after that date, and the rest follow the moon. We suggest a date two weeks out, so the book reaches you before the first station arrives."},{"q":"What if I start late, or fall behind?","a":"There is no wrong pace. Skip a station, write in the margins, come back at the next New Moon. Some weeks you will fill a page and some weeks a line."},{"q":"Can I order one for someone else?","a":"Yes. Type their name, choose a date on or after they will receive it, and the book is theirs. A cart can hold several books, each with its own name and dates. Each checkout ships to one address, so books going to different homes need separate orders."},{"q":"Can I change an order after I pay?","a":"Write to us as soon as you can. Your files are made after payment and go to print within a day or so; before that we can fix a name or a date, and after that we cannot."}]},{"group":"The books","items":[{"q":"Which volume should I begin with?","a":"Letters to God if you want to write directly to God about what’s happening in your life. Letters to Future Me if you want to leave your future self a record of the choices you’re making now. Letters to My Body if you want to begin prayer with what you feel in your body. Most people begin with twelve moons; three and six moons are the first part of the same sequence."},{"q":"What is the difference between one deep prompt and seven short lines?","a":"One deep prompt gives you a single prompt each week and a ruled page to answer it. Seven short lines gives you one short line for each day of the week, dated in the margin, for people who want a small daily habit instead of a weekly sit-down. The commands and the moon dates are the same either way."},{"q":"What are the 48 commands?","a":"They are commands Jesus gave, gathered into a list of 48 and printed in the King James words: Repent, Follow Me, Rejoice, and on through the Sermon on the Mount and beyond. Forty-four come from Matthew, three from Luke and one from John. The list follows a compilation by NewStart Discipleship. Four stations a moon over twelve moons gives one command for each week of the year. Four midpoints a moon ask what changed."},{"q":"What are the midpoints?","a":"Between each pair of stations the moon is a crescent or a gibbous: waxing crescent, waxing gibbous, waning gibbous and waning crescent. Each is a midpoint, halfway in time between the two stations on either side. Each moon has one review spread, right after its opening, with a dated panel for every midpoint that asks what has changed since the station before. The midpoints carry no new command, so the 48 commands are still used once each."},{"q":"Do I need to belong to a church, or agree with everything?","a":"The books are built on the words of Jesus, so they are Christian at the centre. They do not tell you what to conclude. Every prompt is a question, or an instruction to write, and the answers are yours."},{"q":"How are the moon dates worked out?","a":"From standard astronomical formulas for the New Moon, First Quarter, Full Moon and Last Quarter, accurate to within minutes. The phase happens at one moment everywhere; the calendar date it falls on depends on your time zone, so we print it in yours. The four midpoints are dated halfway in time between the two phases on either side."},{"q":"Does the three-volume set come boxed?","a":"No. It ships as three separate books, each at twelve moons, for $129 against $144 apart."}]},{"group":"Shipping and returns","items":[{"q":"Where do you ship?","a":"The United States for now. The King James text is public domain in the United States and not everywhere else, and we are keeping to where we are sure."},{"q":"How long will it take?","a":"Every book is printed after you order it. Allow about 7 to 14 days from order to your door, and you will get a tracking link by email once it ships."},{"q":"What if my book arrives damaged or misprinted?","a":"Write to us within 30 days with a photo and your order number. We will replace it at no cost."},{"q":"Can I return a book I no longer want?","a":"Because each book is printed with your name and your dates, we cannot take back a book for a change of mind. If something is wrong with it, we will make it right."},{"q":"Do you charge sales tax?","a":"Where the law requires it, tax is calculated at checkout before you pay."}]},{"group":"Payment","items":[{"q":"How do I pay, and is it safe?","a":"Checkout is handled by Stripe. Your card details go to Stripe and never touch this site or our servers."}]}];
const DATA={"vol":{"god":{"title":"Letters to God","roman":"I","deep":"Name one direction you have been facing that is not toward Him. Write it plainly, the way you would report it to someone who already knows. Then write what turning would look like by Friday: one step small enough to be seen.","daily":["Name the direction I was facing this morning.","What did I choose today that I would not sign my name to?","Write the turn in one sentence.","Where is the smallest place I can turn today?","What am I still defending?","What did turning cost me, and what did it return?","Dear God, the thing I am done carrying is..."]},"future":{"title":"Letters to Future Me","roman":"II","deep":"Write to the you who will read this a year from now. Name the direction you are turning from today, and describe the person who has kept walking the other way. Tell them what the first week felt like, so they remember it was hard and it was worth it.","daily":["What am I turning from, as of today?","What will I be glad, later, to have changed now?","Date this turn. Describe it in one line.","What would the next me thank me for stopping?","What is the smallest proof that I turned today?","Write the sentence I want to find here in a year.","Dear Future Me, I turned from..."]},"body":{"title":"Letters to My Body","roman":"III","deep":"Turning is a physical act. Stand and turn your whole body slowly toward something you have been avoiding, then sit and write what your body did: the breath, the jaw, the stomach. Then write what it would take for your body to turn the rest of the way.","daily":["Where in my body do I feel what I am avoiding?","Turn my shoulders. What changes in my breath?","Where do I brace before I do what is right?","What does my body do when I lie to myself?","Stand. Face the other way. What do I feel?","What did my body know before my mind did?","Dear Body, I am turning toward..."]}},"names":[[1,"Repent","Matthew 4:17"],[2,"Follow Me","Matthew 4:19"],[3,"Rejoice","Matthew 5:12"],[4,"Let Your Light Shine","Matthew 5:16"],[5,"Honor God’s Law","Matthew 5:17-19"],[6,"Be Reconciled","Matthew 5:24-25"],[7,"Do Not Lust","Matthew 5:28-30"],[8,"Keep Your Word","Matthew 5:37"],[9,"Go the Second Mile","Matthew 5:38-42"],[10,"Love Your Enemies","Matthew 5:44"],[11,"Be Perfect","Matthew 5:48"],[12,"Practice Secret Disciplines","Matthew 6:3-4, 6, 17-18"],[13,"Lay Up Treasures in Heaven","Matthew 6:19-21"],[14,"Seek God’s Kingdom","Matthew 6:33"],[15,"Judge Not","Matthew 7:1-2"],[16,"Do Not Throw Pearls to Pigs","Matthew 7:6"],[17,"Ask, Seek, Knock","Matthew 7:7-8"],[18,"Do Unto Others","Matthew 7:12"],[19,"Choose the Narrow Way","Matthew 7:13-14"],[20,"Beware of False Prophets","Matthew 7:15"],[21,"Pray for Laborers","Matthew 9:38"],[22,"Be Wise as Serpents","Matthew 10:16"],[23,"Fear Not","Matthew 10:28"],[24,"Hear God’s Voice","Matthew 11:15"],[25,"Take My Yoke","Matthew 11:29"],[26,"Honor Your Parents","Matthew 15:4"],[27,"Beware of Leaven","Matthew 16:6"],[28,"Deny Yourself","Matthew 16:24"],[29,"Do Not Despise Little Ones","Matthew 18:10"],[30,"Go to Offenders","Matthew 18:15"],[31,"Beware of Covetousness","Luke 12:15"],[32,"Forgive Offenders","Matthew 18:21-22"],[33,"Honor Marriage","Matthew 19:6"],[34,"Be a Servant","Matthew 20:26-27"],[35,"Be a House of Prayer","Matthew 21:13"],[36,"Ask in Faith","Matthew 21:21-22"],[37,"Bring in the Poor","Luke 14:12-14"],[38,"Render to Caesar","Matthew 22:19-21"],[39,"Love the Lord","Matthew 22:37"],[40,"Love Your Neighbor","Matthew 22:39"],[41,"Await My Return","Matthew 24:42-44"],[42,"Celebrate the Lord’s Supper","Matthew 26:26-27"],[43,"Watch and Pray","Matthew 26:41"],[44,"Feed My Sheep","John 21:15-16"],[45,"Baptize My Disciples","Matthew 28:19"],[46,"Teach Them to Obey My Commands","Matthew 28:20"],[47,"Receive God’s Power","Luke 24:49"],[48,"Make Disciples","Matthew 28:19-20"]]};
const CONFIG=Object.assign({endpoint:"",legalDraft:true,leadTime:"7 to 14 days",prices:{3:28,6:38,12:48,set:129},pages:{3:56,6:100,12:172},ship:{base:5,extra:2},limits:{lines:6,qty:10,books:12}},window.LTG_CONFIG||{});
// Lunar phases, Meeus "Astronomical Algorithms" ch. 49 (main + planetary terms). Accurate to a few minutes.
const RAD = Math.PI / 180;
const sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD);
function phaseJDE(k, ph) {            // k integer = new moon index; ph 0 new, .25 first quarter, .5 full, .75 last quarter
  k = k + ph;
  const T = k / 1236.85;
  let J = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T - 0.00000015 * T ** 3 + 0.00000000073 * T ** 4;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M = 2.5534 + 29.1053567 * k - 0.0000014 * T * T - 0.00000011 * T ** 3;
  const Mp = 201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3 - 0.000000058 * T ** 4;
  const F = 160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3 + 0.000000011 * T ** 4;
  const O = 124.7746 - 1.56375588 * k + 0.0020672 * T * T + 0.00000215 * T ** 3;
  let c;
  if (ph === 0) c = -0.4072 * sind(Mp) + 0.17241 * E * sind(M) + 0.01608 * sind(2 * Mp) + 0.01039 * sind(2 * F) + 0.00739 * E * sind(Mp - M) - 0.00514 * E * sind(Mp + M) + 0.00208 * E * E * sind(2 * M) - 0.00111 * sind(Mp - 2 * F) - 0.00057 * sind(Mp + 2 * F) + 0.00056 * E * sind(2 * Mp + M) - 0.00042 * sind(3 * Mp) + 0.00042 * E * sind(M + 2 * F) + 0.00038 * E * sind(M - 2 * F) - 0.00024 * E * sind(2 * Mp - M) - 0.00017 * sind(O);
  else if (ph === 0.5) c = -0.40614 * sind(Mp) + 0.17302 * E * sind(M) + 0.01614 * sind(2 * Mp) + 0.01043 * sind(2 * F) + 0.00734 * E * sind(Mp - M) - 0.00515 * E * sind(Mp + M) + 0.00209 * E * E * sind(2 * M) - 0.00111 * sind(Mp - 2 * F) - 0.00057 * sind(Mp + 2 * F) + 0.00056 * E * sind(2 * Mp + M) - 0.00042 * sind(3 * Mp) + 0.00042 * E * sind(M + 2 * F) + 0.00038 * E * sind(M - 2 * F) - 0.00024 * E * sind(2 * Mp - M) - 0.00017 * sind(O);
  else {
    c = -0.62801 * sind(Mp) + 0.17172 * E * sind(M) - 0.01183 * E * sind(Mp + M) + 0.00862 * sind(2 * Mp) + 0.00804 * sind(2 * F) + 0.00454 * E * sind(Mp - M) + 0.00204 * E * E * sind(2 * M) - 0.0018 * sind(Mp - 2 * F) - 0.0007 * sind(Mp + 2 * F) - 0.0004 * sind(3 * Mp) - 0.00034 * E * sind(2 * Mp - M) + 0.00032 * E * sind(M + 2 * F) + 0.00032 * E * sind(M - 2 * F) - 0.00028 * E * E * sind(Mp + 2 * M) + 0.00027 * E * sind(2 * Mp + M) - 0.00017 * sind(O);
    const W = 0.00306 - 0.00038 * E * cosd(M) + 0.00026 * cosd(Mp) - 0.00002 * cosd(Mp - M) + 0.00002 * cosd(Mp + M) + 0.00002 * cosd(2 * F);
    c += ph === 0.25 ? W : -W;
  }
  const A = [299.77 + 0.107408 * k - 0.009173 * T * T, 251.88 + 0.016321 * k, 251.83 + 26.651886 * k, 349.42 + 36.412478 * k, 84.66 + 18.206239 * k,
             141.74 + 53.303771 * k, 207.14 + 2.453732 * k, 154.84 + 7.30686 * k, 34.52 + 27.261239 * k, 207.19 + 0.121824 * k,
             291.34 + 1.844379 * k, 161.72 + 24.198154 * k, 239.56 + 25.513099 * k, 331.55 + 3.592518 * k];
  const K = [0.000325, 0.000165, 0.000164, 0.000126, 0.00011, 0.000062, 0.00006, 0.000056, 0.000047, 0.000042, 0.00004, 0.000037, 0.000035, 0.000023];
  for (let i = 0; i < 14; i++) c += K[i] * sind(A[i]);
  return J + c;
}
const jdeToMs = jde => (jde - 2440587.5) * 86400000 - 69 * 1000;   // TT to UT: about 69 s in 2026
// Four stations per lunation, starting at the first New Moon on or after startMs.
function lunations(startMs, months) {
  let k = Math.floor(((startMs / 86400000 + 2440587.5) - 2451550.09766) / 29.530588861) - 1;
  while (jdeToMs(phaseJDE(k, 0)) < startMs) k++;
  const out = [];
  for (let m = 0; m < months; m++) out.push([0, 0.25, 0.5, 0.75].map(p => jdeToMs(phaseJDE(k + m, p))));
  return out;
}
// Four midpoints per lunation, halfway in time between neighbouring phases: waxing crescent, waxing gibbous, waning gibbous, waning crescent.
function midpoints(startMs, months) {
  const L = lunations(startMs, months + 1);
  return L.slice(0, months).map((r, m) => [0, 1, 2, 3].map(j => (r[j] + (j < 3 ? r[j + 1] : L[m + 1][0])) / 2));
}
if (typeof module !== "undefined") module.exports = { lunations, midpoints };

/* ===== helpers ===== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => "$" + (Math.round(n * 100) / 100).toFixed(Number.isInteger(n) ? 0 : 2);
const SUBT = { god: "a prayer journal in lunar months", future: "a prayer journal written forward in time", body: "a prayer journal for the body that carries you" };
const WHY_MOON = {
  p1: "Eight small moons run across the cover of every Letters journal. Look closely at the first crescent. There is barely a thread of light. For an ancient Hebrew community watching the evening sky, that was enough to mark the beginning of a month. At the new moon, trumpets sounded to call the people to remember God.",
  p2: "Centuries later, a reader opening the Roman Martyrology would announce two dates aloud. One named the day of the civil calendar. The other named the day of the moon. A trace of that second calendar still shapes the Catholic year. Each spring, the Church uses a lunar reckoning to set the date of Easter.",
  p3: () => `We chose the moon for Letters because it gives the writer a reason to return. In ${L("/books/letters-to-god/", "Letters to God")}, you might come back to a prayer you are still waiting to understand. In ${L("/books/letters-to-future-me/", "Letters to Future Me")}, you can leave an ordinary evening on the page for the person you will become. In ${L("/books/letters-to-my-body/", "Letters to My Body")}, you might begin with a thank-you you have owed yourself for years.`,
  end: "When the slim crescent appears again, turn back to the last letter you wrote. See what you would say today." };
const STATION = ["New Moon", "First Quarter", "Full Moon", "Last Quarter"];
const MIDPOINT = ["Waxing crescent", "Waxing gibbous", "Waning gibbous", "Waning crescent"];
const ZONES = [["America/New_York", "Eastern"], ["America/Chicago", "Central"], ["America/Denver", "Mountain"], ["America/Phoenix", "Arizona"],
  ["America/Los_Angeles", "Pacific"], ["America/Anchorage", "Alaska"], ["Pacific/Honolulu", "Hawaii"]];
const zoneName = tz => (ZONES.find(z => z[0] === tz) || [0, tz])[1];
const pad = n => String(n).padStart(2, "0");
const isoLocal = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const plusDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return isoLocal(d); };
function fmt(ms, tz, withTime) {
  let s = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", day: "numeric", month: "short" }).format(ms).replace(",", "");
  if (withTime) s += " · " + new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(ms);
  return s;
}
function guessZone() {
  try { const g = Intl.DateTimeFormat().resolvedOptions().timeZone; if (ZONES.some(z => z[0] === g)) return g; } catch (e) {}
  return "America/New_York";
}
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

/* ===== catalogue ===== */
const PRICE = CONFIG.prices, PAGES = CONFIG.pages;
const shipCost = books => CONFIG.ship.base + CONFIG.ship.extra * (books - 1);
const PROD = {
  god: { key: "god", slug: "letters-to-god", roman: "I", title: "Letters to God", kind: "book",
    tag: "The direct volume", blurb: "Write the prayer you keep starting in your head. Tell God what happened, where you need help, and what you’re ready to do next.", lens: "Direct. You write to God the way you would write to someone who already knows.",
    teaser: "Each week pairs a command of Jesus in the King James words with a prompt for an honest letter to God. Make room for the questions you’ve been avoiding, the thanks you haven’t said, and one small thing you can do this week.",
    statement: "Say it plainly, <em>the way you would to someone who already knows.</em>", cover: "cover_god", wrap: "wrap_god", belongs: "belongs_god" },
  future: { key: "future", slug: "letters-to-future-me", roman: "II", title: "Letters to Future Me", kind: "book",
    tag: "The forward volume", blurb: "Write to the person you’ll be a year from now. Tell them what mattered, what you feared, and what you chose anyway.", lens: "Forward. Every station is a letter to the person you are becoming, dated, and readable a year from now.",
    teaser: "Each week, reflect on a command of Jesus and write to your future self. Capture the decisions and doubts you might forget by the time you know how things turned out.",
    statement: "Write to the person you are becoming, <em>and read it back in a year.</em>", cover: "cover_future", wrap: "wrap_future", belongs: "belongs_future" },
  body: { key: "body", slug: "letters-to-my-body", roman: "III", title: "Letters to My Body", kind: "book",
    tag: "The somatic volume", blurb: "What have you been carrying without putting it into words? Begin your prayer with what your body is already telling you.", lens: "Somatic. The body speaks first: the breath, the jaw, the hands, the gut. Then you write what happened.",
    teaser: "Notice where you brace, what makes you hold your breath, or when your hands soften. Each week pairs a command of Jesus with a writing prompt that starts with what you feel and brings it into prayer.",
    statement: "Your body prays first. <em>Begin there.</em>", cover: "cover_body", wrap: "wrap_body", belongs: "belongs_body" },
  set: { key: "set", slug: "the-trilogy", roman: "I, II, III", title: "The trilogy", kind: "set",
    tag: "All three volumes", lens: "One year, three voices.",
    teaser: "All three volumes at twelve moons each. Write to God in the first, forward in the second and from the body in the third. They ship as three separate books, for less than they cost apart.",
    statement: "One year. <em>Three ways to write it.</em>", cover: "trio_covers" }
};
const ORDER = ["god", "future", "body", "set"];
const prodPath = k => "/books/" + PROD[k].slug + "/";
const ICON = {
  moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/><path d="M9 8h7M9 12h7"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M4 20l1-4L17 4a2 2 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
  box: '<svg viewBox="0 0 24 24"><path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
};
function moonLight(theta, r) {
  const th = ((theta % 360) + 360) % 360, waxing = th <= 180, e = waxing ? th : 360 - th;
  const c = r + 2, k = Math.cos(e * Math.PI / 180), rx = Math.abs(k) * r, sweep = e < 90 ? 0 : 1;
  return {
    d: e < 1 ? "" : `M${c} ${c - r} A${r} ${r} 0 0 1 ${c} ${c + r} A${rx} ${r} 0 0 ${sweep} ${c} ${c - r}Z`,
    transform: waxing ? "" : `translate(${2 * c} 0) scale(-1 1)`
  };
}
function moonSvg(theta, r = 20, animate = false) {
  const c = r + 2, light = moonLight(theta, r);
  const lit = light.d || animate ? `<path d="${light.d}" fill="var(--moon-lit)"${light.transform ? ` transform="${light.transform}"` : ""}/>` : "";
  return `<svg viewBox="0 0 ${2 * c} ${2 * c}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="var(--moon-dark)"/>${lit}<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--moon-line)" stroke-width="1.2"/></svg>`;
}

/* ===== routing (path mode for the real site, hash mode for the single-file preview) ===== */
const MODE = window.__ROUTE_MODE || "path";
function curPath() {
  let p = MODE === "hash" ? (location.hash || "#/").slice(1).split("?")[0] : location.pathname;
  if (!p.startsWith("/")) p = "/" + p;
  return p.endsWith("/") ? p : p + "/";
}
const curQuery = () => new URLSearchParams(MODE === "hash" ? (location.hash.split("?")[1] || "") : location.search.slice(1));
const href = p => (MODE === "hash" ? "#" + p : p);
const L = (p, text, cls) => `<a data-l="${p}" href="${href(p)}"${cls ? ` class="${cls}"` : ""}>${text}</a>`;
const img = (name, alt, extra) => `<img src="${IMG[name]}" alt="${esc(alt)}"${extra || ""}>`;
const routeFor = p => ROUTES.find(r => r.path === p);
function go(p) {
  closeDrawer(); closeNav();
  if (MODE === "hash") { if (location.hash === "#" + p) route(); else location.hash = p; }
  else { if (location.pathname + location.search !== p) history.pushState({}, "", p); route(); }
}
const PAGES_FN = {}, AFTER = {};
let releaseHeroMoon, releaseMoonFilm;
function bindHeroMoon() {
  const moon = $(".moonO");
  if (!moon) return;
  const light = $("path", moon), motion = matchMedia("(prefers-reduced-motion: reduce)");
  const initial = Number(moon.dataset.angle);
  const cycle = 18000;
  let frame, start, visible = false;
  function draw(angle) {
    const phase = moonLight(angle, 50);
    light.setAttribute("d", phase.d);
    light.setAttribute("transform", phase.transform);
  }
  function animate(time) {
    start ??= time;
    draw(initial + ((time - start) % cycle) * 360 / cycle);
    frame = requestAnimationFrame(animate);
  }
  function stop() { cancelAnimationFrame(frame); frame = undefined; }
  function sync() {
    if (motion.matches || !visible) stop();
    else if (frame === undefined) frame = requestAnimationFrame(animate);
    if (motion.matches) { start = undefined; draw(initial); }
  }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  observer.observe(moon);
  motion.addEventListener("change", sync);
  return () => {
    stop();
    observer.disconnect();
    motion.removeEventListener("change", sync);
  };
}
function bindMoonFilm() {
  const film = document.querySelector(".moonfilm");
  if (!film) return;
  const video = film.querySelector("video"), button = film.querySelector("button");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = motion.matches;
  video.muted = true;
  function sync() {
    if (paused || document.hidden) { video.pause(); return; }
    if (!video.hasAttribute("src")) video.src = "/assets/moon-waxing.mp4";
    video.play().catch(label);
  }
  function label() { button.textContent = video.paused ? "Play film" : "Pause film"; }
  button.onclick = () => { paused = !video.paused; sync(); };
  video.onplay = video.onpause = label;
  button.hidden = false;
  function preference() { paused = motion.matches; sync(); }
  motion.addEventListener("change", preference);
  document.addEventListener("visibilitychange", sync);
  sync();
  label();
  return () => {
    motion.removeEventListener("change", preference);
    document.removeEventListener("visibilitychange", sync);
    video.pause();
  };
}
function route() {
  if (releaseHeroMoon) releaseHeroMoon();
  if (releaseMoonFilm) releaseMoonFilm();
  const p = curPath(), r = routeFor(p) || { id: "404", path: p, title: "Page not found | Letters to God", desc: "" };
  const fn = PAGES_FN[r.id] || PAGES_FN["404"];
  const main = $("#main");
  main.innerHTML = fn(r);
  document.title = r.title;
  const md = $('meta[name="description"]'); if (md) md.setAttribute("content", r.desc || "");
  $$(".nav a[data-l]").forEach(a => a.removeAttribute("aria-current"));
  const cur = $(`.nav > a[data-l="${p}"], .navitem > a[data-l="${p}"]`) || (p.startsWith("/books/") && p !== "/books/the-trilogy/" ? $('.navitem > a[data-l="/shop/"]') : null);
  if (cur) cur.setAttribute("aria-current", "page");
  if (AFTER[r.id]) AFTER[r.id](r);
  releaseHeroMoon = bindHeroMoon();
  releaseMoonFilm = bindMoonFilm();
  bindDial();
  initReveals();
  window.scrollTo(0, 0);
  if (typeof onScroll === "function" && !REDUCED) onScroll();
  window.__rendered = r.id;
}

/* ===== chrome: header, footer, drawer ===== */
function nextNewMoon() { return lunations(Date.now(), 1)[0][0]; }
// The moon right now: angle since the last New Moon (0 new, 180 full), how much is lit, and its name.
function moonNow(t = Date.now()) {
  const L2 = lunations(t - 31 * 864e5, 2), news = [L2[0][0], L2[1][0], lunations(t, 1)[0][0]].filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => a - b);
  let prev = news[0], next = news[news.length - 1];
  for (let i = 0; i < news.length - 1; i++) if (news[i] <= t && t < news[i + 1]) { prev = news[i]; next = news[i + 1]; }
  const f = Math.min(1, Math.max(0, (t - prev) / (next - prev))), theta = f * 360, lit = Math.round((1 - Math.cos(theta * Math.PI / 180)) / 2 * 100);
  const names = ["New Moon", "Waxing crescent", "First Quarter", "Waxing gibbous", "Full Moon", "Waning gibbous", "Last Quarter", "Waning crescent"];
  return { theta, lit, name: names[Math.round(f * 8) % 8] };
}
// Next of the four stations (New, First Quarter, Full, Last Quarter) after now.
function nextStation(t = Date.now()) {
  const L2 = lunations(t - 31 * 864e5, 3).flat().map((x, i) => [x, STATION[i % 4]]).filter(x => x[0] > t).sort((a, b) => a[0] - b[0]);
  return { at: L2[0][0], name: L2[0][1] };
}
function countdown(ms) {
  const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return `${pad(d)}D ${pad(h)}H ${pad(m)}M ${pad(x)}S`;
}
const clock = (ms, tz) => new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false, timeZoneName: "short" }).format(ms);
const chars = (t, cls = "ch") => [...t].map((c, i) => c === " " ? `<span class="sp"> </span>` : `<span class="${cls}" style="--i:${i}">${esc(c)}</span>`).join("");
const regs = () => `<i class="rg tl" aria-hidden="true"></i><i class="rg tr" aria-hidden="true"></i><i class="rg bl" aria-hidden="true"></i><i class="rg br" aria-hidden="true"></i>`;
function chrome() {
  const nm = nextNewMoon(), tz = guessZone(), now = moonNow();
  return `<a class="skip" href="#main" data-skip>Skip to content</a>
<div class="mast"><div class="wrap">
  <span>Vol. I &middot; II &middot; III</span>
  <span class="mid">Prayer, dated to the moon</span>
  <span class="live" data-phase><span class="mini">${moonSvg(now.theta, 7)}</span><b data-phase-name>${now.name}</b>&nbsp;&middot;&nbsp;<span data-phase-lit>${now.lit}</span>% lit</span>
</div></div>
<div class="ticker" role="note"><div class="wrap">
  <span class="k">Next New Moon</span><span class="v">${fmt(nm, tz)} &middot; ${clock(nm, tz)}</span>
  <span class="k hide-s">Opens in</span><span class="v cd" data-count="${nm}">${countdown(nm - Date.now())}</span>
  ${L("/shop/", "Start a book on it &rarr;", "go")}
</div></div>
<header class="site"><div class="wrap bar">
  <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
  <a class="brand" data-l="/" href="${href("/")}" aria-label="Letters to God, home"><span class="bm">${moonSvg(now.theta, 11)}</span><span>Letters to God</span></a>
  <nav class="nav" id="nav" aria-label="Main">
    <div class="navhead"><a class="brand" data-l="/" href="${href("/")}"><span class="bm">${moonSvg(now.theta, 11)}</span><span>Letters to God</span></a><button class="x" id="navX" aria-label="Close menu">&times;</button></div>
    <div class="navitem"><a data-l="/shop/" href="${href("/shop/")}"><i>01</i>Shop</a><button class="chev" id="chev" aria-label="Show the volumes" aria-expanded="false">${ICON.chev}</button>
      <div class="mega">${ORDER.map(k => `<a data-l="${prodPath(k)}" href="${href(prodPath(k))}">${img(PROD[k].cover, PROD[k].title, ' loading="lazy"')}<em>${k === "set" ? "I–III" : PROD[k].roman}</em><b>${PROD[k].title}</b><span>${k === "set" ? money(PRICE.set) + " · three books" : "from " + money(PRICE[3])}</span></a>`).join("")}</div></div>
    <a data-l="/books/the-trilogy/" href="${href("/books/the-trilogy/")}"><i>02</i>The trilogy</a><a data-l="/about/" href="${href("/about/")}"><i>03</i>About</a><a data-l="/faqs/" href="${href("/faqs/")}"><i>04</i>FAQs</a><a data-l="/contact/" href="${href("/contact/")}"><i>05</i>Contact</a>
  </nav>
  <button class="cartbtn" id="cartBtn" aria-label="Open cart, 0 items" aria-haspopup="dialog"><span class="lbl">Cart</span><span class="count" data-n="0">0</span></button>
</div></header>
<main id="main" tabindex="-1"></main>
<footer class="site"><div class="wrap">
  <p class="bigsign" aria-hidden="true">${chars("Peace be with you.", "fc")}</p>
  <div class="fgrid">
    <div class="nl"><p class="eyebrow">Letters &middot; occasional</p><p class="msg" style="max-width:38ch">A short note when a new volume or edition ships. Nothing else, and you can leave at any time.</p>
      <form id="nlForm" novalidate><label class="hp" aria-hidden="true">Website<input type="text" name="hp" tabindex="-1" autocomplete="off"></label><input type="email" id="nlEmail" placeholder="you@example.com" autocomplete="email" aria-label="Email address" required><button class="btn" type="submit">Subscribe</button></form>
      <p class="msg" id="nlMsg" role="status"></p></div>
    <div><h4>Shop</h4><ul>${ORDER.map(k => `<li>${L(prodPath(k), PROD[k].title)}</li>`).join("")}<li>${L("/shop/", "All journals")}</li></ul></div>
    <div><h4>Support</h4><ul><li>${L("/faqs/", "FAQs")}</li><li>${L("/delivery-and-returns/", "Delivery and returns")}</li><li>${L("/contact/", "Contact")}</li><li>${L("/terms/", "Terms of sale")}</li><li>${L("/privacy/", "Privacy")}</li></ul></div>
    <div><h4>The journal</h4><ul><li>${L("/about/", "About")}</li><li>${L("/books/the-trilogy/", "The trilogy")}</li></ul></div>
  </div>
  <div class="fbase"><span>&copy; 2026 NO PARADE &middot; Letters to God</span><span>Scripture: King James Version</span><span>United States &middot; USD</span><span data-phase-foot>${moonNow().name} &middot; ${moonNow().lit}% lit</span></div>
</div></footer>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" inert>
  <div class="dhead"><h2 id="drawerTitle">Your cart</h2><button class="x" id="drawerX" aria-label="Close cart">&times;</button></div>
  <div class="dbody" id="cartBody"></div><div class="dfoot" id="cartFoot" hidden></div>
</aside>
<dialog id="dlg"><h3 id="dlgTitle"></h3><p id="dlgBody" class="msg"></p><pre id="dlgPre"></pre><form method="dialog"><button class="btn ghost" value="close">Close</button></form></dialog>
<div class="lightbox" id="lightbox" hidden aria-modal="true" role="dialog" aria-label="Image viewer">
  <div class="lbbar" id="lbBar"></div>
  <button type="button" class="lbx" id="lbClose" aria-label="Close">&times;</button>
  <div class="lbstage" id="lbStage"><img id="lbImg" alt=""></div>
  <button type="button" class="lbnav prev" id="lbPrev" aria-label="Previous image">&lsaquo;</button>
  <button type="button" class="lbnav next" id="lbNext" aria-label="Next image">&rsaquo;</button>
  <div class="lbtext" id="lbText" tabindex="-1"></div>
  <div class="lbfoot"><p class="lbcount" id="lbCount"></p><button type="button" class="lbread" id="lbRead" aria-pressed="false" hidden>Read the page</button></div>
</div>`;
}
function openNav() { $("#nav").classList.add("on"); $("#burger").setAttribute("aria-expanded", "true"); lockScroll("nav"); }
function closeNav() { const n = $("#nav"); if (!n) return; n.classList.remove("on"); $("#burger").setAttribute("aria-expanded", "false"); unlockScroll("nav"); }
let lastFocus = null;
function openDrawer() { lastFocus = document.activeElement; const d = $("#drawer"); d.removeAttribute("inert"); d.classList.add("on"); $("#scrim").classList.add("on"); lockScroll("drawer"); setTimeout(() => $("#drawerX").focus(), 30); }
function closeDrawer() { const d = $("#drawer"); if (!d || !d.classList.contains("on")) return; d.classList.remove("on"); d.setAttribute("inert", ""); $("#scrim").classList.remove("on"); unlockScroll("drawer"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
function toast(t) { const e = document.createElement("div"); e.className = "toast"; e.setAttribute("role", "status"); e.textContent = t; document.body.appendChild(e); setTimeout(() => e.remove(), 2600); }

/* ===== lightbox: swipe between images, pinch or double-tap to zoom ===== */
// iOS Safari ignores overflow:hidden on body, so pin the page in place while a layer is open
let lockY = 0; const LOCKS = new Set();
function lockScroll(who) {
  // the menu keeps its own button in the sticky header, so it only stops the page scrolling; layers that cover the screen pin it
  if (who === "nav") { document.body.classList.add("locked"); return; }
  const was = LOCKS.size; LOCKS.add(who || "x"); if (was) return;
  lockY = window.scrollY; const b = document.body;
  b.classList.add("locked"); b.style.position = "fixed"; b.style.top = -lockY + "px"; b.style.left = "0"; b.style.right = "0";
}
function unlockScroll(who) {
  if (who === "nav") { if (!LOCKS.size) document.body.classList.remove("locked"); return; }
  if (!LOCKS.delete(who || "x") || LOCKS.size) return;
  const b = document.body; b.classList.remove("locked"); b.style.position = b.style.top = b.style.left = b.style.right = "";
  const h = document.documentElement, sb = h.style.scrollBehavior; h.style.scrollBehavior = "auto"; window.scrollTo(0, lockY); h.style.scrollBehavior = sb;
}

// the words on each spread, set as text, so a page can be read on a phone
const VERSE = { repent: ["Repent", "Command 01 of 48", "From that time Jesus began to preach, and to say, Repent: for the kingdom of heaven is at hand.", "Matthew 4:17 (KJV)"],
  rejoice: ["Rejoice", "Command 03 of 48", "Rejoice, and be exceeding glad: for great is your reward in heaven: for so persecuted they the prophets which were before you.", "Matthew 5:12 (KJV)"] };
const FULL = {
  god: ["List three things that happened this week that you did not thank Him for at the time. Write each as a short letter of thanks, dated the day it happened. Notice which one your body remembers first.",
    ["What was hidden at the New Moon that I can see now?", "Where did I pray and feel heard? Where did I pray and feel nothing?", "What do I carry into the waning half?"]],
  future: ["Write a letter of gladness to the you who will need it on a hard day. Fill it with what is good right now, in detail: the room, the people, the small mercies. Seal it, and tell them where to find it.",
    ["What did I want at the New Moon that I see differently now?", "What would I tell the person I was two weeks ago?", "What do I want the person I will be at the next New Moon to remember?"]],
  body: ["Find the place in your body where gladness lives: the chest, the face, the hands. Do one thing today that brings it up, even something small, and write exactly how it felt physically before you write a word about why.",
    ["What did my body tell me this moon before I told anyone else?", "Where did I feel held, and where did I feel braced?", "What does my body ask of the waning half?"]] };
const REVIEW = {
  god: [p => `What has changed since the ${p}, in you or around you? Write what has shifted, even if it is small.`, () => "Where has God felt near since then, and where has He seemed far?"],
  future: [p => `What has changed since the ${p}, and what has stayed exactly the same?`, p => `What would you tell the person who wrote at the ${p}?`],
  body: [p => `What has changed in your body since the ${p}? Sleep, appetite, breath, energy.`, () => "What did your body ask for, and what did you skip?"] };
const DAYS7 = ["Sat 10", "Sun 11", "Mon 12", "Tue 13", "Wed 14", "Thu 15", "Fri 16"];
function spreadOf(item) {
  const src = (item && (item[3] || IMG[item[0]])) || "", m = src.match(/spread_(deep|daily|full|review)_(god|future|body)\./);
  return m ? { kind: m[1], v: m[2] } : null;
}
function spreadText(s) {
  const V = DATA.vol[s.v], mb = (th, name) => `<span class="rp-moon">${moonSvg(th, 10)}<span>${name}</span></span>`;
  const vh = (x, th, name) => `<p class="rp-k">${x[1]}</p><div class="rp-title"><h3>${x[0]}</h3>${mb(th, name)}</div><blockquote>“${x[2]}”<cite>${x[3]}</cite></blockquote>`;
  const head = (l, r) => `<p class="rp-run"><span>${l}</span><span>${r}</span></p>`;
  if (s.kind === "deep") return head("Moon I · Station 1 of 4", "Sat 10 Oct · New Moon") + vh(VERSE.repent, 0, "New Moon") + `<p class="rp-body">${esc(V.deep)}</p><p class="rp-note">Facing page: ruled lines for your letter.</p>`;
  if (s.kind === "daily") return head("Moon I · Station 1 of 4", "Sat 10 Oct · New Moon") + vh(VERSE.repent, 0, "New Moon") + `<ol class="rp-days">${V.daily.map((d, i) => `<li><b>${DAYS7[i]}</b><span>${esc(d)}</span></li>`).join("")}</ol><p class="rp-note">Facing page: ruled lines for the week.</p>`;
  if (s.kind === "full") { const f = FULL[s.v]; return head("Moon I · Station 3 of 4", "Mon 26 Oct · Full Moon") + vh(VERSE.rejoice, 180, "Full Moon") + `<p class="rp-body">${f[0]}</p><h4 class="rp-ih">${moonSvg(180, 9)}<span>Full Moon reflection</span></h4><ol class="rp-qs">${f[1].map(q => `<li>${q}</li>`).join("")}</ol>`; }
  const R = REVIEW[s.v], ph = [["Waxing crescent", "New Moon", "Wed 14 Oct", 45], ["Waxing gibbous", "First Quarter", "Thu 22 Oct", 135], ["Waning gibbous", "Full Moon", "Thu 29 Oct", 225], ["Waning crescent", "Last Quarter", "Thu 5 Nov", 315]];
  return head("Moon I · What changed", "") + ph.map(x => `<section class="rp-ph"><h4 class="rp-ih">${moonSvg(x[3], 9)}<span>${x[0]}</span> <small>Since the ${x[1]} · ${x[2]}</small></h4><p>${R[0](x[1])}</p><p>${R[1](x[1])}</p></section>`).join("");
}

let GAL = [];
let LB = { list: [], i: 0 };
let lastFocusLB = null;
let lbScale = 1, lbTx = 0, lbTy = 0, lbMode = "", lbMoved = false, lbLastTap = 0;
let lbStartX = 0, lbStartY = 0, lbStartDist = 0, lbStartScale = 1, lbStartTx = 0, lbStartTy = 0;
const lbPts = new Map();
function lbApplyTransform() { const im = $("#lbImg"); if (im) im.style.transform = `translate(${lbTx}px,${lbTy}px) scale(${lbScale})`; }
function lbClampPan() {
  const st = $("#lbStage"), im = $("#lbImg"); if (!st || !im) return;
  const sw = st.clientWidth, sh = st.clientHeight, iw = im.clientWidth * lbScale, ih = im.clientHeight * lbScale;
  const mx = Math.max(0, (iw - sw) / 2), my = Math.max(0, (ih - sh) / 2);
  lbTx = Math.min(mx, Math.max(-mx, lbTx)); lbTy = Math.min(my, Math.max(-my, lbTy));
}
function lbRender() {
  const im = $("#lbImg"), item = LB.list[LB.i]; if (!im || !item) return;
  im.src = item[3] || IMG[item[0]]; im.alt = item[1] || "";
  lbScale = 1; lbTx = 0; lbTy = 0; lbApplyTransform();
  $("#lbStage").classList.remove("zoomed");
  $$("#lbBar span").forEach((s, i) => s.classList.toggle("on", i === LB.i));
  $("#lbCount").textContent = `${LB.i + 1} / ${LB.list.length}`;
  const sp = spreadOf(item), lb = $("#lightbox");
  $("#lbRead").hidden = !sp; lb.classList.remove("reading"); $("#lbRead").textContent = "Read the page"; $("#lbRead").setAttribute("aria-pressed", "false");
  $("#lbText").innerHTML = sp ? `<article class="rp ${sp.v}">${spreadText(sp)}</article>` : ""; $("#lbText").scrollTop = 0;
  const multi = LB.list.length > 1;
  $("#lbPrev").hidden = !multi; $("#lbNext").hidden = !multi; $("#lbBar").hidden = !multi;
}
function lbGo(d) { LB.i = (LB.i + d + LB.list.length) % LB.list.length; lbRender(); }
function openLightbox(list, i, read) {
  if (!list || !list.length) return;
  LB = { list, i: i || 0 };
  const lb = $("#lightbox");
  $("#lbBar", lb).innerHTML = list.map(() => "<span></span>").join("");
  lbRender();
  if (read && !$("#lbRead").hidden) { lb.classList.add("reading"); $("#lbRead").textContent = "View the page"; $("#lbRead").setAttribute("aria-pressed", "true"); }
  lb.hidden = false; requestAnimationFrame(() => lb.classList.add("on"));
  lockScroll("lb");
  lastFocusLB = document.activeElement; setTimeout(() => $("#lbClose").focus(), 30);
}
function closeLightbox() {
  const lb = $("#lightbox"); if (!lb || lb.hidden) return;
  lb.classList.remove("on"); unlockScroll("lb");
  setTimeout(() => { lb.hidden = true; }, 220);
  if (lastFocusLB && lastFocusLB.focus) lastFocusLB.focus();
}
const lbDist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function bindLightbox() {
  const stage = $("#lbStage");
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => lbGo(-1));
  $("#lbNext").addEventListener("click", () => lbGo(1));
  $("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });
  stage.addEventListener("pointerdown", e => {
    stage.setPointerCapture(e.pointerId); stage.classList.add("drag");
    lbPts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    lbMoved = false;
    if (lbPts.size === 1) { lbMode = "pan"; lbStartX = e.clientX; lbStartY = e.clientY; lbStartTx = lbTx; lbStartTy = lbTy; }
    else if (lbPts.size === 2) { const [a, b] = [...lbPts.values()]; lbMode = "pinch"; lbStartDist = lbDist(a, b); lbStartScale = lbScale; }
  });
  stage.addEventListener("pointermove", e => {
    if (!lbPts.has(e.pointerId)) return;
    lbPts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (lbMode === "pinch" && lbPts.size === 2) {
      const [a, b] = [...lbPts.values()]; const d = lbDist(a, b);
      lbScale = Math.min(4, Math.max(1, lbStartScale * (d / lbStartDist)));
      lbClampPan(); lbApplyTransform(); stage.classList.toggle("zoomed", lbScale > 1.02);
    } else if (lbMode === "pan") {
      const dx = e.clientX - lbStartX, dy = e.clientY - lbStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) lbMoved = true;
      if (lbScale > 1) { lbTx = lbStartTx + dx; lbTy = lbStartTy + dy; lbClampPan(); lbApplyTransform(); }
      else { lbTx = dx * .5; lbApplyTransform(); }
    }
  });
  function lbEnd(e) {
    lbPts.delete(e.pointerId);
    if (lbPts.size === 0) {
      stage.classList.remove("drag");
      if (lbMode === "pan" && lbScale <= 1) {
        if (lbTx > 70) lbGo(-1); else if (lbTx < -70) lbGo(1); else { lbTx = 0; lbApplyTransform(); }
      }
      if (!lbMoved && lbMode === "pan") {
        const now = Date.now();
        if (now - lbLastTap < 320) { lbScale = lbScale > 1 ? 1 : 2.4; lbClampPan(); lbApplyTransform(); stage.classList.toggle("zoomed", lbScale > 1.02); }
        lbLastTap = now;
      }
      lbMode = "";
    } else if (lbPts.size === 1) {
      const [[, p]] = lbPts; lbMode = "pan"; lbStartX = p.x; lbStartY = p.y; lbStartTx = lbTx; lbStartTy = lbTy;
    }
  }
  stage.addEventListener("pointerup", lbEnd);
  stage.addEventListener("pointercancel", lbEnd);
  stage.addEventListener("wheel", e => { e.preventDefault(); lbScale = Math.min(4, Math.max(1, lbScale - e.deltaY * .0025)); lbClampPan(); lbApplyTransform(); stage.classList.toggle("zoomed", lbScale > 1.02); }, { passive: false });
}
function initReveals() {
  const els = $$(".reveal:not(.in)", $("#main"));
  if (!els.length) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .14, rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
}
function postJSON(path, body) {
  if (!CONFIG.endpoint) return Promise.reject(new Error("preview"));
  return fetch(CONFIG.endpoint.replace(/\/$/, "") + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
    .then(async r => { const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || "Something went wrong."); return j; });
}

/* ===== shared blocks ===== */
const fromPrice = k => (k === "set" ? money(PRICE.set) : "From " + money(PRICE[3]));
function card(k) {
  const p = PROD[k];
  return `<a class="card ${k} reveal" data-l="${prodPath(k)}" href="${href(prodPath(k))}">
    <div class="ctop"><span class="rn" aria-hidden="true">${k === "set" ? "I–III" : p.roman}</span><span class="num">${k === "set" ? "Volumes I, II, III" : "Volume " + p.roman}</span></div>
    <div class="ph">${img(p.cover, k === "set" ? "The three volumes of Letters to God side by side" : p.title + ", Volume " + p.roman, ' loading="lazy"')}${k === "set" ? '<span class="badge">Save $15</span>' : ""}${regs()}</div>
    <h3>${p.title}</h3>
    <p class="sub">${k === "set" ? "One of each, twelve moons apiece, as three separate books." : p.blurb}</p>
    <p class="from"><span class="chip">${fromPrice(k)}</span><span class="arrow" aria-hidden="true">&rarr;</span></p></a>`;
}
function tiles() {
  const t = [["moon", "Dated to the moon", "Four stations a moon (New Moon, First Quarter, Full Moon, Last Quarter) and four midpoints between them that ask what changed. Every date is calculated for your start day and your time zone."],
    ["book", "Forty-eight commands", "One command of Jesus each week, in the King James words. Twelve moons carry all 48, each one once."],
    ["pen", "Room to answer", "A prompt on the left, a ruled page on the right, and a Full Moon page to look back on the weeks behind you."],
    ["box", "Made for you", "Nothing sits on a shelf. Your copy is generated with your name and your dates, then printed and sent."]];
  return `<div class="tiles">${t.map(x => `<div class="tile">${ICON[x[0]]}<h4>${x[1]}</h4><p>${x[2]}</p></div>`).join("")}</div>`;
}
function commandsList() {
  const rows = [];
  for (let m = 0; m < 12; m++) {
    const four = DATA.names.slice(m * 4, m * 4 + 4);
    rows.push(`<tr><td>${m + 1}</td>${four.map(n => `<td><b>${esc(n[1])}</b><small>${esc(n[2])}</small></td>`).join("")}</tr>`);
  }
  const TH = [0, 90, 180, 270];
  const moons = [];
  for (let m = 0; m < 12; m++) moons.push(`<li class="cmoon${m ? "" : " on"}" role="tabpanel"><p class="cmn"><span>Moon</span>${String(m + 1).padStart(2, "0")}</p><ol>${DATA.names.slice(m * 4, m * 4 + 4).map((n, j) => `<li><span class="cph">${moonSvg(TH[j], 9)}<small>${STATION[j]}</small></span><b>${esc(n[1])}</b><em>${esc(n[2])}</em></li>`).join("")}</ol></li>`);
  const picker = `<div class="cpick" role="tablist" aria-label="Choose a moon">${Array.from({ length: 12 }, (_, m) => `<button type="button" role="tab" data-cmoon="${m}" aria-selected="${m ? "false" : "true"}">${String(m + 1).padStart(2, "0")}</button>`).join("")}</div>`;
  const phone = `<div class="cmdphone"><p class="cpk">Choose a moon</p>${picker}<ol class="cmoons">${moons.join("")}</ol></div>`;
  return phone + `<div class="tscroll cmddesk"><table class="tbl cmdtbl"><thead><tr><th>Moon</th>${STATION.map(s => `<th>${s}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}
const accItem = (t, body, open) => `<details${open ? " open" : ""}><summary>${t}</summary><div class="in">${body}</div></details>`;
function faqHtml(groups) {
  return groups.map(g => `<div class="faqgroup"><h2>${esc(g.group)}</h2><div class="acc">${g.items.map(i => accItem(esc(i.q), `<p>${esc(i.a)}</p>`)).join("")}</div></div>`).join("");
}
const crumbs = items => `<nav class="crumbs wrap" aria-label="Breadcrumb">${items.map(i => i[1] ? L(i[1], i[0]) : `<span>${i[0]}</span>`).join(" / ")}</nav>`;
const draftNote = () => CONFIG.legalDraft ? `<p class="draft"><b>Draft.</b> This page is a working draft written for the store. Have it reviewed against your own practices and local law before you take payment, then set <code>legalDraft</code> to <code>false</code> to remove this note.</p>` : "";

/* ===== experience: a contemplative walk through the pages themselves ===== */
const XP = {
  deep: { eyebrow: "Station one of forty-eight", h2: "One command a week, plainly put.", body: "Each station opens with a single command of Jesus, printed in the King James words, beside one prompt. No commentary, nothing to interpret — just the word, and room enough to answer it in your own hand.", cap: "STATION 1 · ONE DEEP PROMPT · A REAL SPREAD" },
  daily: { eyebrow: "For a daily habit", h2: "Or seven lines, one for each day.", body: "Some weeks want a single sitting. Others want a smaller door you can walk through daily. Seven short lines, dated in the margin, carry the same command through the week instead of asking for it all at once.", cap: "STATION 1 · SEVEN DAILY LINES · A REAL SPREAD" },
  full: { eyebrow: "Every twelfth page", h2: "A page to look back on.", body: "At the Full Moon the page turns inward: an opening Psalm, a closing letter, and room to reflect on the moon just past — what four weeks of one command actually did.", cap: "THE FULL MOON REFLECTION · A REAL SPREAD" },
  review: { eyebrow: "Between the stations", h2: "Four midpoints ask what changed.", body: "Halfway between each pair of stations, a dated panel returns to the same question: what has changed since. Not a new command — a record, so a year of writing reads back as change, not only a list of answers.", cap: "THE REVIEW SPREAD · FOUR MIDPOINTS · A REAL SPREAD" }
};
function xpanel(i, o) {
  return `<div class="xpanel reveal${i % 2 ? " flip" : ""}"><div class="xtext"><p class="eyebrow">${o.eyebrow}</p><h3>${o.h2}</h3><p class="body">${o.body}</p>${o.extra || ""}</div>
    <div class="xmedia"><button type="button" class="xzoom" data-img="${o.imgKey}" data-alt="${esc(o.alt)}" aria-label="View this page larger">${img(o.imgKey, o.alt, ' loading="lazy"')}</button><p class="figcap"><span class="chip">${o.cap.split(" · ")[0]}</span> ${o.cap.split(" · ").slice(1).join(" · ")}</p>${/^spread_/.test(o.imgKey) ? `<button type="button" class="readlink" data-read="x" data-img="${o.imgKey}" data-alt="${esc(o.alt)}">Read this page →</button>` : ""}</div></div>`;
}
function experienceSection(k) {
  const p = PROD[k];
  if (k === "set") {
    return `<div class="xp">${["god", "future", "body"].map((x, i) => {
      const v = PROD[x], parts = v.lens.split(". "), head = parts[0] + ".", rest = parts.slice(1).join(". ");
      return xpanel(i, { eyebrow: `Volume ${v.roman} · ${v.title}`, h2: head, body: rest, imgKey: "spread_deep_" + x, alt: "A station spread from " + v.title, cap: `STATION 1 · REPENT · MATTHEW 4:17 · VOLUME ${v.roman}`,
        extra: `<p class="sample" style="margin-top:14px"><b>Station 1 · Repent · Matthew 4:17</b>${esc(DATA.vol[x].deep)}</p>` });
    }).join("")}</div>`;
  }
  const seq = [
    { ...XP.deep, imgKey: "spread_deep_" + k, alt: "A station spread from " + p.title, extra: `<p class="sample" style="margin-top:14px"><b>Station 1 · Repent · Matthew 4:17</b>${esc(DATA.vol[k].deep)}</p>` },
    { ...XP.daily, imgKey: "spread_daily_" + k, alt: "A daily-lines spread from " + p.title, extra: `<ol class="sample" style="margin:14px 0 0;padding-left:14px;list-style-position:inside">${DATA.vol[k].daily.map(d => `<li>${esc(d)}</li>`).join("")}</ol>` },
    { ...XP.full, imgKey: "spread_full_" + k, alt: "The Full Moon reflection spread from " + p.title },
    { ...XP.review, imgKey: "spread_review_" + k, alt: "The review spread from " + p.title }
  ];
  return `<div class="xp">${seq.map((o, i) => xpanel(i, o)).join("")}</div>`;
}

function makingSection(k) {
  const set = k === "set", volume = set ? "god" : k;
  return `<section class="blk mk"><div class="wrap">
    <div class="head reveal"><p class="eyebrow">How it’s made</p><h2>How each copy comes together.</h2></div>
    <div class="making-layout"><figure><img src="${IMG["wrap_" + volume]}" alt="Flat cover artwork for ${PROD[volume].title}, showing the back, spine and front" loading="lazy"><figcaption>${PROD[volume].title} · The printed cover, before binding.</figcaption></figure>
    <ol class="making-steps">
      <li><h3>The name inside</h3><p>${set ? "Choose the name for each volume. We print it on the opening page of that journal." : "Choose the name for the opening page. We set it into the interior before the book goes to print."}</p></li>
      <li><h3>The dates on the page</h3><p>Your start date and time zone determine the lunar calendar inside. Each quarter turn of the moon opens a new writing station.</p></li>
      <li><h3>The bound copy</h3><p>We print the dated pages and bind them into a matte A5 hardcover. ${set ? "The three finished volumes are prepared for delivery." : "Your finished journal ships to the address on your order."}</p></li>
    </ol></div></div></section>`;
}

/* ===== pages ===== */
/* ===== the moon dial: how the book works, in one screen =====
   Six stops around one lunar month. Turn the dial (drag, tap, arrow keys) or swipe the book, and the stage opens
   the real spread for that moment, with the date it falls on in the visitor's next moon, in their time zone. */
function dialStops(k, pdp) {
  const v = k === "set" ? "god" : k, now = Date.now(), tz = guessZone();
  const LN = lunations(now, 1)[0], M = midpoints(now, 1)[0];
  const when = t => `${fmt(t, tz)} &middot; ${clock(t, tz)}`;
  const moon1 = DATA.names.slice(0, 4).map((n, i) => `<li><span class="dm">${moonSvg(i * 90, 9)}</span><b>${esc(n[1])}</b><small><time>${fmt(LN[i], tz)}</time> &middot; ${STATION[i]} &middot; ${esc(n[2])}</small></li>`).join("");
  return [
    { theta: 0, phase: "New Moon", when: when(LN[0]), title: "One command <em>opens the week.</em>",
      body: "Each station sets one command of Jesus, in the King James words, beside a single prompt. The facing page is ruled and left for you.",
      img: "spread_deep_" + v, alt: "A station spread: the command Repent, Matthew 4:17, a prompt, and a ruled page",
      extra: `<div class="dmode" role="group" aria-label="How you answer"><button type="button" class="on" data-mode="deep">One deep prompt</button><button type="button" data-mode="daily">Seven daily lines</button></div>` },
    { theta: 45, phase: "Waxing crescent", when: when(M[0]), title: "Halfway, it asks <em>what changed.</em>",
      body: "Between every two stations a dated panel asks the same question, so a year of writing reads back as a record of change.",
      img: "spread_review_" + v, alt: "The review spread: four dated midpoint panels asking what changed" },
    { theta: 90, phase: "First Quarter", when: when(LN[1]), title: "Four commands <em>a moon.</em>",
      body: "A station about every seven days, at each turn of the moon. Here is your first moon, dated for where you are.",
      panel: `<div class="dpanel"><p class="eyebrow">Moon I &middot; ${esc(zoneName(tz))} time</p><ol>${moon1}</ol><p class="fine">Then eleven more moons, 48 commands in all</p></div>` },
    { theta: 180, phase: "Full Moon", when: when(LN[2]), title: "At the Full Moon, <em>look back.</em>",
      body: "A reflection page asks three questions about the weeks behind you. Each moon opens with a Psalm and closes with a letter.",
      img: "spread_full_" + v, alt: "The Full Moon spread: the command Rejoice and the reflection page" },
    { theta: 270, phase: "Last Quarter", when: when(LN[3]), title: "Your name, <em>your dates.</em>",
      body: "Nothing waits on a shelf. Your copy is generated for your start day and time zone, with your name on the belongs-to page, then printed and sent.",
      img: "belongs_" + v, alt: "The belongs-to page with a name printed on it", contain: true },
    k === "set"
      ? { theta: 315, phase: "Waning crescent", when: when(M[3]), title: "Three books, <em>twelve moons each.</em>",
          body: "To God, to the person you are becoming, and from the body: the same 48 commands in three voices, as three A5 hardcovers.",
          img: "trio_covers", alt: "The three volumes side by side", contain: true,
          extra: `<div class="dedit one"><div><b>3</b><span>books &middot; ${PAGES[12]} pp each</span><em>${money(PRICE.set)}</em></div></div>${pdp ? `<button type="button" class="btn" data-tobuy>Personalize the set</button>` : L("/books/the-trilogy/", "Personalize the set", "btn")}` }
      : { theta: 315, phase: "Waning crescent", when: when(M[3]), title: "Three, six or <em>twelve moons.</em>",
          body: "Start small or keep the whole year. Every edition is an A5 hardcover, printed to order.",
          img: "wrap_" + v, alt: "The full cover with spine and back", contain: true,
          extra: `<div class="dedit">${[3, 6, 12].map(m => `<div><b>${m}</b><span>moons &middot; ${PAGES[m]} pp</span><em>${money(PRICE[m])}</em></div>`).join("")}</div>${pdp ? `<button type="button" class="btn" data-tobuy>Choose your length</button>` : L("/shop/", "Shop the journals", "btn")}` }
  ];
}
function dialSection(k, opts = {}) {
  const S = dialStops(k, !!opts.pdp);
  const pos = a => `left:${(50 + 44 * Math.sin(a * Math.PI / 180)).toFixed(2)}%;top:${(50 - 44 * Math.cos(a * Math.PI / 180)).toFixed(2)}%`;
  return `<section class="blk dial" id="how" data-dial="${k}"><div class="wrap">
  <div class="head"><p class="eyebrow">${opts.eyebrow || "How it works"}</p><h2>Turn the moon. <em>The book turns with it.</em></h2></div>
  <div class="dgrid">
  <div class="dplayer">
    <div class="dstage frame" id="dstage" role="tabpanel">${regs()}<span class="gzoom" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M21 21l-4.3-4.3"></path><path d="M11 8v6M8 11h6"></path></svg></span>${S.map((x, i) => `<figure class="ds${i ? "" : " on"}${x.contain ? " contain" : ""}" data-i="${i}">${x.panel || img(x.img, x.alt, (i ? ' loading="lazy"' : "") + (i === 0 ? ' data-deep="' + IMG[x.img] + '" data-daily="' + IMG[x.img.replace("deep", "daily")] + '"' : ""))}</figure>`).join("")}
    </div>
    <div class="dctl">
      <button type="button" class="dprev" aria-label="Previous">&lsaquo;</button>
      <div class="dring" role="tablist" aria-label="One lunar month, six moments in the book">${S.map((x, i) => `<button type="button" role="tab" class="dnode${i ? "" : " on"}" data-i="${i}" aria-selected="${i ? "false" : "true"}" aria-controls="dstage" aria-label="${x.phase}"><span class="dn">${moonSvg(x.theta, 10)}</span></button>`).join("")}</div>
      <button type="button" class="dnext" aria-label="Next">&rsaquo;</button>
    </div>
    <span class="dbar" aria-hidden="true"><i></i></span>
    <p class="dsub"><span class="dcount">01 / ${pad(S.length)}</span><span class="dwhen">${S[0].phase} &middot; ${S[0].when}</span><button type="button" class="dread" data-read="dial" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg>Read this page</button></p>
  </div>
  <div class="dcopy" aria-live="polite">${S.map((x, i) => `<div class="dc" data-i="${i}"${i ? " hidden" : ""}>
      <h3>${x.title}</h3><p class="body">${x.body}</p>${x.extra || ""}</div>`).join("")}</div>
  </div>
</div></section>`;
}
let dialTimer = null;
function bindDial() {
  clearInterval(dialTimer); dialTimer = null;
  const root = $(".dial"); if (!root) return;
  const nodes = $$(".dnode", root), copies = $$(".dc", root), stages = $$(".ds", root), stops = dialStops(root.dataset.dial);
  const whenBar = $(".dwhen", root), countEl = $(".dcount", root), bar = $(".dbar i", root);
  let cur = 0, auto = !REDUCED, start = Date.now();
  const STEP = 6500;
  function set(i, user) {
    i = (i + stops.length) % stops.length; if (user) stopAuto();
    cur = i; const x = stops[i];
    nodes.forEach((n, j) => { n.classList.toggle("on", j === i); n.classList.toggle("past", j < i); n.setAttribute("aria-selected", j === i ? "true" : "false"); });
    copies.forEach((c, j) => { c.hidden = j !== i; });
    stages.forEach((st, j) => st.classList.toggle("on", j === i));
    const rb = $("[data-read]", root), si = stages[i] && $("img", stages[i]); if (rb) rb.hidden = !(si && spreadOf([null, "", 0, si.getAttribute("src")]));
    const lazy = $("img", stages[i]); if (lazy) lazy.loading = "eager";
    whenBar.innerHTML = `${x.phase} &middot; ${x.when}`; countEl.textContent = `${pad(i + 1)} / ${pad(stops.length)}`; bar.style.transform = "scaleX(0)";
    start = Date.now();
  }
  function stopAuto() { if (!auto) return; auto = false; root.classList.add("manual"); }
  nodes.forEach(n => n.addEventListener("click", () => set(+n.dataset.i, true)));
  $(".dprev", root).addEventListener("click", () => set(cur - 1, true));
  $(".dnext", root).addEventListener("click", () => set(cur + 1, true));
  $(".dring", root).addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); set(cur + 1, true); nodes[cur].focus(); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); set(cur - 1, true); nodes[cur].focus(); }
  });
  // swipe the book
  const stage = $(".dstage", root); let sx = null;
  let sy = null, moved = false;
  stage.addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; moved = false; });
  stage.addEventListener("pointercancel", () => { sx = null; });
  stage.addEventListener("pointermove", e => { if (sx != null && (Math.abs(e.clientX - sx) > 8 || Math.abs(e.clientY - sy) > 8)) moved = true; });
  stage.addEventListener("pointerup", e => {
    if (sx == null) return; const dx = e.clientX - sx; sx = null;
    if (e.target.closest("[data-read]")) return;
    if (Math.abs(dx) > 40) { set(cur + (dx < 0 ? 1 : -1), true); return; }
    if (!moved) { const im = $("img", stage.querySelector(".ds.on") || stage); if (im && im.getAttribute("src")) openLightbox([[null, im.alt, 0, im.currentSrc || im.src]], 0); }
  });
  const tb = $("[data-tobuy]", root);
  if (tb) tb.addEventListener("click", () => { const f = $("#pdpForm"); if (f) f.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); });
  // one deep prompt or seven daily lines
  $$(".dmode button", root).forEach(b => b.addEventListener("click", () => {
    stopAuto(); $$(".dmode button", root).forEach(x => x.classList.toggle("on", x === b));
    const im = $("img[data-deep]", root); if (im) { im.classList.add("swap"); setTimeout(() => { im.src = im.dataset[b.dataset.mode]; im.classList.remove("swap"); }, 220); }
  }));
  // turns on its own, slowly, while on screen and untouched
  let visible = false;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) start = Date.now(); }, { threshold: .35 }).observe(root);
  set(0);
  if (auto) dialTimer = setInterval(() => {
    if (!document.contains(root)) { clearInterval(dialTimer); return; }
    if (!auto || !visible || document.hidden) return;
    const p = Math.min(1, (Date.now() - start) / STEP); bar.style.transform = `scaleX(${p})`;
    if (p >= 1) set(cur + 1);
  }, 100);
}

PAGES_FN.home = () => {
  const tz = guessZone(), nm = nextNewMoon(), st = nextStation(), now = moonNow();
  const names = DATA.names.map((n, i) => `<span><i>${pad(i + 1)}</i>${esc(n[1])}</span>`).join("");
  return `
<section class="hero">
  <div class="wrap">
    <div class="hmeta"><span>A journal in lunar months</span><span>No. I &mdash; III</span><span>Printed to order</span></div>
    <h1 class="mega-title" aria-label="Letters to God">
      <span class="row r1" aria-hidden="true">${chars("Letters")}</span>
      <span class="row r2" aria-hidden="true">${chars("To G")}<span class="ch moonO" data-angle="${now.theta}" style="--i:4">${moonSvg(now.theta, 50, true)}</span><span class="ch" style="--i:5">D</span></span>
    </h1>
    <div class="hgrid">
      <div class="hcopy">
        <ol class="hindex" aria-label="On this page">${[["journals", "The journals"], ["moon", "Why the moon"], ["how", "How it works"], ["trilogy", "The trilogy"], ["commands", "Forty-eight commands"]].map(x => `<li><a href="#${x[0]}"><span>${x[1]}</span></a></li>`).join("")}</ol>
        <div class="hstack"><p class="kicker"><b>Letters to God</b> is a hardcover prayer journal that opens on a real New Moon and turns with the moon.</p>
        <p class="lede">Forty-eight commands of Jesus in the King James words, one at each week&rsquo;s station, and a page left for yours. Printed to order with your name and your start date.</p>
        <div class="cta-row">${L("/shop/", "Shop the journals", "btn")}${L("/about/", "About the books", "btn ghost")}</div>
        <p class="coords"><span>${fmt(nm, tz)}</span><span>${clock(nm, tz)}</span><span>New Moon</span></p></div>
      </div>
      <a class="herophoto" data-l="/books/letters-to-god/" href="${href('/books/letters-to-god/')}"><img src="/assets/volume-one-in-hand.webp" alt="A reader in a striped shirt holding the navy Letters to God journal" width="1088" height="1445" fetchpriority="high"></a>
    </div>
    <p class="vside" aria-hidden="true">Letters to God &mdash; dated to the moon &mdash; ${money(PRICE[3])} &ndash; ${money(PRICE.set)}</p>
  </div>
</section>
<div class="marquee"><div class="marquee-window" id="commands-ticker" aria-label="The 48 commands, in order"><div class="mtrack"><div class="mgroup">${names}</div><div class="mgroup" aria-hidden="true">${names}</div></div></div>
  <button type="button" class="ticker-toggle" aria-controls="commands-ticker" hidden>Pause ticker</button>
</div>
<div class="phasebar"><div class="wrap"><p>Procession, <em>not parade.</em> The moon keeps its own schedule either way.</p><div class="phases" aria-hidden="true" data-scrub>${[0, 45, 90, 135, 180, 225, 270, 315].map(t => moonSvg(t, 20)).join("")}</div></div></div>
<section class="blk" id="journals"><div class="wrap">
  <div class="head reveal"><p class="eyebrow">The journals</p><h2>Three ways <em>to write it.</em></h2><p class="lede">The same 48 commands in three voices. Take the one you need this year, or all three.</p></div>
  <div class="grid">${ORDER.map(card).join("")}</div>
</div></section>
<section class="blk lifeblk"><div class="wrap">
  <div class="head reveal"><p class="eyebrow">In the hand</p><h2>Three covers, <em>one habit.</em></h2><p class="lede">Indigo for Volume I, teal for the person you are becoming, rust for the body. Each one is an A5 hardcover, printed to order.</p></div>
  <div class="lifestrip">${ORDER.filter(k => k !== "set").map(k => `<a class="lifecard reveal" data-l="${prodPath(k)}" href="${href(prodPath(k))}"><span class="frame lifeimg">${img("camp_" + k, PROD[k].title + ", Volume " + PROD[k].roman + ", on a stone plinth beside its subtitle: " + SUBT[k], ' loading="lazy"')}${regs()}</span><span class="lcap"><em>Volume ${PROD[k].roman}</em><b>${PROD[k].title}</b></span></a>`).join("")}</div>
</div></section>
<section class="blk whymoon" id="moon"><div class="wrap wmgrid">
  <figure class="wmfig reveal"><div class="moonfilm"><video autoplay muted playsinline loop preload="none" poster="/assets/moon-crescent.jpg" aria-label="A waxing moon brightens against the night sky"></video><button type="button" hidden>Play film</button></div>
    <figcaption><span class="wmrow" aria-hidden="true">${[0, 45, 90, 135, 180, 225, 270, 315].map((t, i) => `<i${i === 1 ? ' class="hi"' : ""}>${moonSvg(t, 9)}</i>`).join("")}</span>Eight moons on every cover. The first crescent is barely a thread of light.</figcaption></figure>
  <div class="wmcopy">
    <p class="eyebrow reveal">Why the moon</p>
    <h2 class="reveal">Why <em>the Moon?</em></h2>
    <p class="reveal">${WHY_MOON.p1}</p>
    <p class="reveal">${WHY_MOON.p2}</p>
    <p class="reveal">${WHY_MOON.p3()}</p>
    <p class="wmend reveal">${WHY_MOON.end}</p>
  </div>
</div></section>
${dialSection("god")}
<section class="band" id="trilogy"><div class="wrap bandgrid">
  <div class="bandimg reveal">${img("trio_covers", "The three volumes of Letters to God side by side", ' loading="lazy"')}</div>
  <div class="bandtext reveal"><p class="eyebrow">The trilogy</p><h2>Three journals to deepen the relationships <em>you live with every day.</em></h2><p class="lede"><em>Letters to God</em> makes room for an honest conversation with God.</p><p class="lede"><em>Letters to My Body</em> invites you to listen to the body that carries you.</p><p class="lede"><em>Letters to Future Me</em> connects who you are right now with who you’re becoming, one letter at a time.</p><p>Twelve moons each, three separate books, ${money(PRICE.set)} against $144 apart.</p><p class="cta-row">${L("/books/the-trilogy/", "Personalize the set", "btn")}</p></div>
  <p class="bandv" aria-hidden="true">One year &middot; three books &middot; one moon</p>
</div></section>
<section class="blk" id="commands"><div class="wrap">
  <div class="head reveal"><p class="eyebrow">Inside every volume</p><h2>Forty-eight commands, <em>one a week.</em></h2><p class="lede">In the order your moons bring them. Each is printed in the King James words with a prompt beside it.</p></div>
  ${commandsList()}
</div></section>
<section class="blk"><div class="wrap narrow">
  <div class="head reveal"><p class="eyebrow">Questions</p><h2>Before <em>you order.</em></h2></div>
  <div class="acc">${FAQ[0].items.slice(0, 3).concat(FAQ[1].items.slice(0, 1), FAQ[2].items.slice(0, 2)).map(i => accItem(esc(i.q), `<p>${esc(i.a)}</p>`)).join("")}</div>
  <p style="margin-top:22px">${L("/faqs/", "All questions", "btn ghost")}</p>
</div></section>`;
};
AFTER.home = () => {
  const ticker = $(".marquee"), toggle = $(".ticker-toggle", ticker);
  toggle.hidden = false;
  toggle.onclick = () => {
    const paused = ticker.classList.toggle("paused");
    toggle.textContent = paused ? "Play ticker" : "Pause ticker";
  };
};

PAGES_FN.shop = () => `${crumbs([["Home", "/"], ["Shop"]])}
<div class="wrap"><div class="pagehead"><p class="eyebrow">The journals</p><h1>Shop <em>the journals.</em></h1><p class="lede">Three volumes and a set, all printed to order. Choose a volume, set your name and start date, and the moon does the rest.</p></div></div>
<section class="blk" style="border-top:0;padding-top:16px"><div class="wrap"><div class="grid">${ORDER.map(card).join("")}</div></div></section>
<section class="blk"><div class="wrap">${tiles()}</div></section>`;

PAGES_FN.about = () => `${crumbs([["Home", "/"], ["About"]])}
<div class="wrap"><div class="pagehead"><p class="eyebrow">About Letters to God</p><h1>Procession, <em>not parade.</em></h1></div>
<div class="prose" style="padding-bottom:clamp(48px,8vw,96px)">
  <p class="pull">Prayer keeps time. We wanted a book that did too.</p>
  <h2>Who makes it</h2>
  <p>Letters to God is a NO PARADE journal. NO PARADE is a faith-rooted brand from Bayonne, New Jersey, and its name is a working rule: <em>procession, not parade</em>. A parade is staged to be watched. A procession moves because it is going somewhere, and everyone in it is walking. We borrowed the distinction from Rebecca Solnit, and we use it as the test for everything we make: does it help someone keep walking, or does it only look good going by?</p>
  <p>The site signs off with <em>peace be with you</em>, the greeting Jesus gives his friends after the resurrection (John 20:19).</p>
  <h2>Why the moon</h2>
  <p>${WHY_MOON.p1}</p>
  <p>${WHY_MOON.p2}</p>
  <p>${WHY_MOON.p3()}</p>
  <p class="pull">${WHY_MOON.end}</p>
  <p>A month is the oldest calendar there is, and you can read it without a device. The moon is new, then half full, then full, then half again, about a week apart. Those four turns became the four stations of each moon in these books, and the crescent and gibbous moons halfway between them became four midpoints, each with a dated page that asks what has changed. You do not have to remember what day to write. You look up.</p>
  <p>The moon happens at one moment everywhere, and the date it falls on depends on where you live, so every book is dated for your start day and your time zone. The phases come from the standard astronomical formulas in Jean Meeus, <em>Astronomical Algorithms</em>, and we checked them against an independent ephemeris library: across all 48 phases of a year, the largest difference was 28 seconds.</p>
  <h2>Why forty-eight commands</h2>
  <p>Most of us know what Jesus said. It is easier to miss that much of it was an instruction: repent, follow me, rejoice, forgive, watch, go. A list of 48 puts that plainly. Four stations a moon over twelve moons gives one command for every week of the year, each in the King James words, each with a prompt beside it and a page for your answer. Forty-four of the 48 come from Matthew, three from Luke and one from John.</p>
  <p>The list follows a compilation by NewStart Discipleship. The prompts, the layout and the dates are ours.</p>
  <h2>Why three volumes</h2>
  <p>The trilogy rests on <em>koinonia</em>, the Greek word the New Testament uses for shared participation. The idea is prayer that takes the whole person along: spirit, mind and body, held together instead of taking turns. Volume I, Letters to God, is the direct one, a plain conversation. Volume II, Letters to Future Me, writes across time, so that you can read back a year of faithfulness in your own hand. Volume III, Letters to My Body, begins in the breath, the jaw and the hands, and the words come after. The same 48 commands run through all three, so you can take the one you need this year, or all three.</p>
  <h2>Why printed to order</h2>
  <p>Nothing here sits in a warehouse. When you order, your book is generated with your name and your dates, and only then printed and sent. It means a wait of a week or two. It also means there is no unsold stock, and the book in your hands was made for you.</p>
  <h2>How they are made</h2>
  <p>Each book is an A5 hardcover with a matte casewrap cover, in three colours: Deep Indigo for Volume I, Deep Teal for Volume II and Warm Rust for Volume III. Headings are set in Cormorant Garamond and the prompts in IBM Plex Mono. Scripture is the King James Version, which is in the public domain in the United States.</p>
  <p class="cta-row">${L("/shop/", "Shop the journals", "btn")}${L("/contact/", "Write to us", "btn ghost")}</p>
</div></div>`;

PAGES_FN.faqs = () => `${crumbs([["Home", "/"], ["FAQs"]])}
<div class="wrap"><div class="pagehead"><p class="eyebrow">Questions</p><h1>FAQs</h1><p class="lede">Can&rsquo;t find it? ${L("/contact/", "Write to us")}.</p></div>
<div class="narrow" style="padding-bottom:clamp(48px,8vw,96px)">${faqHtml(FAQ)}</div></div>`;

PAGES_FN.delivery = () => `${crumbs([["Home", "/"], ["Delivery and returns"]])}
<div class="wrap"><div class="pagehead"><p class="eyebrow">Delivery and returns</p><h1>How your book <em>gets to you.</em></h1></div>
<div class="prose" style="padding-bottom:clamp(48px,8vw,96px)">
  <ol class="steps">
    <li><span><b>You order.</b>Your name, start date and time zone are saved with the order.</span></li>
    <li><span><b>We make your files.</b>Your book is generated with your name and every station dated for you, usually within a day of your order.</span></li>
    <li><span><b>It is printed.</b>Printing is done to order by a print partner.</span></li>
    <li><span><b>It ships.</b>You get a tracking link by email.</span></li>
  </ol>
  <h2>How long it takes</h2>
  <p>Allow about ${CONFIG.leadTime} from order to your door. Choose a start date at least two weeks out so the book arrives before your first station. The store suggests one for you.</p>
  <h2>Where we ship</h2>
  <p>Within the United States only, for now. The King James text is public domain in the United States and not everywhere else, so we keep to where we are sure.</p>
  <h2>What shipping costs</h2>
  <div class="tscroll"><table class="tbl"><thead><tr><th>Books in your order</th><th>US shipping</th></tr></thead><tbody>
    ${[1, 2, 3, 4].map(n => `<tr><td>${n}${n === 3 ? " (or one trilogy set)" : ""}</td><td>${money(shipCost(n))}</td></tr>`).join("")}</tbody></table></div>
  <p>Each book after the first adds ${money(CONFIG.ship.extra)}. The exact amount is shown in your cart before you pay.</p>
  <h2>Check your address</h2>
  <p>Each checkout ships to one address. Once your files go to print we cannot change the name, the dates or the address, so check them before you pay. If you notice a mistake, write to us right away.</p>
  <h2>If something is wrong</h2>
  <p>If your book arrives damaged, or misprinted, or with the wrong name or dates from what you ordered, write to us within 30 days with your order number and a photo. We will replace it at no cost.</p>
  <h2>Returns</h2>
  <p>Every book is made for one person, so we cannot take a book back for a change of mind. If it is not right, we will make it right.</p>
  <p>${L("/contact/", "Contact us about an order", "btn")}</p>
  ${draftNote()}
</div></div>`;

PAGES_FN.terms = () => `${crumbs([["Home", "/"], ["Terms of sale"]])}
<div class="wrap"><div class="pagehead"><p class="eyebrow">Terms of sale</p><h1>Terms</h1><p class="updated">Last updated September 20, 2026</p></div>
<div class="prose" style="padding-bottom:clamp(48px,8vw,96px)">
  ${draftNote()}
  <h2>1. Who we are</h2><p>This store is operated by NO PARADE of Bayonne, New Jersey, United States, under the name Letters to God. &ldquo;We&rdquo; means us. &ldquo;You&rdquo; means the person placing an order.</p>
  <h2>2. What you are buying</h2><p>Each book is generated for you from the name, start date and time zone you enter, and then printed to order. You are responsible for entering them correctly. Product pictures show real pages, and the dates in them are examples.</p>
  <h2>3. Prices and payment</h2><p>Prices are in US dollars. Shipping is added at checkout. Where the law requires it, sales tax is added before you pay. Payment is handled by Stripe. We never see or store your card number.</p>
  <h2>4. Production and delivery</h2><p>Because books are printed after you order, the times we give are estimates, not promises. We ship within the United States only. See ${L("/delivery-and-returns/", "Delivery and returns")}.</p>
  <h2>5. Returns and replacements</h2><p>Personalized books cannot be returned for a change of mind. If a book arrives damaged or misprinted, or differs from what you ordered, tell us within 30 days and we will replace it at no cost.</p>
  <h2>6. Cancellations and changes</h2><p>Write to us as soon as you can. Before your files go to print we can correct or cancel an order and refund it. After that we cannot.</p>
  <h2>7. Content and copyright</h2><p>The prompts, layout and design of these books are copyright NO PARADE. Scripture is from the King James Version, which is in the public domain in the United States. The list of 48 commands follows a compilation by NewStart Discipleship. Please do not copy or resell our pages.</p>
  <h2>8. Using this site</h2><p>Use the site lawfully and do not interfere with it. We may change or remove content at any time.</p>
  <h2>9. Liability</h2><p>To the extent the law allows, our liability for any order is limited to the amount you paid for it. Nothing here limits rights you have that cannot be limited by contract.</p>
  <h2>10. Governing law</h2><p>These terms are governed by the laws of the State of New Jersey.</p>
  <h2>11. Changes and contact</h2><p>We may update these terms, and the version in force when you order is the one that applies to that order. Questions: ${L("/contact/", "contact us")}.</p>
</div></div>`;

PAGES_FN.privacy = () => `${crumbs([["Home", "/"], ["Privacy"]])}
<div class="wrap"><div class="pagehead"><p class="eyebrow">Privacy</p><h1>Privacy</h1><p class="updated">Last updated September 20, 2026</p></div>
<div class="prose" style="padding-bottom:clamp(48px,8vw,96px)">
  ${draftNote()}
  <h2>What we collect</h2>
  <ul><li><b>When you order:</b> your email, name, shipping address and phone number (collected by Stripe at checkout and passed to us), and the name, start date and time zone you chose for each book.</li>
  <li><b>When you write to us:</b> your name, email and message.</li>
  <li><b>When you subscribe:</b> your email address.</li></ul>
  <h2>What we do not do</h2>
  <p>We do not sell your information. This site does not use advertising trackers.</p>
  <h2>Who handles it</h2>
  <ul><li><b>Stripe</b> processes payment and collects your shipping details. Your card number goes to Stripe and never to us.</li>
  <li><b>Cloudflare</b> hosts the site and stores our order queue, messages and email list.</li>
  <li><b>Our print partner</b> receives your name, shipping address, phone number and email so it can print and deliver your book.</li></ul>
  <h2>On your device</h2>
  <p>Your cart is kept in your browser&rsquo;s local storage so it is still there if you come back. It is not sent to us until you check out.</p>
  <h2>How long we keep it</h2>
  <p>Order records are kept as long as we need them for support, tax and accounting. Messages are kept until we have answered them. Your email stays on the list until you ask us to remove it.</p>
  <h2>Your choices</h2>
  <p>Ask us to see, correct or delete what we hold about you by writing through the ${L("/contact/", "contact page")}. Ask to leave the email list the same way.</p>
  <h2>Children</h2>
  <p>This store is for adults and is not directed to children under 13.</p>
  <h2>Changes</h2>
  <p>If we change this page we will update the date above.</p>
</div></div>`;

PAGES_FN.contact = () => `${crumbs([["Home", "/"], ["Contact"]])}
<div class="wrap"><div class="pagehead"><p class="eyebrow">Contact</p><h1>Write <em>to us.</em></h1><p class="lede">About an order, a gift, ten or more copies, or anything else. Include your order number if you have one.</p></div>
<div class="narrow" style="padding-bottom:clamp(48px,8vw,96px);margin-left:0"><form class="form" id="contactForm" novalidate>
  <label class="hp" aria-hidden="true">Website<input type="text" name="hp" tabindex="-1" autocomplete="off"></label>
  <div class="row2"><div class="field"><label for="c-name">Name</label><input type="text" id="c-name" autocomplete="name" maxlength="80"></div>
  <div class="field"><label for="c-email">Email</label><input type="email" id="c-email" autocomplete="email" maxlength="120" required></div></div>
  <div class="field"><label for="c-topic">About</label><select id="c-topic"><option value="order">An order</option><option value="gift">A gift or bulk order</option><option value="press">Press or wholesale</option><option value="other">Something else</option></select></div>
  <div class="field"><label for="c-msg">Message</label><textarea id="c-msg" maxlength="4000" required></textarea></div>
  <div><button class="btn" type="submit">Send message</button></div><p class="msg" id="cMsg" role="status"></p>
</form></div></div>`;

PAGES_FN["thank-you"] = () => {
  const id = (curQuery().get("order") || "").toUpperCase(), ok = /^LTG-[A-Z0-9]{8}$/.test(id);
  return `<div class="wrap"><div class="pagehead"><p class="eyebrow">Checkout return${ok ? " · " + esc(id) : ""}</p><h1>Thank <em>you.</em></h1><p class="lede" id="paymentStatus" role="status" aria-live="polite">Checking your payment. Please keep your Stripe receipt.</p></div>
  <ol class="steps" style="padding-bottom:24px">
    <li><span><b>After payment is confirmed, we make your files.</b>Your name and every date are set from what you chose, usually within a day.</span></li>
    <li><span><b>Your book is printed.</b>Printed to order, then handed to the carrier.</span></li>
    <li><span><b>It ships.</b>Allow about ${CONFIG.leadTime} in all. You will get a tracking link by email.</span></li>
  </ol>
  <p class="msg" style="max-width:60ch;margin-bottom:24px">Something not right, or a name or date to fix? Write to us right away, before your files go to print${ok ? ", and quote " + esc(id) : ""}.</p>
  <p class="cta-row" style="margin-bottom:clamp(48px,8vw,96px)">${L("/shop/", "Keep browsing", "btn")}${L("/contact/", "Contact us", "btn ghost")}</p></div>`;
};
PAGES_FN["404"] = () => `<div class="wrap"><div class="pagehead"><p class="eyebrow">404</p><h1>Nothing <em>here.</em></h1><p class="lede">That page has gone or never was.</p><p class="cta-row">${L("/shop/", "Shop the journals", "btn")}${L("/", "Home", "btn ghost")}</p></div></div>`;

AFTER.contact = () => {
  $("#contactForm").addEventListener("submit", async e => {
    e.preventDefault(); const m = $("#cMsg"), f = e.target, b = $("button", f);
    const body = { name: $("#c-name").value, email: $("#c-email").value.trim(), topic: $("#c-topic").value, message: $("#c-msg").value, hp: $("[name=hp]", f).value };
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email)) { m.className = "msg err"; m.textContent = "Add an email so we can reply."; return; }
    if (body.message.trim().length < 5) { m.className = "msg err"; m.textContent = "Write a few words first."; return; }
    b.disabled = true; m.className = "msg"; m.textContent = "Sending";
    try { await postJSON("/contact", body); m.className = "msg ok"; m.textContent = "Sent. We will write back."; f.reset(); }
    catch (er) { m.className = "msg err"; m.textContent = er.message === "preview" ? "This is a preview, so nothing was sent." : er.message + " Nothing was sent."; }
    b.disabled = false;
  });
};
AFTER["thank-you"] = async () => {
  const q=curQuery(), order=(q.get("order")||"").toUpperCase(), session_id=q.get("session_id")||"", el=$("#paymentStatus");
  if (!el) return;
  if (!/^LTG-[A-F0-9]{8}$/.test(order)||!/^cs_(test|live)_[A-Za-z0-9]+$/.test(session_id)) { el.textContent="We cannot verify this checkout reference. If you paid, please keep your Stripe receipt and contact us."; return; }
  for (let i=0;i<6;i++) {
    try { const j=await postJSON("/payment-status",{order,session_id}); if(j.confirmed) { if(el.isConnected){el.textContent="Your payment is confirmed. Thank you for your order."; clearCart();} return; } } catch {}
    if(!el.isConnected)return;
    await new Promise(resolve=>setTimeout(resolve,1500));
  }
  if(el.isConnected) el.textContent="We are still waiting for payment confirmation. If you paid, keep your receipt and do not pay again. Contact us if confirmation does not arrive.";
};

/* ===== product page ===== */
const MODES = { deep: ["One deep prompt a week", "a page to write in"], daily: ["Seven short lines a week", "one for each day, dated"] };
function galleryFor(k) {
  const p = PROD[k], alt = p.title;
  if (k === "set") return [["trio_covers", "The three volumes of Letters to God side by side", 0], ["spines_stack", "The three volumes stacked, spines out: indigo, teal and rust", 0], ["cover_god", "Letters to God, Volume I, indigo cover", 1], ["cover_future", "Letters to Future Me, Volume II, teal cover", 1], ["cover_body", "Letters to My Body, Volume III, rust cover", 1],
    ["spread_deep_god", "A station spread from Volume I", 0], ["spread_full_god", "The Full Moon spread from Volume I", 0], ["spread_review_god", "The review spread from Volume I: what changed at each midpoint", 0]];
  // mode 2 = a photograph: fills the frame instead of sitting inside it
  const photos = k === "god" ? [["life_god", alt + " held in hand, indigo cover", 2], ["desk_god", alt + " on a light desk", 2], ["still_god", alt + " with a stapler and a brass clip", 2]]
    : [["life_" + k, alt + " held in hand, " + (k === "future" ? "teal" : "rust") + " cover", 2]];
  photos.unshift(["camp_" + k, alt + " on a stone plinth beside a brass bowl and a pen", 2]);
  return [[p.cover, alt + ", Volume " + p.roman + ", front cover", 1], ...photos, [p.wrap, alt + ", full cover with spine and back", 0], [p.belongs, "The belongs-to page, with a name printed on it", 1],
    ["spread_deep_" + k, "A station spread with one deep prompt", 0], ["spread_daily_" + k, "A station spread with seven daily lines", 0], ["spread_full_" + k, "The Full Moon reflection spread", 0], ["spread_review_" + k, "The review spread: four dated midpoints that ask what changed", 0]];
}
function pdpPage(k) {
  const p = PROD[k], set = k === "set", G = galleryFor(k), others = ORDER.filter(x => x !== k);
  const first = G[0];
  const specs = [["Cover", "Hardcover casewrap, matte"], ["Size", "A5, 5.83 by 8.27 in"], ["Pages", `<span id="specPages">${set ? PAGES[12] + " each" : PAGES[12]}</span>`], ["Paper", "Uncoated white"]];
  const opts = set ? `<fieldset><legend>Length · One moon is one lunar month</legend><p class="msg">Twelve moons in each of the three books: ${PAGES[12]} pages, all 48 commands.</p></fieldset>` :
    `<fieldset><legend>Length · One moon is one lunar month</legend><div class="choices c3">${[3, 6, 12].map(m => `<div class="choice"><input type="radio" name="months" id="m${m}" value="${m}"${m === 12 ? " checked" : ""}><label for="m${m}"><span class="t">${m} moons</span><span class="s">${PAGES[m]} pages · ${money(PRICE[m])}</span></label></div>`).join("")}</div></fieldset>`;
  const features = [`${set ? "Three books, " : ""}56, 100 or 172 pages by edition, hardcover casewrap, A5`, "48 commands of Jesus in the King James words, one each week", "Four stations a moon: New Moon, First Quarter, Full Moon, Last Quarter", "Four midpoints a moon (the crescent and gibbous phases): a dated page that asks what changed",
    "A command and a prompt on the left, a ruled page on the right", "A Full Moon reflection, an opening Psalm and a closing letter each moon", "Your name on the belongs-to page", "Every date calculated for your start day and time zone"];
  const details = [["Size", "A5, 5.83 by 8.27 in (14.8 by 21 cm)"], ["Binding", "Hardcover casewrap, matte cover"], ["Pages", "56, 100 or 172, by edition"], ["Paper", "Uncoated white, so ink can dry into the page"],
    ["Type", "Cormorant Garamond and IBM Plex Mono"], ["Scripture", "King James Version"], ["Language", "English"], ["Printing", "On demand, per order, by a print partner"]];
  return `${crumbs([["Home", "/"], ["Shop", "/shop/"], [p.title]])}
<div class="wrap"><div class="pdp">
  <div class="gallery"><div class="gmain frame gstack" id="gMain" data-i="0" aria-roledescription="carousel" aria-label="Product images">${G.map((g, i) => `<figure class="gcard" data-i="${i}" data-p="${i ? "next" : "cur"}" style="z-index:${i + 1}" aria-hidden="${i ? "true" : "false"}">${img(g[0], g[1], ` class="${g[2] === 2 ? "photo" : g[2] ? "shadowed" : ""}"${i ? ' loading="lazy"' : ""}`)}</figure>`).join("")}${regs()}<button type="button" class="readbtn" data-read="gal" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg>Read this page</button><span class="gcount" aria-live="polite"><b id="gNum">01</b> / ${String(G.length).padStart(2, "0")}</span><button type="button" class="garr prev" id="gPrev" aria-label="Previous image" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="garr next" id="gNext" aria-label="Next image"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></button><span class="gzoom" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M21 21l-4.3-4.3"></path><path d="M11 8v6M8 11h6"></path></svg></span></div>
    <div class="gthumbs" style="--tc:${G.length}">${G.map((g, i) => `<button type="button" data-i="${i}" aria-label="${esc(g[1])}"${i === 0 ? ' aria-current="true"' : ""}>${img(g[0], "", ' loading="lazy"')}</button>`).join("")}</div></div>
  <div class="buy ${k}">
    <p class="num">${set ? "Volumes I, II and III" : "Volume " + p.roman + " · " + p.tag}</p>
    <h1>${p.title}</h1>
    <p class="fine" style="margin-top:-12px">A NO PARADE JOURNAL</p>
    <div class="priceline"><span class="amt" id="pAmt">${money(set ? PRICE.set : PRICE[12])}</span><span class="was" id="pWas">${set ? "Save $15 against buying apart ($144)" : ""}</span></div>
    <p class="teaser">${p.teaser}</p>
    <dl class="specrow">${specs.map(s => `<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join("")}</dl>
    <form class="form" id="pdpForm" novalidate>
      ${opts}
      <fieldset class="startset"><legend>Start date · When your book begins</legend>
        <p class="fine">Every book begins at a New Moon. Choose one of the next three, or any date, and it begins at the first New Moon after it.</p>
        <div class="choices c3" id="nmChoices" role="radiogroup" aria-label="Start at a New Moon"></div>
        <div class="field startother"><label for="f-start">Or choose a date</label><input type="date" id="f-start"></div>
        <p class="startsum" id="startSum" aria-live="polite"></p>
      </fieldset>
      <fieldset><legend>Printed page layout</legend><div class="choices c2">${["deep", "daily"].map((m, i) => `<div class="choice"><input type="radio" name="mode" id="md_${m}" value="${m}"${i === 0 ? " checked" : ""}><label for="md_${m}"><img class="layout-sample" src="${IMG["spread_" + m + "_" + (set ? "god" : k)]}" alt="" loading="lazy"><span class="t">${MODES[m][0]}</span><span class="s">${MODES[m][1]}</span></label></div>`).join("")}</div></fieldset>
      <fieldset><legend>Make it yours</legend><div style="display:grid;gap:16px">
        <div class="field"><label for="f-name">Name for the &ldquo;belongs to&rdquo; page</label><input type="text" id="f-name" maxlength="40" autocomplete="off" placeholder="Your name, or the person you are giving it to"><small>Printed on the belongs-to page. Leave blank to write it in yourself.</small></div>
        <div class="field"><label for="f-tz">Time zone</label><select id="f-tz">${ZONES.map(z => `<option value="${z[0]}">${z[1]} (${z[0].split("/")[1].replace("_", " ")})</option>`).join("")}</select><small>Dates print in this zone.</small></div>
      </div></fieldset>
      <div class="moonbox" aria-live="polite"><p class="eyebrow" id="moonLead">Your first moon</p><div class="dates" id="moonDates"></div>
        <details class="all"><summary>All the dates in ${set ? "each book" : "your book"}</summary><div class="tscroll"><table class="moons" id="moonTable"></table></div></details></div>
      <p class="buysum" id="buySum"></p>
      <div class="buyrow"><div class="qty" role="group" aria-label="Quantity"><button type="button" id="qMinus" aria-label="One fewer">&minus;</button><output id="qty" aria-live="polite">1</output><button type="button" id="qPlus" aria-label="One more">+</button></div>
        <button class="btn accent block" type="submit" id="buyBtn">Add to cart</button></div>
      <p class="msg" id="pdpMsg" role="status"></p>
    </form>
    <div class="assure"><span>Printed after you order, with your name and your dates</span><span>Ships to the United States in about ${CONFIG.leadTime}</span><span>Secure checkout by Stripe</span></div>
    <div class="acc">
      ${accItem("Details", `<table class="tbl"><tbody>${details.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td></tr>`).join("")}</tbody></table>`, true)}
      ${accItem("Features", `<ul>${features.map(f => `<li>${f}</li>`).join("")}</ul>`)}
      ${accItem("Delivery", `<p>Every book is printed after you order it. Allow about ${CONFIG.leadTime} to the United States. You will get a tracking link by email. Shipping is ${money(shipCost(1))} for one book and ${money(CONFIG.ship.extra)} more for each additional book.</p><p>${L("/delivery-and-returns/", "Delivery and returns")}</p>`)}
      ${accItem("Buying it for someone", `<p>Type their name, choose a start date on or after they will receive it, and the book is theirs. Each cart line keeps its own name and dates, so you can add several books for several people. Each checkout ships to one address.</p><p>Ordering ten or more? ${L("/contact/", "Write to us")}.</p>`)}
    </div>
  </div>
</div></div>
${makingSection(k)}
<section class="blk statement" style="--accent:var(--v-${set ? "god" : k})"><div class="wrap"><p class="reveal">${p.statement}</p></div></section>
${dialSection(k, { pdp: true, eyebrow: set ? "Inside every volume" : "Inside the book" })}
<section class="blk"><div class="wrap"><div class="head"><p class="eyebrow">The full list</p><h2>Every command, in order.</h2><p class="lede">${set ? "One command a week, 48 in all, listed below in order. Every volume in this set carries the complete 48." : "One command a week, 48 in all, listed below in order. A 3-moon book carries the first 12 weeks, a 6-moon book the first 24, and the 12-moon book the complete set."}</p></div>
  <div class="acc">${accItem("See all 48 commands", commandsList())}</div></div></section>
<section class="blk"><div class="wrap"><div class="head"><p class="eyebrow">Others also bought</p><h2>The rest of the shelf.</h2></div><div class="grid g3">${others.map(card).join("")}</div></div></section>`;
}
["god", "future", "body", "set"].forEach(k => { PAGES_FN["pdp-" + k] = () => pdpPage(k); AFTER["pdp-" + k] = () => bindPdp(k); });

function readCfg(k) {
  const set = k === "set";
  return { kind: set ? "set" : "book", ...(set ? {} : { volume: k }), months: set ? 12 : +$("input[name=months]:checked").value, mode: $("input[name=mode]:checked").value,
    name: $("#f-name").value.replace(/\s+/g, " ").trim(), start_date: $("#f-start").value, tz: $("#f-tz").value, qty: +$("#qty").textContent };
}
function stationRows(startIso, months, tz) {
  const L2 = lunations(Date.parse(startIso + "T00:00:00Z"), months);
  return { L: L2, M: midpoints(Date.parse(startIso + "T00:00:00Z"), months), rows: L2[0].map((t, i) => { const n = DATA.names[i]; return `<div class="r"><span style="width:20px;display:block">${moonSvg(i * 90, 9)}</span><span class="d">${fmt(t, tz)}</span><span class="c">${esc(n[1])}</span><span class="p">${STATION[i]} · ${esc(n[2])}</span></div>`; }).join("") };
}
// stacking gallery: each page slides in over the last; earlier pages tuck in behind
function bindStack() {
  const gm = $("#gMain"); if (!gm) return;
  const cards = $$(".gcard", gm), thumbs = $$(".gthumbs button"), n = cards.length;
  let cur = 0;
  function go(i) {
    cur = Math.max(0, Math.min(n - 1, i)); gm.dataset.i = cur;
    cards.forEach((c, j) => {
      const d = cur - j; c.style.transform = "";
      c.dataset.p = d === 0 ? "cur" : d < 0 ? "next" : d === 1 ? "back1" : d === 2 ? "back2" : "gone";
      c.setAttribute("aria-hidden", d === 0 ? "false" : "true");
    });
    thumbs.forEach((t, j) => j === cur ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current"));
    $("#gNum").textContent = String(cur + 1).padStart(2, "0");
    const rb = $("[data-read]", gm); if (rb) rb.hidden = !spreadOf(GAL[cur]);
    $("#gPrev").disabled = cur === 0; $("#gNext").disabled = cur === n - 1;
  }
  thumbs.forEach((t, j) => t.addEventListener("click", () => go(j)));
  $("#gPrev").addEventListener("click", e => { e.stopPropagation(); go(cur - 1); });
  $("#gNext").addEventListener("click", e => { e.stopPropagation(); go(cur + 1); });
  gm.tabIndex = 0;
  gm.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(cur + 1); else if (e.key === "ArrowLeft") go(cur - 1); });
  // drag: the next page follows the finger in from the right; dragging back pulls the current page off
  let sx = null, sy = null, dx = 0, axis = null, w = 1;
  gm.addEventListener("pointerdown", e => { if (e.target.closest(".garr")) return; sx = e.clientX; sy = e.clientY; dx = 0; axis = null; w = gm.clientWidth; delete gm.dataset.dragged; });
  gm.addEventListener("pointermove", e => {
    if (sx == null) return;
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (!axis && (Math.abs(mx) > 6 || Math.abs(my) > 6)) { axis = Math.abs(mx) > Math.abs(my) ? "x" : "y"; if (axis === "x") { gm.classList.add("drag"); gm.dataset.dragged = "1"; try { gm.setPointerCapture(e.pointerId); } catch (_) {} } }
    if (axis !== "x") return;
    dx = mx;
    if (dx < 0 && cur < n - 1) cards[cur + 1].style.transform = `translateX(${Math.max(0, w + dx)}px)`;
    else if (dx > 0 && cur > 0) cards[cur].style.transform = `translateX(${dx}px)`;
    else cards[cur].style.transform = `translateX(${dx * .18}px)`;
  });
  const end = () => {
    if (sx == null) return; sx = null; gm.classList.remove("drag");
    if (axis !== "x") return;
    const th = Math.min(90, w * .18);
    if (dx < -th && cur < n - 1) go(cur + 1); else if (dx > th && cur > 0) go(cur - 1); else go(cur);
  };
  gm.addEventListener("pointerup", end); gm.addEventListener("pointercancel", end);
  go(0);
}

function bindPdp(k) {
  const set = k === "set", tzSel = $("#f-tz");
  GAL = galleryFor(k);
  tzSel.value = guessZone(); $("#f-start").min = plusDays(0); $("#f-start").max = plusDays(365);
  const LEAD = 12;                                                                // days: printing and shipping take about 7 to 14
  const localIso = (ms, tz) => new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);
  function moonChoices(keep) {                                                    // the next three New Moons far enough out to arrive in time
    const tz = tzSel.value, L = lunations(Date.now() + LEAD * 864e5, 3), cur = keep || $("#f-start").value;
    $("#nmChoices").innerHTML = L.map((r, i) => { const v = localIso(r[0], tz);
      return `<div class="choice"><input type="radio" name="nm" id="nm${i}" value="${v}"${v === cur ? " checked" : ""}><label for="nm${i}"><span class="t">${fmt(r[0], tz)}</span><span class="s">${i ? "New Moon" : "Next New Moon"}</span></label></div>`; }).join("");
    $$("#nmChoices input").forEach(el => el.addEventListener("change", () => { $("#f-start").value = el.value; update(); }));
    return L.map(r => localIso(r[0], tz));
  }
  $("#f-start").value = moonChoices("")[0];
  moonChoices($("#f-start").value);
  tzSel.addEventListener("change", () => moonChoices());
  bindStack();
  function update() {
    const c = readCfg(k), unit = set ? PRICE.set : PRICE[c.months];
    $("#pAmt").textContent = money(unit);
    if (!set) { $("#pWas").textContent = c.months === 12 ? "or " + money(PRICE[3]) + " for 3 moons" : c.months === 6 ? "or " + money(PRICE[12]) + " for all 12 moons" : "or " + money(PRICE[12]) + " for all 12 moons"; $("#specPages").textContent = PAGES[c.months]; }
    $("#buyBtn").textContent = "Add to cart · " + money(unit * c.qty);
    $$("#nmChoices input").forEach(el => (el.checked = el.value === c.start_date));
    if (!c.start_date) { $("#startSum").textContent = "Choose when your book begins."; $("#buySum").textContent = ""; }
    if (c.start_date) {
      const s = stationRows(c.start_date, c.months, c.tz), soon = c.start_date < plusDays(LEAD);
      const begins = fmt(s.L[0][0], c.tz);
      $("#startSum").innerHTML = `Your book begins <b>${begins}</b>, at the New Moon.` + (soon ? ` <span class="warn">That is soon: allow about ${CONFIG.leadTime} for printing and delivery, so it may arrive after its first station.</span>` : "");
      $("#buySum").innerHTML = `Begins <b>${begins}</b> · New Moon · dates in ${esc(c.tz.split("/")[1].replace("_", " "))} time`;
      $("#moonLead").textContent = "Your first moon opens " + fmt(s.L[0][0], c.tz, true);
      $("#moonDates").innerHTML = s.rows;
      $("#moonTable").innerHTML = `<thead><tr><th>Moon</th><th>New</th><th>1st Qtr</th><th>Full</th><th>Last Qtr</th></tr></thead><tbody>` + s.L.map((r, i) => `<tr><td>${i + 1}</td>${r.map(t => `<td>${fmt(t, c.tz)}</td>`).join("")}</tr><tr class="midrow"><td></td><td colspan="4">What changed: ${s.M[i].map(t => fmt(t, c.tz)).join(" · ")}</td></tr>`).join("") + `</tbody>`;
    }
  }
  $$("#pdpForm input, #pdpForm select").forEach(el => { el.addEventListener("input", update); el.addEventListener("change", update); });
  $("#qMinus").addEventListener("click", () => { const q = $("#qty"); q.textContent = Math.max(1, +q.textContent - 1); update(); });
  $("#qPlus").addEventListener("click", () => { const q = $("#qty"); q.textContent = Math.min(CONFIG.limits.qty, +q.textContent + 1); update(); });
  $("#pdpForm").addEventListener("submit", e => {
    e.preventDefault(); const c = readCfg(k), m = $("#pdpMsg"); m.className = "msg";
    if (!c.start_date) { m.className = "msg err"; m.textContent = "Choose a start date."; $("#f-start").focus(); return; }
    if (c.start_date < plusDays(-1) || c.start_date > plusDays(365)) { m.className = "msg err"; m.textContent = "Choose a start date within the next year."; $("#f-start").focus(); return; }
    const err = addToCart(c); if (err) { m.className = "msg err"; m.textContent = err; return; }
    m.textContent = ""; openDrawer();
  });
  update();
}

/* ===== cart ===== */
const CART_KEY = "ltg.cart.v1", EMAIL_KEY = "ltg.email";
let cart = [], cartEmail = "", cartNotice = "";
const uid = () => Math.random().toString(36).slice(2, 9);
const booksIn = ls => ls.reduce((n, l) => n + l.qty * (l.kind === "set" ? 3 : 1), 0);
const unitOf = l => (l.kind === "set" ? PRICE.set : PRICE[l.months]);
const lineKey = l => [l.kind, l.volume || "", l.months, l.mode, l.name, l.start_date, l.tz].join("|");
function cartTotals() {
  const sub = cart.reduce((n, l) => n + unitOf(l) * l.qty, 0), b = booksIn(cart);
  return { sub, books: b, ship: b ? shipCost(b) : 0, total: sub + (b ? shipCost(b) : 0) };
}
function validLine(l) {
  return l && (l.kind === "book" || l.kind === "set") && (l.kind === "set" || PROD[l.volume] && l.volume !== "set") && PRICE[l.months] && (l.mode === "deep" || l.mode === "daily") &&
    /^\d{4}-\d{2}-\d{2}$/.test(l.start_date || "") && ZONES.some(z => z[0] === l.tz) && Number.isInteger(l.qty) && l.qty >= 1 && l.qty <= CONFIG.limits.qty && typeof l.name === "string";
}
function loadCart() {
  try { const j = JSON.parse(store.get(CART_KEY) || "[]"); cart = Array.isArray(j) ? j.filter(validLine).slice(0, CONFIG.limits.lines) : []; } catch (e) { cart = []; }
  let moved = 0; cart.forEach(l => { l.id = l.id || uid(); if (l.start_date < plusDays(-1)) { l.start_date = plusDays(14); moved++; } });
  if (moved) { cartNotice = `The start date had passed on ${moved} item${moved > 1 ? "s" : ""}, so we moved ${moved > 1 ? "them" : "it"} two weeks out. Check the dates before you pay.`; }
  cartEmail = store.get(EMAIL_KEY) || "";
}
const saveCart = () => store.set(CART_KEY, JSON.stringify(cart));
function clearCart() { cart = []; cartNotice = ""; saveCart(); renderCart(); }
function addToCart(l) {
  const k = lineKey(l), ex = cart.find(x => lineKey(x) === k);
  const next = ex ? cart.map(x => x === ex ? { ...x, qty: x.qty + l.qty } : x) : [...cart, { ...l, id: uid() }];
  if (next.some(x => x.qty > CONFIG.limits.qty)) return "That is the most of one book in a single order. Write to us for a bulk price.";
  if (!ex && cart.length >= CONFIG.limits.lines) return "A cart holds up to six different books. Check out, then order the rest.";
  if (booksIn(next) > CONFIG.limits.books) return "That is more than twelve books. Check out first, or write to us for a bulk price.";
  cart = next; saveCart(); renderCart(); return "";
}
function lineHtml(l) {
  const p = PROD[l.kind === "set" ? "set" : l.volume];
  const first = fmt(lunations(Date.parse(l.start_date + "T00:00:00Z"), 1)[0][0], l.tz);
  return `<div class="line" data-id="${l.id}"><div class="th">${img(p.cover, "")}</div><div>
    <h3>${L(prodPath(p.key), esc(p.title))}</h3>
    <p class="m">${l.kind === "set" ? "Three books · 12 moons each" : l.months + " moons · " + PAGES[l.months] + " pages"}<br>${MODES[l.mode][0]}<br>${l.name ? "For " + esc(l.name) : "Belongs-to page left blank"}<br>First moon ${first} · ${zoneName(l.tz)}</p>
    <div class="r"><div class="qty"><button type="button" data-q="-1" aria-label="One fewer">&minus;</button><output>${l.qty}</output><button type="button" data-q="1" aria-label="One more">+</button></div><span class="pr">${money(unitOf(l) * l.qty)}</span></div>
    <button type="button" class="link" data-rm style="margin-top:8px">Remove</button></div></div>`;
}
function renderCart() {
  const n = cart.reduce((a, l) => a + l.qty, 0), b = $("#cartBtn");
  if (!b) return;
  $(".count", b).textContent = n; $(".count", b).dataset.n = n; b.setAttribute("aria-label", `Open cart, ${n} item${n === 1 ? "" : "s"}`);
  const body = $("#cartBody"), foot = $("#cartFoot");
  if (!cart.length) {
    body.innerHTML = `<div class="empty"><p>Your cart is empty.</p>${L("/shop/", "Shop the journals", "btn")}</div>`; foot.hidden = true; return;
  }
  const t = cartTotals();
  body.innerHTML = (cartNotice ? `<p class="msg err" style="padding-top:14px">${esc(cartNotice)}</p>` : "") + cart.map(lineHtml).join("");
  foot.hidden = false;
  foot.innerHTML = `<div class="tot"><div><span>Subtotal</span><span>${money(t.sub)}</span></div><div><span>US shipping${t.books > 1 ? ", " + t.books + " books" : ""}</span><span>${money(t.ship)}</span></div><div class="grand"><span>Total</span><span>${money(t.total)}</span></div></div>
    <div class="field"><label for="cartEmail">Email for your receipt and tracking</label><input type="email" id="cartEmail" autocomplete="email" placeholder="you@example.com" value="${esc(cartEmail)}"></div>
    <button class="btn accent block" type="button" id="checkoutBtn">Checkout</button>
    <p class="msg" id="checkoutMsg" role="status">Tax, if any, is added at checkout. By checking out you agree to the ${L("/terms/", "terms of sale")}. Personalized books cannot be returned for a change of mind.</p>`;
}
async function checkout() {
  const m = $("#checkoutMsg"), em = $("#cartEmail").value.trim(); cartEmail = em; store.set(EMAIL_KEY, em);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { m.className = "msg err"; m.textContent = "Add the email your receipt should go to."; $("#cartEmail").focus(); return; }
  const payload = { email: em, lines: cart.map(({ id, ...rest }) => rest) }, t = cartTotals();
  if (!CONFIG.endpoint) {
    $("#dlgTitle").textContent = "Checkout preview";
    $("#dlgBody").textContent = `This page is not connected to Stripe yet, so nothing was sent and no payment was taken. When it is, this is the order it will create: ${money(t.sub)} plus ${money(t.ship)} shipping.`;
    $("#dlgPre").textContent = JSON.stringify(payload, null, 2); $("#dlg").showModal(); return;
  }
  const btn = $("#checkoutBtn"); btn.disabled = true; btn.textContent = "Opening checkout"; m.className = "msg";
  try { const j = await postJSON("/checkout", payload); if (!j.url) throw new Error("Checkout could not start."); location.href = j.url; }
  catch (e) { m.className = "msg err"; m.textContent = e.message + " Nothing was charged. Try again, or write to us."; btn.disabled = false; btn.textContent = "Checkout"; }
}

/* ===== live moon + scroll motion ===== */
const REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function tickLive() {
  const t = Date.now();
  $$("[data-count]").forEach(e => { e.textContent = countdown(+e.dataset.count - t); });
  if (t % 60000 < 1000 || !tickLive.m) {                 // the moon itself only needs a refresh once a minute
    const m = moonNow(t); tickLive.m = m;
    $$("[data-phase-name]").forEach(e => { e.textContent = m.name; });
    $$("[data-phase-lit]").forEach(e => { e.textContent = m.lit; });
    $$("[data-phase-foot]").forEach(e => { e.textContent = `${m.name} · ${m.lit}% lit`; });
  }
}
let scrollQueued = false;
function onScroll() {
  if (scrollQueued) return; scrollQueued = true;
  requestAnimationFrame(() => {
    scrollQueued = false;
    const vh = window.innerHeight;
    const hero = $(".hero");
    if (hero) { const r = hero.getBoundingClientRect(); hero.style.setProperty("--s", Math.min(1, Math.max(0, -r.top / (r.height * .8))).toFixed(3)); }
    $$("[data-scrub]").forEach(el => {                    // the eight moons turn as the bar passes through the screen
      const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      const p = (vh - r.top) / (vh + r.height), off = Math.round(p * 360);
      if (el.dataset.off === String(off)) return; el.dataset.off = off;
      el.innerHTML = [0, 45, 90, 135, 180, 225, 270, 315].map(t => moonSvg(t + off, 20)).join("");
    });
    document.body.classList.toggle("scrolled", window.scrollY > 40);
  });
}

/* ===== boot ===== */
function boot() {
  const app = $("#app");
  app.innerHTML = chrome();
  loadCart(); renderCart(); bindLightbox();
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-l]");
    if (a && !(e.metaKey || e.ctrlKey || e.shiftKey || e.button)) { e.preventDefault(); go(a.getAttribute("data-l")); return; }
    if (e.target.closest("[data-skip]")) { e.preventDefault(); $("#main").focus(); return; }
    const jump = e.target.closest('.hindex a[href^="#"]');
    if (jump) { e.preventDefault(); const t = document.getElementById(jump.getAttribute("href").slice(1)); if (t) t.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); return; }
    if (e.target.closest("#cartBtn")) { openDrawer(); return; }
    if (e.target.closest("#drawerX") || e.target.id === "scrim") { closeDrawer(); return; }
    if (e.target.closest("#navX")) { closeNav(); return; }
    if (e.target.closest("#burger")) { $("#nav").classList.contains("on") ? closeNav() : openNav(); return; }
    if (e.target.closest("#chev")) { const it = e.target.closest(".navitem"); const o = it.classList.toggle("open"); $("#chev").setAttribute("aria-expanded", o); return; }
    if (e.target.closest("#checkoutBtn")) { checkout(); return; }
    if (e.target.closest("#lbRead")) { const lb = $("#lightbox"), on = lb.classList.toggle("reading"), b = $("#lbRead"); b.textContent = on ? "View the page" : "Read the page"; b.setAttribute("aria-pressed", on ? "true" : "false"); if (on) { $("#lbText").scrollTop = 0; $("#lbText").focus({ preventScroll: true }); } return; }
    const cm = e.target.closest("[data-cmoon]");
    if (cm) { const box = cm.closest(".cmdphone"), m = +cm.dataset.cmoon; $$("[data-cmoon]", box).forEach(b => b.setAttribute("aria-selected", b === cm ? "true" : "false")); $$(".cmoon", box).forEach((c, j) => c.classList.toggle("on", j === m)); return; }
    const rd = e.target.closest("[data-read]");
    if (rd) {
      e.stopPropagation();
      if (rd.dataset.read === "gal") { openLightbox(GAL, +$("#gMain").dataset.i || 0, true); return; }
      if (rd.dataset.read === "dial") { const st = rd.closest(".dial"), im = $(".ds.on img", st); if (im) openLightbox([[null, im.alt, 0, im.currentSrc || im.src]], 0, true); return; }
      openLightbox([[rd.dataset.img, rd.dataset.alt, 0]], 0, true); return;
    }
    if (e.target.closest("#gMain") && !e.target.closest(".garr")) { const gm = e.target.closest("#gMain"); if (gm.dataset.dragged) { delete gm.dataset.dragged; return; } openLightbox(GAL, +gm.dataset.i || 0); return; }
    const xz = e.target.closest(".xzoom");
    if (xz) { openLightbox([[xz.dataset.img, xz.dataset.alt, 0]], 0); return; }
    const q = e.target.closest("[data-q]"), rm = e.target.closest("[data-rm]");
    if (q || rm) {
      const row = e.target.closest(".line"), l = cart.find(x => x.id === row.dataset.id); if (!l) return;
      if (rm) cart = cart.filter(x => x !== l);
      else { const nq = l.qty + +q.dataset.q; if (nq < 1) cart = cart.filter(x => x !== l); else if (nq <= CONFIG.limits.qty && booksIn(cart) + (+q.dataset.q) * (l.kind === "set" ? 3 : 1) <= CONFIG.limits.books) l.qty = nq; else toast("That is the most in one order. Write to us for a bulk price."); }
      saveCart(); renderCart(); return;
    }
    if (!e.target.closest(".navitem")) $(".navitem") && $(".navitem").classList.remove("open");
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (!$("#lightbox").hidden) { closeLightbox(); return; } closeDrawer(); closeNav(); }
    if (!$("#lightbox").hidden) { if (e.key === "ArrowLeft") lbGo(-1); else if (e.key === "ArrowRight") lbGo(1); }
  });
  document.addEventListener("input", e => { if (e.target.id === "cartEmail") cartEmail = e.target.value; });
  document.addEventListener("submit", async e => {
    if (e.target.id !== "nlForm") return;
    e.preventDefault(); const m = $("#nlMsg"), em = $("#nlEmail").value.trim(), b = $("button", e.target);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { m.className = "msg err"; m.textContent = "Add a valid email."; return; }
    b.disabled = true; m.className = "msg"; m.textContent = "Adding you";
    try { await postJSON("/subscribe", { email: em, hp: $("[name=hp]", e.target).value, src: curPath() }); m.className = "msg ok"; m.textContent = "You are on the list."; e.target.reset(); }
    catch (er) { m.className = "msg err"; m.textContent = er.message === "preview" ? "This is a preview, so nothing was saved." : er.message; }
    b.disabled = false;
  });
  window.addEventListener(MODE === "hash" ? "hashchange" : "popstate", route);
  tickLive(); setInterval(tickLive, 1000);
  if (!REDUCED) { window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll); }
  window.addEventListener("storage", e => { if (e.key === CART_KEY) { loadCart(); renderCart(); } });
  route();
}
boot();

})();
