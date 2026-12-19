export type AreaTier = 1 | 2 | 3;

export type Area = {
  slug: string;
  name: string;
  tier: AreaTier;
  minutes: number;
  built: boolean;
  local: string[];
  meta?: string;
  jobSlug?: string;
};

export const areas: Area[] = [
  {
    slug: "vancouver",
    name: "Vancouver",
    tier: 1,
    minutes: 60,
    built: true,
    jobSlug: "kitsilano-supply-line",
    meta: "Explore water damage restoration in Vancouver for houses, suites and strata properties. Learn about extraction, drying and repair options.",
    local: [
      "Water damage can spread between suites and into wall or floor cavities. For Vancouver homes and strata buildings, we assess affected areas and plan extraction and drying around access and safety. Call to discuss your situation.",
      "Houses, secondary suites and low-rise strata can present different access and drying problems. The source and the materials decide the plan.",
    ],
  },
  {
    slug: "burnaby",
    name: "Burnaby",
    tier: 1,
    minutes: 60,
    built: true,
    jobSlug: "burnaby-townhouse",
    meta: "Find water damage restoration services for Burnaby homes and strata buildings. Explore assessment, extraction and drying options.",
    local: [
      "Burnaby homes and strata buildings can involve stacked plumbing, shared access and more than one affected unit. Assessment starts with the source, the wet materials and who can authorise entry.",
      "An illustrative Burnaby stack-leak example is linked below. Rates for Metro Vancouver are on the pricing page.",
    ],
  },
  {
    slug: "new-westminster",
    name: "New Westminster",
    tier: 1,
    minutes: 60,
    built: true,
    jobSlug: "burnaby-townhouse",
    meta: "Find water damage restoration information for New Westminster properties, including extraction, drying and repair options.",
    local: [
      "New Westminster properties include houses, suites and apartment buildings. Water can travel through a sloped building as well as across a floor. Assessment looks at where it entered and which materials are wet.",
      "If you do not have keys, the building contact may need to coordinate access. Rates are on the Metro Vancouver pricing page.",
    ],
  },
  {
    slug: "north-vancouver",
    name: "North Vancouver",
    tier: 1,
    minutes: 60,
    built: true,
    jobSlug: "north-van-creek",
    meta: "Explore water damage restoration in North Vancouver, from initial assessment to drying and repairs. See local coverage information.",
    local: [
      "North Vancouver losses can involve crawl spaces, below-grade rooms and hillside runoff. The living space above can look dry while a lower area is wet.",
      "An illustrative crawl-space example is linked below. Drainage or retaining-wall work is not assumed as part of emergency drying.",
    ],
  },
  {
    slug: "west-vancouver",
    name: "West Vancouver",
    tier: 1,
    minutes: 60,
    built: true,
    jobSlug: "north-van-creek",
    meta: "Find water damage restoration services in West Vancouver. Review the response process, service options and how to contact Calder Restoration.",
    local: [
      "West Vancouver properties can include hillside houses, below-grade rooms and mechanical spaces under living areas. Access, the water source and the affected materials shape the assessment.",
      "Call to discuss coverage and the next step. Published Metro Vancouver rates are on the pricing page.",
    ],
  },
  {
    slug: "richmond",
    name: "Richmond",
    tier: 1,
    minutes: 60,
    built: true,
    jobSlug: "richmond-commercial",
    meta: "Explore water damage restoration in Richmond, including extraction and drying for affected properties. See local response information and contact details.",
    local: [
      "Water on a ground floor or in a crawl space can come from several sources. We assess the source and affected materials before recommending extraction and drying. For commercial properties, tell us about access and operating hours when you call.",
      "This page is about building restoration after water enters a property. It is not a civil dewatering service. An illustrative Richmond commercial example is linked below.",
    ],
  },
  { slug: "surrey", name: "Surrey", tier: 2, minutes: 90, built: false, local: [] },
  { slug: "coquitlam", name: "Coquitlam", tier: 2, minutes: 90, built: false, local: [] },
  { slug: "port-coquitlam", name: "Port Coquitlam", tier: 2, minutes: 90, built: false, local: [] },
  { slug: "port-moody", name: "Port Moody", tier: 2, minutes: 90, built: false, local: [] },
  { slug: "delta", name: "Delta", tier: 2, minutes: 90, built: false, local: [] },
  { slug: "white-rock", name: "White Rock", tier: 2, minutes: 90, built: false, local: [] },
  { slug: "langley", name: "Langley", tier: 3, minutes: 120, built: false, local: [] },
  { slug: "maple-ridge", name: "Maple Ridge", tier: 3, minutes: 120, built: false, local: [] },
  { slug: "pitt-meadows", name: "Pitt Meadows", tier: 3, minutes: 120, built: false, local: [] },
  { slug: "abbotsford", name: "Abbotsford", tier: 3, minutes: 120, built: false, local: [] },
];

export const builtAreas = areas.filter((a) => a.built);

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
