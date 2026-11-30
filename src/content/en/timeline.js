// timeline events - oldest to newest
// type controls the color of the marker - regulation, development, community, or today
// every event checked against its source on 2026-11-30

export const timeline = [
  {
    date: 'July 2026',
    type: 'regulation',
    title: 'Draft rules sent to City Council',
    body: 'On July 15, the city’s planning director sent council a proposed ordinance that would, for the first time, set specific rules for data centers.',
    source: { label: 'City of Bethlehem', url: 'https://www.bethlehem-pa.gov/getmedia/bf27acda-f8a6-4c53-8ec3-d13633d1cf45/PH1-Director-of-Planning-and-Zoning-Zoning-Text-Amendment-Data-Centers.pdf' },
  },
  {
    date: 'August 2026',
    type: 'development',
    title: 'Route 22 data center proposed',
    body: 'On Aug. 13, Boyle Construction, Paxos, and Tensor IQ submitted plans for a two-story data center at 2184 Industrial Drive, next to Route 22.',
    source: { label: 'WFMZ 69News', url: 'https://www.wfmz.com/business/developers-tout-industry-changing-double-decker-data-center-proposed-for-bethlehem/article_a646309b-3fc4-46e0-b374-fd4149a305c1.html' },
  },
  {
    date: 'August 2026',
    type: 'regulation',
    title: 'Governor signs data center executive order',
    body: 'Under the Aug. 18 order, the state will not issue permits until a project has all required local approvals, and nondisclosure agreements on data center projects are not allowed.',
    source: { label: 'Commonwealth of Pennsylvania', url: 'https://www.pa.gov/governor/newsroom/2026-press-releases/governor-shapiro-signs-executive-order-on-data-center-developmen' },
  },
  {
    date: 'August 2026',
    type: 'regulation',
    title: 'Planning Commission advances the rules',
    body: 'The Bethlehem Planning Commission advanced the zoning changes and sent them to City Council for a public hearing.',
    source: { label: 'WFMZ 69News', url: 'https://www.wfmz.com/news/area/lehighvalley/northampton-county/bethlehem-area/bethlehem-planners-forward-new-data-center-regulations/article_e388ae42-cd35-4856-ad71-6dbf27025348.html' },
  },
  {
    date: 'August 2026',
    type: 'community',
    title: 'Nearby Air Products project is stopped',
    body: 'Air Products did not appeal Upper Macungie’s rejection of its data center, ending a months-long fight.',
    source: { label: 'Lehigh Valley Public Media', url: 'https://www.lehighvalleypublicmedia.org/news/all/air-products-abandons-plan-for-data-center-at-former-upper-macungie-headquarters/' },
  },
  {
    date: 'August 2026',
    type: 'community',
    title: 'Residents rally across the Lehigh Valley',
    body: 'Lehigh Valley Stands Up and the Lehigh Valley DSA hosted a community conversation about AI data centers and their effects on communities.',
    source: { label: 'The Brown and White', url: 'https://thebrownandwhite.com/2026/09/01/local-groups-host-discussion-on-lehigh-valley-data-centers/' },
  },
  {
    date: 'September 2026',
    type: 'development',
    title: 'Regional planners review the project',
    body: 'The Lehigh Valley Planning Commission reviewed the Bethlehem proposal along with one in Allentown.',
    source: { label: 'LehighValleyLive (via Yahoo News)', url: 'https://www.yahoo.com/news/articles/latest-planning-reviews-data-center-103116141.html' },
  },
  {
    date: 'October 2026',
    type: 'regulation',
    title: 'First vote on new regulations',
    body: 'On Oct. 6, after a public hearing at a meeting that ran nearly four hours, council passed the amendments 7-0.',
    source: { label: 'The Brown and White', url: 'https://thebrownandwhite.com/2026/10/07/bethlehem-city-council-holds-public-hearing-on-data-centers-and-passes-zoning-ordinance-amendments/' },
  },
  {
    date: 'October 2026',
    type: 'community',
    title: 'Residents fill Town Hall for the hearing',
    body: 'Residents filled the seats and hallways of the Town Hall rotunda to take part in the public hearing.',
    source: { label: 'The Brown and White', url: 'https://thebrownandwhite.com/2026/10/07/bethlehem-city-council-holds-public-hearing-on-data-centers-and-passes-zoning-ordinance-amendments/' },
  },
  {
    date: 'October 2026',
    type: 'regulation',
    title: 'Final approval',
    body: 'On Oct. 20, council gave final approval 6-1, making these Bethlehem’s first zoning standards for data centers.',
    source: { label: 'Lehigh Daily News', url: 'https://lehighdaily.com/bethlehem-passes-data-center-limits-6-1-but-two-proposals-get-in-under-old-rules/' },
  },
  {
    date: 'October 2026',
    type: 'development',
    title: 'A second proposal comes in',
    body: 'City staff told council that a second proposal, filed Oct. 5 by Bethlehem Earth LP for a site on Commerce Center Boulevard, came in before the vote and will also be reviewed under the old rules.',
    source: { label: 'Lehigh Daily News', url: 'https://lehighdaily.com/bethlehem-passes-data-center-limits-6-1-but-two-proposals-get-in-under-old-rules/' },
  },
  {
    date: 'November 2026',
    type: 'today',
    title: 'Planning Commission approves the Route 22 data center plan',
    body: 'On Nov. 12, the Planning Commission voted 5-0 to approve the plan, with conditions, after about 30 residents spoke against it and none spoke in favor. It was filed before the new rules, so they don’t apply. Building permits still wait on state approval of sewer plans and a stormwater permit.',
    source: { label: 'Lehigh Daily News', url: 'https://lehighdaily.com/bethlehem-planning-commission-approves-route-22-data-center-plan-5-0/' },
  },
];

export const timelineLegend = {
  regulation: 'Local regulation',
  development: 'Development',
  community: 'Community action',
  today: 'Latest',
};
