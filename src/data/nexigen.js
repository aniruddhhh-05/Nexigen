// Nexigen page (this site's home page, src/pages/index.astro): the content of Nexigen's original landing page,
// word for word, shown in the Aripa site's theme.
// Copied Dec 19 from the Nexigen landing page's source (nexigen.zip: the React app's sections). Its login page is left
// out for now. When the copy changes, update it here. Icons are this site's sprite ids (src/components/Icons.astro).
import { platforms } from './platforms.js';

// where a platform's link goes (data/platforms.js); like the original footer, they open in a new tab
const link = (id) => ({ href: platforms.find((x) => x.id === id)?.href });

export const nxHero = {
  pill: 'Nexigen BioPharmaKSM',
  h1: 'Read a warning letter as an exposure, not a document.',
  lead: 'Nexigen links regulatory actions, drug master files and customs records to the sites that make your product, so a 483 in Chongqing shows up as a named risk on a named SKU.',
  console: 'See the console',
  note: 'Built for quality, sourcing and strategy teams in generics, CDMOs and API houses.',
  trust: [
    { icon: 'database', text: 'Live Feed Ingestion' },
    { icon: 'shield', text: 'FEI, DUNS & DMF Entity Harmonization' },
  ],
  // the four-stat strip under the hero
  stats: [
    { icon: 'shield', value: '4', label: 'agency feeds harmonised', sub: 'FDA · EMA · MHRA · Health Canada' },
    { icon: 'layers', value: '5', label: 'supply tiers mapped', sub: 'Intermediate → Distribution' },
    { icon: 'globe', value: '29/30', label: 'HS chapters in trade data', sub: 'Customs & bills of lading' },
    { icon: 'refresh', value: 'Daily', label: 'regulatory refresh', sub: '483s, EIRs & import alerts' },
  ],
};

// the supply chain card beside the hero copy: five tiers, one site with a Form 483, and its alert
export const nxChain = {
  title: 'Atorvastatin calcium, qualified chain',
  badges: ['ANDA 076477', 'Active Trace'],
  tiersLabel: 'Upstream Synthesis to Market',
  tiersCount: '5 Qualified Tiers',
  tiers: [
    { code: 'Tier 1', name: 'Intermediate', sites: [{ name: 'Hisun CN' }, { name: 'Morepen IN' }] },
    { code: 'Tier 2', name: 'API', sites: [{ name: 'Chongqing', alert: '483' }, { name: 'Hetero IN' }] },
    { code: 'Tier 3', name: 'Finished dose', sites: [{ name: 'Aurobindo' }, { name: 'Teva HU' }] },
    { code: 'Tier 4', name: 'Pack', sites: [{ name: 'Sharp US' }] },
    { code: 'Tier 5', name: 'Distribution', sites: [{ name: 'McKesson' }] },
  ],
  alert: {
    tag: 'Act now',
    date: '02 Sep 2026',
    id: 'FDA FEI: 3004819201',
    lead: 'Chongqing Pharmaceutical.',
    text: 'Form 483 with six observations, three on QC data integrity. The site holds 34 percent of your qualified API volume and no alternate is cleared for the 40 mg strength.',
    metrics: [
      { label: 'Exposure', value: '34% API Volume' },
      { label: 'Single Source', value: '40 mg Strength' },
      { label: 'Observations', value: '3 Data Integrity', risk: true },
    ],
  },
  sourcesLabel: 'Sources:',
  sources: ['FDA Form 483', 'US DMF 028491', 'Bills of Lading (HS 2933)'],
  action: 'See alternate suppliers',
};

export const nxAbout = {
  pill: 'About Platform',
  h2: 'One record for the molecule, the site and the shipment',
  lead: 'Reconciling disparate regulatory databases, filings registers, customs manifests, and supplier spreadsheets into a single unified biopharma graph.',
  paras: [
    'Most teams already hold this information. It sits in four places that do not talk to each other: an inspection database, a filings register, a customs subscription and a supplier spreadsheet. Reconciling them by hand takes days, and the answer arrives after the decision.',
    'Nexigen resolves every source to the same keys. A warning letter is matched to the FEI number, the FEI to the filing holder, the holder to the shipments leaving that site, the shipments to the finished dose on your ANDA. What was four searches becomes one screen.',
  ],
  quote: 'A site is not risky because a letter exists. It is risky because it is the only cleared source for a product you sell.',
  chips: ['Cross-referenced FEI & DUNS', 'Automated 483-to-SKU mapping', 'Audit-ready single-screen view'],
  sources: {
    title: 'Source Families',
    sub: 'Unified entity graph resolving disparate systems of record',
    badge: 'Live Feeds',
    columns: ['Category', 'Primary use', 'Refresh'],
    // tone: the category badge's colour (nexigen.css, .nx-cat.is-*); daily: the refresh badge that stands out
    rows: [
      { category: 'Regulatory', tone: 'reg', use: 'Risk scoring and audit preparation from FDA 483s and EIRs, EMA non-compliance reports, MHRA GMP certificates and Health Canada records', refresh: 'Daily', daily: true },
      { category: 'Registrations', tone: 'filing', use: 'Finding alternative sources across US DMFs, EU CEP and ASMF, PMDA master files and MFDS filings, with cross-border links', refresh: 'Weekly' },
      { category: 'Trade', tone: 'trade', use: 'Reading who buys from whom using customs records under HS chapters 29 and 30', refresh: 'Weekly' },
      { category: 'Manufacturing', tone: 'mfg', use: 'Judging facility reliability from site inspection records and establishment registrations, inspection histories and warning letter archives', refresh: 'Monthly' },
    ],
  },
};

// "Molecule in, exposure out": the heading's second part is its emphasised words
export const nxWorkflow = {
  pill: 'Workflow Pipeline',
  h2: ['Molecule in, ', 'exposure out'],
  lead: ['From a single input to actionable intelligence —', 'Nexigen connects the full pharmaceutical supply chain.'],
  steps: [
    { n: '01', icon: 'graph', title: 'Name the molecule', text: 'Enter an INN, a DMF number, a company or an NDC. Nexigen assembles the chain from filings, establishment records and customs history rather than asking you to build it.' },
    { n: '02', icon: 'file-search', title: 'Score the chain', text: 'Every site carries its inspection record, cleared volume share and filing status. The regulatory and resilience scores read from those fields, so you can see what moved them.' },
    { n: '03', icon: 'chart-up', title: 'Simulate and act', text: 'Flag a cluster to test an agency action, then take the result into a qualification plan, an audit agenda or a sourcing review with the evidence attached.' },
  ],
};

export const nxViews = {
  pill: 'Analytical Views',
  h2: 'Six views over the same chain',
  lead: 'Each view answers a question a team already asks. They share one data model, so a finding in one shows up in the others without a second search.',
  items: [
    { icon: 'search', title: 'Molecule command center', text: 'Search an API, a finished dose, a company or an NDC and land on one screen for that molecule.',
      points: ['Regulatory health score from 483s, letters and import bans', 'Filings map across FDA, EMA, PMDA and MFDS', 'Resilience index from cleared sources against single-source tiers'] },
    { icon: 'bell', title: 'Regulatory watch', text: 'Enforcement and inspection records matched to the sites on your chain, not to a company name.',
      points: ['Form 483s, EIRs and warning letters with observation counts', 'EMA non-compliance, MHRA certificates, MFDS renewals', 'Severity trend per site, so drift shows before a letter does'] },
    { icon: 'file-text', title: 'Filings and IP', text: 'Master file coverage for the molecule, with the links that reveal the real origin of a material.',
      points: ['Status, type and holder for DMF, CEP, ASMF and JDMF', 'Korean or Japanese filings mapped to the matching US record', 'API grade tied to strength and pack format, blister or HDPE'] },
    { icon: 'map', title: 'N-tier supply map', text: 'Intermediates through API, finished dose, packager and distributor, with volume share on every node.',
      points: ['Sub-tier sources several buyers reach without knowing they share one', 'Single-source tiers flagged on the graph', 'Site register with role, cluster and cleared share'] },
    { icon: 'shuffle', title: 'Trade flow', text: 'Customs movements under chapters 29 and 30, shipper to consignee, with quantity and declared value.',
      points: ['Volume by origin over trailing quarters', 'Lane exposure from port congestion, diversions and power curbs', 'Competitor sourcing patterns on the same molecule'] },
    { icon: 'burst', title: 'What-if simulation', text: 'Flag a manufacturing cluster and watch the chain recompute from the same site data.',
      points: ['Cleared volume per tier after the flag', 'Days of cover from the sources that remain', 'Requalification lead time for a replacement'] },
  ],
};

export const nxConsole = {
  pill: 'Decision Console',
  h2: 'Scores you can take apart',
  lead: 'A single composite score hides what is actually broken. Nexigen calculates each dimension independently from verified agency feeds, so you know whether an exposure is driven by inspection citations, single-source dependency, or filing status.',
  feed: {
    badge: 'Live signal feed',
    ref: 'Ref: ANDA 076477',
    title: 'Atorvastatin calcium, qualified chain',
    text: 'Regulatory action matched to the site that produces this SKU — not just the company name.',
    scores: [
      { label: 'Regulatory health', value: 61 },
      { label: 'Resilience index', value: 44 },
      { label: 'Active filings', value: 80 },
    ],
    outOf: '/ 100',
    alert: { tag: 'Act now', date: '02 Sep 2026', lead: 'Chongqing Pharmaceutical.', text: 'Form 483 with six observations, three on QC data integrity.' },
  },
  step: {
    n: '01',
    title: 'Name the molecule',
    text: 'Enter an INN, a DMF number, a company or an NDC. Nexigen assembles the chain from filings, establishment records and customs history.',
    quote: 'Every score is reproducible down to the raw agency filing, inspection observation, and customs bill of lading. Nothing is a black box.',
    checks: ['Raw inspection citations mapped to site FEI', 'Single-source dependencies flagged on volume share', 'Customs movements reconciled under HS chapters 29 & 30'],
    action: 'Book a walkthrough',
  },
};

// "What each team gets back": three roles, each with its takeaway, four points and the tablet mock-up's figures.
// dot: the colour of a mock-up figure's status dot (nexigen.css, .nx-dot.is-*)
export const nxBenefits = {
  pill: 'Team Benefits',
  h2: ['What each team ', 'gets back'],
  lead: 'The same screen serves three different jobs. Pick a role to see the work it removes.',
  // the tablet mock-up's fixed parts
  tablet: {
    brand: 'NEXIGEN',
    nav: [
      { name: 'Overview', icon: 'layers' }, { name: 'Inspections', icon: 'clipboard-list' }, { name: 'Regulatory', icon: 'shield' },
      { name: 'Filings', icon: 'file-text' }, { name: 'Supply Chain', icon: 'fork' }, { name: 'Risk & Alerts', icon: 'warning' },
    ],
    version: 'v3.4 Enterprise',
    title: 'Supplier Overview',
    lastLabel: 'Last:',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  },
  roles: [
    {
      id: 'quality', tab: 'Quality and regulatory', icon: 'shield',
      lead: "Walk into a supplier audit knowing the site's last three outcomes, the observations still open and whether the plant has drifted.",
      highlight: 'Preparation moves from weeks of document chasing to a briefing you can read on the flight.',
      points: [
        { icon: 'file-text', title: 'Audit agendas written from evidence', text: 'Open observations, repeat findings and severity trend per site, ready before the visit.' },
        { icon: 'clipboard-list', title: 'Supplier qualification with a paper trail', text: 'Filing status, inspection history and pack-level links held against the decision record.' },
        { icon: 'trend', title: 'Early warning on drift', text: 'Rising observation counts surface before an action lands, leaving time to intervene.' },
        { icon: 'database', title: 'One answer for a regulator query', text: 'Site, filing and batch destination resolved from the same record instead of three systems.' },
      ],
      mock: {
        nav: 'Overview', site: 'Site A123', place: 'Hyderabad, India', status: 'Active', last: '12 Mar 2024',
        stats: [{ label: 'Open observations', value: '3', dot: 'red' }, { label: 'Repeat finding', value: '1', dot: 'amber' }, { label: 'Risk score', value: 'Low', dot: 'green' }],
        chart: 'Observation trend', signal: 'Early signal', signalText: 'Rising observations in the last two quarters.',
      },
    },
    {
      id: 'sourcing', tab: 'Sourcing and supply chain', icon: 'fork',
      lead: 'Identify single-source choke points, alternative qualified DMF holders, and cross-tier intermediate dependencies before contract renewals.',
      highlight: 'Procurement shifts from reactive firefighting to preemptive multi-source resilience.',
      points: [
        { icon: 'fork', title: 'Tier-2 dependency mapping', text: 'Reveal hidden sub-tier intermediate makers feeding multiple direct API suppliers simultaneously.' },
        { icon: 'seal-check', title: 'Pre-cleared alternate suppliers', text: 'Cross-reference active US DMF, CEP, and ASMF holders with verifiable commercial volume.' },
        { icon: 'trend', title: 'Customs flow & lead-time shifts', text: 'Track Chapter 29 & 30 port movements to spot export delays before stockouts hit plants.' },
        { icon: 'database', title: 'Live supplier risk scorecard', text: 'Combine regulatory actions, geographic hazards, and shipping reliability in one dossier.' },
      ],
      mock: {
        nav: 'Supply Chain', site: 'API Cluster B4', place: 'Gujarat, India', status: 'Dual-Sourced', last: '18 Jan 2024',
        stats: [{ label: 'Alternates qualified', value: '2', dot: 'green' }, { label: 'Lead-time variance', value: '+4d', dot: 'amber' }, { label: 'Choke risk', value: 'Med', dot: 'amber' }],
        chart: 'Export volume (MT)', signal: 'Buffer alert', signalText: 'Sub-tier intermediate export dipped 12% at port.',
      },
    },
    {
      id: 'strategy', tab: 'Strategy and business development', icon: 'chart',
      lead: 'Benchmark competitor pipeline exposure, track patent expiry transitions, and evaluate CDMO capacity before committing commercial capital.',
      highlight: 'Strategic planning moves from lagging quarterly surveys to live market intelligence.',
      points: [
        { icon: 'trend', title: 'Loss-of-exclusivity radar', text: 'Track generic filings, DMF registrations, and regulatory clock starts to optimize launch timing.' },
        { icon: 'buildings', title: 'CDMO capacity benchmarking', text: 'Compare contract manufacturers by regulatory track record, inspection velocity, and active scale.' },
        { icon: 'warning', title: 'Competitor supply vulnerability', text: 'Pinpoint when rival brands depend on sites issued Warning Letters or Import Alerts.' },
        { icon: 'database', title: 'M&A regulatory due diligence', text: 'Run deep facility compliance and inspection audits across target acquisition portfolios.' },
      ],
      mock: {
        nav: 'Filings', site: 'CDMO Campus Delta', place: 'Cork, Ireland', status: 'Qualified', last: '04 Nov 2023',
        stats: [{ label: 'Active filings', value: '14', dot: 'blue' }, { label: 'Capacity factor', value: '88%', dot: 'green' }, { label: 'Market rating', value: 'Tier 1', dot: 'green' }],
        chart: 'Filing velocity index', signal: 'Market event', signalText: 'First generic DMF reference registered in EU.',
      },
    },
  ],
};

// "Before you ask": six questions, each with its short answer and the highlights that open under it
export const nxFaq = {
  pill: 'Common Questions',
  h2: ['Before you ', 'ask'],
  motto: ['Clear answers.', 'Confident decisions.', 'Built on real data.'],
  detailsLabel: 'Key Highlights',
  items: [
    { icon: 'database', q: 'Where does the data come from?',
      a: 'Public agency records, published master file registers and licensed customs datasets. Every field on screen carries its source and collection date.',
      details: ['Official FDA inspection classifications, 483 citations, and warning letter registries.', 'Published EMA EudraGMDP GMP certificates and statements of non-compliance.', 'Verified CEP and DMF filing registers updated directly from agency disclosures.', 'Every datum retains complete provenance with source link and capture timestamp.'] },
    { icon: 'clock', q: 'How current is it?',
      a: 'Regulatory records refresh daily, filings and trade weekly, establishment records monthly. The header shows the last refresh.',
      details: ['Daily automated harvesting of global inspection citations and enforcement actions.', 'Weekly cross-validation of global trade bills and master file additions.', 'Monthly reconciliation of establishment registrations and FEI / DUNS records.', 'Platform header explicitly displays data freshness timestamps per regulatory body.'] },
    { icon: 'users', q: 'Can it hold our own supplier list?',
      a: 'Yes. Internal sites, approved vendor lists and contract volumes load alongside public records and score on the same model.',
      details: ['Bulk import internal supplier master data via secure CSV, REST API, or ERP connector.', 'Match private internal facility codes against global regulatory registries seamlessly.', 'Tenant data isolation ensures proprietary sourcing lists remain strictly confidential.'] },
    { icon: 'cloud-up', q: 'What does deployment involve?',
      a: 'Hosted on your cloud tenant or ours, with SSO and role-based access. A single-molecule pilot runs inside four weeks.',
      details: ['Single Sign-On (SSO) integration with Okta, Azure AD, and Ping Identity via SAML / OIDC.', 'Flexible deployment: multi-tenant SaaS or single-tenant private cloud (AWS, Azure, GCP).', 'Structured 4-week onboarding program with dedicated supply chain domain analysts.'] },
    { icon: 'cog', q: 'Does it replace our quality system?',
      a: 'No. It sits beside it and feeds decisions with external evidence. Records export to the systems you already run on.',
      details: ['Complementary intelligence layer designed to enrich Veeva Vault, TrackWise, or SAP.', 'Export audit-ready supplier dossiers, PDF summaries, and spreadsheet packages in one click.', 'Focuses purely on external regulatory risk signals to strengthen vendor audit planning.'] },
    { icon: 'coins', q: 'How is access priced?',
      a: 'By molecule portfolio and seat count, with trade data as a separate module. Pilot pricing is fixed for the term.',
      details: ['Flexible licensing scaled to your active API portfolio size and team requirements.', 'Trade flow and customs data available as a dedicated add-on module.', 'Fixed-fee pilot evaluations with guaranteed full platform feature parity.'] },
  ],
};

export const nxCta = {
  pill: 'Evaluation Protocol',
  h2: 'Bring your qualified supplier or molecule list.',
  lead: 'Send the ten active pharmaceutical ingredients or qualified manufacturing sites your quality and sourcing committee is reviewing. We will resolve them across regulatory feeds, DMF filings, and trade records to deliver the exposure report and alternate source analysis.',
  badges: [
    { icon: 'shield', text: 'Confidentiality Protected under Mutual NDA' },
    { icon: 'database', text: 'Resolved Across FEI, DUNS & Customs Keys' },
    { icon: 'file-text', text: '48-Hour Executive Briefing Delivery' },
  ],
};

// Nexigen's own footer: about, navigation, the Aripa products and the enterprise desk.
// Product links go where data/platforms.js says: Bio360's and MolecuLens's own sites, the main Aripa site's home for the rest.
export const nxSuite = {
  about: 'Nexigen is part of the Aripa intelligence suite. Supply chain and regulatory risk intelligence linking regulatory actions, drug master files, and customs records to the sites that make your product.',
  disclaimer: 'Nexigen outputs are supply chain and regulatory risk analysis, not legal or compliance advice.',
  badges: [{ icon: 'shield', text: 'SOC 2 Certified' }, { icon: 'lock', text: 'Zero Patient-Level Data Stored' }],
  nav: [
    { name: 'Platform', href: '#about' }, { name: 'Workflow', href: '#how-it-works' }, { name: 'Views', href: '#features' },
    { name: 'Console', href: '#console' }, { name: 'Benefits', href: '#benefits' }, { name: 'FAQ', href: '#faq' },
    { name: 'Evaluation', href: '#final-cta' },
  ],
  apps: [
    { name: 'Nexigen', current: true },
    { name: 'Ask Aurion', ...link('aurion') }, { name: 'Moleculens', ...link('moleculens') }, { name: 'Heorvia', ...link('heorvia') },
    { name: 'Bio360', ...link('bio360') }, { name: 'Clinovate', ...link('clinovate') },
  ],
  desk: {
    text: 'Direct evaluation desk for sourcing committees and quality assurance leadership.',
    email: 'info@aripaconnect.com',
    turnaround: '48-Hour Executive Briefing Delivery',
    action: 'Request enterprise demo',
    nda: 'Confidentiality protected under Mutual NDA',
  },
};
