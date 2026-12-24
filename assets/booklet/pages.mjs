/**
 * The booklet "Opening a company in Jeddah", page by page. Written for this format, not taken from the web guides:
 * one invented company goes through the whole setup. Every rule and figure is one the guides in content/ already
 * state with a source; change it there and here together. scripts/pdf.mjs prints it.
 *
 * House rules for the words: say who does what. No page explains something an earlier page has explained.
 * No prices of ours, no government fee amounts and no processing times.
 */
export const TITLE = "Opening a company in Jeddah";

const pic = (name, w = 1300) => `../photos/${name}.jpg?w=${w}`;
const logo = (file, h) => `<img class="lg" src="../../public/logos/${file}" alt="" style="height:${h}mm">`;

/** A page. `c` is its colour class; `n` false leaves the page number out. */
let count = 0;
const page = (c, body, n = true) => {
  count += 1;
  return `<section class="pg ${c}">${body}${n ? `<footer><span>${TITLE}</span><span>${count}</span></footer>` : ""}</section>`;
};
const step = (n, title) => `<h2 class="step"><b>${n}</b><span>${title}</span></h2>`;

/** One month of the year page: only the dates on which something is due. */
const month = (year, m) => {
  const name = new Date(Date.UTC(year, m, 1)).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
  const last = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
  const due = [
    ["tax", 10],
    ["gosi", 15],
  ];
  if (m % 3 === 0) due.push(["vat", last]);
  if (m === 3 || m === 5) due.push(["year", 30]);
  return `<div><h3>${name}</h3><p>${due.map(([k, d]) => `<i class="day ${k}">${d}</i>`).join("")}</p></div>`;
};

export const pages = ({ mark, business, sources }) => {
  count = 0;
  const brand = `<div class="brand">${mark}${business.name}</div>`;
  return [
    page(
      "cover",
      `<img class="bleed" src="${pic("jeddah-coast", 1600)}" alt="Jeddah, its port and the reefs of the Red Sea, from above">
       <div class="plate">${brand}<h1>Opening a company in Jeddah</h1><p>For owners from abroad, from the first decision to the end of the first year</p></div>`,
      false,
    ),

    page(
      "sky",
      `<h2>Start here</h2>
       <p class="big">You own a company abroad and want to open one in Jeddah. This booklet takes you through it in the order it happens.</p>
       <p>We explain the rules with one example. Arun and Dev are brothers who make water pumps in Pune, in India. We invented them. The rules and figures are real, as they stood in December 2026.</p>
       <h3>Your case may be shorter</h3>
       <dl class="rows">
         <div><dt>Gulf citizen, no foreign partner</dt><dd>Skip step 3. You register with the Ministry of Commerce, as a Saudi would.</dd></div>
         <div><dt>Startup founder</dt><dd>You can register with a support letter from an approved university or incubator.</dd></div>
         <div><dt>Premium Residency holder</dt><dd>You can register in your own name.</dd></div>
       </dl>
       <p>If you have no company abroad and are none of these, write to us before you spend money. We have found no published route for you.</p>`,
    ),

    page(
      "blue fill",
      `<h2>Five steps, in this order</h2>
       <p>Under each step: what you have at the end.</p>
       <ol class="five">
         <li><b>1</b><div><h3>Decide what the company will do</h3><p>Your activity codes, and an answer on who may own the company</p></div></li>
         <li><b>2</b><div><h3>Get your papers stamped</h3><p>Company papers that Saudi offices accept</p></div></li>
         <li><b>3</b><div><h3>Register with the Ministry of Investment</h3><p>The investment registration certificate</p></div></li>
         <li><b>4</b><div><h3>Form the company</h3><p>The commercial registration and its number</p></div></li>
         <li><b>5</b><div><h3>Open the doors</h3><p>A bank account, a tax file and a licence for your premises</p></div></li>
       </ol>`,
    ),

    page(
      "white pic-top",
      `<img class="top" src="${pic("jeddah-port")}" alt="The port of Jeddah from above">
       ${step(1, "Decide what the company will do")}
       <p>Write down what you will sell, who will buy it, and where the goods and the people come from. Three plain sentences are enough.</p>
       <p>From those sentences we choose the activity codes for your registration. The codes settle who may own the company, how much capital it needs and which other authority has to agree.</p>
       <p>Arun’s first message said “we want to do pumps in Jeddah”. That could be three different companies.</p>`,
    ),

    page(
      "bands",
      `<div class="band navy"><h2>The same pumps, three companies</h2><h3>If it imports pumps and sells them</h3><p class="fig">SAR 30 million</p><p>This is trading. A company owned only by foreigners needs this much capital. The group must already work in at least three markets, train 30% of its Saudi staff every year and, in most cases, invest SAR 300 million here over five years.</p></div>
       <div class="band blue"><h3>If it makes pumps in Jeddah</h3><p class="fig">No minimum listed</p><p>The ministry’s guide asks for no minimum capital and no Saudi partner. The factory needs an industrial licence.</p></div>
       <div class="band sky"><h3>If it maintains and repairs pumps</h3><p class="fig">No minimum listed</p><p>The brothers choose this. Pune keeps selling to an importer here, and the Jeddah company only does the repairs. If it sold pumps or parts as well, that would be trading.</p></div>`,
    ),

    page(
      "white",
      `<h2>Where the ministry asks for more</h2>
       <p>These are the main activities with special conditions in the Ministry of Investment’s guide of November 2026.</p>
       <dl class="rows wide">
         <div><dt>Trading</dt><dd>See page 5. With a Saudi partner who owns 25% or more, the capital is SAR 26,666,667.</dd></div>
         <div><dt>Communications</dt><dd>A Saudi share of at least 40%, or 30% for supporting services.</dd></div>
         <div><dt>Engineering consulting</dt><dd>To own all of it: a presence in four countries and ten years’ experience. If not, a licensed Saudi partner with 25%.</dd></div>
         <div><dt>Other professions</dt><dd>A Saudi partner with 25% or more. Both of you licensed in the same field.</dd></div>
         <div><dt>Law</dt><dd>Licences in four countries, ten years in practice and a licensed Saudi lawyer.</dd></div>
         <div><dt>Recruitment</dt><dd>Many conditions, including past experience.</dd></div>
       </dl>
       <p>Some activities are closed to foreigners or need permission. The ministry has not published the new list yet, so we ask about yours before you file.</p>`,
    ),

    page(
      "thirds",
      `<div class="band white"><h2>Company or branch?</h2>
         <h3>A company of its own (LLC)</h3>
         <p>It is a Saudi company, and your company abroad owns it. You can lose the capital you put in, and normally no more. One owner is enough, and you can bring in a partner later.</p></div>
       <div class="band navy"><h3>A branch</h3>
         <p>This is your company abroad, working here under its own name. It suits a firm that has already signed a contract here and will carry it out itself. If the branch cannot pay, your company abroad has to.</p></div>
       <div class="band sky"><h3>What the brothers do</h3>
         <p>They choose the LLC, owned by their Indian company. They have no contract here yet, and they want the factory kept apart from the new business.</p></div>`,
    ),

    page(
      "white",
      `${step(2, "Get your papers stamped")}
       <p>The Ministry of Investment asks a foreign company for two papers first: its registration, and its financial statements for last year. Both need a stamp from home, so that an office here can trust them.</p>
       <div class="stamp"><div><h3>An apostille</h3><p>One certificate from your own government. For example from India, Pakistan, China, Türkiye, the UK, the US, Canada, Bahrain or Oman.</p></div>
       <div><h3>The Saudi embassy</h3><p>Certified at home first, then by the embassy there. For example from the UAE, Egypt, Kuwait, Qatar, Jordan, Lebanon or Iraq.</p></div></div>
       <p>Another country? Ask us which one applies. The ministry’s own guide still says “Saudi Embassy” for everybody, so we check what it wants before you post the originals.</p>
       <p>In India a state authority or a chamber of commerce signs the paper first. Then the Ministry of External Affairs adds the apostille, through one of its agencies. It takes originals and true copies, but no photocopies.</p>`,
    ),

    page(
      "stone",
      `<h2>Draw one page that shows who owns what</h2>
       <p>The ministry asks who the final owners are, and the bank will ask again. Go up until you reach real people, and have a paper that proves each line.</p>
       <figure class="sheet chart">
         <div class="two"><div class="box"><b>Arun</b><span>50%</span></div><div class="box"><b>Dev</b><span>50%</span></div></div>
         <i class="join"></i>
         <div class="box"><b>The pump factory</b><span>Private limited company, Pune</span></div>
         <i class="line"></i>
         <div class="box dark"><b>The repair company</b><span>LLC, Jeddah. 100% owned by the factory</span></div>
       </figure>
       <h3>The papers that prove it</h3>
       <ul class="ticks"><li>Passports of both brothers</li><li>The factory’s articles, showing their shares</li><li>The factory’s registration</li><li>Proof of where the money comes from</li></ul>`,
    ),

    page(
      "sky pic-foot",
      `<img class="foot" src="${pic("jeddah-city")}" alt="Streets and roads in the middle of Jeddah, from above">
       ${step(3, "Register with the Ministry of Investment")}
       <p>People still call this the MISA licence. Since 2025 it is a registration. You apply online. You give your activities, your papers and the names of the final owners.</p>
       <p>When the ministry approves, it sends a notice with the fee. Pay within 15 working days, or the registration is void.</p>
       <p>You receive a certificate in Arabic. Ask somebody who reads Arabic to check it:</p>
       <ul class="ticks"><li>Every activity you need is on it</li><li>The owner’s name matches the stamped papers</li><li>The shares are right</li></ul>
       <p>One registration can cover several activities. Professional work, such as engineering or law, needs one of its own.</p>`,
    ),

    page(
      "stone",
      `${step(4, "Form the company")}
       <p>With the certificate from step 3 you form the company online, on the government’s business platform. You need a name and the articles of association, the company’s rulebook. Read the part about the manager twice.</p>
       <figure class="sheet clause"><p class="tag">Example of wording</p>
         <p>The company is managed by <mark>[full name, as in the passport]</mark>. The manager signs for the company and <mark>may open and operate its bank accounts</mark>, in person or remotely.</p></figure>
       <p>With those words, a bank may open the account while Arun is still in Pune, if it offers that. Without them he comes in person, or signs a power of attorney for bank accounts.</p>
       <p>Agree on three more things now:</p>
       <ul class="ticks"><li>Who signs when the manager is away</li><li>Who can replace the manager, and how</li><li>What happens if one owner wants to leave</li></ul>`,
    ),

    page(
      "navy pic-top tall",
      `<img class="top" src="${pic("jeddah-night", 1500)}" alt="Jeddah at night from above">
       <h2>Now it exists</h2>
       <p>The company goes into the commercial register and gets a number that starts with 7. Every office you deal with from now on will ask for it.</p>
       <p>The registration covers the whole Kingdom. The company can repair pumps in Riyadh or Dammam without registering there again. A workshop there needs its own municipal licence.</p>
       <p>What it does not have yet is a bank account, a licence for its premises or a way to hire anybody. That is step 5.</p>`,
    ),

    page(
      "white",
      `${step(5, "Open the doors")}
       <table class="desk"><tbody>
         <tr><th>${logo("spl.svg", 8)}</th><td><b>Official address,</b> with Saudi Post (SPL). Everybody asks for it, so do it first. No premises yet? Read the next page.</td></tr>
         <tr><th>${logo("zatca.svg", 7.4)}</th><td><b>Tax,</b> with the tax authority (ZATCA). Finish the registration before your first financial year ends.</td></tr>
         <tr><th>${logo("balady.svg", 10.5)}</th><td><b>Licence for your premises,</b> on Balady. Due within 90 days of the commercial registration.</td></tr>
         <tr><th>Your bank</th><td><b>The account.</b> See page 15.</td></tr>
         <tr><th>${logo("qiwa.png", 11)}</th><td><b>Staff contracts</b> and work permits, on Qiwa.</td></tr>
         <tr><th>GOSI</th><td><b>Social insurance.</b> Register within 10 days of your first hire.</td></tr>
         <tr><th>${logo("muqeem.svg", 11)}</th><td><b>Residence permits</b> for foreign staff, on Muqeem.</td></tr>
         <tr><th>Jeddah Chamber</th><td><b>Membership.</b> Every company joins. The yearly fee starts after three years.</td></tr>
       </tbody></table>
       <p class="small">Logos belong to the authorities and only show who runs what. We are independent of all of them.</p>`,
    ),

    page(
      "white pic-top",
      `<img class="top" src="${pic("jeddah-industry")}" alt="Workshops and factories in the south of Jeddah, from above">
       <h2>Before you sign a lease</h2>
       <p>The city licenses the building as well as the business. Ask the landlord:</p>
       <ul class="ticks"><li>Can I see the building licence?</li><li>Will you register the lease on Ejar?</li><li>Is the office at least 18 square metres?</li></ul>
       <p>Then ask the municipality if your kind of business is allowed on that street, and for its preliminary approval. Do both before you spend on the interior.</p>
       <p>If you open without the licence, the fine is SAR 10,000 to 50,000 and you stay shut until you have it.</p>`,
    ),

    page(
      "navy fill",
      `<h2>The bank wants to know who you are</h2>
       <p>All banks follow the central bank’s rules, and each adds its own. Ask two or three for their list. Then have clear answers ready:</p>
       <ol class="ask"><li>Which people own the company in the end?</li><li>Where does the money come from?</li><li>How much will pass through the account?</li><li>Who signs, and do they live here?</li></ol>
       <p>The last question surprises many people. Whoever runs the account has to be Saudi or hold a residence permit. The central bank lets a manager start with a passport and bring the permit within 90 days. A bank may still ask for it first.</p>
       <p>Pay something in as well. An account that stays empty for 90 days is closed.</p>`,
    ),

    page(
      "sky",
      `<h2>You and your first hire</h2>
       <p>A business visit visa is enough to look around, meet people and sign. To live here you need a residence permit, the iqama. Arun comes as general manager, so his name must be in the commercial registration and he needs a work permit.</p>
       <p>Dev stays in Pune. We have found no rule that an owner has to live here.</p>
       <h3>When you hire</h3>
       <dl class="rows">
         <div><dt>Saudi staff</dt><dd>Plan for at least one from the start.</dd></div>
         <div><dt>Visas</dt><dd>Plan with two at the start. You get more as you hire Saudis.</dd></div>
         <div><dt>Contract</dt><dd>Made on Qiwa. It counts once the employee accepts it there.</dd></div>
         <div><dt>Social insurance</dt><dd>You pay 2% of the wage for a foreigner. For a Saudi first insured since July 2024 it is 12.75%, and 13.25% from July 2027.</dd></div>
         <div><dt>Health insurance</dt><dd>From the first day, for the employee and the family. You pay.</dd></div>
         <div><dt>Wages</dt><dd>By bank transfer, reported on Mudad within 30 days.</dd></div>
       </dl>`,
    ),

    page(
      "navy cal",
      `<h2>The main dates in 2027</h2>
       <div class="months">${Array.from({ length: 12 }, (_, m) => month(2027, m)).join("")}</div>
       <ul class="key">
         <li><i class="day tax">10</i>Tax on payments abroad, if you made one the month before</li>
         <li><i class="day gosi">15</i>Social insurance, if you have staff</li>
         <li><i class="day vat">31</i>VAT for the quarter, if you are registered</li>
         <li><i class="day year">30</i>April: tax return. June: accounts. Both start after your first financial year.</li>
       </ul>
       <p class="small">For a financial year that ends on 31 December.</p>`,
    ),

    page(
      "white",
      `<h2>Your own dates</h2>
       <p>Each of these has a date of its own. Put them all in a calendar that two people can open.</p>
       <dl class="rows wide">
         <div><dt>Ministry of Investment</dt><dd>An update every year. Do this one first, because the next one needs it.</dd></div>
         <div><dt>Commercial registration</dt><dd>It no longer expires, but you confirm it every year. If you are 90 days late it is suspended after a notice, with every licence under it, and the bank freezes the account.</dd></div>
         <div><dt>Final owners</dt><dd>Confirm the list once a year. Report a change within 15 days.</dd></div>
         <div><dt>National Address</dt><dd>Renew it every year. The first year is free.</dd></div>
         <div><dt>Permits of your staff</dt><dd>One expired work permit stops new visas for everybody.</dd></div>
         <div><dt>Health insurance</dt><dd>Without a gap, for staff and family. The residence permit depends on it.</dd></div>
         <div><dt>Licence for your premises</dt><dd>It lasts one to five years. You choose when you apply.</dd></div>
       </dl>`,
    ),

    page(
      "white",
      `<h2>What is left of a million</h2>
       <p>Say the repair company makes a taxable profit of SAR 1,000,000 and sends all of it to Pune.</p>
       <table class="sum"><tbody>
         <tr><th>Profit</th><td>1,000,000</td></tr>
         <tr><th>Income tax, 20%</th><td>− 200,000</td></tr>
         <tr><th>Tax on the dividend, 5%</th><td>− 40,000</td></tr>
         <tr class="tot"><th>Reaches Pune</th><td>760,000</td></tr>
       </tbody></table>
       <p>India gives credit for tax paid here, under a treaty. Your accountant at home works out the rest. Saudi and Gulf owners pay zakat on their share instead of income tax. Salaries are not taxed.</p>
       <h3>VAT is separate</h3>
       <p>Register when your sales pass SAR 375,000 in twelve months, or when a signed contract shows that they will. You have 30 days from the end of that month. Then you add 15% to your invoices.</p>`,
    ),

    page(
      "sky",
      `<h2>Words you will hear</h2>
       <dl class="words">
         ${[
           ["إقامة", "Iqama", "Residence permit. The bank asks for the manager’s."],
           ["سجل تجاري", "Sijil tijari", "Commercial registration. People say “the CR”."],
           ["عقد التأسيس", "Aqd al-tasis", "The articles of association."],
           ["وكالة", "Wakala", "Power of attorney. It has to name what it covers."],
           ["بلدي", "Balady", "The municipalities’ platform, and the licence for your premises."],
           ["إيجار", "Ejar", "Rent, and the platform where leases are registered."],
           ["زكاة", "Zakat", "What Saudi and Gulf owners pay on their share."],
           [
             "تستر",
             "Tasattur",
             "Running your business behind a Saudi’s name. The penalties include prison, fines and deportation. If somebody offers it, leave.",
           ],
         ]
           .map(([ar, en, say]) => `<div><dt><span lang="ar" dir="rtl">${ar}</span>${en}</dt><dd>${say}</dd></div>`)
           .join("")}
       </dl>`,
    ),

    page(
      "blue fill",
      `<h2>Ask this before you pay anybody, us included</h2>
       <ol class="ask">
         <li>Which activity codes will you register, and what conditions does each one bring?</li>
         <li>What do I pay you, and what do I pay the government, the translator and the landlord?</li>
         <li>Whose name and phone number go on the government accounts?</li>
         <li>Who tells me before a date is due, once the company is open?</li>
         <li>What happens if the ministry says no?</li>
       </ol>
       <p>If the answer to the third one is “ours”, ask why. The accounts should belong to your company. On most portals a firm can work as your user, and you can remove it.</p>`,
    ),

    page(
      "chat",
      `<h2>Send us a message like this one</h2>
       <div class="bubble"><p>Hello, my brother and I make water pumps in Pune. We own the company half each.</p><p>We want to repair pumps for customers in Jeddah. I would move there and run it.</p><p>We have the incorporation certificate and last year’s accounts. English is fine.</p></div>
       <p>We write back with your route and a list of the papers we need, in English, Arabic or Urdu.</p>
       <div class="reach"><div class="qr">${sources.qr}</div><div><h3>WhatsApp</h3><p><a href="https://wa.me/${business.whatsappNumber}">${business.phoneDisplay}</a></p><h3>Email</h3><p><a href="mailto:${business.email}">${business.email}</a></p></div></div>`,
    ),

    page(
      "white fine",
      `<h2>Where the rules come from</h2>
       <p>These are the main sources, checked in December 2026. Each guide on our website lists its own sources. Rules change, so we check your case again before you file. This is general information and not legal or tax advice.</p>
       <dl>${sources.groups.map(([who, list]) => `<div><dt>${who}</dt><dd>${list.map((x) => `<a href="${x.url}">${x.title}</a>`).join("; ")}</dd></div>`).join("")}</dl>
       <p>${business.name} is an independent firm and not part of any government authority. The photographs of Jeddah were taken from the International Space Station: NASA, public domain, cropped and colour graded. NASA does not endorse this booklet. Arun, Dev and their companies are invented.</p>`,
    ),

    page(
      "cover back",
      `<img class="bleed" src="${pic("jeddah-lagoon", 1273)}" alt="The coast and lagoon of Jeddah from above">
       <div class="plate">${brand}<p>We set up companies in Jeddah and look after them once they are open, for more than 50 clients so far.</p><p class="lines"><a href="https://wa.me/${business.whatsappNumber}">${business.phoneDisplay}</a><br><a href="mailto:${business.email}">${business.email}</a><br><a href="${business.url}">${business.url.replace("https://", "")}</a></p></div>`,
      false,
    ),
  ].join("\n");
};
