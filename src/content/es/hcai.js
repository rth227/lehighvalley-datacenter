// human-centered ai text (Spanish) - translated from src/content/en/hcai.js
// interview transcripts are translations of the English recordings; the clip shows a note saying so

export const hcai = {
  title: 'IA centrada en las personas',
  // each string is its own paragraph
  intro: [
    'La IA centrada en las personas es la idea de que la tecnología debe diseñarse y construirse en torno a las ' +
      'necesidades, los valores y las voces de las personas a quienes afecta, y no solo en función de lo más rápido ' +
      'o lo más rentable.',
    'La IA puede parecer algo que vive en una pantalla, pero depende de edificios físicos: centros de datos que ' +
      'usan terreno, electricidad y agua en vecindarios reales. Por eso, un centro de datos es uno de los lugares ' +
      'donde la IA se encuentra de forma más directa con una comunidad. Analizamos el centro de datos propuesto en ' +
      'Bethlehem desde esta perspectiva porque las personas afectadas por estas decisiones merecen ser escuchadas ' +
      'mientras las decisiones se están tomando.',
    'Esta página desarrolla esa idea en tres pasos: lo que los centros de datos necesitan de un lugar, cómo pueden ' +
      'participar los residentes y las preguntas éticas sobre quién tiene voz. Después pasa a la comunidad misma. ' +
      'Nuestro objetivo es dar a conocer estas voces, para que las decisiones futuras sobre la tecnología en el Valle ' +
      'de Lehigh reflejen mejor a las personas que viven aquí.',
  ],
  sections: [
    {
      title: 'El lado físico de la IA',
      // numbers match the sourced facts on the Potential Impacts page (power and water sections)
      body:
        'La mayoría de las personas usa la IA como una aplicación en el teléfono o la computadora. Detrás de esa ' +
        'aplicación hay un centro de datos: un edificio lleno de computadoras que necesita un suministro constante de ' +
        'electricidad y, a menudo, agua para mantenerlas frías. La escala puede ser grande. Un informe de 2024 de un ' +
        'laboratorio nacional estimó que los centros de datos de EE. UU. usaron unos 17 mil millones de galones de agua ' +
        'para enfriamiento en 2023. Más cerca de casa, los desarrolladores de la propuesta de la Ruta 22 estiman que ' +
        'usaría unos 120 megavatios de electricidad en su momento de mayor demanda y unos 3 millones de galones de ' +
        'agua para llenar su sistema de enfriamiento. Los centros de datos también pueden aumentar el ruido, el calor ' +
        'y la contaminación del aire por sus generadores de respaldo. Cuánto de esto causa una sola instalación ' +
        'depende de su diseño, y todavía se desconoce mucho sobre la propuesta de Bethlehem. Nuestra página Posibles ' +
        'impactos trata cada uno de estos temas con más detalle y con fuentes.',
      clipsIntro:
        'Para muchas de las personas con quienes hablamos, el medio ambiente fue la primera preocupación. La Dra. ' +
        'Pearl reflexiona sobre lo que significa tener la huella de la IA cerca de casa, y Joel Atkinson nombra los ' +
        'impactos locales que más le preocupan.',
      clips: [
        {
          // cut from pearlinterviewedited.mp4, 3:24 to 3:54
          file: 'hcai-physical-pearl-data-clean.mp4',
          speaker: 'Dra. Kallie Pearl',
          role: 'Profesora de Ciencias de la Computación, Lehigh University; residente de Hellertown',
          label: 'Perspectiva personal',
          title: '“La gente cree que los datos son limpios”',
          transcript:
            'Creo que cuando los centros de datos se acercan, el problema también se acerca, y eso es nuevo para ' +
            'nosotros, porque siempre hemos tenido una tecnología que mejora y avanza. Pero los efectos ambientales, los ' +
            'grandes problemas, siento que han estado en otros países, en otros lugares. La gente cree que los datos son ' +
            'limpios porque son una computadora. No es como el petróleo que se derrama por todas partes, pero aun así ' +
            'tiene sus propios problemas. Así que hay de todo, y tengo sentimientos muy encontrados al respecto.',
        },
        {
          // cut from Interview.MP4, 1:23 to 1:45
          file: 'hcai-physical-joel-environment.mp4',
          speaker: 'Joel Atkinson',
          role: 'Coordinador de comunicaciones, Lehigh Valley DSA (Socialistas Democráticos de América); residente de Bethlehem',
          label: 'Perspectiva personal',
          title: 'Su mayor preocupación: el medio ambiente',
          note: 'Grabado en la reunión del Concejo Municipal de Bethlehem sobre las reglas para centros de datos.',
          transcript:
            'Mi mayor preocupación son los impactos ambientales que podría tener en nuestra comunidad, a nivel local. ' +
            'Digo, seguro que ya han escuchado y hablado con personas que han mencionado cosas como el agua, la ' +
            'electricidad, el calor y otras preocupaciones ambientales. Creo que eso es lo que tenemos que pensar a nivel ' +
            'local con esto.',
        },
      ],
    },
    {
      title: 'Participación',
      body:
        'Cuando los efectos de una tecnología llegan a vecindarios reales, las personas que viven allí deberían ' +
        'ayudar a darle forma, y no solo enterarse después. Eso es lo que significa la participación. Los ' +
        'investigadores y residentes que entrevistamos describieron distintas maneras de lograrlo: asistir a reuniones ' +
        'públicas, leer los documentos que la ciudad está obligada a compartir, votar en las elecciones locales y reunir ' +
        'desde el principio a ingenieros, responsables de políticas públicas, grupos ambientalistas y residentes en la ' +
        'misma conversación.',
      clipsIntro:
        'Le preguntamos al Dr. Borick cómo deberían abordar las comunidades nuevos desarrollos como los centros de ' +
        'datos. Él explica las maneras en que los residentes pueden hacer oír su voz en el proceso.',
      clips: [
        {
          // cut from Borick-Interview.mp4, 9:34 to 10:39
          file: 'hcai-engagement-borick-voice.mp4',
          speaker: 'Dr. Christopher Borick',
          role: 'Profesor de Ciencias Políticas, Lehigh University',
          label: 'Opinión de un investigador',
          title: 'Cómo pueden los residentes hacer oír su voz',
          note: 'Habla sobre los gobiernos locales en general, no solo sobre Bethlehem.',
          transcript:
            'Pero lo primero que diría es que aprovechen todas las oportunidades legales que tienen para opinar: ' +
            'asistir a las reuniones, los requisitos de transparencia, que los documentos se compartan públicamente y ' +
            'que ustedes tengan acceso a ellos. Transparencia, ¿no? Pueden verlos. Esa es la idea. Creamos muchas leyes ' +
            'para esto, y hay que conocerlas, pero también usarlas. Así que las comunidades, los activistas, deberían ' +
            'conseguir esa información y luego usarla. No me canso de decirlo: el poder de la voz. La voz es clave. Su ' +
            'voz puede expresarse en las elecciones, donde votan y lo convierten en un tema electoral. Lo estamos viendo ' +
            'este año, y creo que lo seguiremos viendo por un tiempo. Pero la voz también está en estas reuniones, y en ' +
            'el proceso, donde pueden presentar documentos e información por escrito. Y la protesta. La protesta es una ' +
            'forma de voz: la voz en una reunión, la voz en las urnas y la voz en la calle, por así decirlo, donde ' +
            'pueden reunirse con otras personas.',
        },
      ],
    },
    {
      title: 'Ética',
      // based on the "is the community informed?" answers in docs/interviews/protest-1 to protest-5
      body:
        'La participación solo funciona si las personas entienden sobre qué se les pide opinar. Eso convierte la ' +
        'información en una cuestión ética, y no solo práctica. En la reunión del concejo municipal, preguntamos a ' +
        'residentes y organizadores locales si la comunidad está bien informada sobre los centros de datos. La ' +
        'mayoría dijo que no, o que todavía no. Algunos sintieron que el lenguaje en torno a estos proyectos era ' +
        'vago, por ejemplo, al describirlos como almacenamiento en la “nube” sin mencionar la IA, o documentos de ' +
        'zonificación que dejan preguntas sin responder. Otros dijeron que los centros de datos son tan nuevos que ' +
        'mucha gente simplemente no ha oído hablar de ellos. No todos estuvieron de acuerdo, y un residente dijo que ' +
        'la gente está decidiendo informarse. Estas son perspectivas personales, no hallazgos que hayamos ' +
        'verificado. Aun así, plantean una pregunta válida: cuando un proyecto podría afectar el agua, la ' +
        'electricidad y los vecindarios de una comunidad, ¿quién es responsable de asegurarse de que los residentes ' +
        'lo entiendan antes de que se tomen las decisiones? Ayudar a cerrar esa brecha es parte de la razón por la ' +
        'que creamos este sitio.',
      clipsIntro:
        'Dos miembros de Lehigh Valley DSA responden esa pregunta, y la ven de manera diferente.',
      clips: [
        {
          file: 'hcai-ethics-burns-not-informed.mp4',
          speaker: 'Julius Burns',
          role: 'Comité directivo, Lehigh Valley DSA (Socialistas Democráticos de América)',
          label: 'Perspectiva personal',
          title: '¿Está la comunidad suficientemente informada?',
          note:
            'Burns dice que a los residentes se les mantiene desinformados a propósito. Esa es su opinión; no hemos ' +
            'encontrado pruebas sobre las intenciones de nadie. Grabado en la reunión del Concejo Municipal de ' +
            'Bethlehem sobre las reglas para centros de datos.',
          transcript:
            'Entrevistadora: ¿Cree que la comunidad está suficientemente informada sobre este tema, o que tiene ' +
            'suficientes fuentes para tener una buena perspectiva de lo que está pasando ahora? Burns: Creo que, a ' +
            'propósito, no estamos informados, porque, por ejemplo, les gusta decir cosas como “ah, se va a usar solo ' +
            'para la nube en general”. A propósito no dicen la palabra IA. Dicen “ah, se va a usar para infraestructura ' +
            'en la nube, Netflix, todas las cosas del día a día”, para ocultar un poco para qué son en realidad. Y la ' +
            'verdad es que no se necesitan cientos de miles de pies cuadrados de centros de datos para hacer ese tipo de ' +
            'cosas. Tengo familia que trabaja en informática. Mi papá trabajó en informática durante 40 años. He estado ' +
            'en centros de datos, centros de datos normales, de decenas o cientos de pies cuadrados, no de cientos de ' +
            'miles. No se necesita eso. Así que diría que no estamos informados a propósito, para sacar estos proyectos ' +
            'adelante lo más posible.',
        },
        {
          // team-trimmed clip from "Information:transparency - 1 .mp4"
          file: 'hcai-ethics-joel-informed.mp4',
          speaker: 'Joel Atkinson',
          role: 'Coordinador de comunicaciones, Lehigh Valley DSA (Socialistas Democráticos de América); residente de Bethlehem',
          label: 'Perspectiva personal',
          title: '“Se necesita más educación política”',
          note: 'Grabado en la reunión del Concejo Municipal de Bethlehem sobre las reglas para centros de datos.',
          transcript:
            'Entrevistadora: ¿Cree que la comunidad está suficientemente informada sobre este tema? Atkinson: Creo que ' +
            'la gente tiene una reacción instintiva ante esto, y creo que tiene algo de información, pero creo que se ' +
            'necesita más información y más educación política para el público sobre esto. A menudo no estamos ' +
            'informados sobre las grandes decisiones que se toman. Y creo que esta es una gran decisión que es visible ' +
            'para nosotros de una forma en que muchas de las grandes decisiones económicas que se toman en Silicon ' +
            'Valley, Washington y Nueva York no lo son. Así que creo que parte de la razón de esta reacción es su ' +
            'visibilidad. Se parece un poco a lo que pasó hace unos 10 o 15 años, cuando empezaron a aparecer almacenes ' +
            'en el Valle de Lehigh. Vimos llegar los almacenes, y no hubo tanta resistencia. Y creo que ahora hay más ' +
            'resistencia.',
        },
      ],
    },
  ],
  reflectionTitle: 'Lo que hemos aprendido',
  reflectionBody:
    'Al comenzar este proyecto, muchos de nosotros pensábamos en la IA principalmente como software. Hablar con ' +
    'residentes, investigadores y organizadores nos mostró lo física que es, y cuánto le importa a la gente dónde ' +
    'se construye y quién decide. También aprendimos lo difícil que puede ser encontrar información clara y ' +
    'confiable sobre una propuesta local, y por eso intentamos señalar qué es, en este sitio, un hecho, una ' +
    'proyección o una opinión personal. Sobre todo, aprendimos que escuchar es el punto de partida de un enfoque ' +
    'centrado en las personas, y que la conversación en Bethlehem sigue abierta.',
};
