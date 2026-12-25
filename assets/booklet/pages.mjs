/**
 * The booklet "Opening a company in Jeddah", page by page. Written for this format, not taken from the web guides:
 * one invented company goes through the whole setup. Every rule and figure is one the guides in content/ already
 * state with a source; change it there and here together. scripts/pdf.mjs prints it.
 *
 * House rules for the words: say who does what. No page explains something an earlier page has explained.
 * No prices of ours, no government fee amounts and no processing times.
 * One page is one phone screen: if a text does not fit at 17px, cut it or give it a second page.
 */
export const TITLE = "Opening a company in Jeddah";

const pic = (name, w = 1000) => `../photos/${name}.jpg?w=${w}`;
const logo = (file, h) => `<img class="lg" src="../../public/logos/${file}" alt="" style="height:${h}px">`;
const step = (n, title) => `<h2 class="step"><b>${n}&nbsp;</b>${title}</h2>`;

/** One month of the year page: only the dates on which something is due. */
const month = (year, m) => {
  const name = new Date(Date.UTC(year, m, 1)).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
  const last = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
  const due = [
    ["tax", 10],
    ["gosi", 15],
  ];
  if (m === 3) due.push(["vat year", 30]);
  else if (m % 3 === 0) due.push(["vat", last]);
  if (m === 5) due.push(["year", 30]);
  return `<div><b>${name}</b><p>${due.map(([k, d]) => `<i class="day ${k}">${d}</i>`).join("")}</p></div>`;
};

const word = ([ar, en, say]) => `<div><dt><span lang="ar" dir="rtl">${ar}</span>${en}</dt><dd>${say}</dd></div>`;
const source = ([who, list]) =>
  `<div><dt>${who}</dt><dd>${list.map((x) => `<a href="${x.url}">${x.title}</a>`).join("; ")}</dd></div>`;

/**
 * The pages in order: an id, the colour class and the body. In a body, [[id]] prints as "page 12" and links there,
 * and {{id}} is the bare number. The contents page is made of the same ids.
 */
const list = ({ mark, business, groups }) => {
  const brand = `<div class="brand">${mark}${business.name}</div>`;
  const wa = `https://wa.me/${business.whatsappNumber}`;
  const half = Math.ceil(groups.length / 2);
  return [
    [
      "cover",
      "cover",
      `<img class="bleed" src="${pic("jeddah-coast", 1200)}" alt="Jeddah, its port and the reefs of the Red Sea, from above" style="object-position:42% 50%">
       <div class="plate">${brand}<h1>Opening a company in Jeddah</h1><p>For owners from abroad, from the first decision to the end of the first year</p></div>`,
    ],

    [
      "contents",
      "blue",
      `<h2>In this booklet</h2>
       <ul class="toc">
         <li><a href="#start"><span>Start here</span><i>{{start}}</i></a></li>
         ${[
           ["decide", "Decide what the company will do"],
           ["papers", "Get your papers stamped"],
           ["register", "Register with the Ministry of Investment"],
           ["form", "Form the company"],
           ["doors", "Open the doors"],
         ]
           .map(
             ([id, t], i) => `<li class="n"><a href="#${id}"><b>${i + 1}</b><span>${t}</span><i>{{${id}}}</i></a></li>`,
           )
           .join("")}
         ${[
           ["dates", "The dates of your first year"],
           ["million", "Tax, with an example"],
           ["words", "Arabic words you will hear"],
           ["ask", "What to ask before you pay anybody"],
           ["message", "How to write to us"],
           ["sources", "Where the rules come from"],
         ]
           .map(([id, t]) => `<li><a href="#${id}"><span>${t}</span><i>{{${id}}}</i></a></li>`)
           .join("")}
       </ul>
       <p class="small">Tap a line to go there. “Contents” at the foot of a page brings you back.</p>`,
    ],

    [
      "start",
      "sky",
      `<h2>Start here</h2>
       <p class="big">You own a company abroad and want to open one in Jeddah. This booklet takes you through it in the order it happens.</p>
       <p>We explain the rules with one example. Arun and Dev are brothers who make water pumps in Pune, in India.</p>
       <p>We invented them. The rules and figures are real, as they stood in December 2026.</p>`,
    ],

    [
      "shorter",
      "white",
      `<h2>Your case may be shorter</h2>
       <dl class="rows">
         <div><dt>Gulf citizen, no foreign partner</dt><dd>Skip step 3. You register with the Ministry of Commerce, as a Saudi would.</dd></div>
         <div><dt>Startup founder</dt><dd>You can register with a support letter from an approved university or incubator.</dd></div>
         <div><dt>Premium Residency holder</dt><dd>You can register in your own name.</dd></div>
       </dl>
       <p>If you have no company abroad and are none of these, write to us before you spend money. We have found no published route for you.</p>`,
    ],

    [
      "decide",
      "white pic-top",
      `<img class="top" src="${pic("jeddah-port")}" alt="The port of Jeddah from above">
       ${step(1, "Decide what the company will do")}
       <p>Write down what you will sell, who will buy it, and where the goods and the people come from. Three plain sentences are enough.</p>
       <p>We choose your activity codes from them. The codes settle who may own the company, how much capital it needs and who else has to agree.</p>`,
    ],

    [
      "pumps",
      "bands",
      `<div class="band navy"><h2>“We want to do pumps in Jeddah”</h2><h3>If it imports and sells them</h3><p class="fig">SAR 30 million</p><p>This is trading. Owned only by foreigners, the company needs this much capital. The group must already work in at least three markets.</p></div>
       <div class="band blue"><h3>If it makes them in Jeddah</h3><p class="fig">No minimum listed</p><p>The factory needs an industrial licence.</p></div>
       <div class="band sky"><h3>If it repairs them</h3><p class="fig">No minimum listed</p><p>The brothers choose this. If the company sold pumps or parts as well, that would be trading.</p></div>`,
    ],

    [
      "more",
      "white",
      `<h2>Where the ministry asks for more</h2>
       <p>From the Ministry of Investment’s guide of November 2026.</p>
       <dl class="rows">
         <div><dt>Trading</dt><dd>Owned only by foreigners, most trading companies also have to invest SAR 300 million over five years, and train 30% of their Saudi staff every year. With a Saudi partner who owns 25% or more, the capital is SAR 26,666,667.</dd></div>
         <div><dt>Communications</dt><dd>A Saudi share of at least 40%, or 30% for supporting services.</dd></div>
         <div><dt>Recruitment</dt><dd>Many conditions, including past experience.</dd></div>
       </dl>`,
    ],

    [
      "professions",
      "white",
      `<h2>If your work is a profession</h2>
       <dl class="rows">
         <div><dt>Engineering consulting</dt><dd>To own all of it, you need a presence in four countries and ten years’ experience. If not, a licensed Saudi partner with 25%.</dd></div>
         <div><dt>Law</dt><dd>Licences in four countries, ten years in practice and a licensed Saudi lawyer.</dd></div>
         <div><dt>Other professions</dt><dd>A Saudi partner with 25% or more. Both of you licensed in the same field.</dd></div>
       </dl>
       <p>Some activities are closed to foreigners or need permission. The ministry has not published the new list yet, so we ask about yours before you file.</p>`,
    ],

    [
      "branch",
      "bands",
      `<div class="band white"><h2>Company or branch?</h2><h3>A company of its own (LLC)</h3><p>A Saudi company, owned by your company abroad. You can lose the capital you put in, and normally no more. One owner is enough.</p></div>
       <div class="band navy"><h3>A branch</h3><p>Your company abroad, working here under its own name. It suits a firm with a signed contract here. If the branch cannot pay, your company abroad has to.</p></div>
       <div class="band sky"><h3>What the brothers do</h3><p>They choose the LLC. They have no contract here yet, and they want the factory kept apart from the new business.</p></div>`,
    ],

    [
      "papers",
      "stone",
      `${step(2, "Get your papers stamped")}
       <p>The Ministry of Investment asks a foreign company for two papers first:</p>
       <ul class="ticks"><li>Its company registration</li><li>Its financial statements for last year</li></ul>
       <p>Both need a stamp from home, so that an office here can trust them. Which stamp depends on the country the paper comes from.</p>
       <p>In India a state authority or a chamber of commerce signs the paper first. Then the Ministry of External Affairs adds the apostille. It takes originals and true copies, but no photocopies.</p>`,
    ],

    [
      "stamps",
      "bands",
      `<div class="band blue"><h2>Which stamp?</h2><h3>An apostille</h3><p>One certificate from your own government. For example from India, Pakistan, China, Türkiye, the UK, the US, Canada, Bahrain or Oman.</p></div>
       <div class="band navy"><h3>The Saudi embassy</h3><p>Certified at home first, then by the embassy there. For example from the UAE, Egypt, Kuwait, Qatar, Jordan, Lebanon or Iraq.</p></div>
       <div class="band white"><p>Another country? Ask us. The ministry’s own guide still says “Saudi Embassy” for everybody, so we check what it wants before you post the originals.</p></div>`,
    ],

    [
      "owners",
      "stone",
      `<h2>Draw one page that shows who owns what</h2>
       <p>The ministry asks who the final owners are, and so does the bank. Go up until you reach real people.</p>
       <figure class="sheet chart">
         <div class="two"><div class="box"><b>Arun</b><span>50%</span></div><div class="box"><b>Dev</b><span>50%</span></div></div>
         <i class="join"></i>
         <div class="box"><b>The pump factory</b><span>Private limited company, Pune</span></div>
         <i class="line"></i>
         <div class="box dark"><b>The repair company</b><span>LLC, Jeddah. 100% owned by the factory</span></div>
       </figure>
       <p>Keep the papers that prove each line: passports, the factory’s registration and articles, and proof of where the money comes from.</p>`,
    ],

    [
      "register",
      "sky",
      `<img class="foot" src="${pic("jeddah-city")}" alt="Streets and roads in the middle of Jeddah, from above">
       ${step(3, "Register with the Ministry of Investment")}
       <p>People still call this the MISA licence. Since 2025 it is a registration. You apply online with your activities, your papers and the names of the final owners.</p>
       <p>When the ministry approves, it sends a notice with the fee. Pay within 15 working days, or the registration is void.</p>`,
    ],

    [
      "certificate",
      "white",
      `<h2>Check the certificate</h2>
       <p>It comes in Arabic. Ask somebody who reads Arabic to look at three things:</p>
       <ol class="ask"><li>Is every activity you need on it?</li><li>Does the owner’s name match the stamped papers?</li><li>Are the shares right?</li></ol>
       <p>One registration can cover several activities. Professional work, such as engineering or law, needs one of its own.</p>`,
    ],

    [
      "form",
      "stone",
      `${step(4, "Form the company")}
       <p>You do this online, on the government’s business platform. You need a name and the articles of association, the company’s rulebook. Read the part about the manager twice.</p>
       <figure class="sheet clause"><p class="tag">Example of wording</p>
         <p>The company is managed by <mark>[full name, as in the passport]</mark>. The manager signs for the company and <mark>may open and operate its bank accounts</mark>, in person or remotely.</p></figure>`,
    ],

    [
      "agree",
      "white",
      `<h2>Why that sentence matters</h2>
       <p>With those words, a bank may open the account while Arun is still in Pune, if it offers that. Without them he comes in person, or signs a power of attorney for bank accounts.</p>
       <h3>Agree on three more things now</h3>
       <ol class="ask"><li>Who signs when the manager is away?</li><li>Who can replace the manager, and how?</li><li>What happens if one owner wants to leave?</li></ol>`,
    ],

    [
      "exists",
      "navy pic-top tall",
      `<img class="top" src="${pic("jeddah-night", 1200)}" alt="Jeddah at night from above">
       <h2>Now it exists</h2>
       <p>The company goes into the commercial register and gets a number that starts with 7. Every office will ask for it.</p>
       <p>The registration covers the whole Kingdom. The company can repair pumps in Riyadh without registering there again, but a workshop there needs its own municipal licence.</p>`,
    ],

    [
      "doors",
      "white",
      `${step(5, "Open the doors")}
       <dl class="rows tight">
         <div><dt>${logo("spl.svg", 24)}Official address</dt><dd>With Saudi Post. Everybody asks for it.</dd></div>
         <div><dt>${logo("zatca.svg", 24)}Tax</dt><dd>Finish the registration before your first financial year ends, or before you first pay somebody abroad.</dd></div>
         <div><dt>${logo("balady.svg", 30)}Licence for your premises</dt><dd>Within 90 days of the commercial registration. See [[lease]].</dd></div>
         <div><dt>The bank and your staff</dt><dd>See [[bank]] and [[hire]]. Every company also joins the Jeddah Chamber.</dd></div>
       </dl>
       <p class="small">The logos only show who runs what. We are independent of these authorities.</p>`,
    ],

    [
      "lease",
      "white pic-top short",
      `<img class="top" src="${pic("jeddah-industry")}" alt="Workshops and factories in the south of Jeddah, from above">
       <h2>Before you sign a lease</h2>
       <p>The city licenses the building as well as the business. Ask the landlord:</p>
       <ul class="ticks"><li>Can I see the building licence?</li><li>Will you register the lease on Ejar?</li><li>Is the office at least 18 square metres?</li></ul>
       <p>Ask the municipality if your business is allowed on that street, before you spend on the interior.</p>
       <p>If you open without the licence, the fine is SAR 10,000 to 50,000 and you stay shut until you have it.</p>`,
    ],

    [
      "bank",
      "navy",
      `<h2>The bank wants to know who you are</h2>
       <p>All banks follow the central bank’s rules, and each adds its own. Ask two or three for their list. Then have clear answers ready:</p>
       <ol class="ask"><li>Which people own the company in the end?</li><li>Where does the money come from?</li><li>How much will pass through the account?</li><li>Who signs, and do they live here?</li></ol>`,
    ],

    [
      "ninety",
      "bands night-foot",
      `<div class="band navy"><h2>Two things due in 90 days</h2><h3>The manager’s residence permit</h3><p>Whoever runs the account has to be Saudi or live here with a permit. The central bank lets a manager start with a passport and bring the permit within 90 days. A bank may still ask for it first.</p></div>
       <div class="band blue"><h3>Some money in the account</h3><p>An account that stays empty for 90 days is closed. Pay something in.</p></div>`,
    ],

    [
      "live",
      "sky",
      `<h2>Do you have to live here?</h2>
       <p class="big">We have found no rule that an owner has to. Dev stays in Pune.</p>
       <p>A business visit visa is enough to look around, meet people and sign.</p>
       <p>To live here you need a residence permit, the iqama. Arun comes as general manager, so his name must be in the commercial registration and he needs a work permit.</p>`,
    ],

    [
      "hire",
      "white",
      `<h2>When you hire</h2>
       <dl class="rows tight">
         <div><dt>Saudi staff</dt><dd>Plan for at least one from the start.</dd></div>
         <div><dt>Visas</dt><dd>Plan with two at the start. You get more as you hire Saudis.</dd></div>
         <div><dt>Contract</dt><dd>On Qiwa. It counts once the employee accepts it there.</dd></div>
         <div><dt>Social insurance (GOSI)</dt><dd>You pay 2% of the wage for a foreigner, and 12.75% for a Saudi first insured since July 2024 (13.25% from July 2027). Register within 10 days.</dd></div>
         <div><dt>Health insurance</dt><dd>From the first day, for the employee and the family. You pay.</dd></div>
         <div><dt>Wages</dt><dd>By bank transfer, reported on Mudad within 30 days.</dd></div>
       </dl>`,
    ],

    [
      "dates",
      "navy",
      `<h2>The main dates in 2027</h2>
       <div class="months">${Array.from({ length: 12 }, (_, m) => month(2027, m)).join("")}</div>
       <ul class="key">
         <li><i class="day tax">10</i>Tax on payments abroad, if you made one the month before</li>
         <li><i class="day gosi">15</i>Social insurance, if you have staff</li>
         <li><i class="day vat">31</i>VAT for the quarter, if you are registered</li>
         <li><i class="day year">30</i>April: tax return. June: accounts. Both after your first financial year, if it ends on 31 December.</li>
       </ul>`,
    ],

    [
      "own-dates",
      "white",
      `<h2>Your own dates</h2>
       <p>Each of these has a date of its own. Put them in a calendar that two people can open.</p>
       <dl class="rows">
         <div><dt>Ministry of Investment</dt><dd>An update every year. Do this one first, because the next one needs it.</dd></div>
         <div><dt>Commercial registration</dt><dd>It no longer expires, but you confirm it every year. If you are 90 days late it is suspended after a notice, with every licence under it, and the bank freezes the account.</dd></div>
         <div><dt>Final owners</dt><dd>Confirm the list once a year. Report a change within 15 days.</dd></div>
       </dl>`,
    ],

    [
      "renew",
      "white",
      `<h2>Four more that run out</h2>
       <dl class="rows">
         <div><dt>National Address</dt><dd>Renew it every year. The first year is free.</dd></div>
         <div><dt>Work permits</dt><dd>One expired permit stops new visas for everybody.</dd></div>
         <div><dt>Health insurance</dt><dd>Without a gap, for staff and family. The residence permit depends on it.</dd></div>
         <div><dt>Licence for your premises</dt><dd>It lasts one to five years. You choose when you apply.</dd></div>
       </dl>`,
    ],

    [
      "million",
      "white",
      `<h2>What is left of a million</h2>
       <p>Say the repair company makes a taxable profit of SAR 1,000,000 and sends all of it to Pune.</p>
       <table class="sum"><tbody>
         <tr><th>Profit</th><td>1,000,000</td></tr>
         <tr><th>Income tax, 20%</th><td>− 200,000</td></tr>
         <tr><th>Tax on the dividend, 5%</th><td>− 40,000</td></tr>
         <tr class="tot"><th>Reaches Pune</th><td>760,000</td></tr>
       </tbody></table>
       <p>India gives credit for tax paid here, under a treaty. Saudi and Gulf owners pay zakat on their share instead of income tax. Salaries are not taxed.</p>`,
    ],

    [
      "vat",
      "blue",
      `<h2>VAT is separate</h2>
       <p>You register when your sales pass this amount in twelve months, or when a signed contract shows that they will:</p>
       <p class="huge">SAR 375,000</p>
       <p>You have 30 days from the end of that month.</p>
       <p class="huge">15%</p>
       <p>is what you then add to most invoices.</p>`,
    ],

    [
      "words",
      "sky",
      `<h2>Words you will hear</h2>
       <dl class="words">
         ${[
           ["إقامة", "Iqama", "Residence permit. The bank asks for the manager’s."],
           ["سجل تجاري", "Sijil tijari", "Commercial registration. People say “the CR”."],
           ["عقد التأسيس", "Aqd al-tasis", "The articles of association."],
           ["وكالة", "Wakala", "Power of attorney. It has to name what it covers."],
           ["بلدي", "Balady", "The city’s platform, and the licence for your premises."],
           ["إيجار", "Ejar", "Rent, and the platform where leases are registered."],
           ["زكاة", "Zakat", "What Saudi and Gulf owners pay on their share."],
         ]
           .map(word)
           .join("")}
       </dl>`,
    ],

    [
      "tasattur",
      "navy",
      `<h2>And one to walk away from</h2>
       <p class="ar" lang="ar" dir="rtl" style="text-align:left">تستر</p>
       <p class="big">Tasattur is running your business behind a Saudi’s name.</p>
       <p>The penalties include prison, fines and deportation. If somebody offers you their name, leave.</p>`,
    ],

    [
      "ask",
      "blue",
      `<h2>Ask this before you pay anybody, us included</h2>
       <ol class="ask sm">
         <li>Which activity codes will you register, and what conditions does each one bring?</li>
         <li>What do I pay you, and what do I pay the government, the translator and the landlord?</li>
         <li>Whose name and phone number go on the government accounts?</li>
         <li>Who tells me before a date is due?</li>
         <li>What happens if the ministry says no?</li>
       </ol>
       <p>If the answer to the third is “ours”, ask why. The accounts should belong to your company. On most portals a firm can work as your user, and you can remove it.</p>`,
    ],

    [
      "message",
      "chat",
      `<h2>Send us a message like this one</h2>
       <div class="bubble"><p>Hello, my brother and I make water pumps in Pune. We own the company half each.</p><p>We want to repair pumps for customers in Jeddah. I would move there and run it.</p><p>We have the incorporation certificate and last year’s accounts. English is fine.</p></div>
       <p>We write back with your route and a list of the papers we need, in English, Arabic or Urdu.</p>
       <a class="btn" href="${wa}">Open WhatsApp</a>`,
    ],

    [
      "sources",
      "white fine",
      `<h2>Where the rules come from</h2>
       <p>These are the main sources, checked in December 2026. Rules change, so we check your case again before you file. This is general information and not legal or tax advice.</p>
       <dl>${groups.slice(0, half).map(source).join("")}</dl>`,
    ],

    [
      "sources-2",
      "white fine",
      `<dl>${groups.slice(half).map(source).join("")}</dl>
       <p>${business.name} is an independent firm and not part of any government authority. The photographs of Jeddah were taken from the International Space Station: NASA, public domain, cropped and colour graded. NASA does not endorse this booklet. Arun, Dev and their companies are invented.</p>`,
    ],

    [
      "back",
      "cover back",
      `<img class="bleed" src="${pic("jeddah-lagoon", 1000)}" alt="The coast and lagoon of Jeddah from above">
       <div class="plate">${brand}<p>We set up companies in Jeddah and look after them once they are open, for more than 50 clients so far.</p><a class="btn" href="${wa}">WhatsApp</a><p>${business.phoneDisplay}<br><a href="mailto:${business.email}">${business.email}</a><br><a href="${business.url}">${business.url.replace("https://", "")}</a></p></div>`,
    ],
  ];
};

export const pages = (data) => {
  const all = list(data);
  const number = (id) => {
    const i = all.findIndex(([x]) => x === id);
    if (i < 0) throw new Error(`No page called ${id}`);
    return i + 1;
  };
  return all
    .map(([id, look, body], i) => {
      const text = body
        .replace(/\[\[([\w-]+)\]\]/g, (_, x) => `<a href="#${x}">page ${number(x)}</a>`)
        .replace(/\{\{([\w-]+)\}\}/g, (_, x) => number(x));
      const foot =
        look.includes("cover") || id === "contents"
          ? ""
          : `<footer><a href="#contents">Contents</a><span>${i + 1}</span></footer>`;
      return `<section class="pg ${look}" id="${id}">${text}${foot}</section>`;
    })
    .join("\n");
};
