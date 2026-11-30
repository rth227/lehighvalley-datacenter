// potential impacts text (Spanish) - translated from src/content/en/impacts.js
// source citations keep their original English titles so readers can find them; the intro says they are in English
// interview transcripts are translations of English recordings; the clip shows a note saying so

export const impacts = {
  title: 'Posibles impactos',
  intro:
    'Los centros de datos pueden afectar a una comunidad de muchas maneras, algunas positivas y otras negativas. ' +
    'Esta página trata cinco áreas: la electricidad, el agua, el terreno y la zonificación, los empleos y los ' +
    'impuestos, y el ruido y el medio ambiente. En cada una, separamos lo que se sabe de lo que se proyecta, y ' +
    'señalamos dónde todavía falta información sobre la propuesta de Bethlehem. Las fuentes citadas están en inglés.',
  clipsHeading: 'De nuestras entrevistas',
  topics: [
    {
      id: 'power',
      title: 'La electricidad y la red eléctrica',
      summary:
        'Los centros de datos necesitan mucha electricidad para funcionar las 24 horas del día. En Bethlehem, se ' +
        'planea un centro de datos en 2184 Industrial Drive, cerca de la Ruta 22. La Comisión de Planificación de la ' +
        'ciudad aprobó su plan, con condiciones, el 12 de noviembre de 2026. Los permisos de construcción todavía ' +
        'dependen de las aprobaciones estatales de alcantarillado y aguas pluviales.',
      points: [
        'Los desarrolladores estiman que, en su momento de mayor demanda, usaría unos 120 megavatios, ' +
          'aproximadamente el 1.5 % de lo que usa todo el sistema de PPL en su pico. La mayor parte vendría de la red ' +
          'eléctrica, y una parte de generadores a gas en el lugar.',
        'Las facturas de electricidad en el Valle de Lehigh subieron en el verano de 2026. Informes locales vinculan ' +
          'parte del aumento de los costos de la red con grandes consumidores, como los centros de datos.',
        'Nuevas reglas de PPL aprobadas por el estado obligan a los consumidores muy grandes a firmar contratos largos ' +
          'y a ayudar a financiar la asistencia para facturas de hogares de bajos ingresos. El estado dice que estas ' +
          'reglas buscan evitar que los costos se trasladen a otros clientes.',
        'Todavía no hay ninguna estimación pública de cómo esta propuesta cambiaría las facturas de los residentes.',
      ],
      clipsIntro:
        'No se trata solo de cuánta electricidad, sino de cómo se usa. El Dr. Khazaei explica por qué la demanda de la ' +
        'IA es difícil para la red eléctrica, y la Dra. Moazeni explica qué significa realmente tener “demasiados” ' +
        'centros de datos.',
      clips: [
        {
          file: 'impacts-power-khazaei-speed.mp4',
          speaker: 'Dr. Javad Khazaei',
          role: 'Profesor asociado, Ingeniería Eléctrica y de Computación, Lehigh University',
          label: 'Opinión de un investigador',
          title: 'Por qué la demanda eléctrica de la IA cambia tan rápido',
          note: 'Las GPU (unidades de procesamiento gráfico) son los chips de computadora que hacen funcionar la mayoría del software de IA.',
          transcript:
            'Si piensa en un edificio como ejemplo, si intenta controlar un edificio para enfriarlo o calentarlo, el sistema suele tardar horas en funcionar. Y la demanda de electricidad es bastante lenta. Así que toma tiempo. Y consumen una cantidad constante de electricidad. Un aire acondicionado tiene una potencia nominal. Y si lo tiene encendido, cada hora consume la misma cantidad de electricidad. Pero cuando llegamos a las unidades de procesamiento gráfico, son mucho más rápidas que la infraestructura convencional. El sistema de agua también es lento, pero un centro de datos puede funcionar en milisegundos. Así que su consumo puede pasar de cero a 100, según cuántas GPU use. Y tiene cientos de miles de ellas. Así que su consumo puede, básicamente, oscilar muy rápido en poco tiempo. Eso es lo que lo hace más difícil.',
        },
        {
          file: 'impacts-power-moazeni-too-many.mp4',
          speaker: 'Dra. Farrah Moazeni',
          role: 'Profesora adjunta, Ingeniería Civil y Ambiental, Lehigh University',
          label: 'Opinión de una investigadora',
          title: '¿Qué significa tener “demasiados” centros de datos?',
          transcript:
            'Cuando decimos demasiados, lo comparamos con los recursos que tenemos. Los recursos de energía, el agua, porque el enfriamiento de estos centros de datos también requiere agua. La mano de obra, la infraestructura, todo eso. Así que si la cantidad de recursos es mayor que la cantidad de centros de datos, perfecto. Lo más probable es que no tengamos problemas de demanda y recursos. Pero si el equilibrio se inclina hacia el otro lado, es decir, si los recursos no alcanzan para sostener estos centros de datos, entonces vamos a ver problemas.',
        },
      ],
      sources: [
        {
          label: 'Lehigh Daily, "Bethlehem Planning Commission approves Route 22 data center plan 5-0" (13 de nov. de 2026)',
          url: 'https://lehighdaily.com/bethlehem-planning-commission-approves-route-22-data-center-plan-5-0/',
        },
        {
          label: 'Lehigh Daily, "Bethlehem\'s Route 22 data center to face public comment" (6 de nov. de 2026)',
          url: 'https://lehighdaily.com/bethlehems-route-22-data-center-to-face-public-comment/',
        },
        {
          label: 'WFMZ, "Developers tout double-decker data center proposed for Bethlehem" (28 de ago. de 2026)',
          url: 'https://www.wfmz.com/business/developers-tout-industry-changing-double-decker-data-center-proposed-for-bethlehem/article_a646309b-3fc4-46e0-b374-fd4149a305c1.html',
        },
        {
          label: 'Lehigh Daily, "PPL Electric rates set to rise twice this summer" (23 de mayo de 2026)',
          url: 'https://lehighdaily.com/ppl-electric-rates-set-to-rise-twice-this-summer-for-lehigh-valley-homes-as-data-centers-drive-demand/',
        },
        {
          label: 'Comisión de Servicios Públicos de Pensilvania (PUC), decisión sobre las tarifas de PPL Electric (4 de junio de 2026)',
          url: 'https://www.puc.pa.gov/press-release/2026/puc-issues-decision-in-ppl-electric-rate-proceeding-06042026',
        },
      ],
    },
    {
      id: 'water',
      title: 'El uso del agua',
      summary:
        'Los centros de datos usan agua para evitar que sus computadoras se sobrecalienten, y de forma indirecta a ' +
        'través de las centrales eléctricas que producen su electricidad. El agua de la llave de Bethlehem proviene de ' +
        'dos embalses en los Poconos.',
      points: [
        'Un informe de 2024 del Laboratorio Nacional Lawrence Berkeley estimó que los centros de datos de EE. UU. ' +
          'usaron unos 17 mil millones de galones de agua para enfriamiento en 2023, y unas 12 veces esa cantidad de ' +
          'forma indirecta a través de las centrales eléctricas.',
        'Para la propuesta de la Ruta 22, los desarrolladores planean un sistema de circuito cerrado que reutiliza su ' +
          'refrigerante. Estiman un llenado inicial único de unos 3 millones de galones de agua y luego unos 20,000 ' +
          'galones al año. Los planificadores regionales preguntaron de dónde vendría el agua para el llenado y si el ' +
          'sistema público podría suministrarla en periodos de sequía.',
        'En enero de 2026, los dos embalses de Bethlehem estaban a cerca del 68 % de su capacidad y la ciudad estaba ' +
          'bajo vigilancia por sequía.',
        'La Comisión de la Cuenca del Río Delaware, que administra los ríos de la región, revisa los proyectos que ' +
          'bombean más de 100,000 galones al día. Los centros de datos que compran agua a un sistema público no ' +
          'necesitan su aprobación, y la comisión dice que su uso de agua a menudo no se divulga públicamente.',
      ],
      clipsIntro:
        'Dos ideas de arriba aparecen en nuestras entrevistas: el agua que se usa en las centrales eléctricas y el ' +
        'enfriamiento de circuito cerrado. La Dra. Moazeni explica por qué el uso de agua de un centro de datos a ' +
        'menudo se cuenta solo una vez, y Travis Pantaleo explica lo que el enfriamiento de circuito cerrado puede y no ' +
        'puede hacer.',
      clips: [
        {
          file: 'impacts-water-moazeni-counted-once.mp4',
          speaker: 'Dra. Farrah Moazeni',
          role: 'Profesora adjunta, Ingeniería Civil y Ambiental, Lehigh University',
          label: 'Opinión de una investigadora',
          title: 'Agua que se usa en dos lugares',
          transcript:
            'Por ejemplo, mucha gente habla del consumo de energía, del alto consumo de energía de estos centros de datos, y también mira su huella hídrica solo en cuanto al enfriamiento, ¿verdad? Lo que no están viendo, y lo que se les escapa, es que todas las fuentes de energía y las centrales eléctricas que generarían electricidad, por ejemplo, para estos centros de datos también van a necesitar agua para su sistema de enfriamiento. Así que el agua se usa en dos lugares, pero se cuenta solo una vez para los centros de datos.',
        },
        {
          file: 'impacts-water-watershed-closed-loop.mp4',
          speaker: 'Travis Pantaleo',
          role: 'Vicepresidente, Cooks Creek Watershed Association; encargado de medios, Watershed Coalition of the Lehigh Valley',
          label: 'Opinión de un defensor de la cuenca',
          title: 'Lo que el enfriamiento de circuito cerrado puede y no puede hacer',
          note: 'Un sistema de circuito cerrado hace recircular el agua de enfriamiento en lugar de extraer agua nueva todos los días.',
          transcript:
            'Creo que el circuito cerrado probablemente sería la mayor diferencia, porque, ya sabe, ojalá reduzca en gran medida la extracción de agua. Pero también hay que pensar que, aun cuando esa agua pasa por ese sistema, solo puede hacerlo cierta cantidad de veces. Obviamente hay algo de calcificación y evaporación, así que en algún momento habrá que reponerla.',
        },
      ],
      sources: [
        {
          label: 'The Conversation vía Civil Beat, "Data centers consume massive amounts of water" (25 de ago. de 2025)',
          url: 'https://www.civilbeat.org/2025/08/data-centers-consume-massive-amounts-of-water-companies-rarely-say-exactly-how-much/',
        },
        {
          label: 'Lehigh Daily, "Bethlehem\'s Route 22 data center to face public comment" (6 de nov. de 2026)',
          url: 'https://lehighdaily.com/bethlehems-route-22-data-center-to-face-public-comment/',
        },
        {
          label: 'Lehigh Valley Press, "Annual update on city-owned wildlands, water" (29 de enero de 2026)',
          url: 'https://www.lvpnews.com/20260129/annual-update-on-city-owned-wildlands-water',
        },
        {
          label: 'Comisión de la Cuenca del Río Delaware (DRBC), "Frequently Asked Questions: Data Centers" (actualizado el 24 de nov. de 2025)',
          url: 'https://www.nj.gov/drbc/library/documents/DataCenters/DataCentersFAQ.pdf',
        },
      ],
    },
    {
      id: 'land',
      title: 'El terreno, la zonificación y los vecindarios',
      summary:
        'Dónde se construye un centro de datos, y qué tan cerca está de las viviendas, determina quién siente sus ' +
        'efectos. La Comisión de Planificación aprobó el plan de la Ruta 22, con condiciones, en noviembre de 2026.',
      points: [
        'La propuesta de la Ruta 22 reemplazaría un edificio industrial existente en unos 6.8 acres con un edificio de ' +
          'dos pisos y unos 60 pies de altura, además de una subestación eléctrica. Los planificadores regionales le ' +
          'dieron un apoyo condicionado por reutilizar un terreno poco aprovechado, pero señalaron el ruido, la ' +
          'iluminación, el calor y cómo se vería desde las viviendas cercanas.',
        'Las nuevas reglas de Bethlehem, aprobadas 6 a 1 en octubre de 2026, mantienen los centros de datos a por lo ' +
          'menos 1,000 pies de viviendas, escuelas, parques y lugares similares, y exigen estudios sobre agua, energía, ' +
          'ruido y calor. La propuesta de la Ruta 22 se presentó antes de la votación, así que las nuevas reglas no se ' +
          'le aplican.',
        'La Comisión de Planificación revisa el diseño del sitio, no si se permite un centro de datos allí. Según la ' +
          'ley estatal, si no decide en 90 días, el plan se aprueba automáticamente, a menos que el desarrollador ' +
          'acepte dar más tiempo.',
      ],
      clipsIntro:
        'Bethlehem no es el único lugar que está reescribiendo sus reglas. El Dr. Borick explica cómo municipios de ' +
        'todo el país cambiaron su zonificación después de las primeras disputas por centros de datos, y Travis ' +
        'Pantaleo explica por qué los vecinos más cercanos, sobre todo quienes tienen pozos privados, suelen sentir ' +
        'los efectos primero.',
      clips: [
        {
          file: 'impacts-land-borick-zoning.mp4',
          speaker: 'Dr. Christopher Borick',
          role: 'Profesor de Ciencias Políticas, Lehigh University',
          label: 'Opinión de un investigador',
          title: 'Cómo han cambiado sus reglas los municipios',
          note: 'Una observación general sobre comunidades de todo el país, no un hallazgo sobre Bethlehem.',
          transcript:
            'En algunos de los primeros casos, las comunidades fueron, voy a usar la expresión, más o menos arrolladas por los desarrolladores. Los demás municipios han empezado a cambiar sus leyes, sus códigos, para protegerse de este tipo de tácticas. Así que han reescrito sus ordenanzas de zonificación. Han reescrito sus leyes de uso del suelo. Han contratado, ya sabe, a personas especializadas en estas áreas, de modo que las condiciones se vuelven más parejas gracias a esa reacción de cara al futuro.',
        },
        {
          file: 'impacts-land-watershed-wells.mp4',
          speaker: 'Travis Pantaleo',
          role: 'Vicepresidente, Cooks Creek Watershed Association; encargado de medios, Watershed Coalition of the Lehigh Valley',
          label: 'Opinión de un defensor de la cuenca',
          title: 'Quién lo siente primero: los vecinos con pozos',
          note: 'Describe municipios como el suyo, donde la mayoría de las viviendas usa pozos privados. La distancia de separación es el espacio mínimo que un municipio exige entre una instalación y las viviendas cercanas; las reglas de Bethlehem para centros de datos, aprobadas en octubre de 2026, fijan 1,000 pies, pero la propuesta de la Ruta 22 se presentó antes y está exenta.',
          transcript:
            'Si usted usa agua de pozo y se está construyendo un centro de datos cerca de su propiedad, tiene que poder saber cuál va a ser el ritmo de bombeo. Ya sabe, a qué profundidad va a tener que hacerse realmente ese pozo para que pueda extraer agua desde la distancia que sea sin afectar. Y suele haber distancias de separación según el tamaño, ya sean 1,000 pies, 2,000 pies, lo que sea. Muchos municipios suelen tenerlas, y obviamente no es mucha distancia. En realidad solo afecta a los pozos, o digamos al suministro público, dentro de un radio muy corto. Así que creo que esas son las personas que probablemente se toman en cuenta primero, simplemente por lo cerca que van a estar del centro de datos. Y luego, con el ruido, el calor y la vibración, se mira a las personas que están un poco más lejos del centro de datos.',
        },
      ],
      sources: [
        {
          label: 'Lehigh Daily, "Bethlehem Planning Commission approves Route 22 data center plan 5-0" (13 de nov. de 2026)',
          url: 'https://lehighdaily.com/bethlehem-planning-commission-approves-route-22-data-center-plan-5-0/',
        },
        {
          label: 'Lehigh Daily, "Bethlehem\'s Route 22 data center to face public comment" (6 de nov. de 2026)',
          url: 'https://lehighdaily.com/bethlehems-route-22-data-center-to-face-public-comment/',
        },
        {
          label: 'LehighValleyLive, "What the latest planning reviews say about data center proposals" (23 de sept. de 2026)',
          url: 'https://www.yahoo.com/news/articles/latest-planning-reviews-data-center-103116141.html',
        },
        {
          label: 'Lehigh Daily, "Bethlehem passes data center limits 6-1" (21 de oct. de 2026)',
          url: 'https://lehighdaily.com/bethlehem-passes-data-center-limits-6-1-but-two-proposals-get-in-under-old-rules/',
        },
        {
          label: 'Ciudad de Bethlehem, Director de Planificación y Zonificación, enmienda al texto de zonificación para centros de datos (2026)',
          url: 'https://www.bethlehem-pa.gov/getmedia/418548d0-b59f-4a4c-9aaa-ec57ecaff99d/06d-Director-of-Planning-and-Zoning-Zoning-Text-Amendment-Data-Centers.pdf',
        },
      ],
    },
    {
      id: 'economy',
      title: 'Empleos, impuestos y gobierno',
      summary:
        'Quienes apoyan los centros de datos destacan los empleos y los ingresos fiscales. Los críticos señalan los ' +
        'pocos empleos duraderos que crean y las exenciones de impuestos que reciben. Las reglas las fijan la ciudad, ' +
        'el estado y los funcionarios que eligen los votantes.',
      points: [
        'Construir un centro de datos requiere muchos trabajadores de la construcción, pero esos empleos terminan ' +
          'cuando abre. Los empleos permanentes son menos, sobre todo en seguridad, mantenimiento y administración. No ' +
          'se ha hecho pública ninguna estimación de empleos o impuestos para la propuesta de la Ruta 22.',
        'Pensilvania exime a los centros de datos que cumplen los requisitos de su impuesto sobre las ventas del 6 % ' +
          'sobre equipos de computación. En los condados de más de 250,000 habitantes, lo que incluye a los dos ' +
          'condados de Bethlehem, un proyecto debe invertir al menos 100 millones de dólares y crear 45 empleos. El ' +
          'estado estimó que la exención costaría unos 1,900 millones de dólares en siete años.',
        'En agosto de 2026, el gobernador Shapiro ordenó que los desarrolladores cumplan nuevos estándares estatales ' +
          'para obtener la exención de impuestos, entre ellos al menos 200 empleos de construcción y 50 empleos ' +
          'permanentes bien pagados, y que demuestren la aprobación local antes de obtener los permisos estatales. Un ' +
          'proyecto de ley para eliminar la exención fue aprobado por la Cámara de Representantes estatal, pero, a ' +
          'principios de noviembre, estaba detenido en el Senado.',
      ],
      clipsIntro:
        'Ninguna de las personas que entrevistamos estudia los empleos o los impuestos, así que los datos de arriba ' +
        'provienen de otras fuentes. El Dr. Borick explica cómo tanto los votantes como las empresas de IA intentarán ' +
        'influir en las leyes de Pensilvania sobre centros de datos, y la Dra. Moazeni explica por qué cree que los ' +
        'centros de datos deben estudiarse y regularse con cuidado, sin apresurarse.',
      clips: [
        {
          file: 'impacts-economy-borick-state-policy.mp4',
          speaker: 'Dr. Christopher Borick',
          role: 'Profesor de Ciencias Políticas, Lehigh University',
          label: 'Opinión de un investigador',
          title: 'Lo que los votantes esperarán de los legisladores',
          note: 'Habla de los legisladores de Pensilvania elegidos este año, algunos en parte por sus posturas sobre los centros de datos.',
          transcript:
            'Hay algunas órdenes ejecutivas del gobierno sobre este tema, pero mucho todavía tiene que resolverse mediante procesos legislativos. Así que verá a varias de esas personas que, en parte, deben su llegada al cargo a sus posturas sobre los centros de datos, bajo el microscopio, para preguntarles: bueno, ¿qué están haciendo? Así que espero que haya mucha más actividad en esto. Al mismo tiempo, va a haber mucho más cabildeo e inversión de las empresas de IA, que también van a hacer sus gestiones. Eso no significa que una sola perspectiva vaya a dominar, pero sin duda los resultados de las elecciones deberían verse reflejados.',
        },
        {
          file: 'impacts-economy-moazeni-take-our-time.mp4',
          speaker: 'Dra. Farrah Moazeni',
          role: 'Profesora adjunta, Ingeniería Civil y Ambiental, Lehigh University',
          label: 'Opinión de una investigadora',
          title: 'No hay que saltarse el estudio',
          note: 'De sus reflexiones finales sobre el desarrollo de centros de datos en general.',
          transcript:
            'Creo que la tecnología es buena. De hecho, puede ser excelente. Puede ser muy beneficiosa para nuestras vidas, siempre y cuando no nos apresuremos. Creo que no deberíamos permitir que los centros de datos tomen un atajo para, ya sabe, desarrollarse de la noche a la mañana. Y, como con cualquier otra tecnología, que nos tomemos nuestro tiempo, que los estudiemos, que revisemos las regulaciones, que analicemos los impactos y todo eso. Tal vez, sí, podemos hacerlo a un ritmo más rápido, con más prioridad, pero no podemos ignorarlos ni saltárnoslos.',
        },
      ],
      sources: [
        {
          label: 'WPSU, "What to know about Pennsylvania\'s data center tax exemption" (2 de nov. de 2026)',
          url: 'https://radio.wpsu.org/2026-11-02/what-to-know-about-pennsylvanias-data-center-tax-exemption-and-the-shifting-attitudes-surrounding-it',
        },
        {
          label: 'Spotlight PA, "What Shapiro\'s new data center order does and doesn\'t force developers to do" (25 de ago. de 2026)',
          url: 'https://www.spotlightpa.org/news/2026/08/pennsylvania-data-center-executive-order-shapiro-explainer-environment/',
        },
        {
          label: 'Spotlight PA, "Data center tax break could cost state billions in revenue" (19 de feb. de 2026)',
          url: 'https://www.spotlightpa.org/news/2026/02/data-centers-pennsylvania-tax-break-sales-exemption-capitol/',
        },
      ],
    },
    {
      id: 'environment',
      title: 'El ruido, el aire y el medio ambiente',
      summary:
        'Los centros de datos pueden ser ruidosos. Sus sistemas de enfriamiento funcionan las 24 horas, y sus ' +
        'generadores diésel de respaldo se prueban con regularidad y funcionan durante los cortes de electricidad. ' +
        'Esos generadores también pueden aumentar la contaminación del aire local, y las primeras investigaciones ' +
        'sugieren que las instalaciones grandes podrían calentar el suelo a su alrededor. Cuánto afecta una ' +
        'instalación específica a sus vecinos depende de su diseño, sus equipos y su distancia de las viviendas.',
      points: [
        'Un experto en derecho energético de Penn State escribe que el ruido de los centros de datos proviene ' +
          'principalmente de los sistemas de enfriamiento y los generadores diésel, y que las emisiones de los ' +
          'generadores diésel pueden aumentar la contaminación del aire local y empeorar el asma.',
        'Un estudio publicado en marzo de 2026 encontró que el suelo alrededor de los centros de datos se calentó en ' +
          'un promedio de unos 3.6 °F (2 °C) después de que empezaron a funcionar. Es una prepublicación, lo que ' +
          'significa que otros científicos todavía no lo han revisado, y midió la temperatura de la superficie del ' +
          'suelo desde satélites, no la del aire.',
        'El proyecto de ley de Bethlehem sobre centros de datos (Bill 28-2026) limita el ruido en el límite de la ' +
          'propiedad a 60 decibelios durante el día y 55 por la noche. También exige estudios de sonido antes de la ' +
          'construcción y después de la apertura, un estudio de vibración, un estudio de iluminación y un plan para ' +
          'manejar el calor residual.',
        'Estas reglas se aplican a las propuestas presentadas después de la votación del Concejo Municipal en octubre ' +
          'de 2026. La propuesta de la Ruta 22 se presentó antes de la votación, así que se revisa bajo las reglas ' +
          'anteriores.',
        'No hemos encontrado ningún estudio público de ruido o calidad del aire para la propuesta de la Ruta 22.',
      ],
      clipsIntro:
        'El ruido surgió en varias de nuestras entrevistas. Travis Pantaleo dice que el ruido, la vibración y el ' +
        'calor reciben menos atención que el agua, pero que serán una parte importante de cualquier centro de datos, ' +
        'incluidos sus ruidosos generadores de respaldo. La Dra. Kallie Pearl, residente de Hellertown, piensa en ' +
        'cómo el sonido y la luz podrían afectar a la fauna silvestre.',
      clips: [
        {
          file: 'impacts-environment-watershed-noise.mp4',
          speaker: 'Travis Pantaleo',
          role: 'Vicepresidente, Cooks Creek Watershed Association; encargado de medios, Watershed Coalition of the Lehigh Valley',
          label: 'Opinión de un defensor de la cuenca',
          title: 'Ruido, vibración, calor y generadores',
          transcript:
            'Creo que el agua es el enfoque principal, simplemente porque es lo más tangible. Pero realmente hay que prestar mucha atención a la huella de, ya sabe, y no quiero sonar repetitivo, el ruido, la vibración y el calor. Porque la gente quizás no piense que eso es lo que va a sentir, pero va a ser una parte importante de cualquier tipo de desarrollo de centros de datos, y eso es solo la operación del centro de datos. Obviamente también está la construcción física, los generadores de respaldo, que probablemente van a ser, ya sabe, bastante ruidosos de cerca en comparación con el propio centro de datos.',
        },
        {
          file: 'impacts-environment-pearl-ecosystem.mp4',
          speaker: 'Dra. Kallie Pearl',
          role: 'Profesora de Ciencias de la Computación, Lehigh University; residente de Hellertown',
          label: 'Perspectiva personal',
          title: 'Efectos en la fauna silvestre',
          note: 'Habla como residente de la zona, no a partir de una investigación.',
          transcript:
            'Pienso en un centro de datos y, literalmente, lo primero que pienso es el uso del agua, la electricidad, el sonido, la luz, y cómo, aunque no moleste a los humanos, el ecosistema, los animales de esa zona, ahora están siendo desplazados y empujados hacia otras áreas.',
        },
      ],
      sources: [
        {
          label: 'Penn State Institutes of Energy and the Environment, "How Pennsylvania towns are protecting themselves from the noise, heat and utility costs of massive data centers" (11 de junio de 2026)',
          url: 'https://iee.psu.edu/news/how-pennsylvania-towns-are-protecting-themselves-noise-heat-and-utility-costs-massive-data',
        },
        {
          label: 'Marinoni et al., "The data heat island effect: quantifying the impact of AI data centers in a warming world", prepublicación en arXiv (marzo de 2026)',
          url: 'https://doi.org/10.48550/arXiv.2603.20897',
        },
        {
          label: 'Ciudad de Bethlehem, Bill 28-2026: enmienda a la ordenanza de zonificación para centros de datos',
          url: 'https://www.bethlehem-pa.gov/getmedia/648da1eb-cc04-4fb3-9fc7-c2a85e311b18/08a-Bill-28-2026-Amending-Part-13-of-the-Zoning-Ordinance-Data-Centers.pdf',
        },
      ],
    },
  ],
};
