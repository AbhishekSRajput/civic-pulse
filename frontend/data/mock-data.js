export const categories = [
  "All",
  "Housing Justice",
  "Climate Action",
  "Digital Rights",
  "Public Health",
  "Labor Rights",
  "Education Access",
  "Infrastructure",
  "Civic Sense"
];

export const siteStats = {
  storiesPublished: 4829,
  actionsStarted: 638,
  verifiedSources: 12074,
  monthlyReaders: 914200
};

export const campaigns = [
  {
    id: "cmp-101",
    title: "Night Bus Safety Petition",
    city: "Chicago, IL",
    category: "Public Health",
    status: "Collecting Signatures",
    goal: 10000,
    pledges: 7412
  },
  {
    id: "cmp-102",
    title: "Heat Relief Centers in Rental Blocks",
    city: "Phoenix, AZ",
    category: "Climate Action",
    status: "Community Voting",
    goal: 6000,
    pledges: 4208
  },
  {
    id: "cmp-103",
    title: "Citywide Fair Wage Tracker",
    city: "Seattle, WA",
    category: "Labor Rights",
    status: "Volunteer Onboarding",
    goal: 1500,
    pledges: 932
  }
];

export const posts = [
  {
    id: "pst-001",
    slug: "flooded-rental-basements-east-brook",
    title: "Flooded Rental Basements Are Becoming the New Normal in East Brook",
    summary:
      "After three extreme rain weeks, tenants document mold growth, electrical risks, and slow municipal response across nine apartment blocks.",
    category: "Climate Action",
    location: "East Brook, NY",
    author: {
      name: "Sara Lin",
      role: "Community Reporter"
    },
    publishedAt: "2026-01-29T08:10:00.000Z",
    readTimeMinutes: 7,
    metrics: {
      supports: 2488,
      comments: 132,
      shares: 590
    },
    tags: ["tenant-safety", "stormwater", "city-budget"],
    evidenceLinks: [
      {
        label: "311 incident dashboard",
        url: "https://example.org/311-east-brook"
      },
      {
        label: "Building inspections FOIA release",
        url: "https://example.org/east-brook-inspections"
      }
    ],
    body: [
      "In East Brook, basement apartments flooded three times this month. Residents are now sleeping in shifts to monitor outlets and circuit boxes.",
      "Tenants shared timestamped photos that show standing water for more than 36 hours after each storm. Landlords in four buildings issued temporary cleanup notices but did not provide licensed restoration teams.",
      "The city council district office acknowledged backlog in drainage repairs and opened a two-week emergency review. Residents want a faster relocation protocol and stricter mold response standards."
    ],
    comments: [
      {
        id: "c-11",
        author: "Leah M.",
        content: "Our block had the same issue. We need emergency mold kits for kids with asthma.",
        upvotes: 51
      },
      {
        id: "c-12",
        author: "Rafael D.",
        content: "Adding inspection records was a strong move. Please keep the timeline public.",
        upvotes: 26
      }
    ]
  },
  {
    id: "pst-002",
    slug: "school-district-device-gaps",
    title: "District Device Program Leaves 1 in 4 Students Without Reliable Access",
    summary:
      "Families report long waitlists for replacements and dead zones around low-income neighborhoods, disrupting coursework and attendance.",
    category: "Education Access",
    location: "Fresno County, CA",
    author: {
      name: "Owen Patel",
      role: "Education Volunteer"
    },
    publishedAt: "2026-02-09T14:45:00.000Z",
    readTimeMinutes: 6,
    metrics: {
      supports: 1810,
      comments: 94,
      shares: 411
    },
    tags: ["public-schools", "digital-equity", "attendance"],
    evidenceLinks: [
      {
        label: "District IT waitlist snapshot",
        url: "https://example.org/device-waitlist"
      }
    ],
    body: [
      "Teachers estimate that missing devices add 5 to 7 lost class hours per student each week. Parents are rotating one phone among siblings for homework uploads.",
      "The district board approved additional procurement, but distribution has lagged in neighborhoods with limited transit access to pickup centers.",
      "Advocates propose neighborhood handoff hubs and a rapid replacement lane for students with upcoming state assessments."
    ],
    comments: [
      {
        id: "c-21",
        author: "Dana K.",
        content: "A mobile distribution van would solve a lot of this quickly.",
        upvotes: 37
      }
    ]
  },
  {
    id: "pst-003",
    slug: "warehouse-heat-shifts",
    title: "Warehouse Workers Track Unsafe Heat During Overnight Shifts",
    summary:
      "Workers logged temperatures above recommended limits while cooling breaks were reduced during peak shipping periods.",
    category: "Labor Rights",
    location: "Inland Empire, CA",
    author: {
      name: "Marcus Hale",
      role: "Labor Organizer"
    },
    publishedAt: "2026-02-14T20:20:00.000Z",
    readTimeMinutes: 8,
    metrics: {
      supports: 3250,
      comments: 177,
      shares: 702
    },
    tags: ["worker-safety", "heat-index", "shift-policy"],
    evidenceLinks: [
      {
        label: "Sensor readings from shift logs",
        url: "https://example.org/shift-temps"
      },
      {
        label: "State guidance for indoor heat",
        url: "https://example.org/indoor-heat-guidance"
      }
    ],
    body: [
      "An internal volunteer network recorded hourly temperatures from six packing zones. Peak readings reached 93F at 2:10 AM despite active overnight operations.",
      "Workers say break intervals were shortened during backlog weeks. Supervisors cite production targets and staffing gaps.",
      "Labor attorneys note that documented temperature records can strengthen formal workplace safety complaints."
    ],
    comments: [
      {
        id: "c-31",
        author: "Jules F.",
        content: "Please add hydration station locations for each site in the follow-up post.",
        upvotes: 45
      },
      {
        id: "c-32",
        author: "Harpreet S.",
        content: "We used a similar evidence log in our county and it moved inspectors quickly.",
        upvotes: 31
      }
    ]
  },
  {
    id: "pst-004",
    slug: "clinic-closures-south-ridge",
    title: "South Ridge Clinic Closures Push Patients to 90-Minute Commutes",
    summary:
      "Three neighborhood clinics shut down in six months, increasing emergency room dependency for routine care.",
    category: "Public Health",
    location: "South Ridge, TX",
    author: {
      name: "Mina Torres",
      role: "Public Health Fellow"
    },
    publishedAt: "2026-02-02T10:30:00.000Z",
    readTimeMinutes: 5,
    metrics: {
      supports: 1434,
      comments: 62,
      shares: 230
    },
    tags: ["primary-care", "transit", "health-equity"],
    evidenceLinks: [
      {
        label: "County closure notices",
        url: "https://example.org/clinic-closures"
      }
    ],
    body: [
      "Parents and elderly residents now rely on two remaining facilities beyond direct bus routes. Missed appointments have increased according to community health workers.",
      "Local hospitals report a rise in non-emergency visits that could be handled by primary care clinics.",
      "Neighborhood groups are requesting temporary mobile health units and multilingual appointment hotlines."
    ],
    comments: [
      {
        id: "c-41",
        author: "Noah R.",
        content: "Can we include childcare barriers in the next story update?",
        upvotes: 19
      }
    ]
  },
  {
    id: "pst-005",
    slug: "surveillance-cameras-public-housing",
    title: "Residents Challenge Opaque AI Surveillance Rollout in Public Housing",
    summary:
      "A new camera pilot launched without clear consent notices, raising concerns about bias and retention policy transparency.",
    category: "Digital Rights",
    location: "Baltimore, MD",
    author: {
      name: "Imani Brooks",
      role: "Digital Rights Journalist"
    },
    publishedAt: "2026-01-18T17:15:00.000Z",
    readTimeMinutes: 9,
    metrics: {
      supports: 2898,
      comments: 204,
      shares: 845
    },
    tags: ["privacy", "algorithmic-accountability", "public-housing"],
    evidenceLinks: [
      {
        label: "City procurement memo",
        url: "https://example.org/ai-camera-memo"
      },
      {
        label: "Data retention policy request",
        url: "https://example.org/retention-request"
      }
    ],
    body: [
      "Residents first noticed installation teams in building lobbies before any public hearing notice reached tenant councils.",
      "Civil liberties groups argue that procurement documents do not specify independent bias audits or a maximum retention period for raw footage.",
      "Advocates are asking for pause-and-review measures, including opt-out mechanisms and plain-language notices in each building."
    ],
    comments: [
      {
        id: "c-51",
        author: "Kelly B.",
        content: "This should include a model notice template tenants can share at meetings.",
        upvotes: 56
      }
    ]
  },
  {
    id: "pst-006",
    slug: "rent-spike-near-transit-corridors",
    title: "Transit Corridor Upgrades Correlate With Sharp Rent Spikes in Legacy Neighborhoods",
    summary:
      "Residents compare new lease rates against pre-upgrade baselines and call for anti-displacement protections.",
    category: "Housing Justice",
    location: "Atlanta, GA",
    author: {
      name: "Priya Menon",
      role: "Housing Policy Analyst"
    },
    publishedAt: "2026-02-16T12:00:00.000Z",
    readTimeMinutes: 10,
    metrics: {
      supports: 3684,
      comments: 221,
      shares: 921
    },
    tags: ["tenant-rights", "zoning", "anti-displacement"],
    evidenceLinks: [
      {
        label: "Lease trend analysis",
        url: "https://example.org/lease-trends"
      },
      {
        label: "Council meeting testimony archive",
        url: "https://example.org/council-testimony"
      }
    ],
    body: [
      "Median rent rose by 21% in corridors surrounding newly upgraded transit stations, according to tenant-led data collection.",
      "Residents say relocation pressure is highest for long-term tenants on fixed incomes and families with school-aged children.",
      "Policy coalitions are requesting right-to-return guarantees and automatic legal aid referrals for eviction notices."
    ],
    comments: [
      {
        id: "c-61",
        author: "Wes A.",
        content: "Can someone map this against eviction filing data next?",
        upvotes: 39
      }
    ]
  }
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug) ?? null;
}
