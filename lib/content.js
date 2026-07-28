/**
 * SINGLE SOURCE OF TRUTH FOR ALL PAGE COPY.
 *
 * Every number and claim below traces back to "My Offer V2.docx".
 * Edit here — never inside components — so the page stays consistent.
 */

export const brand = {
  name: 'Adil',
  product: 'The 60-Second Listing Engine',
  wordmark: 'AdilStudios',
  wordmarkSub: 'LISTING ENGINE',
  // The ONE conversion link on this page. Every CTA points here.
  bookingUrl: 'https://calendly.com/adilshakeel293',
  email: 'hello@example.com',
};

export const cta = {
  primary: 'Book My Free Growth Strategy Call',
  primaryShort: 'Book My Free Strategy Call',
  // Scroll anchor, not a competing offer — it moves the reader down the page.
  secondary: 'See How It Works',
};

/* ------------------------------------------------------------------ */
/* 1. HERO                                                             */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: 'Built only for listing-focused real estate agents',
  headline: {
    lead: 'Qualified listing appointments on your calendar.',
    accent: 'You only pay for the ones that actually happen.',
  },
  sub: 'Meta ads bring the seller in. Our system answers them in under 60 seconds, qualifies them against five written criteria, and books them straight into your calendar. Unqualified leads are free. No-shows are free.',
  badges: [
    { label: 'Live in 14 days', detail: 'or your setup fee is refunded' },
    { label: 'Under 60-second response', detail: 'or that month is free' },
    { label: 'Meta housing-compliant', detail: 'Special Ad Category, done right' },
    { label: 'You own everything', detail: 'ad account, CRM, leads, automations' },
  ],
};

/* Dashboard mockup data — illustrative UI, labelled as such in the component. */
export const dashboard = {
  window: 'Listing Engine — Live Pipeline',
  location: 'Your service area',
  stats: [
    { key: 'leads', label: 'Incoming Leads', value: 52, prefix: '', suffix: '', delta: '+18% vs last 30d', tone: 'up' },
    { key: 'cpl', label: 'Cost Per Lead', value: 38, prefix: '$', suffix: '', delta: '-$11 vs last 30d', tone: 'up' },
    { key: 'appts', label: 'Appointments Booked', value: 11, prefix: '', suffix: '', delta: '9 held · 2 upcoming', tone: 'flat' },
    { key: 'response', label: 'Median First Response', value: 41, prefix: '', suffix: 's', delta: 'Under 60s target', tone: 'up' },
  ],
  feed: [
    { name: 'M. Alvarez', area: 'Owner · 3BR single-family', status: 'Booked', meta: 'Thu 4:30 PM', tone: 'booked', t: '00:12' },
    { name: 'D. Whitfield', area: 'Owner · 2BR townhome', status: 'Qualified', meta: 'Owner · 0–6 mo', tone: 'qualified', t: '00:08' },
    { name: 'R. Okafor', area: 'Owner · 4BR single-family', status: 'Texted', meta: 'Awaiting reply', tone: 'texted', t: '00:31' },
    { name: 'S. Brennan', area: 'Owner · 2BR condo', status: 'Nurture', meta: '12-month timeline', tone: 'nurture', t: '00:19' },
  ],
  chart: [34, 41, 38, 52, 47, 63, 58, 71, 66, 79, 74, 88],
  followUp: {
    title: 'Follow-Up Status',
    rows: [
      { label: 'SMS sent within 60s', value: 100, display: '100%' },
      { label: 'Leads in active sequence', value: 78, display: '78%' },
      { label: 'Qualified → booked', value: 34, display: '34%' },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* 2. WHO THIS IS FOR                                                  */
/* ------------------------------------------------------------------ */

export const audience = {
  eyebrow: 'Fit check',
  headline: 'Built for one type of business. Yours.',
  sub: 'This is not a marketing agency that also takes real estate clients. Real estate is the entire practice — which is why the compliance, the creative and the follow-up scripts already exist before you sign anything.',
  forCards: [
    {
      title: 'Realtors',
      body: 'Doing at least a few transactions a year and ready to shift the mix toward listings instead of chasing buyer-side commission that is no longer guaranteed.',
      icon: 'badge',
    },
    {
      title: 'Listing Agents',
      body: 'You already know how to run a listing presentation. You just need qualified homeowners sitting in front of you more than twice a month.',
      icon: 'home',
    },
    {
      title: 'Buyer Agents',
      body: 'Buyer leads still come through the funnel and still get answered in 60 seconds — they just are not what you are billed on.',
      icon: 'users',
    },
    {
      title: 'Small or Large Teams',
      body: 'Round-robin routing, per-agent calendars and a shared pipeline view, built into the CRM your team already logs into.',
      icon: 'team',
    },
  ],
  fitList: [
    'You have bought leads before — Zillow, portals, a "lead gen guy" — and got names, not appointments.',
    'You know your follow-up is inconsistent, and you know that is where the money is leaking.',
    'You have $1,500+/month for ad spend, paid directly to Meta from your own card.',
    'You are willing to actually show up to the appointments the system books.',
  ],
  notForTitle: 'This is NOT for…',
  notFor: [
    { title: 'Marketing Agencies', body: 'I am not white-labelling this. It is built and run for the agent whose licence is on the ad.' },
    { title: 'Wholesalers', body: 'Different buyer, different compliance surface, different creative. Not what this system is tuned for.' },
    { title: 'Anyone expecting overnight success', body: 'Month one is a learning phase. Expect roughly half the projected numbers while the campaign finds its footing.' },
    { title: 'Anyone wanting to "test" with $300', body: 'Below $1,500/month in spend the data is too thin to optimise. You would be paying me to guess.' },
    { title: 'Anyone who wants a list of names', body: 'If a spreadsheet of contacts is the deliverable you want, a data broker is cheaper than I am.' },
    { title: 'Anyone who will not answer the phone', body: 'The system can put a qualified seller on your calendar. It cannot attend the appointment for you.' },
  ],
};

/* ------------------------------------------------------------------ */
/* 3. THE PROBLEM                                                      */
/* ------------------------------------------------------------------ */

export const problem = {
  eyebrow: 'The real problem',
  headline: 'Most agents do not lose deals because they are short on leads.',
  headlineAccent: 'They lose them in the first hour.',
  sub: 'You already have leads sitting in a CRM, a Facebook inbox and a portal notification you never opened. The gap between "inquiry received" and "human responds" is where your commission quietly disappears.',
  stats: [
    { value: 15, suffix: 'hrs', label: 'Average broker response time to an inbound inquiry', source: 'WAV Group / Weichert broker study, 384 US brokers' },
    { value: 48, suffix: '%', label: 'Of inquiries that never received any response at all', source: 'WAV Group / Weichert broker study' },
    { value: 21, suffix: 'x', label: 'More likely to qualify a lead contacted in 5 minutes vs 30', source: 'Oldroyd, MIT / InsideSales Lead Response Study' },
  ],
  pains: [
    { icon: 'chart-down', title: 'No consistent lead flow', body: 'Three closings one quarter, none the next. You cannot forecast income, so you cannot hire, spend or plan.' },
    { icon: 'card', title: 'Paying Zillow every month', body: 'Renting leads that are sold to two other agents at the same time, from a platform that owns the relationship, not you.' },
    { icon: 'phone', title: 'Cold calling barely moves', body: 'Hours of dials for a handful of conversations, and the ones who do answer are already working with someone.' },
    { icon: 'dice', title: 'Referrals are unpredictable', body: 'A great source of business you have no control over. You cannot turn referrals up in a slow month.' },
    { icon: 'megaphone', title: 'Facebook ads that lose money', body: 'Boosted posts and a generic form. Housing ads sit in a restricted category — run the standard playbook and you get rejected ads or a disabled account.' },
    { icon: 'clock', title: 'No follow-up after the first text', body: 'One attempt, no reply, lead abandoned. Most seller leads need a sequence, not a single message.' },
    { icon: 'snow', title: 'Leads going cold in the CRM', body: 'Hundreds of contacts nobody has touched in 90 days. That is not a dead database — it is unworked inventory.' },
    { icon: 'stack', title: 'No CRM, or one nobody uses', body: 'Notes in your phone, leads in your inbox, appointments in your head. Nothing compounds because nothing is captured.' },
    { icon: 'calendar-x', title: 'Low appointment rates', body: 'Plenty of "interested" conversations that never convert into a confirmed date, time and address.' },
  ],
};

/* ------------------------------------------------------------------ */
/* 3b. THE RESPONSE TEST                                               */
/* ------------------------------------------------------------------ */

export const responseTest = {
  eyebrow: 'What happens before the call',
  headline: 'I would rather test your funnel than pitch you.',
  body: [
    'Do not take those statistics on faith. Once you book, and before we speak, I submit a real inquiry through your website, your Facebook page or your portal profile. I log the timestamp. I log when — or whether — someone gets back to me. Then I show you the receipts on the call.',
    'If you responded in under five minutes, I will tell you that honestly, and you probably do not need me.',
    'If you did not, that is the entire pitch, and I did not have to say a word.',
  ],
  steps: [
    { n: '01', title: 'I submit a real inquiry', body: 'Through whichever channel a seller in your market would actually use.' },
    { n: '02', title: 'I log every timestamp', body: 'Submission time, first response time, channel, and what the message actually said.' },
    { n: '03', title: 'You get a one-page breakdown', body: 'Exactly where leads are leaking in your current funnel. Yours to keep, whether or not we work together.' },
  ],
  cta: 'Book My Free Strategy Call',
  footnote: 'The audit is done before we speak, and it is yours either way — even if the answer is that you do not need me.',
};

/* ------------------------------------------------------------------ */
/* 4. THE SYSTEM                                                       */
/* ------------------------------------------------------------------ */

export const system = {
  eyebrow: 'The mechanism',
  headline: 'The Lead Generation System',
  sub: 'Five stages. Every one of them owned by me, not handed back to you halfway through.',
  steps: [
    {
      n: 1,
      title: 'Meta Ads',
      kicker: 'Attention',
      body: 'Facebook and Instagram campaigns built for the Special Ad Category rules housing sits under — no age, gender or ZIP targeting, 15-mile minimum radius. Because targeting is restricted, the creative has to do the qualifying. That is the actual skill in this category now.',
      chips: ['Special Ad Category compliant', 'Creative-led qualification', 'Fair Housing language check'],
      icon: 'megaphone',
    },
    {
      n: 2,
      title: 'Qualified Leads',
      kicker: 'Filtering',
      body: 'Lead forms with the consent language that makes automated texting legal, running inside your ad account. Every inquiry is scored against ownership, area, and timeline before it is allowed anywhere near your calendar.',
      chips: ['TCPA-compliant consent', 'Owner vs renter check', 'Service-area match'],
      icon: 'filter',
    },
    {
      n: 3,
      title: 'AI Follow-Up',
      kicker: 'The 60-second window',
      body: 'Instant SMS and email in under 60 seconds, then a qualification sequence that keeps working for weeks. Automatic opt-out handling and quiet-hours compliance. This is the part every other agency hands back to you.',
      chips: ['Under 60s first touch', 'Multi-week sequences', 'Auto opt-out + quiet hours'],
      icon: 'bolt',
    },
    {
      n: 4,
      title: 'Appointments Booked',
      kicker: 'The deliverable',
      body: 'Qualified sellers pick a real slot on your real calendar, with confirmations and reminders that cut no-shows. An appointment only counts — and only gets invoiced — when all five criteria are true and they showed up.',
      chips: ['Live calendar sync', 'Confirmations + reminders', 'Held-only billing'],
      icon: 'calendar',
    },
    {
      n: 5,
      title: 'Pipeline Growth',
      kicker: 'Compounding',
      body: 'A meaningful share of seller leads are 6–18 months out. They go into a nurture sequence that keeps working in the background, so month six produces from month one traffic. That is why the system matters more than the ads.',
      chips: ['Long-horizon nurture', 'Weekly optimisation', 'Reporting you can audit'],
      icon: 'trend',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 5. WHAT'S INCLUDED                                                  */
/* ------------------------------------------------------------------ */

export const included = {
  eyebrow: 'The build',
  headline: "Everything that's included",
  sub: 'Built in your accounts, in your name. If we part ways, all of it stays with you.',
  items: [
    { icon: 'target', title: 'Meta Ads Strategy', body: 'Offer angle, market positioning and budget plan mapped to your service area before a dollar is spent.' },
    { icon: 'rocket', title: 'Campaign Creation', body: 'Full campaign, ad set and creative build inside your Business Manager — structured for housing restrictions from day one.' },
    { icon: 'search', title: 'Audience Research', body: 'Where your seller actually lives, what they are worried about, and the language that gets them to raise a hand.' },
    { icon: 'layers', title: 'Creative Testing', body: 'Systematic testing of hooks, formats and angles, because with restricted targeting the creative does the qualifying.' },
    { icon: 'form', title: 'Lead Forms', body: 'Instant forms with the written consent language that makes automated SMS follow-up legal.' },
    { icon: 'window', title: 'Landing Pages', body: 'Conversion pages for the campaigns that need them, matched to the ad so the message never breaks.' },
    { icon: 'database', title: 'CRM Setup', body: 'Follow Up Boss, kvCORE, Sierra, Chime — whatever you use. No CRM yet? I will set one up.' },
    { icon: 'mail', title: 'AI Email Automation', body: 'Qualification and nurture sequences that keep working on the 6–18 month sellers while you list the ready ones.' },
    { icon: 'message', title: 'SMS Follow-Up', body: 'Under-60-second first touch, carrier registration filed on day one, quiet hours and opt-outs handled automatically.' },
    { icon: 'calendar', title: 'Appointment Booking', body: 'Calendar integration, confirmations and reminders so the qualified ones actually turn up.' },
    { icon: 'chart', title: 'Reporting Dashboard', body: 'Leads, response times, appointments booked, appointments held — the numbers you would use to fire me.' },
    { icon: 'tune', title: 'Weekly Optimisation', body: 'Creative and targeting adjustments off real data, plus what I am changing next and why.' },
  ],
};

/* ------------------------------------------------------------------ */
/* 6. COMPARISON                                                       */
/* ------------------------------------------------------------------ */

export const comparison = {
  eyebrow: 'The difference',
  headline: 'Where every other agency stops',
  sub: 'Most agencies deliver a lead and disappear. The lead is where their job ends and your unpaid second job begins.',
  colA: 'Traditional Marketing Agency',
  colB: 'The 60-Second Listing Engine',
  rows: [
    { label: 'Strategy before spend', a: false, aNote: 'Copy-paste campaign template', b: true, bNote: 'Market, offer and budget mapped first' },
    { label: 'Meta ads managed', a: true, aNote: 'Launch and leave', b: true, bNote: 'Rebuilt weekly off real data' },
    { label: 'Housing compliance (Special Ad Category)', a: false, aNote: 'Often run as a standard campaign', b: true, bNote: 'Configured correctly before launch' },
    { label: 'Lead qualification', a: false, aNote: 'Every form fill forwarded to you', b: true, bNote: 'Five written criteria, scored automatically' },
    { label: 'Response time', a: false, aNote: 'Whenever you get to it', b: true, bNote: 'Under 60 seconds, measured monthly' },
    { label: 'AI follow-up sequences', a: false, aNote: 'Not their job', b: true, bNote: 'Multi-week SMS + email, opt-outs handled' },
    { label: 'TCPA / carrier registration', a: false, aNote: 'Rarely mentioned', b: true, bNote: 'Filed day one, before texts go out' },
    { label: 'CRM setup', a: false, aNote: '"Just plug it into your CRM"', b: true, bNote: 'Built into the CRM you already use' },
    { label: 'Appointment booking', a: false, aNote: 'Your job', b: true, bNote: 'Confirmed on your live calendar' },
    { label: 'Reporting', a: false, aNote: 'Impressions and clicks', b: true, bNote: 'Leads, response time, booked and held' },
    { label: 'What you pay for', a: false, aNote: 'Leads — qualified or not', b: true, bNote: 'Held appointments only' },
    { label: 'Who owns the accounts', a: false, aNote: 'Their Business Manager', b: true, bNote: 'Yours. All of it stays with you.' },
  ],
  pillars: [
    {
      n: '01',
      title: 'I own the hour after the click',
      body: 'Most agencies deliver a lead and disappear. My job is not done until someone qualified is sitting across from you.',
    },
    {
      n: '02',
      title: 'I run compliance properly',
      body: 'Housing ads are locked into a restricted category. Run it wrong and you get rejected ads, a disabled account, or a Fair Housing complaint with your licence attached. Automated SMS without registration and written consent carries statutory damages of $500–$1,500 per message. Both are configured before a single ad runs.',
    },
    {
      n: '03',
      title: 'The creative does the qualifying',
      body: 'No age targeting, no gender targeting, no ZIP-level targeting, 15-mile minimum radius. When targeting is restricted, the ad itself has to filter. That is where I spend my time.',
    },
    {
      n: '04',
      title: 'You own everything',
      body: 'Your ad account, your tracking, your CRM, your lead data, your automations. If we part ways, it all stays with you. Nothing is hostage.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 7. RESULTS                                                          */
/* ------------------------------------------------------------------ */

export const results = {
  eyebrow: 'The numbers',
  headline: 'What to expect, stated before you buy',
  sub: 'The vague version is how you got burned last time. These are modelled ranges at $2,000/month in ad spend in a normal US metro, by month two — not a guarantee, and not a client result.',
  projection: {
    caption: 'Projected performance model — month two, $2,000/mo ad spend',
    rows: [
      { metric: 'Raw seller leads', range: '40–60', unit: '/ month' },
      { metric: 'Qualified seller conversations', range: '8–12', unit: '/ month' },
      { metric: 'Held listing appointments', range: '3–6', unit: '/ month' },
    ],
    note: 'Month one is a learning phase — expect roughly half of that while the campaign finds its footing. Anyone promising a full pipeline in week one is guessing or lying.',
  },
  economics: {
    title: 'Why 3–6 appointments a month is worth having',
    steps: [
      { value: '3–6', label: 'Held listing appointments', sub: 'per month, from month two' },
      { value: '1–2', label: 'Listings signed', sub: 'if one in three converts' },
      { value: '$10–12K', label: 'Commission per closing', sub: 'typical US listing side' },
    ],
    footnote: 'Illustrative maths, not a projection of your income. Your conversion rate depends on how you run the appointment.',
  },
  honesty: {
    title: 'The part most agencies leave out',
    body: 'Seller leads from paid social are early-stage. A meaningful share are 6–18 months out. The 3–6 appointments a month are the near-term ones. The rest go into a nurture sequence that keeps working in the background — which is exactly why the system matters more than the ads.',
  },
  testimonialsTitle: 'Client results',
  testimonialsSub: 'I am taking on three founding agents. Their results get published here at day 90 — with real names, real numbers and permission on file. Until then these slots stay empty, because a testimonial you cannot verify is worth less than an honest blank.',
  placeholders: [
    { slot: 'Founding Agent 01', status: 'Reserved', note: 'Full build · Meta ads + follow-up engine', publish: 'Results published at day 90' },
    { slot: 'Founding Agent 02', status: 'Reserved', note: 'Full build · Meta ads + follow-up engine', publish: 'Results published at day 90' },
    { slot: 'Founding Agent 03', status: 'Open', note: 'Full build · Meta ads + follow-up engine', publish: 'Results published at day 90' },
  ],
  sources: 'Statistics cited: WAV Group / Weichert broker responsiveness study (2014); Lead Response Management Study, Oldroyd, MIT & InsideSales.com (2007). Meta performance ranges are current industry benchmarks and will be replaced with client numbers as they come in.',
};

/* ------------------------------------------------------------------ */
/* 8. PROCESS                                                          */
/* ------------------------------------------------------------------ */

export const process = {
  eyebrow: 'The first 14 days',
  headline: 'From call to live campaign',
  sub: 'Live in 14 days from full account access, or your setup fee is refunded and I keep building at no charge until it is.',
  steps: [
    {
      day: 'Step 1',
      window: '30 minutes',
      title: 'Book The Call',
      body: 'We look at your market, your current lead sources and what a listing is actually worth to you. If it is not a fit, I will say so on the call.',
      icon: 'calendar',
    },
    {
      day: 'Days 1–3',
      window: 'Audit & access',
      title: 'Strategy Session',
      body: 'I run the response test on your funnel, review your ad account and CRM, and map exactly where leads are dying. You get the findings whether or not we continue.',
      icon: 'search',
    },
    {
      day: 'Days 3–12',
      window: 'Setup & build',
      title: 'Build The Engine',
      body: 'Ad account, tracking and lead forms configured in your account. Carrier registration filed day one — it takes several business days to approve, and without it your texts silently stop delivering. Then the follow-up engine, qualification sequence and calendar integration.',
      icon: 'build',
    },
    {
      day: 'Days 12–14',
      window: 'Launch',
      title: 'Launch Ads',
      body: 'Campaign live and structured for the targeting restrictions Meta imposes on housing ads, with Fair Housing language checked before anything runs.',
      icon: 'rocket',
    },
    {
      day: 'Week 3+',
      window: 'Ongoing',
      title: 'Generate Leads & Optimise Weekly',
      body: 'Creative and targeting adjustments off real data, plus a weekly report showing leads, response times, appointments booked, appointments held, and what I am changing next.',
      icon: 'trend',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 8b. QUALIFIED DEFINITION                                            */
/* ------------------------------------------------------------------ */

export const qualified = {
  eyebrow: 'In writing',
  headline: 'What "qualified" actually means',
  sub: 'Written down so we never argue about an invoice. An appointment counts only if all five are true.',
  criteria: [
    { n: '01', title: 'They own the property', body: 'Not a renter. Not a lookie-loo.' },
    { n: '02', title: 'The property is in your service area', body: 'Inside the area we agreed on before launch.' },
    { n: '03', title: 'They intend to sell within 6 months', body: 'Timeline indicated by the seller, not assumed by me.' },
    { n: '04', title: 'They confirmed a specific date and time', body: 'With you, on your calendar.' },
    { n: '05', title: 'They showed up', body: 'No-shows are free. Reschedules count once they are held.' },
  ],
  closer: 'Anything short of all five, you do not pay. No debate, no invoice.',
};

/* ------------------------------------------------------------------ */
/* 9. PRICING                                                          */
/* ------------------------------------------------------------------ */

export const pricing = {
  eyebrow: 'Founding rate — 3 agents',
  headline: 'The price, before the call',
  sub: 'You should not have to sit through a pitch to find out what something costs. In exchange for this rate I ask for a short video testimonial at day 90 if you are happy, permission to publish your results, and two referrals if the system works. If it does not work, you owe me none of it.',
  rows: [
    { item: 'Setup & build', cost: '$1,000', note: 'One time. Refunded if you are not live in 14 days.' },
    { item: 'Monthly management', cost: '$500/mo', note: 'First 90 days. Then $1,200/mo.' },
    { item: 'Per held listing appointment', cost: '$150', note: 'Only when all five criteria are met.' },
    { item: 'Ad spend', cost: '$1,500/mo min', note: 'Paid by you, directly to Meta. Never touches my account.' },
    { item: 'Term', cost: '90 days', note: 'Then month-to-month, 30 days notice.' },
  ],
  transparency:
    'Your ad spend goes straight from your card to Meta. No markup, no middleman, and you can see every dollar in your own dashboard. The $500 rate is introductory for the first 90 days, stated up front so there are no surprises later. From month four it moves to $1,200/mo — and by then you will have three months of your own numbers to judge whether it is worth it.',
  mathTitle: 'A realistic first 90 days',
  math: [
    { label: 'Setup & build', value: '$1,000' },
    { label: 'Management (3 months)', value: '$1,500' },
    { label: '~12 held appointments @ $150', value: '$1,800' },
    { label: 'Total to me', value: '$4,300', emphasis: true },
    { label: 'Your ad spend (3 months)', value: '$4,500' },
  ],
  mathOutcome: 'If that produces 3–4 listings, you are at $30,000–$48,000 in commission.',
  mathDisclaimer: 'Illustrative. Listings depend on how you run the appointment.',
};

/* ------------------------------------------------------------------ */
/* 9b. GUARANTEE                                                       */
/* ------------------------------------------------------------------ */

export const guarantee = {
  eyebrow: 'Risk reversal',
  headline: 'I only guarantee what I actually control',
  sub: 'Anything else is a sales trick, and you would be right to distrust it.',
  guaranteed: [
    { title: 'Live in 14 days', body: 'If your system is not built and running 14 days after I have full account access, your setup fee is refunded in full and I keep building at no charge until it is.' },
    { title: 'Under 60 seconds, every time', body: 'If median first-response time in any month exceeds 60 seconds, that month’s management fee is free.' },
    { title: 'You only pay for appointments that happen', body: 'No-shows are free. Unqualified leads are free. If it does not meet all five criteria, it does not get invoiced.' },
    { title: 'Cancel anytime after 90 days', body: 'Thirty days notice. Everything — ad account, CRM, automations, lead data — stays in your name.' },
  ],
  notGuaranteedTitle: 'What I will not guarantee',
  notGuaranteed:
    'I cannot guarantee you close deals. That depends on how you run the appointment. I can put a qualified seller in front of you — I cannot deliver your listing presentation for you.',
  risk: {
    title: 'The honest downside',
    best: {
      label: 'Best case',
      body: 'Live in 14 days, pipeline filling by week six, 3–6 listing appointments a month, and a follow-up system that keeps producing whether or not you keep paying me.',
    },
    worst: {
      label: 'Worst case',
      body: 'The ads underperform, you get fewer appointments than projected, and you are out roughly $2,500 in fees plus whatever you spent on ads. You would still own the entire automation build, your properly configured ad account, and every lead the campaign generated.',
    },
    closer: 'Your real exposure is your ad budget. I am not going to tell you it is zero, because it is not — and anyone who tells you otherwise is selling you something.',
  },
};

/* ------------------------------------------------------------------ */
/* 10. FAQ                                                             */
/* ------------------------------------------------------------------ */

export const faq = {
  eyebrow: 'Straight answers',
  headline: 'Questions you should be asking',
  items: [
    {
      q: 'How much ad spend do I need?',
      a: '$1,500/month minimum, paid by you directly to Meta from your own card. It never touches my account, there is no markup, and you can see every dollar in your own dashboard. The projections on this page assume $2,000/month. Below $1,500 the data is too thin to optimise properly — you would be paying me to guess.',
    },
    {
      q: 'Do you guarantee sales?',
      a: 'No, and be careful with anyone who does. I guarantee four things I actually control: live in 14 days or your setup fee is refunded; median first-response under 60 seconds or that month is free; you only pay for held, qualified appointments; and you can cancel after 90 days with everything staying in your name. I cannot guarantee closings — that depends on how you run the listing presentation.',
    },
    {
      q: 'How long before I see results?',
      a: 'Your system is live within 14 days of full account access. Month one is a learning phase — expect roughly half the projected volume while the campaign finds its footing. By month two, at $2,000/month spend in a normal US metro, the model is 40–60 raw seller leads, 8–12 qualified conversations and 3–6 held listing appointments per month.',
    },
    {
      q: 'What CRM do you use?',
      a: 'Yours. Follow Up Boss, kvCORE, Sierra Interactive, Chime — the follow-up engine gets built into the system your team already logs into, so nobody has to learn new software. If you do not have a CRM, I will set one up in your name, and it stays yours if we part ways.',
    },
    {
      q: 'How are leads qualified?',
      a: 'Against five written criteria, and an appointment only gets invoiced if all five are true: they own the property; it is inside your service area; they have indicated a timeline to sell within six months; they confirmed a specific date and time with you; and they showed up. No-shows are free. Reschedules count once they are held. Anything short of all five, you do not pay.',
    },
    {
      q: 'Are these leads exclusive to me?',
      a: 'Yes. They come from campaigns running in your own ad account, into your own CRM, from your own budget. Nothing is resold, shared or distributed to other agents in your market — which is structurally different from how portal leads work.',
    },
    {
      q: 'Is this compliant with Fair Housing and Meta’s rules?',
      a: 'It is configured for it before anything runs. Housing ads sit in Meta’s Special Ad Category — no age targeting, no gender targeting, no ZIP-level targeting, and a 15-mile minimum radius. Run it as a standard campaign and you risk rejected ads, a disabled account, or a Fair Housing complaint with your licence attached. Ad copy also gets a Fair Housing language check before launch.',
    },
    {
      q: 'What about the text messages — is automated SMS legal?',
      a: 'Only when it is set up correctly, which is why it is done on day one. Your lead form carries the written consent language that permits automated texting, and your carrier registration is filed immediately — it takes several business days to approve, and without it your texts silently stop delivering. Opt-outs and quiet hours are handled automatically. Automated SMS without proper registration and consent carries statutory damages of $500–$1,500 per message.',
    },
    {
      q: 'What happens if I cancel?',
      a: 'After the initial 90 days it is month-to-month with 30 days notice. Everything stays with you: your ad account, your tracking, your CRM, your lead data and your automations. Nothing is hostage, and the follow-up system keeps running whether or not you keep paying me.',
    },
    {
      q: 'Why only three agents?',
      a: 'Because at this rate I am trading price for proof. Three founding agents get the introductory rate; in exchange I ask for a video testimonial at day 90 if you are happy, permission to publish your results, and two referrals if the system works. If it does not work, you owe me none of it. Once those three slots are filled, that is it — not because of a countdown timer, but because I run these accounts personally.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 11. FINAL CTA + FOOTER                                              */
/* ------------------------------------------------------------------ */

export const finalCta = {
  headline: 'Ready to generate more qualified buyer & seller leads?',
  sub: 'Book the call and I will run the response test on your funnel before we speak — the timestamps, and a one-page breakdown of where your leads are leaking. Thirty minutes, no pitch deck.',
  button: 'Book My Free Strategy Call',
  badges: ['No obligation', 'Free funnel audit', 'Personalised strategy', 'You keep the findings either way'],
  closer: 'If the numbers embarrass you, we will talk. If they do not, I will tell you so and you have lost nothing but ten minutes.',
};

export const footer = {
  hook: {
    kicker: 'One question before you go',
    headline: 'How long did your last lead actually wait?',
    body: 'Most agents guess "under an hour." The broker average is over fifteen. Book the call and I will find out which one you are — then walk you through your own timestamps.',
    button: 'Book My Free Strategy Call',
  },
  nav: [
    { label: 'Who it is for', href: '#who-its-for' },
    { label: 'The problem', href: '#problem' },
    { label: 'The system', href: '#system' },
    { label: "What's included", href: '#included' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
  legal: [
    'Not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc., Zillow Group, or any listed CRM provider. All trademarks belong to their respective owners.',
    'Performance figures on this page are modelled industry benchmarks, clearly labelled as projections, and are not a guarantee of results. Your results depend on your market, your budget and how you run your appointments.',
    'All advertising is run in compliance with the Fair Housing Act and Meta’s Special Ad Category requirements for housing.',
  ],
};

export const nav = [
  { label: 'Who it’s for', href: '#who-its-for' },
  { label: 'The system', href: '#system' },
  { label: 'Included', href: '#included' },
  { label: 'Results', href: '#results' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];
