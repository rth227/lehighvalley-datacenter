// timeline events (Spanish) - oldest to newest - translated from src/content/en/timeline.js
// type controls the color of the marker - regulation, development, community, or today
// source labels are publication names and stay as published

export const timeline = [
  {
    date: 'Julio de 2026',
    type: 'regulation',
    title: 'Se envía el borrador de las reglas al Concejo Municipal',
    body: 'El director de planificación de la ciudad envió al concejo una propuesta de ordenanza que, por primera vez, establecería reglas específicas para los centros de datos.',
    source: { label: 'City of Bethlehem', url: 'https://www.bethlehem-pa.gov/getmedia/bf27acda-f8a6-4c53-8ec3-d13633d1cf45/PH1-Director-of-Planning-and-Zoning-Zoning-Text-Amendment-Data-Centers.pdf' },
  },
  {
    date: 'Agosto de 2026',
    type: 'development',
    title: 'Se propone el centro de datos de la Ruta 22',
    body: 'Boyle Construction, Paxos y Tensor IQ presentaron una propuesta para un centro de datos en 2184 Industrial Drive, cerca de la Ruta 22, en Bethlehem.',
    source: { label: 'The Comenian', url: 'https://comenian.org/15309/opinions/data-centers-deserting-our-backyard/' },
  },
  {
    date: 'Agosto de 2026',
    type: 'regulation',
    title: 'El gobernador firma una orden ejecutiva sobre centros de datos',
    body: 'El estado ahora exige la aprobación local antes de emitir permisos, y se prohíben los acuerdos de confidencialidad.',
    source: { label: 'Commonwealth of Pennsylvania', url: 'https://www.pa.gov/governor/newsroom/2026-press-releases/governor-shapiro-signs-executive-order-on-data-center-developmen' },
  },
  {
    date: 'Agosto de 2026',
    type: 'regulation',
    title: 'La Comisión de Planificación hace avanzar las reglas',
    body: 'La Comisión de Planificación de Bethlehem hizo avanzar los cambios de zonificación y los envió al Concejo Municipal para una audiencia pública.',
    source: { label: 'WFMZ 69News', url: 'https://www.wfmz.com/news/area/lehighvalley/northampton-county/bethlehem-area/bethlehem-planners-forward-new-data-center-regulations/article_e388ae42-cd35-4856-ad71-6dbf27025348.html' },
  },
  {
    date: 'Agosto de 2026',
    type: 'community',
    title: 'Se detiene el proyecto cercano de Air Products',
    body: 'Air Products no apeló el rechazo de Upper Macungie a su centro de datos, lo que puso fin a una disputa de varios meses.',
    source: { label: 'Lehigh Valley Public Media', url: 'https://www.lehighvalleypublicmedia.org/news/all/air-products-abandons-plan-for-data-center-at-former-upper-macungie-headquarters/' },
  },
  {
    date: 'Agosto de 2026',
    type: 'community',
    title: 'Residentes se movilizan en todo el Valle de Lehigh',
    body: 'Lehigh Valley Stands Up y Lehigh Valley DSA organizaron una conversación comunitaria sobre los centros de datos de IA y sus efectos en las comunidades.',
    source: { label: 'The Brown and White', url: 'https://thebrownandwhite.com/2026/09/01/local-groups-host-discussion-on-lehigh-valley-data-centers/' },
  },
  {
    date: 'Septiembre de 2026',
    type: 'development',
    title: 'Los planificadores regionales revisan el proyecto',
    body: 'La Comisión de Planificación del Valle de Lehigh revisó la propuesta de Bethlehem junto con otra en Allentown.',
    source: { label: 'Yahoo News', url: 'https://www.yahoo.com/news/articles/latest-planning-reviews-data-center-103116141.html?guccounter=1' },
  },
  {
    date: 'Octubre de 2026',
    type: 'regulation',
    title: 'Primera votación sobre las nuevas regulaciones',
    body: 'El concejo aprobó las enmiendas 7 a 0 después de una audiencia pública que duró casi cuatro horas.',
    source: { label: 'The Brown and White', url: 'https://thebrownandwhite.com/2026/10/07/bethlehem-city-council-holds-public-hearing-on-data-centers-and-passes-zoning-ordinance-amendments/' },
  },
  {
    date: 'Octubre de 2026',
    type: 'community',
    title: 'Residentes asisten a la reunión en el Ayuntamiento',
    body: 'Los residentes llenaron los asientos y pasillos de la rotonda del Ayuntamiento para participar en la audiencia pública.',
    source: { label: 'The Brown and White', url: 'https://thebrownandwhite.com/2026/10/07/bethlehem-city-council-holds-public-hearing-on-data-centers-and-passes-zoning-ordinance-amendments/' },
  },
  {
    date: 'Octubre de 2026',
    type: 'regulation',
    title: 'Aprobación final',
    body: 'El concejo dio su aprobación final 6 a 1, con lo que estas se convirtieron en las primeras normas de zonificación de Bethlehem para centros de datos.',
    source: { label: 'Lehigh Daily News', url: 'https://lehighdaily.com/bethlehem-passes-data-center-limits-6-1-but-two-proposals-get-in-under-old-rules/' },
  },
  {
    date: 'Octubre de 2026',
    type: 'regulation',
    title: 'Llega una segunda propuesta',
    body: 'Un funcionario de la ciudad reveló que se presentó una segunda propuesta antes de la votación, que también se revisará bajo las reglas anteriores.',
    source: { label: 'Lehigh Daily News', url: 'https://lehighdaily.com/bethlehem-passes-data-center-limits-6-1-but-two-proposals-get-in-under-old-rules/' },
  },
  {
    date: 'Noviembre de 2026',
    type: 'today',
    title: 'Se aprueba por unanimidad la propuesta de centro de datos en Bethlehem, pese a la oposición de residentes',
    body: 'La propuesta de centro de datos en Bethlehem fue aprobada, a pesar de la oposición de los residentes.',
    source: { label: 'Lehigh Valley Live', url: 'https://www.lehighvalleylive.com/bethlehem/2026/11/bethlehem-data-center-approved-despite-resident-opposition.html' },
  },
];

export const timelineLegend = {
  regulation: 'Regulación local',
  development: 'Desarrollo',
  community: 'Acción comunitaria',
  today: 'Hoy',
};
