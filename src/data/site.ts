export const profile = {
  name: 'Chi-Seng Lam',
  chineseName: '林智聲',
  title: 'Full Professor',
  email: 'cslam@um.edu.mo',
  affiliations: [
    'State Key Laboratory of Analog and Mixed-Signal VLSI',
    'Institute of Microelectronics',
    'Department of Electrical and Computer Engineering, Faculty of Science and Technology',
    'University of Macau'
  ],
  officialProfile: 'https://ime.um.edu.mo/people/cslam/',
  googleScholar: 'https://scholar.google.com/citations?user=DMeEBMIAAAAJ&hl=en',
  ieeeXplore: 'https://ieeexplore.ieee.org/author/37415720700',
  orcid: 'https://orcid.org/0000-0003-3669-6743',
  portraitSource: 'https://ime.um.edu.mo/wp-content/uploads/2019/01/71e651a1840b66ed83ac54d1024b1275.jpg'
};

export const scholarlyMetrics = {
  retrieved: '26 August 2026',
  scholar: {
    citations: '4,988',
    citationsSince2021: '3,261',
    hIndex: '38',
    i10Index: '107'
  },
  ieee: {
    publications: '175',
    citations: '3,270',
    journals: '90',
    conferences: '77'
  }
};

export const nav = [
  { href: '', label: 'Home' },
  { href: 'research/', label: 'Research' },
  { href: 'publications/', label: 'Publications' },
  { href: 'teaching/', label: 'Teaching' },
  { href: 'service/', label: 'Service' },
  { href: 'awards/', label: 'Awards' },
  { href: 'people/', label: 'People' },
  { href: 'memories/', label: 'Memories & Photos' },
  { href: 'openings-contact/', label: 'Openings / Contact' }
];

export const researchAreas = [
  {
    number: '01',
    title: 'Power Quality & Grid-Connected Conversion',
    text: 'Power quality compensators, hybrid active power filters, STATCOMs, grid-connected inverters, and control techniques for reliable electric power systems.',
    tags: ['Power quality', 'STATCOM', 'Smart grid']
  },
  {
    number: '02',
    title: 'Power Management Integrated Circuits',
    text: 'High-efficiency DC–DC converters, voltage reference circuits, and power-electronics controllers spanning low-power IoT to demanding energy systems.',
    tags: ['DC–DC converters', 'Voltage references', 'PMIC']
  },
  {
    number: '03',
    title: 'Renewable Energy & Wireless Power',
    text: 'Photovoltaic generation, inductive and wireless power transfer, and compact conversion architectures for electrification and sustainable energy.',
    tags: ['Photovoltaics', 'Wireless charging', 'Energy conversion']
  }
];

export const selectedPublications = [
  {
    year: '2026',
    title: 'A 555-µm² Digital Temperature Sensor Operating from −45 °C to 140 °C in 65 nm CMOS: On-Chip Thermal Management of AI Processors',
    authors: 'Y. Zhang, C.-W. U*, H. Yu, R. P. Martins, and C.-S. Lam*',
    venue: 'IEEE Transactions on Circuits and Systems I: Regular Papers, vol. 73, no. 11, pp. 7570–7582',
    type: 'Journal'
  },
  {
    year: '2026',
    title: 'A Fast-Slow Two-Module High Power Density DC–DC Solution with Transient and Efficiency Improvements',
    authors: 'J. Huang, Z. Tong, X. Mao, C.-S. Lam*, R. P. Martins, and Y. Lu*',
    venue: 'IEEE Journal of Solid-State Circuits, vol. 61, no. 6, pp. 2764–2774',
    type: 'Journal'
  },
  {
    year: '2026',
    title: 'A Wide-Output-Range High-Efficiency Wireless Power Transfer System Using a Cuk-Based Single-Stage Partial Power Conversion Architecture',
    authors: 'M. Wu, I.-W. Iam, Z. Huang*, and C.-S. Lam*',
    venue: 'IEEE Transactions on Power Electronics, vol. 41, no. 9, pp. 16643–16657',
    type: 'Journal'
  },
  {
    year: '2026',
    title: 'A Dual-Channel Wireless Charging System with Strong Anti-Misalignment Capability for Single or Dual Automated Guided Vehicles',
    authors: 'Y. Wu, I.-W. Iam*, Z. Yang, Z. Huang, and C.-S. Lam*',
    venue: 'IEEE Transactions on Industrial Electronics, vol. 73, no. 8, pp. 11386–11398',
    type: 'Journal'
  },
  {
    year: '2026',
    title: 'A Novel Three-Coil S-S-S Compensated IPT Converter with Seamless Compatibility for Multiple Receiver Types',
    authors: 'C.-F. Ieong, H.-W. Wong, I.-W. Iam, and C.-S. Lam*',
    venue: 'IEEE Transactions on Industrial Electronics, vol. 73, no. 4, pp. 5365–5375',
    type: 'Journal'
  },
  {
    year: '2026',
    title: 'A Cost-Effective Simultaneous Wireless Power and Data Transfer System with High-Rate Half-Duplex Communication',
    authors: 'Y. Luo, I.-W. Iam, Z. Yang, and C.-S. Lam*',
    venue: 'IEEE Transactions on Power Electronics, vol. 41, no. 1, pp. 1430–1446',
    type: 'Journal'
  },
  {
    year: '2025',
    title: 'A 20 MHz–1 MHz Dual-Loop Non-Uniform-Multi-Inductor Hybrid DC–DC Converter with Specified Inductor Current Allocation and Fast Transient Response',
    authors: 'J. Huang, X. Mao, Z. Tong, Z. Yu, W. Yang, C.-S. Lam, R. P. Martins, and Y. Lu',
    venue: 'IEEE International Solid-State Circuits Conference (ISSCC), San Francisco, CA, USA',
    type: 'Conference'
  },
  {
    year: '2025',
    title: 'A Dual-Inductor Quad-Path Hybrid Buck Converter (2L4PHB) With Reduced Inductor Current',
    authors: 'W.-L. Zeng, G. Cai, Y. Lu, S.-W. Sin, R. P. Martins, and C.-S. Lam*',
    venue: 'IEEE Journal of Solid-State Circuits, vol. 60, no. 9, pp. 3366–3378',
    type: 'Journal'
  },
  {
    year: '2025',
    title: 'Model and Data Hybrid Reinforcement Learning for Optimal Voltage–Current Control of Hybrid Active Power Filter',
    authors: 'C. Gong and C.-S. Lam*',
    venue: 'IEEE Transactions on Power Electronics, vol. 40, no. 9, pp. 12845–12857',
    type: 'Journal'
  },
  {
    year: '2024',
    title: 'Finite-Set Hybrid Model Predictive Control for a Thyristor-Controlled LC-Coupling Hybrid Active Power Filter',
    authors: 'W.-K. Sou, P.-I. Chan, C. Gong, and C.-S. Lam*',
    venue: 'IEEE Transactions on Industrial Electronics, vol. 71, no. 9, pp. 9994–10006',
    type: 'Journal'
  }
];

export const highlyCitedPublications = [
  {
    year: '2016',
    citations: '227',
    title: 'Analysis, Design, and Implementation of a Quasi-Proportional-Resonant Controller for a Multifunctional Capacitive-Coupling Grid-Connected Inverter',
    authors: 'T. Ye, N.-Y. Dai, C.-S. Lam, M.-C. Wong, and J. M. Guerrero',
    venue: 'IEEE Transactions on Industry Applications, vol. 52, no. 5, pp. 4269–4280'
  },
  {
    year: '2012',
    citations: '223',
    title: 'Adaptive DC-Link Voltage-Controlled Hybrid Active Power Filters for Reactive Power Compensation',
    authors: 'C.-S. Lam*, W.-H. Choi, M.-C. Wong, and Y.-D. Han',
    venue: 'IEEE Transactions on Power Electronics, vol. 27, no. 4, pp. 1758–1772'
  },
  {
    year: '2020',
    citations: '155',
    title: 'A Single-Stage Inductive-Power-Transfer Converter for Constant-Power and Maximum-Efficiency Battery Charging',
    authors: 'Z. Huang, C.-S. Lam, P.-I. Mak, R. P. Martins, S.-C. Wong, and C. K. Tse',
    venue: 'IEEE Transactions on Power Electronics, vol. 35, no. 9, pp. 8973–8984'
  },
  {
    year: '2012',
    citations: '149',
    title: 'Hysteresis Current Control of Hybrid Active Power Filters',
    authors: 'C.-S. Lam*, M.-C. Wong, and Y.-D. Han',
    venue: 'IET Power Electronics, vol. 5, no. 7, pp. 1175–1187'
  },
  {
    year: '2013',
    citations: '145',
    title: 'Analysis of DC-Link Voltage Controls in Three-Phase Four-Wire Hybrid Active Power Filters',
    authors: 'W.-H. Choi, C.-S. Lam, M.-C. Wong, and Y.-D. Han',
    venue: 'IEEE Transactions on Power Electronics, vol. 28, no. 5, pp. 2180–2191'
  }
];

export const awards = [
  ['2024', 'Macao Science and Technology Invention Award, Third Class'],
  ['2023', 'Gold Medal, 48th International Exhibition of Inventions Geneva'],
  ['2018', 'Macao Science and Technology Invention Award, Second Class'],
  ['2016', 'IEEE PES Chapter Outstanding Engineer Award'],
  ['2014', 'Macao Science and Technology Invention Award, Third Class'],
  ['2012', 'Macao Science and Technology R&D Award for Postgraduates (PhD)']
];

export const reviewerAwards = [
  '2024 IEEE Transactions on Power Electronics Outstanding Reviewer',
  '2024 IEEE Transactions on Industrial Electronics Distinguished Reviewer',
  '2024 IEEE Solid-State Circuits Society Outstanding Reviewer',
  '2022 IEEE Transactions on Industrial Electronics Distinguished Reviewer',
  '2021 IEEE Access Outstanding Associate Editor'
];

export const editorialRoles = [
  'IEEE Transactions on Power Electronics',
  'IEEE Transactions on Industrial Electronics',
  'IEEE Journal of Emerging and Selected Topics in Power Electronics',
  'IEEE Open Journal of the Industrial Electronics Society',
  'IEEE Access'
];
