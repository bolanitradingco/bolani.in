const app = document.getElementById('app');

const darkFooter = `
<footer class="dark-footer"><div class="wrap">
  <p class="eyebrow">GET IN TOUCH</p>
  <h2>Let&rsquo;s keep your<br><em class="gold">books beautiful.</em></h2>
  <div class="footer-buttons">
    <button class="pill-btn cream" type="button" data-enquiry>START A CONVERSATION &#8599;</button>
    <button class="pill-btn outline-light" type="button" data-enquiry>SEND US A MESSAGE</button>
  </div>
  <div class="contact-cols">
    <div><h4>EMAIL</h4><a href="mailto:mhamaan25@gmail.com">mhamaan25@gmail.com</a></div>
    <div><h4>PHONE</h4><a href="tel:+919811816501">+91 98118 16501</a></div>
    <div><h4>LOCATION</h4><p>Mumbai, India</p></div>
  </div>
  <div class="footer-bar">
    <span>&copy; 2026 Bolani Trading Co.</span>
    <span class="socials">
      <a href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn</a>
      <a href="https://github.com/" target="_blank" rel="noopener">GitHub</a>
      <a href="https://www.instagram.com/mhamaann" target="_blank" rel="noopener">Instagram</a>
    </span>
  </div>
</div></footer>`;

const lightCta = `
<section class="light-cta"><div class="wrap reveal">
  <h2>Your workflow<br><em class="gold">could be next.</em></h2>
  <p class="mono-line">SEND AN ENQUIRY &mdash; WE&rsquo;D LOVE TO HEAR FROM YOU</p>
  <button class="pill-btn outline" type="button" data-enquiry>SEND US A MESSAGE</button>
</div></section>
<div class="wrap"><p class="copyright">&copy; 2026 Bolani Trading Co.</p></div>`;

const homePage = `
<section class="hero"><div class="wrap">
  <p class="eyebrow reveal">01 &mdash; INTRODUCTION</p>
  <h1 class="reveal">Accounting,<br>done with<br><em class="gold">quiet precision.</em></h1>
  <p class="lead reveal">I&rsquo;m Amaan Sheikh &mdash; an accountant at Bolani Trading Co., an import-export firm. I keep the books, ledgers and tax records in order, so trade moves without friction.</p>
  <div class="hero-buttons reveal">
    <a class="pill-btn solid" href="#/about">VIEW MY PROFILE &#8599;</a>
    <a class="pill-btn outline" href="#/services">EXPLORE SERVICES</a>
  </div>
  <div class="hero-photo reveal">
    <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80" alt="Modern office building">
    <span class="hero-badge">&#8599;</span>
  </div>
</div></section>
<div class="wrap"><div class="stats reveal">
  <div class="stat"><b>3+</b><span>ACCOUNTING TOOLS</span></div>
  <div class="stat"><b>100%</b><span>BOOKS RECONCILED</span></div>
  <div class="stat"><b>Daily</b><span>LEDGER UPKEEP</span></div>
</div></div>
<section><div class="wrap">
  <p class="eyebrow reveal">THE COMPANY</p>
  <h2 class="reveal">Bolani <em class="gold">Trading Co.</em></h2>
  <p class="lead reveal">An import-export trading house where every consignment carries paperwork &mdash; purchase bills, stock movements, TDS deductions and client ledgers. My job is to make sure the numbers behind the trade are always current, reconciled and ready for review.</p>
  <img class="wide-photo reveal" src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=1600&q=80" alt="Warehouse and logistics interior">
  <div class="num-rows">
    <div class="num-row reveal"><span class="num">01</span><div><h3>Import &amp; Export</h3><p>Consignments tracked from order to arrival.</p></div></div>
    <div class="num-row reveal"><span class="num">02</span><div><h3>Stock &amp; Billing</h3><p>Inventory and invoices kept in step with dispatch.</p></div></div>
    <div class="num-row reveal"><span class="num">03</span><div><h3>Tax &amp; Compliance</h3><p>TDS and records maintained ahead of due dates.</p></div></div>
  </div>
</div></section>
<section><div class="wrap">
  <p class="eyebrow reveal">02 &mdash; WHAT I DO</p>
  <h2 class="reveal">Services,<br><em class="gold">end to end.</em></h2>
  <div class="cards">
    <div class="card reveal"><span class="icon">&#9998;</span><span class="card-num">01</span><h3>Bookkeeping &amp; Records</h3><p>Day-to-day books maintained in Busy &amp; Sanjita &mdash; sales, purchases and journals posted accurately and on time.</p><a class="arrow" href="#/services" aria-label="Services">&#8599;</a></div>
    <div class="card reveal"><span class="icon">&#9776;</span><span class="card-num">02</span><h3>Client Ledgers</h3><p>Party-wise ledgers kept current, so outstanding balances are always known and never a surprise.</p><a class="arrow" href="#/services" aria-label="Services">&#8599;</a></div>
    <div class="card reveal"><span class="icon">&#37;</span><span class="card-num">03</span><h3>TDS &amp; Tax Records</h3><p>TDS deductions tracked party-wise in structured Excel sheets, ready well before every due date.</p><a class="arrow" href="#/services" aria-label="Services">&#8599;</a></div>
    <div class="card reveal"><span class="icon">&#9878;</span><span class="card-num">04</span><h3>Stock &amp; Import Tracking</h3><p>Stock registers and import consignment details maintained so inventory always matches the paperwork.</p><a class="arrow" href="#/services" aria-label="Services">&#8599;</a></div>
  </div>
</div></section>
<section><div class="wrap">
  <p class="eyebrow reveal">TOOLS OF THE TRADE</p>
  <div class="chips reveal">
    <a class="chip" href="https://busy.in/" target="_blank" rel="noopener">Busy &#8599;</a>
    <a class="chip" href="https://sanjita.in/" target="_blank" rel="noopener">Sanjita &#8599;</a>
    <a class="chip" href="https://www.microsoft.com/en-us/microsoft-365/excel" target="_blank" rel="noopener">Microsoft Excel &#8599;</a>
  </div>
</div></section>
<section class="quote"><div class="wrap reveal">
  <blockquote>&ldquo;Good accounting is invisible &mdash; until the day it saves you.&rdquo;</blockquote>
  <cite>&mdash; A WORKING PRINCIPLE</cite>
</div></section>
${darkFooter}`;

const aboutPage = `
<section><div class="wrap">
  <p class="eyebrow reveal">02 &mdash; PROFILE</p>
  <h1 class="reveal">Amaan<br><em class="gold">Sheikh</em></h1>
  <p class="role-line reveal">ACCOUNTANT &middot; BOLANI TRADING CO.</p>
  <p class="lead reveal">An accountant who believes clean books are a competitive advantage. At Bolani Trading Co. I manage the full accounting cycle for an import-export business &mdash; from daily billing to tax records &mdash; across Busy, Sanjita and Excel.</p>
  <figure class="portrait reveal pop-in" id="profileFigure" role="button" tabindex="0" aria-label="Amaan Sheikh profile — tap for Instagram and WhatsApp">
    <img src="profile.jpg" alt="Amaan Sheikh">
    <span class="corner-logos">
      <a class="corner-logo instagram" href="https://www.instagram.com/mhamaannmhamaann" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/></svg></a>
      <a class="corner-logo whatsapp" href="https://wa.me/919811816501" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 1 1 6.98 3.86zm4.52-6.14c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z"/></svg></a>
    </span>
    <figcaption>AMAAN SHEIKH<br>ACCOUNTANT</figcaption>
    <div class="profile-options" id="profileOptions" hidden>
      <a class="profile-option instagram" href="https://www.instagram.com/mhamaannmhamaann" target="_blank" rel="noopener"><span class="option-logo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/></svg></span>Instagram</a>
      <a class="profile-option whatsapp" href="https://wa.me/919811816501" target="_blank" rel="noopener"><span class="option-logo"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 1 1 6.98 3.86zm4.52-6.14c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z"/></svg></span>WhatsApp</a>
      <a class="profile-option email" href="mailto:mhamaan25@gmail.com"><span class="option-logo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3 7l9 6 9-6"/></svg></span>mhamaan25@gmail.com</a>
    </div>
  </figure>
</div></section>
<section class="story"><div class="wrap">
  <p class="eyebrow reveal">THE STORY SO FAR</p>
  <p class="reveal">I joined Bolani Trading Co. to bring order to a fast-moving import-export ledger. Consignments arrive, stock moves, bills are raised &mdash; and every movement has to land in the books the same day.</p>
  <p class="reveal">My days run across three tools: Busy for sales billing, purchase entries, import purchases and stock transfers; Sanjita for client ledgers, sales and purchase records and accounts reconciliation; and Excel for TDS tracking, stock registers and import details.</p>
  <p class="reveal">The result is simple: ledgers that agree with statements, TDS ready before due dates, and stock that matches the paperwork &mdash; accounting the business can rely on without thinking about it.</p>
</div></section>
<section><div class="wrap">
  <p class="eyebrow reveal">WHAT I&rsquo;M GOOD AT</p>
  <div class="skill-row reveal"><span class="num">01</span><h3>Sales &amp; Purchase Billing</h3><span class="tag">BUSY</span></div>
  <div class="skill-row reveal"><span class="num">02</span><h3>Client Ledgers</h3><span class="tag">SANJITA</span></div>
  <div class="skill-row reveal"><span class="num">03</span><h3>Accounts Reconciliation</h3><span class="tag">SANJITA</span></div>
  <div class="skill-row reveal"><span class="num">04</span><h3>TDS Tracking</h3><span class="tag">EXCEL</span></div>
  <div class="skill-row reveal"><span class="num">05</span><h3>Stock Registers</h3><span class="tag">EXCEL</span></div>
  <div class="skill-row reveal"><span class="num">06</span><h3>Import Documentation</h3><span class="tag">EXCEL</span></div>
</div></section>
<section><div class="wrap">
  <p class="eyebrow reveal">FIND ME ONLINE</p>
  <div class="chips reveal">
    <a class="chip" href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn &#8599;</a>
    <a class="chip" href="https://github.com/" target="_blank" rel="noopener">GitHub &#8599;</a>
    <a class="chip" href="https://www.instagram.com/mhamaann" target="_blank" rel="noopener">Instagram &#8599;</a>
  </div>
  <div style="margin-top:2.5rem" class="reveal"><a class="pill-btn solid" href="#">DOWNLOAD CV &#8595;</a></div>
</div></section>
${darkFooter}`;

const servicesPage = `
<section><div class="wrap">
  <p class="eyebrow reveal">03 &mdash; SERVICES</p>
  <h1 class="reveal">The full<br><em class="gold">accounting cycle.</em></h1>
  <p class="lead reveal">Six services that cover the accounting life of a trading business &mdash; from the first bill of the day to the final reconciliation of the month.</p>
  <div style="margin-top:3rem">
    <div class="service-row reveal"><span class="num">01</span><div><h3>Bookkeeping &amp; Records</h3><p>Complete day-to-day bookkeeping for trading businesses &mdash; sales, purchases, journals and expenses posted accurately, every day.</p></div><span class="tag">BUSY &middot; SANJITA</span></div>
    <div class="service-row reveal"><span class="num">02</span><div><h3>Sales &amp; Purchase Billing</h3><p>Sales invoices, purchase bills and import purchase entries raised and booked in step with dispatch and receipt of goods.</p></div><span class="tag">BUSY</span></div>
    <div class="service-row reveal"><span class="num">03</span><div><h3>Client Ledgers &amp; Reconciliation</h3><p>Party-wise client ledgers maintained daily and reconciled routinely, so balances always agree with statements.</p></div><span class="tag">SANJITA</span></div>
    <div class="service-row reveal"><span class="num">04</span><div><h3>TDS &amp; Tax Records</h3><p>TDS deductions tracked party-wise in structured Excel workbooks &mdash; organised, auditable and ready before every due date.</p></div><span class="tag">EXCEL</span></div>
    <div class="service-row reveal"><span class="num">05</span><div><h3>Stock &amp; Inventory Registers</h3><p>Stock registers updated with every movement and transfer, keeping physical inventory and books in agreement.</p></div><span class="tag">EXCEL &middot; BUSY</span></div>
    <div class="service-row reveal"><span class="num">06</span><div><h3>Import Consignment Tracking</h3><p>Import details for every consignment &mdash; orders, shipments, bills and arrivals &mdash; traced end to end in one place.</p></div><span class="tag">EXCEL</span></div>
  </div>
</div></section>
<section><div class="wrap">
  <p class="eyebrow reveal">THE TOOLKIT</p>
  <div class="cards">
    <div class="card tool-card reveal"><h3>Busy</h3><p>Sales billing, purchase entries, import purchases and stock transfers.</p><a href="https://busy.in/" target="_blank" rel="noopener">VISIT &#8599;</a></div>
    <div class="card tool-card reveal"><h3>Sanjita</h3><p>Client ledgers, sales &amp; purchase records and accounts reconciliation.</p><a href="https://sanjita.in/" target="_blank" rel="noopener">VISIT &#8599;</a></div>
    <div class="card tool-card reveal"><h3>Microsoft Excel</h3><p>TDS tracking, stock registers and import details workbooks.</p><a href="https://www.microsoft.com/en-us/microsoft-365/excel" target="_blank" rel="noopener">VISIT &#8599;</a></div>
  </div>
</div></section>
${lightCta}`;

const workPage = `
<section><div class="wrap">
  <p class="eyebrow reveal">04 &mdash; CASE STUDIES</p>
  <h1 class="reveal">Trade,<br>traced<br><em class="gold">end to end.</em></h1>
  <p class="lead reveal">Three accounting workflows from the import-export floor at Bolani Trading Co. &mdash; the challenge, the approach and the outcome.</p>
  <div style="margin-top:3rem">
    <article class="case reveal">
      <div class="case-head"><p class="eyebrow">EXCEL WORKFLOW</p><span class="big-num">01</span></div>
      <h3>TDS, stock &amp; imports &mdash; one Excel view</h3>
      <div class="case-grid">
        <div><h4>THE CHALLENGE</h4><p>TDS deductions, stock positions and import consignment details were tracked in scattered files &mdash; so tax time and stock checks always started from confusion.</p></div>
        <div><h4>THE APPROACH</h4><p>Built a structured Excel system: a TDS sheet that tracks deductions party-wise, a stock register that stays current with every movement, and an import details tracker covering each consignment end to end.</p></div>
        <div><h4>THE OUTCOME</h4><p>TDS is ready before every due date, stock is visible at a glance, and every import shipment can be traced from order to arrival in one workbook.</p></div>
      </div>
      <div class="case-stats"><div><b>01</b><span>WORKBOOK, FULL PICTURE</span></div><div><b>Party-wise</b><span>TDS TRACKING</span></div></div>
    </article>
    <article class="case reveal">
      <div class="case-head"><p class="eyebrow">SANJITA WORKFLOW</p><span class="big-num">02</span></div>
      <h3>Client ledgers that always agree</h3>
      <div class="case-grid">
        <div><h4>THE CHALLENGE</h4><p>Client ledgers, sales and purchase records grew faster than they were reconciled &mdash; balances drifted and differences surfaced only at month-end.</p></div>
        <div><h4>THE APPROACH</h4><p>Ran the full accounting cycle in Sanjita: client ledgers maintained daily, sales and purchase entries posted in rhythm, and accounts reconciliation done as a routine &mdash; not a rescue.</p></div>
        <div><h4>THE OUTCOME</h4><p>Ledgers match statements, sales and purchases stay in step, and reconciliation is a quick confirmation instead of a month-end hunt.</p></div>
      </div>
      <div class="case-stats"><div><b>Daily</b><span>LEDGER UPKEEP</span></div><div><b>Routine</b><span>RECONCILIATION</span></div></div>
    </article>
    <article class="case reveal">
      <div class="case-head"><p class="eyebrow">BUSY WORKFLOW</p><span class="big-num">03</span></div>
      <h3>Billing that keeps pace with dispatch</h3>
      <div class="case-grid">
        <div><h4>THE CHALLENGE</h4><p>Sales billing, purchase entries, import purchases and stock transfers moved at trading speed &mdash; but the paperwork lagged behind the goods.</p></div>
        <div><h4>THE APPROACH</h4><p>Managed the billing cycle in Busy: sales invoices raised on dispatch, purchase and import-purchase bills booked against receipts, and stock transfers billed cleanly between locations.</p></div>
        <div><h4>THE OUTCOME</h4><p>Every movement of goods has a matching bill the same day &mdash; sales, purchases, imports and transfers all accounted for without backlog.</p></div>
      </div>
      <div class="case-stats"><div><b>Same day</b><span>BILLING CYCLE</span></div><div><b>04</b><span>BILLING STREAMS COVERED</span></div></div>
    </article>
  </div>
</div></section>
${lightCta}`;

const routes = { '/': homePage, '/about': aboutPage, '/services': servicesPage, '/work': workPage };
const titles = {
  '/': 'Finance Pro — Bolani Trading Co.',
  '/about': 'Profile — Amaan Sheikh | Finance Pro',
  '/services': 'Services — Finance Pro',
  '/work': 'Experience — Finance Pro'
};

function render() {
  const path = location.hash.replace(/^#/, '') || '/';
  app.innerHTML = routes[path] || homePage;
  document.title = titles[path] || titles['/'];
  window.scrollTo(0, 0);
  bindDynamic();
  observeReveals();
}

function observeReveals() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

const modal = document.getElementById('enquiryModal');
function bindDynamic() {
  document.querySelectorAll('[data-enquiry]').forEach(btn => {
    btn.addEventListener('click', () => { modal.hidden = false; });
  });
  const fig = document.getElementById('profileFigure');
  if (fig) {
    const opts = document.getElementById('profileOptions');
    const toggle = () => { opts.hidden = !opts.hidden; fig.classList.toggle('options-open', !opts.hidden); };
    fig.addEventListener('click', e => { if (!e.target.closest('a')) toggle(); });
    fig.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  }
}
document.getElementById('enquiryClose').addEventListener('click', () => { modal.hidden = true; });
modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });
document.getElementById('enquiryForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent(data.get('subject') || 'Website enquiry');
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || '-'}\n\n${data.get('message')}`);
  window.location.href = `mailto:mhamaan25@gmail.com?subject=${subject}&body=${body}`;
  const note = document.getElementById('formNote');
  note.textContent = 'Thank you — your email app will open with the message ready to send.';
  note.hidden = false;
});

const menu = document.getElementById('menuOverlay');
document.getElementById('menuBtn').addEventListener('click', () => { menu.hidden = false; });
document.getElementById('menuClose').addEventListener('click', () => { menu.hidden = true; });
menu.querySelectorAll('[data-nav]').forEach(a => a.addEventListener('click', () => { menu.hidden = true; }));

const infoPanel = document.getElementById('infoPanel');
document.getElementById('infoBtn').addEventListener('click', () => { infoPanel.hidden = !infoPanel.hidden; });
document.getElementById('infoClose').addEventListener('click', () => { infoPanel.hidden = true; });


window.addEventListener('hashchange', render);
render();
