export interface NavItem {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'compass' | 'award';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: 'route' | 'waves' | 'droplets' | 'landmark' | 'mountain' | 'clipboard';
  capabilities: string[];
  deliverables: string[];
  standards: string;
}

export interface SectorItem {
  id: string;
  sector: string;
  tag: string;
  description: string;
  icon: 'route' | 'waves' | 'flame' | 'building' | 'anchor' | 'landmark';
}

export type ProjectCategory = 'All' | 'Roads' | 'Dams' | 'Flood Protection' | 'Bridges';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  year: string;
  valueRange: string;
  clientType: string;
  image: string;
  imageAlt: string;
  spanClass: string;
  summary: string;
  overview: string;
  scope: string[];
  challenge: string;
  solution: string;
  outcome: string;
  metrics: { label: string; value: string }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  icon: 'radar' | 'drafting' | 'truck' | 'hardHat' | 'checkCircle';
}

export interface WhyUsTile {
  id: string;
  title: string;
  description: string;
  icon: 'shieldCheck' | 'truck' | 'flask' | 'mapPin' | 'clock' | 'leaf';
  spanClass: string;
}

export interface IsoBadge {
  code: string;
  title: string;
  scope: string;
}

export interface LeaderMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  credentials: string;
  bio: string;
  silhouetteVariant: 'arch' | 'grid' | 'crest' | 'span';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  role: string;
  sector: string;
  projectType: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  body: string[];
  graphicVariant: 'hydrology' | 'asphalt' | 'geotech';
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  requirements: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_META = {
  companyFullName: 'Oman Roads and Dams Engineering LLC',
  shortName: 'ORD Engineering',
  domain: 'ordengineering.com',
  established: 2017,
  headquarters: 'Salalah, Sultanate Of Oman',
  workingHours: 'Sunday - Thursday, 07:30 - 16:30 GST',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Sectors', href: '#sectors' },
  { label: 'Process', href: '#process' },
  { label: 'QHSE', href: '#qhse' },
];

export const HERO_CONTENT = {
  eyebrow: "Engineering Oman's Infrastructure Since 2017",
  headlineWords: ['Building', 'the', 'Roads,', 'Dams', '&', 'Resilience', 'of', 'Oman.'],
  subheadline:
    'Heavy civil engineering and turnkey infrastructure contracting across the Sultanate, from mountain dual carriageways to high-capacity flood retention dams.',
  primaryCta: { label: 'Our Capabilities', href: '#services' },
  quickStats: [
    { value: '15+ Yrs', label: 'Operating in Oman' },
    { value: '850 km', label: 'Highways Delivered' },
    { value: '12', label: 'Dams & Flood Barriers' },
    { value: '3M+ Hrs', label: 'LTI-Free Operations' },
  ] as HeroStat[],
};

export const MARQUEE_ITEMS: string[] = [
  'Highways',
  'Dams',
  'Wadi Protection',
  'Bridges',
  'Culverts',
  'Earthworks',
  'Asphalt',
  'Geotechnical',
  'Quality Control',
  'HSE',
];

export const ABOUT_CONTENT = {
  eyebrow: 'About ORD Engineering',
  heading: 'Engineered for Oman’s Terrain, Built for Generations.',
  story: [
    'Founded in 2017, Oman Roads and Dams Engineering LLC (ORD Engineering) has grown into a premier civil infrastructure partner operating across every governorate of the Sultanate.',
    'Oman’s topography demands disciplined engineering: fractured ophiolite mountains, arid coastal sabkha flats, and flash-flood wadi catchments capable of carrying intense cyclonic runoff within hours. Our multidisciplinary teams combine international hydrological and structural standards with deep field experience across Al Hajar, Al Batinah, and Dhofar.',
  ],
  vision:
    'To stand as the Sultanate’s most dependable civil infrastructure contractor, setting the benchmark for hydrological resilience, road longevity, and safe field execution across the GCC.',
  mission:
    'To engineer and construct critical transport and water-retention assets on schedule and without safety compromise, while developing Omani technical talent and sustainable local supply chains.',
  image: '/src/assets/images/oman_heavy_earthworks_1796639511444.jpg',
  imageAlt:
    'ORD Engineering heavy earthmoving fleet excavating terraced rock benches along a mountain highway corridor in Oman at dusk',
  mdMessage: {
    quote:
      'Every kilometre of mountain carriageway and every cubic metre of dam concrete carries a public responsibility. We build infrastructure that holds steady when extreme weather puts the land to the test.',
    name: 'Eng. Hamad bin Salim Al Harthy',
    title: 'Founder & Managing Director',
    tenure: 'BSc Civil Engineering · 26 Years in GCC Heavy Infrastructure',
  },
  values: [
    {
      id: 'safety',
      title: 'Safety Without Compromise',
      description:
        'Zero-harm site discipline embedded in every lift plan, rock-blast protocol, and traffic management corridor.',
      icon: 'shield',
    },
    {
      id: 'integrity',
      title: 'Technical Integrity',
      description:
        'Transparent cost reporting, full material traceability from our in-house laboratory, and strict adherence to Omani highway and dam codes.',
      icon: 'compass',
    },
    {
      id: 'excellence',
      title: 'Enduring Excellence',
      description:
        'Precision grading, high-durability polymer-modified asphalt, and sulphate-resistant concrete mixes engineered for a 50-year service life.',
      icon: 'award',
    },
  ] as CoreValue[],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'roads-highways',
    number: '01',
    title: 'Road & Highway Construction',
    shortDescription:
      'Dual carriageways, mountain passes, urban arterials, and polymer-modified asphalt pavements engineered for heavy axle loads and Gulf heat.',
    fullDescription:
      'ORD Engineering executes full-corridor highway projects from greenfield desert alignments to steep Hajar Mountain rock-cut dualisations. Our dedicated paving spreads and automated batching facilities maintain tight flatness and compaction tolerances under extreme ambient temperatures.',
    icon: 'route',
    capabilities: [
      'Multi-lane dual carriageways and grade-separated interchanges',
      'Polymer-modified bitumen (PMB) wearing courses for high thermal resistance',
      'Heavy-haul industrial access roads and logistics corridors',
      'Intelligent road furniture, safety barriers, streetlighting, and signage',
    ],
    deliverables: [
      'Geometric alignment verification & 3D GPS machine-control grading models',
      'Sub-base, wet-mix macadam, and Marshall/Superpave asphalt test dossiers',
      'As-built corridor surveys & road safety audit clearances',
    ],
    standards: 'Oman Highway Design Standards · AASHTO · ASTM',
  },
  {
    id: 'dam-reservoir',
    number: '02',
    title: 'Dam & Reservoir Engineering',
    shortDescription:
      'Roller-compacted concrete (RCC), concrete arch, and rockfill recharge dams safeguarding downstream communities and aquifers.',
    fullDescription:
      'We construct flood-protection and groundwater-recharge dams engineered to withstand extreme cyclonic peak inflows. From foundation curtain grouting in fractured bedrock to precision spillway instrumentation, every phase is overseen by specialist hydraulic engineers.',
    icon: 'waves',
    capabilities: [
      'Roller-compacted concrete (RCC) and conventional mass-concrete dam bodies',
      'Zoned earthfill and rockfill embankments with clay or geomembrane cores',
      'Ogee spillways, stepped energy dissipators, and gated bottom outlets',
      'Foundation consolidation, curtain grouting, and piezometer telemetry',
    ],
    deliverables: [
      'Hydrological & geotechnical foundation readiness certification',
      'Concrete thermal control plans & full-lift compressive strength records',
      'Dam safety instrumentation commissioning & O&M manuals',
    ],
    standards: 'ICOLD Guidelines · USBR · BS EN Standards',
  },
  {
    id: 'wadi-flood',
    number: '03',
    title: 'Wadi Crossings & Flood Protection',
    shortDescription:
      'Engineered flood diversion channels, armoured concrete wadi causeways, and tiered gabion revetments built for flash-flood velocity.',
    fullDescription:
      'Oman’s seasonal wadis can transform arid basins into high-energy torrents in minutes. We design-build and construct comprehensive catchment protection networks that divert peak flows away from urban districts, highways, and industrial utilities.',
    icon: 'droplets',
    capabilities: [
      'Trapezoidal and rectangular reinforced concrete flood diversion channels',
      'Armoured Irish crossings, vented fords, and scour-protected aprons',
      'PVC-coated double-twist gabion mattresses and rip-rap slope armouring',
      'Check dams, silt traps, and urban stormwater attenuation basins',
    ],
    deliverables: [
      'HEC-RAS hydraulic validation & scour-depth protection drawings',
      'Armour-stone quarry certification & concrete durability testing',
      'Post-construction catchment drainage handover packages',
    ],
    standards: 'Oman Flood Protection Guidelines · CIRIA Rock Manual',
  },
  {
    id: 'bridges-culverts',
    number: '04',
    title: 'Bridges, Culverts & Drainage',
    shortDescription:
      'Prestressed concrete box-girder bridges, multi-cell wadi box culverts, and deep bored-pile foundations built to cross rugged valleys.',
    fullDescription:
      'Our structural teams deliver long-span wadi bridges and high-capacity multi-cell reinforced concrete culverts using both precast segmental erection and cast-in-situ balanced cantilever methodologies.',
    icon: 'landmark',
    capabilities: [
      'Post-tensioned box-girder and precast I-girder highway bridges',
      'Large-span multi-cell reinforced concrete wadi box culverts',
      'Deep bored cast-in-situ piling and rock-socketed pier foundations',
      'Elastomeric bearings, seismic expansion joints, and bridge rehabilitation',
    ],
    deliverables: [
      'Pile integrity testing (PIT) & static/dynamic load verification reports',
      'Post-tensioning stressing logs & grout trial approvals',
      'Full structural load-rating and durability certification',
    ],
    standards: 'AASHTO LRFD · Eurocode 2 · BS 5400',
  },
  {
    id: 'earthworks-geotech',
    number: '05',
    title: 'Earthworks & Geotechnical Services',
    shortDescription:
      'Controlled mountain rock blasting, deep slope stabilisation, sabkha ground improvement, and high-volume cut-and-fill grading.',
    fullDescription:
      'Heavy earthworks lie at the core of our operational strength. Backed by an owned fleet of excavators, rock breakers, articulated haulers, and mobile crushing plants, we execute complex cut-and-fill operations across mountainous and coastal terrains.',
    icon: 'mountain',
    capabilities: [
      'Controlled drill-and-blast rock excavation with vibration monitoring',
      'Rock bolting, shotcrete slope protection, and high-tensile catch fences',
      'Dynamic compaction and stone-column improvement for coastal sabkha soils',
      'On-site aggregate crushing, screening, and embankment earthworks',
    ],
    deliverables: [
      'Geotechnical borehole logs & kinematic slope stability audits',
      'Blast vibration compliance certificates & haulage logistics plans',
      'Plate load testing & nuclear densometer compaction profiles',
    ],
    standards: 'BS 6031 · ASTM Geotechnical Suite · ROP Blasting Regulations',
  },
  {
    id: 'project-management',
    number: '06',
    title: 'Project Management & Supervision',
    shortDescription:
      'Turnkey EPC delivery, FIDIC contract administration, BIM/4D scheduling, and independent QA/QC field supervision.',
    fullDescription:
      'We pair seasoned Omani and international project directors with Primavera P6 earned-value controls, 4D construction sequencing, and transparent client dashboards so multi-year civil contracts stay on budget and ahead of critical-path milestones.',
    icon: 'clipboard',
    capabilities: [
      'Design-Build & EPC civil infrastructure package management',
      'FIDIC Red and Yellow Book contract & commercial administration',
      'Utility corridor coordination and phased live-traffic diversions',
      'Independent QA/QC audits, HSE leadership, and commissioning handover',
    ],
    deliverables: [
      'Baseline & recovery Primavera P6 schedules with monthly EVM reporting',
      'Integrated BIM/GIS asset register & digital O&M handover archive',
      'Zero-snag practical completion and defects-liability management',
    ],
    standards: 'FIDIC · PMI PMBOK · ISO 9001 / 45001',
  },
];

export const SECTORS_SERVED: SectorItem[] = [
  {
    id: 'transport',
    sector: 'National Transport & Mobility',
    tag: 'Highways & Interchanges',
    description:
      'Strategic dual carriageways, mountain pass realignments, grade-separated interchanges, and regional arterial links engineered for long-term durability.',
    icon: 'route',
  },
  {
    id: 'water-flood',
    sector: 'Water Security & Flood Resilience',
    tag: 'Dams & Wadi Catchments',
    description:
      'Flood-retention arch and roller-compacted concrete dams, aquifer recharge basins, diversion channels, and armoured spillways protecting downstream communities.',
    icon: 'waves',
  },
  {
    id: 'energy-industrial',
    sector: 'Energy & Industrial Corridors',
    tag: 'Upstream & Heavy Haul',
    description:
      'Heavy-load desert access roads, remote earthworks, and industrial civil pads delivered under strict oil, gas, and energy-sector HSE governance.',
    icon: 'flame',
  },
  {
    id: 'urban-municipal',
    sector: 'Urban & Municipal Development',
    tag: 'Cities & Stormwater',
    description:
      'Urban carriageway upgrades, multi-cell stormwater drainage networks, live-traffic utility diversions, and resilient municipal road corridors.',
    icon: 'building',
  },
  {
    id: 'ports-logistics',
    sector: 'Ports, Free Zones & Logistics',
    tag: 'Freight & Coastal Civil',
    description:
      'High-axle-load freight pavements, coastal sabkha ground improvement, heavy terminal sub-bases, and perimeter flood protection works.',
    icon: 'anchor',
  },
  {
    id: 'public-access',
    sector: 'Public Utilities & Community Access',
    tag: 'All-Weather Connectivity',
    description:
      'Elevated wadi bridges, vented causeways, rural link roads, and protective civil structures safeguarding regional towns and traditional aflaj networks.',
    icon: 'landmark',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'al-hajar-arch-dam',
    title: 'Wadi Al-Mawrid Flood Protection Arch Dam',
    category: 'Dams',
    location: 'Al Dakhiliyah Governorate',
    year: '2025',
    valueRange: 'OMR 24M – 28M',
    clientType: 'A government water infrastructure authority',
    image: '/src/assets/images/oman_arch_dam_1796639508186.jpg',
    imageAlt:
      'Curved concrete arch flood-control dam illuminated by warm floodlights inside a rocky Hajar mountain gorge in Al Dakhiliyah, Oman',
    spanClass: 'md:col-span-2 lg:col-span-7',
    summary:
      'A 54-metre-high double-curvature concrete arch flood retention dam protecting 18,000 downstream residents and agricultural oases.',
    overview:
      'Situated in a steep limestone gorge in Al Dakhiliyah, the Wadi Al-Mawrid Dam was commissioned to attenuate 1-in-500-year cyclonic flash floods while facilitating controlled aquifer recharge for traditional aflaj irrigation networks downstream.',
    scope: [
      '142,000 m³ of chilled mass concrete placed in 1.8 m lifts with cooling coils',
      'Deep twin-row foundation curtain grouting down to 45 m into fractured bedrock',
      'Three-bay ogee spillway with reinforced stilling basin and radial sluice gates',
      'Automated piezometer, pendulum, and reservoir telemetry monitoring house',
    ],
    challenge:
      'Summer gorge temperatures regularly exceeded 46°C, creating severe thermal cracking risks in mass concrete pours, while narrow canyon access limited crane staging and haul truck turning radii.',
    solution:
      'ORD Engineering erected an on-site ice-flake concrete batching plant chilled to 14°C at discharge, executed night-shift concrete placement cycles, and installed a high-capacity overhead cableway system spanning the canyon walls.',
    outcome:
      'Completed six weeks ahead of schedule with zero thermal structural defects, achieving full hydraulic impoundment certification prior to the winter storm season.',
    metrics: [
      { label: 'Crest Height', value: '54 m' },
      { label: 'Storage Capacity', value: '18.5M m³' },
      { label: 'Concrete Volume', value: '142,000 m³' },
      { label: 'Safety Record', value: '0 LTIs' },
    ],
  },
  {
    id: 'jabal-pass-highway',
    title: 'Al-Sharqiyah Mountain Corridor Dualisation',
    category: 'Roads',
    location: 'Al Sharqiyah North Governorate',
    year: '2024',
    valueRange: 'OMR 31M – 35M',
    clientType: 'A national transport ministry',
    image: '/src/assets/images/oman_mountain_highway_1796639507148.jpg',
    imageAlt:
      'Six-lane dual carriageway curving through dark mountain cliffs in Al Sharqiyah, Oman, illuminated by amber highway lighting at twilight',
    spanClass: 'md:col-span-1 lg:col-span-5',
    summary:
      '42 km of six-lane mountain dual carriageway cutting transit times between interior wilayats and coastal logistics hubs by 38%.',
    overview:
      'Replacing a hazardous single-carriageway mountain pass, this strategic corridor upgrades freight and passenger connectivity across Al Sharqiyah with generous horizontal curves, climbing lanes, and integrated rockfall protection.',
    scope: [
      '4.8 million m³ of controlled mountain rock-cut excavation and engineered embankment',
      '42 km of three-lane dual carriageway with PG 76-10 polymer-modified asphalt',
      '19 reinforced concrete wadi culverts and 2 grade-separated interchanges',
      '64,000 m² of anchored wire-mesh and shotcrete slope stabilisation',
    ],
    challenge:
      'Maintaining uninterrupted live traffic flow for 14,000 daily vehicles and heavy port freight while performing high-altitude rock blasting adjacent to active overhead power transmission lines.',
    solution:
      'Implemented sequenced non-electric micro-delay blasting with real-time seismograph monitoring and built modular bypass carriageways that allowed work fronts to advance without daytime highway closures.',
    outcome:
      'Reduced corridor travel time by 38% and eliminated historical rockfall interruptions, receiving commendation for zero utility strikes across 30 months of construction.',
    metrics: [
      { label: 'Corridor Length', value: '42 km' },
      { label: 'Rock Cut Volume', value: '4.8M m³' },
      { label: 'Asphalt Laid', value: '390,000 t' },
      { label: 'Delivery', value: 'On Schedule' },
    ],
  },
  {
    id: 'wadi-sahtan-bridge',
    title: 'Wadi Al-Batinah Multi-Span Box-Girder Bridge',
    category: 'Bridges',
    location: 'Al Batinah South Governorate',
    year: '2024',
    valueRange: 'OMR 14M – 17M',
    clientType: 'A regional development authority',
    image: '/src/assets/images/oman_wadi_bridge_1796639507889.jpg',
    imageAlt:
      'Prestressed concrete box-girder highway bridge crossing a wide rocky wadi bed in Al Batinah South, Oman at dusk',
    spanClass: 'md:col-span-1 lg:col-span-5',
    summary:
      'A 480-metre post-tensioned viaduct spanning a major seasonal wadi floodplain to guarantee uninterrupted all-weather regional access.',
    overview:
      'Engineered to keep emergency and commercial links open during heavy wadi flows that previously severed coastal towns for days, this twin-deck box-girder crossing elevates traffic 18 metres above the 100-year flood watermark.',
    scope: [
      'Twelve 40 m post-tensioned concrete box-girder spans over dual decks',
      '96 bored cast-in-situ piles (1.5 m diameter) socketed 22 m into dense conglomerate',
      'Hydrodynamic flared concrete piers with sacrificial rock-armour scour collars',
      '1.4 km of elevated approach embankments and storm drainage outfalls',
    ],
    challenge:
      'Alluvial boulders up to 2.5 metres in diameter and variable perched water tables in the wadi bed complicated deep foundation drilling and casing stability.',
    solution:
      'Deployed high-torque rotary piling rigs equipped with core barrels and bentonite slurry support, paired with accelerated precast pier-cap formwork that cut substructure cycle times by 24%.',
    outcome:
      'Successfully withstood two major winter wadi surge events during its first year in service with zero pier scour or traffic disruption.',
    metrics: [
      { label: 'Total Span', value: '480 m' },
      { label: 'Bored Piles', value: '96 Units' },
      { label: 'Flood Clearance', value: '18.0 m' },
      { label: 'Design Life', value: '100 Years' },
    ],
  },
  {
    id: 'salalah-flood-channel',
    title: 'Dhofar Coastal Flood Diversion & Gabion Network',
    category: 'Flood Protection',
    location: 'Dhofar Governorate',
    year: '2023',
    valueRange: 'OMR 19M – 22M',
    clientType: 'A municipal urban resilience programme',
    image: '/src/assets/images/oman_flood_channel_1796639510216.jpg',
    imageAlt:
      'Engineered reinforced concrete flood diversion channel with energy-dissipation baffles and tiered gabion retaining walls in Dhofar, Oman',
    spanClass: 'md:col-span-2 lg:col-span-7',
    summary:
      '11.6 km of reinforced concrete diversion channels, baffle basins, and stepped gabion revetments safeguarding coastal industrial zones.',
    overview:
      'Following intense tropical cyclone rainfall in southern Oman, ORD Engineering delivered an integrated hydraulic channel network routing mountain runoff safely around residential districts and port access roads straight to the Arabian Sea.',
    scope: [
      '11.6 km of concrete-lined trapezoidal channels up to 34 m wide',
      'Stepped energy-dissipation chutes and reinforced baffle-block stilling basins',
      '85,000 m³ of marine-grade PVC-coated stone gabion retaining terraces',
      'Six heavy-load multi-cell box culvert crossings for arterial utilities',
    ],
    challenge:
      'High coastal groundwater salinity and monsoon Khareef mist demanded exceptional concrete durability and continuous dewatering across 11 kilometres of deep trenching.',
    solution:
      'Specified micro-silica sulphate-resistant concrete mixes with epoxy-coated reinforcement, backed by mobile slip-form canal pavers and well-point dewatering crews working in modular 400 m sections.',
    outcome:
      'Increased peak discharge capacity to 1,450 m³/s, protecting over 24 km² of urban and logistics land during subsequent cyclone alerts.',
    metrics: [
      { label: 'Channel Length', value: '11.6 km' },
      { label: 'Peak Capacity', value: '1,450 m³/s' },
      { label: 'Gabion Volume', value: '85,000 m³' },
      { label: 'Protected Area', value: '24 km²' },
    ],
  },
  {
    id: 'muscat-viaduct-interchange',
    title: 'Al-Batinah Gateway Multi-Level Interchange',
    category: 'Bridges',
    location: 'Muscat Governorate',
    year: '2025',
    valueRange: 'OMR 27M – 32M',
    clientType: 'A government ministry',
    image: '/src/assets/images/oman_interchange_viaduct_1796639584380.jpg',
    imageAlt:
      'Sweeping curved multi-level concrete highway interchange and illuminated elevated viaduct near Muscat, Oman at twilight',
    spanClass: 'md:col-span-2 lg:col-span-7',
    summary:
      'Three-level free-flow curved viaduct interchange eliminating peak-hour bottlenecks along Muscat’s western arterial corridor.',
    overview:
      'Connecting the capital’s expressway spine with expanding commercial districts and port feeder routes, this landmark three-tier interchange integrates curved post-tensioned ramps with high-efficiency LED illumination and stormwater attenuation.',
    scope: [
      '1.9 km of elevated curved concrete viaduct decks across four directional ramps',
      'High-mast architectural lighting, overhead gantries, and ITS traffic sensors',
      'Major diversion of 132 kV power cables, fibre ducts, and potable water mains',
      '6.5 km of rehabilitated collector-distributor carriageways and storm drains',
    ],
    challenge:
      'Constructing tight-radius elevated ramps directly above one of Muscat’s busiest commuter expressways with strict night-only lane possession windows.',
    solution:
      'Adopted precast match-cast segmental viaduct assembly erected via overhead launching gantries during four-hour overnight traffic holds, cutting live-roadway disruption by over 70%.',
    outcome:
      'Increased interchange throughput by 65% and reduced peak commuter queue times from 28 minutes to under 4 minutes.',
    metrics: [
      { label: 'Elevated Decks', value: '1.9 km' },
      { label: 'Throughput Gain', value: '+65%' },
      { label: 'Utility Diversions', value: '18 Lines' },
      { label: 'Quality Score', value: '99.4%' },
    ],
  },
  {
    id: 'ad-dhahirah-energy-road',
    title: 'Ad Dhahirah Heavy-Haul Energy Access & Wadi Works',
    category: 'Roads',
    location: 'Ad Dhahirah Governorate',
    year: '2023',
    valueRange: 'OMR 16M – 19M',
    clientType: 'A leading energy operator',
    image: '/src/assets/images/oman_heavy_earthworks_1796639511444.jpg',
    imageAlt:
      'Heavy yellow excavators and haul trucks performing deep rock-cut highway earthworks in Ad Dhahirah, Oman at dusk',
    spanClass: 'md:col-span-1 lg:col-span-5',
    summary:
      '68 km of heavy-duty desert and piedmont access highway engineered for 180-tonne abnormal energy sector transport loads.',
    overview:
      'Built to link remote upstream energy fields with the national highway network in Ad Dhahirah, this project combined deep rock-cut earthworks, high-modulus asphalt pavements, and 14 armoured wadi crossings.',
    scope: [
      '68 km of 11 m wide heavy-load carriageway designed for 40M ESALs',
      '14 reinforced concrete vented wadi causeways with scour cut-off walls',
      '3.1 million m³ of cut-and-fill earthworks using on-site crushed aggregate',
      'Solar-powered hazard beacons, wildlife fencing, and weigh-bridge laybys',
    ],
    challenge:
      'Remote arid site conditions 110 km from the nearest municipal supply base, requiring self-sufficient water, aggregate, power, and camp logistics under rigorous oil-and-gas HSE rules.',
    solution:
      'Mobilised a self-contained mobile crushing plant, asphalt drum-mix unit, and certified field laboratory directly on site, maintaining 100% road-safety compliance with IVMS-monitored haul fleets.',
    outcome:
      'Delivered 1.2 million safe man-hours without a single recordable incident and cut heavy-rig mobilisation costs for the operator by 31%.',
    metrics: [
      { label: 'Road Length', value: '68 km' },
      { label: 'Wadi Crossings', value: '14' },
      { label: 'Safe Man-Hours', value: '1.2M' },
      { label: 'Omanisation', value: '44%' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Feasibility & Survey',
    subtitle: 'Topographic, Hydrological & Geotechnical Mapping',
    description:
      'Every contract starts on the ground. Our survey and geotechnical engineers conduct LiDAR drone topography, borehole core sampling, wadi catchment hydrology modelling, and utility corridor verification to eliminate subsurface surprises before mobilisation.',
    deliverable: 'Geotechnical Baseline & 3D Corridor Model',
    icon: 'radar',
  },
  {
    number: '02',
    title: 'Design & Engineering',
    subtitle: 'Structural Detailing, Hydraulics & Value Engineering',
    description:
      'Using BIM coordination, finite-element structural analysis, and HEC-RAS flood simulations, our technical office produces shop drawings, mix designs, and constructability optimisations aligned with Oman Highway and ICOLD dam standards.',
    deliverable: 'Approved IFC Drawings & Value-Engineered BoQ',
    icon: 'drafting',
  },
  {
    number: '03',
    title: 'Procurement & Mobilisation',
    subtitle: 'Fleet Readiness, Quarry Sourcing & Camp Logistics',
    description:
      'We deploy our owned heavy earthmoving fleet, mobile crushing plants, and concrete batching units while locking in vetted GCC steel, bitumen, and geotechnical material supply chains to safeguard critical-path schedules.',
    deliverable: 'Mobilised Site Compound & ITP Readiness',
    icon: 'truck',
  },
  {
    number: '04',
    title: 'Construction & Quality Control',
    subtitle: 'Precision Execution Under Strict HSE & Lab Verification',
    description:
      'Site engineers execute rock cuts, structural pours, and paving spreads with GPS machine control while our in-house materials laboratory verifies every soil layer, concrete cube, and asphalt core under continuous HSE supervision.',
    deliverable: 'Full QA/QC Traceability & Milestone Sign-Off',
    icon: 'hardHat',
  },
  {
    number: '05',
    title: 'Handover & Maintenance',
    subtitle: 'Commissioning, As-Built Archives & Asset Care',
    description:
      'Prior to practical completion, we conduct hydraulic stress tests, road-roughness laser profiling, and joint authority inspections, followed by structured defects-liability care and long-term preventive infrastructure maintenance.',
    deliverable: 'Digital As-Built Dossier & O&M Handover',
    icon: 'checkCircle',
  },
];

export const WHY_US_TILES: WhyUsTile[] = [
  {
    id: 'safety-culture',
    title: 'Safety-First Field Culture',
    description:
      'Daily pre-task briefings, stop-work authority for every crew member, IVMS fleet telemetry, and full compliance with high-risk oil, gas, and national infrastructure HSE mandates.',
    icon: 'shieldCheck',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
  {
    id: 'modern-fleet',
    title: 'Owned Modern Heavy Fleet',
    description:
      'GPS-guided graders, hydraulic excavators, articulated dumpers, asphalt pavers, and mobile crushers maintained in our Barka workshop for dependable field readiness.',
    icon: 'truck',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'testing-lab',
    title: 'In-House Materials Testing Lab',
    description:
      'Equipped for Marshall and Superpave asphalt verification, aggregate abrasion, concrete durability, and Proctor compaction testing, eliminating third-party bottlenecks.',
    icon: 'flask',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'local-expertise',
    title: 'Local Expertise & Omanisation',
    description:
      'Deep familiarity with Omani wadi hydrology, mountain geology, and regional permitting, paired with structured graduate training for young Omani civil engineers.',
    icon: 'mapPin',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'on-time',
    title: 'Disciplined Schedule Control',
    description:
      'Earned-value Primavera P6 tracking, proactive utility diversion planning, and vertically integrated batching capacity ensure critical milestones hold firm.',
    icon: 'clock',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'sustainability',
    title: 'Environmental & Resource Stewardship',
    description:
      'Reclaimed asphalt pavement reuse, closed-loop batching water recycling, dust suppression, and careful preservation of natural aflaj and wadi ecosystems.',
    icon: 'leaf',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
];

export const QHSE_CONTENT = {
  eyebrow: 'QHSE & Management Standards',
  heading: 'Zero Harm. Verified Quality. Environmental Stewardship.',
  intro:
    'Infrastructure built in extreme desert and mountain environments leaves no margin for shortcuts. Our Integrated Management System governs every quarry, concrete plant, and active highway corridor under independently audited international standards.',
  pillars: [
    {
      title: 'Quality Assurance',
      detail:
        'Stage-gate Inspection & Test Plans (ITPs) backed by our central Muscat materials laboratory and digital non-conformance tracking.',
    },
    {
      title: 'Health & Safety',
      detail:
        'Heat-stress mitigation protocols, certified lifting & rock-blasting controls, and defensive driving telemetry across every project vehicle.',
    },
    {
      title: 'Environmental Protection',
      detail:
        'Sediment containment along active wadi corridors, fuel bunding, acoustic blast monitoring, and minimal-footprint quarry rehabilitation.',
    },
  ],
  certifications: [
    {
      code: 'ISO 9001',
      title: 'Quality Management System',
      scope: 'Civil Engineering, Roadworks, Dams & Structural Contracting',
    },
    {
      code: 'ISO 14001',
      title: 'Environmental Management System',
      scope: 'Sustainable Site Operations, Waste & Catchment Protection',
    },
    {
      code: 'ISO 45001',
      title: 'Occupational Health & Safety',
      scope: 'Zero-Incident Field Safety & Heavy Plant Governance',
    },
  ] as IsoBadge[],
};

export const TEAM_MEMBERS: LeaderMember[] = [
  {
    id: 'hamad-al-harthy',
    name: 'Eng. Hamad Al Harthy',
    role: 'Managing Director & Founder',
    tenure: '26 Years Experience',
    credentials: 'BSc Civil Engineering · Chartered Project Leader',
    bio: 'Founded ORD Engineering in 2017 after leading major highway and wadi infrastructure packages across Oman. Oversees corporate strategy, key client partnerships, and national Omanisation initiatives.',
    silhouetteVariant: 'arch',
  },
  {
    id: 'tariq-al-balushi',
    name: 'Eng. Tariq Al Balushi',
    role: 'Director of Operations',
    tenure: '21 Years Experience',
    credentials: 'MEng Structural & Highway Engineering',
    bio: 'Directs field execution, plant logistics, and multi-corridor scheduling across all active governorate projects. Specialist in mountainous dual carriageway construction and bridge launch engineering.',
    silhouetteVariant: 'grid',
  },
  {
    id: 'dr-nadia-al-kindi',
    name: 'Dr. Nadia Al Kindi',
    role: 'Head of Hydrology & Dam Engineering',
    tenure: '17 Years Experience',
    credentials: 'PhD Hydraulic & Geotechnical Engineering',
    bio: 'Leads technical design reviews, RCC thermal modelling, and cyclonic wadi flood protection hydraulics. Author of regional technical papers on arid-zone recharge dam resilience.',
    silhouetteVariant: 'crest',
  },
  {
    id: 'khalid-al-maamari',
    name: 'Eng. Khalid Al Maamari',
    role: 'QHSE & Technical Assurance Director',
    tenure: '19 Years Experience',
    credentials: 'MSc Construction Management · NEBOSH Diploma',
    bio: 'Architect of ORD Engineering’s Integrated Management System and central testing laboratory, steering the company past 3 million consecutive safe man-hours.',
    silhouetteVariant: 'span',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'ORD Engineering demonstrated rare composure when extreme rock geology threatened our mountain corridor timeline. Their blasting engineering, traffic diversion discipline, and laboratory transparency kept the entire programme six weeks ahead of our critical milestone.',
    role: 'Project Director, National Highway Expansion Programme',
    sector: 'Transport Infrastructure · Al Sharqiyah',
    projectType: '42 km Dual Carriageway Package',
  },
  {
    id: 't2',
    quote:
      'Delivering a chilled mass-concrete arch dam in summer canyon temperatures requires serious technical depth, not just manpower. Their on-site batching controls and instrumentation commissioning met every international dam-safety audit without a single major non-conformance.',
    role: 'Chief Hydraulic Advisor, Regional Water & Flood Authority',
    sector: 'Water & Flood Resilience · Al Dakhiliyah',
    projectType: 'Arch Flood-Control Dam',
  },
  {
    id: 't3',
    quote:
      'Our upstream operations require contractors who treat HSE as non-negotiable. ORD Engineering mobilised a remote 68-kilometre heavy-haul road with full IVMS road safety compliance, zero recordable incidents, and exemplary local community engagement.',
    role: 'Head of Infrastructure Delivery, Leading Energy Operator',
    sector: 'Energy Corridor Civil Works · Ad Dhahirah',
    projectType: 'Heavy-Haul Access & 14 Wadi Crossings',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'climate-resilient-wadis',
    title: 'Designing Wadi Protection for Extreme Cyclonic Runoff in Oman',
    date: 'October 14, 2026',
    category: 'Hydraulic Engineering',
    readTime: '5 min read',
    excerpt:
      'How updated probable maximum precipitation models, stepped spillways, and gabion scour aprons are reshaping flood resilience across Oman’s coastal plains.',
    graphicVariant: 'hydrology',
    body: [
      'Over the past decade, Arabian Sea tropical systems have demonstrated that historical 50-year return-period assumptions are no longer sufficient for critical transport corridors and coastal catchments in the Sultanate.',
      'At ORD Engineering, our hydraulic and geotechnical units increasingly pair updated 1-in-200 and 1-in-500-year hydrological hydrographs with robust physical energy dissipation. Rather than relying on smooth concrete channels alone, stepped chutes and reinforced baffle blocks significantly reduce flow velocity before runoff enters urban drainage outfalls.',
      'Equally decisive is scour protection at bridge piers and culvert wingwalls. Deep concrete cut-off aprons combined with PVC-coated stone gabion mattresses absorb turbulent bed erosion while preserving natural groundwater infiltration downstream.',
    ],
  },
  {
    id: 'polymer-asphalt-gcc',
    title: 'Extending Highway Pavement Life Under 50°C Gulf Summer Temperatures',
    date: 'August 28, 2026',
    category: 'Pavements & Materials',
    readTime: '4 min read',
    excerpt:
      'Field data from our Muscat materials testing lab on polymer-modified bitumen performance, rutting resistance, and reclaimed asphalt integration.',
    graphicVariant: 'asphalt',
    body: [
      'Surface pavement temperatures on exposed Omani highways routinely surpass 72°C during peak summer afternoons. Combined with heavy freight axle loads descending from mountain quarries and port corridors, conventional bitumen binders face accelerated rutting and thermal fatigue.',
      'Through systematic Superpave performance grading and SBS polymer-modified bitumen (PMB) trials at our in-house testing laboratory, ORD Engineering achieves markedly higher rutting resistance while maintaining low-temperature thermal elasticity across high-elevation passes.',
      'We are also scaling controlled reclaimed asphalt pavement (RAP) incorporation up to 35% in base layers, lowering virgin aggregate demand and embodied carbon without compromising Marshall stability or density benchmarks.',
    ],
  },
  {
    id: 'omanisation-civil-graduates',
    title: 'Advancing Omani Civil Engineering Talent Through Structured Field Rotations',
    date: 'June 19, 2026',
    category: 'People & Community',
    readTime: '3 min read',
    excerpt:
      'Inside ORD Engineering’s 18-month graduate engineering rotation spanning geotechnical labs, structural surveying, and live dam site supervision.',
    graphicVariant: 'geotech',
    body: [
      'Building durable national infrastructure depends on nurturing the next generation of Omani engineering leaders. Since 2018, ORD Engineering’s Graduate Field Academy has paired university civil and geotechnical graduates directly with senior resident engineers.',
      'Participants rotate across four core operational pillars: materials quality control in our Muscat laboratory, 3D GPS topographic surveying, Primavera project controls, and active site supervision on highway and flood-protection works.',
      'Today, alumni of the programme lead structural packages, manage regional fleet operations, and drive our 42% Omanisation milestone across technical and supervisory grades.',
    ],
  },
];

export const CAREER_OPENINGS: CareerRole[] = [
  {
    id: 'civil-engineer',
    title: 'Senior Civil Engineer: Highways & Earthworks',
    department: 'Project Operations',
    location: 'Muscat / Al Sharqiyah',
    type: 'Full-Time · Permanent',
    experience: '7+ Years Experience',
    summary:
      'Lead geometric execution, earthworks mass-haul coordination, and subcontractor supervision on multi-lane dual carriageway packages.',
    requirements: [
      'BSc in Civil Engineering with proven GCC highway contracting track record',
      'Fluency in Oman Highway Design Standards, Civil 3D, and ITP documentation',
      'Strong commercial awareness and multi-crew site leadership',
    ],
  },
  {
    id: 'site-foreman',
    title: 'General Site Foreman: Structures & Culverts',
    department: 'Field Execution',
    location: 'Al Dakhiliyah Governorate',
    type: 'Full-Time · Site-Based',
    experience: '8+ Years Experience',
    summary:
      'Direct formwork, reinforcement fixing, and mass-concrete pour crews across wadi bridges, multi-cell box culverts, and flood walls.',
    requirements: [
      'Extensive hands-on experience with heavy civil concrete structures',
      'Ability to interpret complex structural reinforcement and post-tensioning drawings',
      'Demonstrated commitment to zero-incident daily toolbox supervision',
    ],
  },
  {
    id: 'qaqc-inspector',
    title: 'QA/QC Civil Inspector: Asphalt & Concrete',
    department: 'Technical Assurance',
    location: 'Muscat & Project Sites',
    type: 'Full-Time · Permanent',
    experience: '5+ Years Experience',
    summary:
      'Oversee field density tests, batching plant audits, concrete durability sampling, and consultant inspection requests (WIRs).',
    requirements: [
      'Diploma or BSc in Civil Engineering with ISO 9001 internal auditor familiarity',
      'Hands-on command of ASTM/BS testing procedures for soils, concrete, and asphalt',
      'Detailed reporting accuracy and clear client-consultant coordination',
    ],
  },
  {
    id: 'hse-officer',
    title: 'HSE Officer: Heavy Infrastructure',
    department: 'QHSE',
    location: 'Ad Dhahirah / Al Batinah',
    type: 'Full-Time · Site-Based',
    experience: '5+ Years Experience',
    summary:
      'Enforce excavation safety, lifting plans, heat-stress protocols, and road-traffic management compliance on live civil corridors.',
    requirements: [
      'NEBOSH IGC certification and ISO 45001 field implementation experience',
      'Experience with energy-sector or ministry civil contracting HSE standards',
      'Omani nationals strongly encouraged to apply',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What types and contract sizes of projects does ORD Engineering undertake?',
    answer:
      'ORD Engineering executes heavy civil infrastructure contracts ranging from OMR 2 million specialist wadi protection and bridge rehabilitation packages up to OMR 40 million+ turnkey dual carriageways, interchanges, and flood-control dams across all governorates of Oman.',
  },
  {
    question: 'Do you operate under Design-Build (EPC) as well as Build-Only FIDIC contracts?',
    answer:
      'Yes. We regularly deliver traditional re-measurable FIDIC Red Book tenders for public-sector and energy clients, as well as Design-Build FIDIC Yellow Book packages in collaboration with accredited hydraulic and highway design consultancies.',
  },
  {
    question: 'How does ORD Engineering manage concrete and asphalt quality in extreme summer heat?',
    answer:
      'We operate chilled concrete batching plants with ice-flaking and insulated transit mixers for mass pours, schedule critical placements during cooler overnight windows, specify polymer-modified binders for high-stress pavements, and verify every batch in our central Muscat materials testing laboratory.',
  },
  {
    question: 'Does the company own its heavy earthmoving and paving fleet?',
    answer:
      'Yes. Over 85% of our core earthmoving, rock-breaking, grading, hauling, crushing, and asphalt paving equipment is company-owned and maintained at our central plant workshop in Barka, ensuring rapid mobilisation and reliable schedule control.',
  },
  {
    question: 'How do you handle live traffic diversions and utility protection on urban corridors?',
    answer:
      'Before breaking ground, our technical office performs electromagnetic utility scanning, trial-pit verification, and phased Traffic Management Plan approvals. We coordinate closely with local utilities and authorities to keep commuter corridors safe and flowing throughout construction.',
  },
  {
    question: 'How can prospective clients or tender boards request a technical prequalification dossier?',
    answer:
      'Our estimating and prequalification team provides our company profile, plant register, and relevant project experience sheets upon formal request.',
  },
];

export const CTA_CONTENT = {
  eyebrow: 'Start a Technical Discussion',
  heading: 'Have a project in mind?',
  description:
    'Whether preparing a public tender, evaluating wadi flood protection, or planning an industrial road corridor in Oman, our senior civil engineers are ready to review your requirements.',
  buttonLabel: 'Request a Proposal',
};

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you submit an inquiry or newsletter request on ordengineering.com, Oman Roads and Dams Engineering LLC collects only the details you voluntarily provide.',
      },
      {
        heading: '2. Purpose & Processing',
        body: 'Submitted details are used strictly to evaluate project inquiries, prepare prequalification responses, or share periodic technical updates. We do not sell, lease, or trade contact information with third parties.',
      },
      {
        heading: '3. Data Protection & Retention',
        body: 'Records are managed in accordance with the Personal Data Protection Law of the Sultanate of Oman (Royal Decree 6/2022). You may request access to, correction of, or deletion of your inquiry data at any time through our official corporate channels.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: '1. Informational Scope',
        body: 'All technical descriptions, project profiles, and engineering insights published on this website are provided by Oman Roads and Dams Engineering LLC for general corporate information and do not constitute a binding commercial tender or engineering specification.',
      },
      {
        heading: '2. Intellectual Property',
        body: 'The ORD Engineering wordmark, brand identity, technical diagrams, and written content on this site remain the property of Oman Roads and Dams Engineering LLC and may not be reproduced for commercial solicitation without prior written consent.',
      },
      {
        heading: '3. Governing Law',
        body: 'Use of this website is governed by the applicable laws and commercial regulations of the Sultanate of Oman, with jurisdiction vested in the competent courts of Muscat.',
      },
    ],
  },
};
