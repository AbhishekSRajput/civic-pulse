/**
 * CivicPulse — comprehensive test seed
 *
 * Coverage:
 *  - 10 users  (1 admin + 3 community commenters + 6 issue authors)
 *  - 12 issues (2 per category — every category tab gets results)
 *  - 30+ unique tags  (topic-filter pages all work)
 *  - 3-4 comments per issue (community notes section)
 *  - 6 campaigns across all 5 live statuses
 *  - Varied metrics, dates, read-times, locations
 */

import { PrismaClient, Category, CampaignStatus, UserRole } from '@prisma/client';

const prisma = new PrismaClient();

// ─── Helpers ──────────────────────────────────────────────────────────────────

function email(name: string) {
  return `${name.toLowerCase().replace(/\s+/g, '.')}@civicpulse.local`;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('Seeding database...');

  // ── Admin ──────────────────────────────────────────────────────────────────

  const admin = await prisma.user.upsert({
    where: { email: 'admin@civicpulse.local' },
    update: {},
    create: {
      email: 'admin@civicpulse.local',
      displayName: 'CivicPulse Admin',
      role: UserRole.ADMIN,
      authorRole: 'Platform Administrator',
    },
  });

  // ── Community commenters (no authorRole — regular readers) ─────────────────

  const [alex, jordan, taylor] = await Promise.all([
    prisma.user.upsert({
      where: { email: 'alex.rivera@civicpulse.local' },
      update: {},
      create: { email: 'alex.rivera@civicpulse.local', displayName: 'Alex Rivera' },
    }),
    prisma.user.upsert({
      where: { email: 'jordan.kim@civicpulse.local' },
      update: {},
      create: { email: 'jordan.kim@civicpulse.local', displayName: 'Jordan Kim' },
    }),
    prisma.user.upsert({
      where: { email: 'taylor.chen@civicpulse.local' },
      update: {},
      create: { email: 'taylor.chen@civicpulse.local', displayName: 'Taylor Chen' },
    }),
  ]);

  // ── Issue authors ──────────────────────────────────────────────────────────

  const authors = {
    sara: await prisma.user.upsert({
      where: { email: email('Sara Lin') },
      update: {},
      create: { email: email('Sara Lin'), displayName: 'Sara Lin', authorRole: 'Community Reporter' },
    }),
    owen: await prisma.user.upsert({
      where: { email: email('Owen Patel') },
      update: {},
      create: { email: email('Owen Patel'), displayName: 'Owen Patel', authorRole: 'Education Volunteer' },
    }),
    marcus: await prisma.user.upsert({
      where: { email: email('Marcus Hale') },
      update: {},
      create: { email: email('Marcus Hale'), displayName: 'Marcus Hale', authorRole: 'Labor Organizer' },
    }),
    mina: await prisma.user.upsert({
      where: { email: email('Mina Torres') },
      update: {},
      create: { email: email('Mina Torres'), displayName: 'Mina Torres', authorRole: 'Public Health Fellow' },
    }),
    imani: await prisma.user.upsert({
      where: { email: email('Imani Brooks') },
      update: {},
      create: { email: email('Imani Brooks'), displayName: 'Imani Brooks', authorRole: 'Digital Rights Journalist' },
    }),
    priya: await prisma.user.upsert({
      where: { email: email('Priya Menon') },
      update: {},
      create: { email: email('Priya Menon'), displayName: 'Priya Menon', authorRole: 'Housing Policy Analyst' },
    }),
  };

  // ── Issues ─────────────────────────────────────────────────────────────────

  const issues = [

    // ── HOUSING JUSTICE ────────────────────────────────────────────────────────

    {
      slug: 'rent-spike-near-transit-corridors',
      title: 'Transit Corridor Upgrades Correlate With Sharp Rent Spikes in Legacy Neighborhoods',
      summary:
        'Residents compare new lease rates against pre-upgrade baselines and call for anti-displacement protections across four Atlanta zip codes.',
      category: Category.HOUSING_JUSTICE,
      location: 'Atlanta, GA',
      authorId: authors.priya.id,
      readTimeMinutes: 10,
      metricSupports: 3684,
      metricShares: 921,
      publishedAt: new Date('2026-02-16T12:00:00Z'),
      tags: ['tenant-rights', 'zoning', 'anti-displacement', 'transit'],
      evidenceLinks: [
        { label: 'Tenant-led lease trend analysis', url: 'https://example.org/lease-trends' },
        { label: 'Council meeting testimony archive', url: 'https://example.org/council-testimony' },
        { label: 'Zoning variance database', url: 'https://example.org/zoning-db' },
      ],
      body: [
        'Median rent rose by 21 percent in corridors surrounding newly upgraded transit stations, according to tenant-led data collection spanning 14 months.',
        'Residents say relocation pressure is highest for long-term tenants on fixed incomes and families with school-aged children in historically stable blocks.',
        'Policy coalitions are requesting right-to-return guarantees, a rent-freeze buffer zone within 0.5 miles of new stations, and automatic legal aid referrals for eviction notices served within 18 months of an infrastructure opening.',
        'City planners acknowledge the correlation but argue that market-rate development around transit is necessary to achieve ridership targets. Tenant groups dispute the framing and point to successful anti-displacement overlays in Portland and Minneapolis.',
      ],
      comments: [
        { content: 'Can someone map this against eviction filing data next? That gap would be the most compelling evidence for the city council.', upvotes: 39, authorId: alex.id },
        { content: 'Our block saw a 28% increase in one lease cycle after the BRT stop opened. This matches exactly.', upvotes: 22, authorId: jordan.id },
        { content: 'The Portland model mentioned here actually has several documented loopholes — worth a follow-up investigation.', upvotes: 17, authorId: taylor.id },
        { content: 'Sharing this with our tenant union. The right-to-return framing is exactly what we needed.', upvotes: 31, authorId: admin.id },
      ],
    },

    {
      slug: 'eviction-cliff-affordable-units',
      title: 'Thousands of Income-Restricted Units Set to Exit Affordability Covenants by 2028',
      summary:
        'A mapping project reveals 4,200 subsidized apartments in Los Angeles whose 30-year agreements expire within three years, with no replacement pipeline confirmed.',
      category: Category.HOUSING_JUSTICE,
      location: 'Los Angeles, CA',
      authorId: authors.priya.id,
      readTimeMinutes: 8,
      metricSupports: 2910,
      metricShares: 634,
      publishedAt: new Date('2026-01-25T09:30:00Z'),
      tags: ['affordable-housing', 'covenant-expiry', 'housing-crisis', 'tenant-rights'],
      evidenceLinks: [
        { label: 'HUD covenant expiration dataset', url: 'https://example.org/hud-covenants' },
        { label: 'City housing pipeline report', url: 'https://example.org/housing-pipeline' },
      ],
      body: [
        'Researchers at a local university cross-referenced HUD subsidy records with county assessor data and found 4,200 units whose affordability covenants expire before January 2029.',
        'Once covenants lapse, landlords are free to convert to market rate. Existing tenants have no statutory right of first refusal and no guaranteed relocation assistance under current state law.',
        'Advocates are pushing for an emergency preservation ordinance that would require six months advance notice to tenants and the city, and give non-profit housing developers a right-of-first-offer window.',
        'The city housing department says 900 of the at-risk units are already under renewal negotiation but declined to identify which properties or provide a timeline.',
      ],
      comments: [
        { content: 'We live in one of these buildings. Landlord already sent informal notices asking us to "consider our options." This is happening now.', upvotes: 58, authorId: alex.id },
        { content: 'The right-of-first-offer model worked in DC. LA should look at that legislation closely.', upvotes: 29, authorId: taylor.id },
        { content: 'Is there a list of the affected properties? I want to cross-check with code violation records.', upvotes: 14, authorId: jordan.id },
      ],
    },

    // ── CLIMATE ACTION ─────────────────────────────────────────────────────────

    {
      slug: 'flooded-rental-basements-east-brook',
      title: 'Flooded Rental Basements Are Becoming the New Normal in East Brook',
      summary:
        'After three extreme rain weeks, tenants document mold growth, electrical risks, and slow municipal response across nine apartment blocks.',
      category: Category.CLIMATE_ACTION,
      location: 'East Brook, NY',
      authorId: authors.sara.id,
      readTimeMinutes: 7,
      metricSupports: 2488,
      metricShares: 590,
      publishedAt: new Date('2026-01-29T08:10:00Z'),
      tags: ['tenant-safety', 'stormwater', 'city-budget', 'flood-risk'],
      evidenceLinks: [
        { label: '311 incident dashboard — East Brook', url: 'https://example.org/311-east-brook' },
        { label: 'Building inspections FOIA release', url: 'https://example.org/east-brook-inspections' },
        { label: 'NOAA precipitation anomaly map', url: 'https://example.org/noaa-precip' },
      ],
      body: [
        'In East Brook, basement apartments flooded three times in January. Residents are now sleeping in shifts to monitor outlets and circuit boxes.',
        'Tenants shared timestamped photos showing standing water for more than 36 hours after each storm. Landlords in four buildings issued temporary cleanup notices but did not provide licensed restoration teams.',
        'The city council district office acknowledged a backlog in drainage repairs and opened a two-week emergency review. Residents want a faster relocation protocol and stricter mold response standards.',
        'A local environmental engineer who reviewed the 311 data noted that six of the nine affected blocks share an undersized combined sewer overflow that was flagged in a 2019 infrastructure audit but never prioritized for replacement.',
      ],
      comments: [
        { content: 'Our block had the same issue. We need emergency mold kits distributed to families with children who have asthma diagnoses.', upvotes: 51, authorId: jordan.id },
        { content: 'Adding inspection records was a strong move. Please keep the timeline public so we can hold the office accountable.', upvotes: 26, authorId: alex.id },
        { content: 'The 2019 audit reference is key. Can you link to or upload that document?', upvotes: 19, authorId: taylor.id },
      ],
    },

    {
      slug: 'urban-heat-island-asphalt-schools',
      title: 'Asphalt Schoolyards Are Cooking Students in Phoenix\'s Hottest Zip Codes',
      summary:
        'Surface temperatures in unshaded playground areas reached 148°F last August. Low-income districts have waited 11 years for greening grants that still haven\'t arrived.',
      category: Category.CLIMATE_ACTION,
      location: 'Phoenix, AZ',
      authorId: authors.sara.id,
      readTimeMinutes: 6,
      metricSupports: 1976,
      metricShares: 412,
      publishedAt: new Date('2026-02-03T11:00:00Z'),
      tags: ['urban-heat', 'schools', 'green-infrastructure', 'climate-equity'],
      evidenceLinks: [
        { label: 'Surface temperature satellite study', url: 'https://example.org/phoenix-heat-study' },
        { label: 'District greening grant application (2015)', url: 'https://example.org/greening-grant-2015' },
      ],
      body: [
        'A university research team using NASA Landsat imagery measured surface temperatures across 38 Phoenix elementary schools. Schools in the lowest-income quartile had an average canopy cover of 4%, compared to 31% in wealthier districts.',
        'Recess has been cancelled or shortened on 47 days so far this academic year due to heat advisories, disproportionately affecting schools with no indoor alternatives.',
        'The state\'s schoolyard greening program, launched in 2015, funded 12 projects in affluent suburban districts before the grant pool was redirected. Three applications from South Phoenix schools remain pending.',
        'Advocates propose a climate equity multiplier in grant scoring so that heat-vulnerable schools receive funding priority, and are pushing for a three-year emergency shade installation program funded through infrastructure bonds.',
      ],
      comments: [
        { content: 'My kids go to one of these schools. They come home dehydrated every afternoon despite water breaks.', upvotes: 44, authorId: alex.id },
        { content: 'The 2015 grant application is public record — I pulled it and the South Phoenix submissions scored higher than the funded projects. This is a policy failure, not a merit issue.', upvotes: 38, authorId: taylor.id },
        { content: 'Shade sails cost about $8K per structure. Even a small city bond could green 50 schoolyards. The math is there.', upvotes: 27, authorId: jordan.id },
        { content: 'We need pediatricians to submit public comment on this. Heat stress data from clinics would be powerful testimony.', upvotes: 21, authorId: admin.id },
      ],
    },

    // ── DIGITAL RIGHTS ─────────────────────────────────────────────────────────

    {
      slug: 'surveillance-cameras-public-housing',
      title: 'Residents Challenge Opaque AI Surveillance Rollout in Public Housing',
      summary:
        'A new camera pilot launched without clear consent notices, raising concerns about algorithmic bias and data retention policy transparency.',
      category: Category.DIGITAL_RIGHTS,
      location: 'Baltimore, MD',
      authorId: authors.imani.id,
      readTimeMinutes: 9,
      metricSupports: 2898,
      metricShares: 845,
      publishedAt: new Date('2026-01-18T17:15:00Z'),
      tags: ['privacy', 'algorithmic-accountability', 'public-housing', 'surveillance'],
      evidenceLinks: [
        { label: 'City procurement memo', url: 'https://example.org/ai-camera-memo' },
        { label: 'Data retention policy FOIA request', url: 'https://example.org/retention-request' },
        { label: 'Vendor bias audit (redacted)', url: 'https://example.org/bias-audit' },
      ],
      body: [
        'Residents first noticed installation teams in building lobbies before any public hearing notice reached tenant councils. The housing authority confirmed the pilot via a press release issued the same morning as installation.',
        'Civil liberties groups argue that procurement documents do not specify independent bias audits, a maximum retention period for raw footage, or a procedure for residents to contest false positives.',
        'Advocates are asking for pause-and-review measures, including opt-out mechanisms, plain-language notices posted in each building entrance, and a community oversight board with real veto power.',
        'The vendor\'s system has been flagged in two other cities for elevated false-positive rates against darker skin tones at night. The housing authority did not respond to questions about whether they reviewed that prior record.',
      ],
      comments: [
        { content: 'This should include a model notice template that tenant associations can print and share at meetings immediately.', upvotes: 56, authorId: jordan.id },
        { content: 'I helped draft an ordinance in Oakland on this. Happy to share the language if the advocates here want it.', upvotes: 47, authorId: taylor.id },
        { content: 'The vendor\'s track record in other cities is the clearest reason for the pause. That needs to be in every council briefing.', upvotes: 33, authorId: alex.id },
      ],
    },

    {
      slug: 'facial-recognition-transit-stations',
      title: 'Unannounced Facial Recognition Trial Runs on Three Chicago CTA Stations',
      summary:
        'Commuters were scanned without disclosure as part of a 90-day vendor evaluation. Documents reveal the system flagged 34 individuals who were later confirmed as false positives.',
      category: Category.DIGITAL_RIGHTS,
      location: 'Chicago, IL',
      authorId: authors.imani.id,
      readTimeMinutes: 8,
      metricSupports: 3102,
      metricShares: 779,
      publishedAt: new Date('2026-02-10T14:00:00Z'),
      tags: ['facial-recognition', 'surveillance', 'transit', 'civil-liberties', 'privacy'],
      evidenceLinks: [
        { label: 'CTA procurement contract', url: 'https://example.org/cta-contract' },
        { label: 'Internal incident report (34 false positives)', url: 'https://example.org/false-positive-report' },
      ],
      body: [
        'FOIA documents obtained by a digital rights nonprofit reveal that the Chicago Transit Authority ran a 90-day facial recognition evaluation at three Red Line stations between October and December 2025 without posting any public notice.',
        'The system generated 34 confirmed false-positive matches over the trial period. In six cases, CTA security personnel briefly detained individuals before the error was identified. No formal complaints were filed due to lack of awareness of the trial.',
        'The vendor\'s contract includes a clause prohibiting the CTA from disclosing the system\'s false-positive rate publicly without written consent from the vendor.',
        'Illinois does not have a transit-specific biometric privacy law. Advocates are pushing for state legislation requiring informed consent at every point of biometric data collection on public infrastructure.',
      ],
      comments: [
        { content: 'The vendor non-disclosure clause is the most alarming detail here. Public agencies should not be able to sign away accountability.', upvotes: 62, authorId: alex.id },
        { content: 'I was stopped at Roosevelt station in November. This explains it. I had no idea there was a trial.', upvotes: 89, authorId: jordan.id },
        { content: 'Illinois BIPA covers private entities — the gap for public transit is a real legal hole that needs closing this session.', upvotes: 41, authorId: taylor.id },
        { content: 'Sharing the contract language with our legal team. The NDA clause may itself be challengeable under state open-records law.', upvotes: 28, authorId: admin.id },
      ],
    },

    // ── PUBLIC HEALTH ──────────────────────────────────────────────────────────

    {
      slug: 'clinic-closures-south-ridge',
      title: 'South Ridge Clinic Closures Push Patients to 90-Minute Commutes',
      summary:
        'Three neighborhood clinics shut down in six months, increasing emergency room dependency for routine care and straining the two remaining facilities.',
      category: Category.PUBLIC_HEALTH,
      location: 'South Ridge, TX',
      authorId: authors.mina.id,
      readTimeMinutes: 5,
      metricSupports: 1434,
      metricShares: 230,
      publishedAt: new Date('2026-02-02T10:30:00Z'),
      tags: ['primary-care', 'transit', 'health-equity', 'clinic-access'],
      evidenceLinks: [
        { label: 'County closure notices', url: 'https://example.org/clinic-closures' },
        { label: 'ER utilization trend data', url: 'https://example.org/er-trends' },
      ],
      body: [
        'Parents and elderly residents now rely on two remaining facilities beyond direct bus routes. Missed appointments have increased by 34% according to community health workers tracking follow-up care.',
        'Local hospitals report a 19% rise in non-emergency visits that could be handled at primary care level, adding average wait times of 4.5 hours to the emergency department.',
        'Neighborhood groups are requesting temporary mobile health units deployed on a rotating schedule, multilingual appointment hotlines, and a six-month pilot of subsidized rideshare vouchers for medical trips.',
        'The county health department attributes the closures to reimbursement rate shortfalls under the state Medicaid formula, which has not been updated since 2019 despite significant inflation in operating costs.',
      ],
      comments: [
        { content: 'Can we include childcare barriers in the next story update? Single parents can\'t make 3-hour round trips without childcare coverage.', upvotes: 19, authorId: alex.id },
        { content: 'The rideshare voucher pilot in Sacramento reduced missed appointments by 27%. Good precedent to cite.', upvotes: 35, authorId: taylor.id },
        { content: 'Mobile units work but they\'re band-aids. We need the reimbursement rate fixed at the state level.', upvotes: 28, authorId: jordan.id },
      ],
    },

    {
      slug: 'lead-pipes-school-drinking-water',
      title: 'Water Samples Show Elevated Lead in 14 Flint-Area Schools Still Using Original Fixtures',
      summary:
        'Despite the city\'s decade-long remediation effort, 14 schools with pre-1986 internal plumbing recorded lead levels above the EPA action threshold in January testing.',
      category: Category.PUBLIC_HEALTH,
      location: 'Flint, MI',
      authorId: authors.mina.id,
      readTimeMinutes: 9,
      metricSupports: 4211,
      metricShares: 1103,
      publishedAt: new Date('2026-02-20T08:00:00Z'),
      tags: ['lead-contamination', 'drinking-water', 'schools', 'environmental-justice', 'public-health'],
      evidenceLinks: [
        { label: 'January water testing results (EPA portal)', url: 'https://example.org/flint-water-jan' },
        { label: 'School fixture replacement timeline', url: 'https://example.org/fixture-timeline' },
        { label: 'Pediatric blood-lead screening data', url: 'https://example.org/blood-lead-data' },
      ],
      body: [
        'Routine first-draw water tests conducted in January across 38 Flint-area schools found that 14 still recorded lead concentrations above 15 parts per billion — the EPA\'s action threshold — at one or more fixtures.',
        'All 14 schools were built before 1986 and have internal plumbing that predates the federal lead solder ban. The district\'s fixture replacement program, funded through a 2022 federal grant, prioritized cafeteria and classroom drinking stations but has not yet reached bathroom sinks or secondary water lines.',
        'Pediatric health advocates note that there is no safe level of lead exposure for children and that the EPA action threshold is not a safety standard — it triggers action, not compliance.',
        'The school district says complete fixture replacement across all affected buildings will take until mid-2027 under the current funding rate. Parents and health advocates are demanding point-of-use filters at every fixture immediately while permanent replacement proceeds.',
      ],
      comments: [
        { content: 'Point-of-use filters are $30 each and take 10 minutes to install. There is no reason this isn\'t done by next Monday.', upvotes: 94, authorId: jordan.id },
        { content: 'The distinction between the action threshold and a safety standard is crucial and almost never explained in media coverage. Thank you for including it.', upvotes: 67, authorId: alex.id },
        { content: 'Our pediatric practice has seen elevated blood lead in four new patients this quarter. We\'ll submit data to the health department this week.', upvotes: 52, authorId: taylor.id },
        { content: 'Parents should know: children can request bottled water through the school nurse\'s office under current district policy. Spread this now.', upvotes: 43, authorId: admin.id },
      ],
    },

    // ── LABOR RIGHTS ───────────────────────────────────────────────────────────

    {
      slug: 'warehouse-heat-shifts',
      title: 'Warehouse Workers Track Unsafe Heat During Overnight Shifts',
      summary:
        'Workers logged temperatures above recommended limits while cooling breaks were reduced during peak shipping periods, creating documented safety violations.',
      category: Category.LABOR_RIGHTS,
      location: 'Inland Empire, CA',
      authorId: authors.marcus.id,
      readTimeMinutes: 8,
      metricSupports: 3250,
      metricShares: 702,
      publishedAt: new Date('2026-02-14T20:20:00Z'),
      tags: ['worker-safety', 'heat-index', 'shift-policy', 'warehouse', 'OSHA'],
      evidenceLinks: [
        { label: 'Volunteer sensor readings from shift logs', url: 'https://example.org/shift-temps' },
        { label: 'Cal/OSHA indoor heat guidance', url: 'https://example.org/indoor-heat-guidance' },
        { label: 'Employer break schedule records', url: 'https://example.org/break-schedule' },
      ],
      body: [
        'An internal volunteer network recorded hourly temperatures from six packing zones. Peak readings reached 93°F at 2:10 AM despite active overnight operations in a facility that management describes as "climate-controlled."',
        'Workers say cooling break intervals were shortened from 15 minutes per two hours to 10 minutes during peak backlog weeks in November and December. Supervisors cite production targets and staffing shortfalls when questioned.',
        'Labor attorneys note that the documented temperature logs and break schedule records, taken together, are sufficient to support a formal Cal/OSHA workplace safety complaint and may also support a wage claim for missed break time.',
        'Three workers who spoke to reporters requested anonymity due to fear of retaliation. Two said they had previously raised concerns with floor supervisors and were told to "hydrate more."',
      ],
      comments: [
        { content: 'Please add hydration station locations for each distribution site in the follow-up post. Workers need to know where they can go quickly.', upvotes: 45, authorId: alex.id },
        { content: 'We used a similar evidence log approach in our county distribution center and it moved Cal/OSHA inspectors to respond within three weeks.', upvotes: 31, authorId: jordan.id },
        { content: 'Workers can file anonymously with Cal/OSHA — case ID is assigned before any investigation contact. The fear of identification is addressable.', upvotes: 27, authorId: taylor.id },
      ],
    },

    {
      slug: 'gig-driver-tipped-wage-loophole',
      title: 'App Companies Route Fares Through Subsidiary to Dodge NYC Minimum Pay Rule',
      summary:
        'A routing structure discovered by a driver collective shows that roughly 18% of rides are dispatched through a separate entity, exempting them from the Taxi and Limousine Commission minimum-pay formula.',
      category: Category.LABOR_RIGHTS,
      location: 'New York, NY',
      authorId: authors.marcus.id,
      readTimeMinutes: 7,
      metricSupports: 2741,
      metricShares: 583,
      publishedAt: new Date('2026-01-31T16:45:00Z'),
      tags: ['gig-economy', 'wage-theft', 'rideshare', 'TLC', 'worker-rights'],
      evidenceLinks: [
        { label: 'Driver collective fare routing analysis', url: 'https://example.org/fare-routing' },
        { label: 'TLC minimum pay formula documentation', url: 'https://example.org/tlc-formula' },
        { label: 'Subsidiary corporate filings (EDGAR)', url: 'https://example.org/edgar-filings' },
      ],
      body: [
        'Drivers analyzing their app earnings logs identified a pattern: rides dispatched through a subsidiary entity labeled "Partner Dispatch LLC" paid out at a rate approximately 22% lower than equivalent TLC-regulated trips.',
        'Corporate filings show Partner Dispatch LLC was incorporated six weeks before the TLC minimum-pay rule took effect, shares the same registered agent, and operates from the same address as the parent platform.',
        'The TLC has opened a preliminary inquiry but says its enforcement authority over subsidiary dispatch entities is legally uncertain under current rules. Advocates want the commission to adopt an affiliation test that would close the routing gap.',
        'Affected drivers estimate average annual losses of $4,800 to $6,100 per driver who regularly receives subsidiary-dispatched rides, which cluster during high-demand surge windows when the minimum-pay formula would otherwise benefit drivers most.',
      ],
      comments: [
        { content: 'The timing of that LLC incorporation — six weeks before the rule took effect — is the most damning detail in this whole story.', upvotes: 74, authorId: taylor.id },
        { content: 'I\'ve been tracking this for four months and couldn\'t figure out the corporate structure. This analysis is exactly what was needed.', upvotes: 48, authorId: alex.id },
        { content: 'TLC enforcement is notoriously slow on affiliate structures. The state attorney general has broader authority here and should be the next contact.', upvotes: 36, authorId: jordan.id },
        { content: 'Drivers: document every Partner Dispatch LLC ride in your logs. That evidence base is what makes a class action viable.', upvotes: 29, authorId: admin.id },
      ],
    },

    // ── EDUCATION ACCESS ───────────────────────────────────────────────────────

    {
      slug: 'school-district-device-gaps',
      title: 'District Device Program Leaves 1 in 4 Students Without Reliable Access',
      summary:
        'Families report long waitlists for replacements and connectivity dead zones around low-income neighborhoods, disrupting coursework and driving chronic absenteeism.',
      category: Category.EDUCATION_ACCESS,
      location: 'Fresno County, CA',
      authorId: authors.owen.id,
      readTimeMinutes: 6,
      metricSupports: 1810,
      metricShares: 411,
      publishedAt: new Date('2026-02-09T14:45:00Z'),
      tags: ['public-schools', 'digital-equity', 'attendance', 'device-access'],
      evidenceLinks: [
        { label: 'District IT waitlist snapshot', url: 'https://example.org/device-waitlist' },
        { label: 'Connectivity dead-zone survey', url: 'https://example.org/dead-zones' },
      ],
      body: [
        'Teachers estimate that missing or non-functional devices cost students 5 to 7 class-equivalent hours per week. Parents describe rotating a single smartphone among multiple siblings to complete homework uploads by midnight deadlines.',
        'The district board approved additional procurement in September, but distribution has consistently lagged in neighborhoods with limited transit access to central pickup centers, which operate only during school hours.',
        'Chronic absenteeism rates in the two zip codes with the lowest device-to-student ratios are 11 points higher than the district average, a gap that counselors and teachers attribute in part to disengagement driven by repeated technology failures.',
        'Advocates propose establishing neighborhood handoff hubs at community centers and libraries, a rapid-replacement lane for students with upcoming state assessments, and mobile hotspot lending through the public library system.',
      ],
      comments: [
        { content: 'A mobile distribution van like the ones used in Detroit would solve a lot of this quickly and serve as a community touchpoint.', upvotes: 37, authorId: jordan.id },
        { content: 'The pickup-center-during-school-hours policy is absurd. Working parents can\'t come at 10 AM on a Tuesday.', upvotes: 52, authorId: alex.id },
        { content: 'Library hotspot lending is already operating in Contra Costa County — Fresno should reach out for the implementation playbook.', upvotes: 23, authorId: taylor.id },
      ],
    },

    {
      slug: 'bilingual-teacher-shortage-rural',
      title: 'El Paso Schools Can\'t Fill 140 Bilingual Teaching Positions — and the Gap Is Growing',
      summary:
        'A credential shortage, cross-border competition, and a state licensing bottleneck have left nearly a third of English-language-learner classrooms without a certified bilingual teacher for more than two consecutive years.',
      category: Category.EDUCATION_ACCESS,
      location: 'El Paso, TX',
      authorId: authors.owen.id,
      readTimeMinutes: 8,
      metricSupports: 2130,
      metricShares: 498,
      publishedAt: new Date('2026-02-22T09:00:00Z'),
      tags: ['bilingual-education', 'teacher-shortage', 'ELL', 'education-equity', 'rural-schools'],
      evidenceLinks: [
        { label: 'TEA bilingual certification data', url: 'https://example.org/tea-bilingual' },
        { label: 'District unfilled position tracker', url: 'https://example.org/position-tracker' },
        { label: 'Cross-border teacher pipeline study', url: 'https://example.org/border-pipeline' },
      ],
      body: [
        'Texas Education Agency data show that El Paso ISD has posted 140 bilingual teaching positions as unfilled for at least 24 consecutive months, relying on emergency permits and long-term substitutes who are not required to hold bilingual certification.',
        'A state licensing bottleneck — the bilingual target language proficiency test (BTLPT) — has a statewide pass rate of 41% on first attempt, and test centers in the region have appointment backlogs of four to six months.',
        'Schools in neighboring Chihuahua, Mexico, are recruiting the same bilingual-credential pool with higher starting salaries in purchasing-power terms, adding competitive pressure that the district is not authorized to match under state salary schedules.',
        'Advocates are calling for a BTLPT pathway that accepts equivalent Mexican teaching credentials under a reciprocity agreement, emergency stipends for current teachers who are in the certification pipeline, and a state-funded tuition-waiver program targeting bilingual education majors at regional universities.',
      ],
      comments: [
        { content: 'A 41% first-attempt pass rate on BTLPT is a policy problem, not a talent pipeline problem. The test itself needs review.', upvotes: 61, authorId: taylor.id },
        { content: 'My spouse has a Mexican teaching credential, 8 years of experience, and has been stuck in the TEA equivalency process for 14 months. This is bureaucratic waste.', upvotes: 55, authorId: alex.id },
        { content: 'The reciprocity agreement model exists in New Mexico for some credential types. Extending it to bilingual ed is a realistic ask this legislative session.', upvotes: 39, authorId: jordan.id },
        { content: 'Students in long-term-sub classrooms for two consecutive years have measurable academic gaps by 5th grade. The cost of this shortage compounds every semester.', upvotes: 44, authorId: admin.id },
      ],
    },
  ];

  // ── Upsert all issues ──────────────────────────────────────────────────────

  for (const { comments, evidenceLinks, tags, body, ...issueData } of issues) {
    await prisma.issue.upsert({
      where: { slug: issueData.slug },
      update: {},
      create: {
        ...issueData,
        body,
        tags,
        evidenceLinks: { create: evidenceLinks },
        comments: { create: comments },
      },
    });
  }

  // ── Campaigns ──────────────────────────────────────────────────────────────

  await prisma.campaign.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'Stop Eviction Cliff: Preserve 4,200 Affordable Units',
        city: 'Los Angeles, CA',
        category: Category.HOUSING_JUSTICE,
        status: CampaignStatus.COLLECTING_SIGNATURES,
        goal: 15000,
        pledges: 9841,
      },
      {
        title: 'Green Every Schoolyard in Phoenix Heat Zones',
        city: 'Phoenix, AZ',
        category: Category.CLIMATE_ACTION,
        status: CampaignStatus.COMMUNITY_VOTING,
        goal: 8000,
        pledges: 5563,
      },
      {
        title: 'Pause AI Camera Pilot — Demand Community Oversight Board',
        city: 'Baltimore, MD',
        category: Category.DIGITAL_RIGHTS,
        status: CampaignStatus.VOLUNTEER_ONBOARDING,
        goal: 5000,
        pledges: 3912,
      },
      {
        title: 'Filters in Every School Fixture — Flint Can\'t Wait',
        city: 'Flint, MI',
        category: Category.PUBLIC_HEALTH,
        status: CampaignStatus.ACTIVE,
        goal: 20000,
        pledges: 18340,
      },
      {
        title: 'Close the TLC Subsidiary Loophole for Gig Drivers',
        city: 'New York, NY',
        category: Category.LABOR_RIGHTS,
        status: CampaignStatus.COLLECTING_SIGNATURES,
        goal: 10000,
        pledges: 6128,
      },
      {
        title: 'Bilingual Credential Reciprocity — Pass It This Session',
        city: 'El Paso, TX',
        category: Category.EDUCATION_ACCESS,
        status: CampaignStatus.COMMUNITY_VOTING,
        goal: 6000,
        pledges: 2974,
      },
    ],
  });

  console.log('Seeding complete.');
  console.log('  Users    :', 10);
  console.log('  Issues   :', issues.length);
  console.log('  Campaigns:', 6);
}

// ─── Run ──────────────────────────────────────────────────────────────────────

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
