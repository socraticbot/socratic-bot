import type { LocaleCards } from './types';

/**
 * Spanish (neutral, informal "tú"). Terms follow the "Spanish terminology
 * update" in notes/roadmap-2026/13-multilingual-sources.md. Amounts use the
 * "$" sign (read as pesos across most of Latin America) with the English
 * figures unchanged. Needs a native-speaker review before shipping.
 */
export const es: LocaleCards = {
  'confirmation-bias': {
    name: 'Sesgo de confirmación',
    definition: 'Dar más peso a la información que encaja con lo que ya creemos.',
    scenario:
      'Lucía está segura de que a su nuevo compañero de trabajo le cae mal. Recuerda muy bien la mañana en que no la saludó y la reunión en que la interrumpió, pero no las tres veces que la ayudó.',
    options: ['Efecto ancla', 'Sesgo de confirmación', 'Falacia del costo hundido'],
    explanation:
      'Lucía nota y recuerda las pruebas que encajan con su creencia y deja escapar el resto, así que la creencia parece mejor respaldada de lo que está.',
    counterMove: 'Pregúntate: ¿qué esperaría ver si me equivocara, y lo he buscado?',
  },
  anchoring: {
    name: 'Efecto ancla',
    definition: 'Apoyarnos demasiado en el primer número o dato que vemos.',
    scenario:
      'Un auto usado se anuncia a $18 000. Tras regatear, Diego paga $15 500 y siente que hizo un gran negocio, aunque autos parecidos se venden por unos $14 000.',
    options: ['Efecto halo', 'Falacia del jugador', 'Efecto ancla'],
    explanation:
      'El precio de venta fijó un punto de referencia. Diego juzgó el trato frente a los $18 000 y no frente a lo que el auto vale de verdad.',
    counterMove: 'Antes de ver la cifra de otra persona, anota tu propia estimación.',
  },
  'availability-heuristic': {
    name: 'Heurística de disponibilidad',
    definition: 'Juzgar la probabilidad de algo por lo fácil que nos vienen ejemplos a la mente.',
    scenario:
      'Después de una semana de noticias sobre un accidente aéreo, Andrea decide viajar 900 km por carretera en vez de tomar un avión, convencida de que es la opción más segura.',
    options: ['Heurística de disponibilidad', 'Sesgo del statu quo', 'Maldición del conocimiento'],
    explanation:
      'Las historias vívidas y recientes hacen que los accidentes aéreos sean fáciles de imaginar, así que parecen frecuentes. Por kilómetro, viajar en auto es mucho más riesgoso que volar.',
    counterMove: 'Pregúntate: ¿qué dicen las cifras reales, no los ejemplos que más recuerdo?',
  },
  'framing-effect': {
    name: 'Efecto marco',
    definition: 'Reaccionar distinto ante la misma información según cómo se presente.',
    scenario:
      'Una médica describe la misma operación a dos pacientes. Uno oye «El 90 % de los pacientes sobrevive». El otro oye «El 10 % de los pacientes muere». El primero está mucho más dispuesto a operarse.',
    options: ['Sesgo de optimismo', 'Efecto marco', 'Efecto ancla'],
    explanation:
      'Ambas frases describen las mismas probabilidades. Plantearlo como ganancia o como pérdida cambió la decisión, no los hechos.',
    counterMove: 'Plantea la elección al revés y comprueba si tu respuesta cambia.',
  },
  'sunk-cost-fallacy': {
    name: 'Falacia del costo hundido',
    definition: 'Seguir con algo por lo que ya invertimos en ello.',
    scenario:
      'Paula lleva una hora viendo una película que no le gusta. Se queda hasta el final porque ya pagó la entrada.',
    options: ['Falacia del jugador', 'Sesgo del statu quo', 'Falacia del costo hundido'],
    explanation:
      'El dinero de la entrada ya se gastó, se quede o se vaya. Solo la próxima hora sigue siendo una elección.',
    counterMove: 'Pregúntate: si no hubiera gastado nada todavía, ¿elegiría esto ahora?',
  },
  'survivorship-bias': {
    name: 'Sesgo de supervivencia',
    definition: 'Sacar conclusiones solo de los casos que salieron adelante.',
    scenario:
      'Una revista presenta a diez personas que dejaron la universidad y se hicieron multimillonarias, y concluye que abandonar los estudios es un camino inteligente hacia el éxito.',
    options: ['Sesgo de supervivencia', 'Efecto halo', 'Efecto del falso consenso'],
    explanation:
      'Las muchas personas que dejaron la universidad y no se hicieron multimillonarias no salen en la revista, así que la muestra solo enseña a los ganadores.',
    counterMove: 'Pregúntate: ¿quién intentó lo mismo y fracasó, y por qué no lo veo?',
  },
  'confirmation-bias-review': {
    name: 'Sesgo de confirmación',
    definition: 'Dar más peso a la información que encaja con lo que ya creemos.',
    scenario:
      'Javier cree que su nueva dieta le da más energía. Se fija en cada día que se siente genial y olvida los días de cansancio, así que la dieta parece funcionar.',
    options: ['Falacia del costo hundido', 'Sesgo de supervivencia', 'Sesgo de confirmación'],
    explanation:
      'Solo contaron los días que encajaban con la creencia, así que la dieta parece mejor de lo que muestran las pruebas.',
    counterMove: 'Pregúntate: ¿qué esperaría ver si me equivocara, y lo he buscado?',
  },
  'fundamental-attribution-error': {
    name: 'Error fundamental de atribución',
    definition: 'Explicar la conducta ajena por el carácter de la persona y pasar por alto su situación.',
    scenario:
      'Un cajero le responde de mala manera a Carmen. Ella decide que es simplemente una persona grosera, sin pensar que quizá está terminando un turno de doce horas.',
    options: ['Maldición del conocimiento', 'Error fundamental de atribución', 'Sesgo de confirmación'],
    explanation:
      'Carmen saltó a un juicio sobre quién es el cajero. La situación explica buena parte de la conducta, y tendemos a darle poco peso cuando se trata de otros.',
    counterMove: 'Pregúntate: ¿qué situación haría que una persona razonable actuara así?',
  },
  'status-quo-bias': {
    name: 'Sesgo del statu quo',
    definition: 'Preferir que las cosas sigan como están, aunque un cambio fuera mejor.',
    scenario:
      'Una empresa cambia su plan de jubilación para que los nuevos empleados queden inscritos automáticamente, salvo que pidan salir. La participación sube mucho, aunque las opciones son exactamente las mismas que antes.',
    options: ['Sesgo del statu quo', 'Sesgo de optimismo', 'Sesgo del punto ciego'],
    explanation:
      'Muchas personas se quedan con la opción que viene por defecto. Cambiar esa opción cambió la conducta sin cambiar las opciones de nadie.',
    counterMove: 'Pregúntate: si la opción por defecto fuera la otra, ¿me cambiaría a esta?',
  },
  'halo-effect': {
    name: 'Efecto halo',
    definition: 'Dejar que una buena impresión tiña nuestro juicio sobre cualidades que no tienen relación.',
    scenario:
      'Un candidato a un empleo se muestra seguro y va bien vestido. El entrevistador le pone mejor nota en honestidad y en habilidad técnica, aunque la entrevista no evaluó ninguna de las dos.',
    options: ['Efecto ancla', 'Efecto del falso consenso', 'Efecto halo'],
    explanation:
      'Un rasgo positivo se trasladó a la valoración de rasgos sobre los que el entrevistador no tenía pruebas.',
    counterMove: 'Valora cada cualidad por separado, usando solo las pruebas de esa cualidad.',
  },
  'false-consensus': {
    name: 'Efecto del falso consenso',
    definition: 'Sobrestimar cuántas personas comparten nuestras opiniones y costumbres.',
    scenario:
      'A Tomás le encanta la pizza con piña y le sorprende saber que a la mayoría de sus compañeros de trabajo no. Daba por hecho que casi todos opinaban igual.',
    options: ['Efecto del falso consenso', 'Sesgo de supervivencia', 'Efecto marco'],
    explanation:
      'Nuestra propia opinión nos parece normal, así que suponemos que es común. Tomás proyectó un gusto personal sobre el grupo.',
    counterMove: 'Pregúntate: ¿cómo podría averiguar de verdad lo que piensan los demás?',
  },
  'gamblers-fallacy': {
    name: 'Falacia del jugador',
    definition: 'Creer que los resultados aleatorios pasados cambian las probabilidades de los futuros.',
    scenario:
      'Una ruleta cae en rojo seis veces seguidas. Valeria apuesta fuerte al negro, segura de que «ya le toca».',
    options: ['Falacia del costo hundido', 'Falacia del jugador', 'Heurística de disponibilidad'],
    explanation:
      'Cada tirada es independiente. La ruleta no tiene memoria, así que la probabilidad de negro es la misma que en cualquier otra tirada.',
    counterMove: 'Pregúntate: ¿este proceso tiene alguna memoria de los resultados anteriores?',
  },
  'curse-of-knowledge': {
    name: 'Maldición del conocimiento',
    definition: 'Olvidar cómo es no saber algo que conocemos bien.',
    scenario:
      'Una experta escribe las instrucciones de instalación de una nueva aplicación y se salta los pasos que a ella le parecen obvios. La mayoría de los principiantes se atasca en el paso dos.',
    options: ['Maldición del conocimiento', 'Error fundamental de atribución', 'Efecto halo'],
    explanation:
      'Una vez que sabemos algo, cuesta imaginar no saberlo, así que omitimos lo que necesitan los principiantes.',
    counterMove: 'Pide a alguien nuevo que lo pruebe, o explícalo como si fuera para alguien que nunca lo ha visto.',
  },
  'anchoring-review': {
    name: 'Efecto ancla',
    definition: 'Apoyarnos demasiado en el primer número o dato que vemos.',
    scenario:
      'El formulario de donación de una organización benéfica sugiere dar $100, $250 o $500. Inés, que pensaba dar $50, da $100.',
    options: ['Efecto ancla', 'Efecto halo', 'Maldición del conocimiento'],
    explanation:
      'Las cantidades sugeridas fijaron un punto de referencia que empujó la donación hacia arriba.',
    counterMove: 'Antes de ver la cifra de otra persona, anota tu propia estimación.',
  },
  'automation-bias': {
    name: 'Sesgo de automatización',
    definition: 'Confiar en los sistemas automáticos por encima de nuestro propio juicio y de lo que tenemos delante.',
    scenario:
      'Una aplicación de navegación le indica a un conductor que gire hacia una calle con un cartel de «Calle cerrada». El conductor le hace caso a la aplicación y termina atascado.',
    options: ['Sesgo del statu quo', 'Sesgo de automatización', 'Efecto ancla'],
    explanation:
      'El conductor dejó que la aplicación pesara más que una prueba clara. Lo mismo puede pasar con las herramientas de IA, incluida esta.',
    counterMove: 'Toma lo que diga una herramienta como una sugerencia y compáralo con lo que puedes ver.',
  },
  'bias-blind-spot': {
    name: 'Sesgo del punto ciego',
    definition: 'Ver los sesgos en los demás con más facilidad que en nosotros mismos.',
    scenario:
      'Después de leer sobre sesgos cognitivos, Martín concluye que la mayoría de la gente está bastante sesgada, pero califica su propio juicio como mejor que el promedio.',
    options: ['Sesgo del punto ciego', 'Sesgo de optimismo', 'Efecto del falso consenso'],
    explanation:
      'Aprender sobre los sesgos suele hacernos mejores para detectarlos en otros, no en nosotros.',
    counterMove: 'Supón que tienes tantos sesgos como cualquiera, y busca dónde están.',
  },
  'planning-fallacy': {
    name: 'Falacia de la planificación',
    definition: 'Subestimar cuánto tardarán nuestras propias tareas, aunque ya nos hayamos retrasado antes.',
    scenario:
      'Raúl cuenta con terminar un informe en una tarde. Cada uno de los últimos cuatro informes le llevó unas tres tardes, pero Raúl confía en que esta vez será distinto.',
    options: ['Falacia de la planificación', 'Falacia del costo hundido', 'Sesgo del punto ciego'],
    explanation:
      'Raúl partió del mejor escenario para esta tarea en vez de lo que de verdad han tardado tareas parecidas.',
    counterMove: 'Parte de lo que de verdad te llevaron tareas parecidas y luego ajusta.',
  },
  'base-rate-neglect': {
    name: 'Falacia de la tasa base',
    definition: 'Ignorar lo común que es algo en general al juzgar un caso concreto.',
    scenario:
      'Pablo es callado, le encantan los libros y tiene el escritorio ordenado. Si se pregunta si es más probable que Pablo sea bibliotecario o vendedor, la mayoría dice bibliotecario, aunque los vendedores superan muchas veces en número a los bibliotecarios.',
    options: ['Efecto halo', 'Falacia de la tasa base', 'Efecto ancla'],
    explanation:
      'La descripción encaja con el estereotipo de bibliotecario, pero hay tantos más vendedores que un vendedor callado y lector sigue siendo la opción más probable.',
    counterMove: 'Pregúntate: antes de mirar los detalles, ¿con qué frecuencia se da cada posibilidad?',
  },
  'hindsight-bias': {
    name: 'Sesgo retrospectivo',
    definition: 'Creer, después de que algo pasa, que lo veíamos venir.',
    scenario:
      'Después de que su equipo pierde la final, Elena les dice a sus amigos que siempre supo que la defensa era muy débil. Antes del partido, había pronosticado una victoria fácil.',
    options: ['Sesgo de confirmación', 'Falacia de la planificación', 'Sesgo retrospectivo'],
    explanation:
      'Conocer el resultado cambia nuestro recuerdo de lo que esperábamos, así que el desenlace parece haber sido previsible desde el principio.',
    counterMove: 'Anota tus predicciones antes de saber el resultado y luego compáralas.',
  },
  'authority-bias': {
    name: 'Sesgo de autoridad',
    definition: 'Dar más peso a una afirmación por quién la dice, incluso fuera de su especialidad.',
    scenario:
      'Un cirujano cardíaco famoso recomienda en un anuncio una nueva aplicación para hacer presupuestos. Muchos espectadores la descargan, confiando en su criterio sobre finanzas personales.',
    options: ['Sesgo de autoridad', 'Sesgo del statu quo', 'Falacia de la planificación'],
    explanation:
      'Ser experto en un campo no se traslada a otro, pero el prestigio del cirujano hace que el consejo parezca creíble.',
    counterMove: 'Pregúntate: ¿esta persona es experta en esta pregunta concreta?',
  },
  'sunk-cost-fallacy-review': {
    name: 'Falacia del costo hundido',
    definition: 'Seguir con algo por lo que ya invertimos en ello.',
    scenario:
      'Una empresa lleva dos años gastando en un software que todavía no funciona. Sus directivos aprueban otro año de financiación porque «hemos invertido demasiado para parar ahora».',
    options: ['Sesgo del statu quo', 'Falacia del costo hundido', 'Sesgo retrospectivo'],
    explanation:
      'Los dos años ya están gastados pase lo que pase. La única pregunta es si el próximo año de financiación vale la pena.',
    counterMove: 'Pregúntate: si no hubiera gastado nada todavía, ¿elegiría esto ahora?',
  },
  'belief-bias': {
    name: 'Sesgo de creencia',
    definition: 'Juzgar la lógica de un argumento según si nos gusta su conclusión.',
    scenario:
      'Piensa en esto: «Todas las flores necesitan agua. Las rosas necesitan agua. Por lo tanto, las rosas son flores». Mucha gente considera que el argumento es lógicamente válido porque la conclusión es verdadera.',
    options: ['Falacia del jugador', 'Sesgo de confirmación', 'Sesgo de creencia'],
    explanation:
      'Necesitar agua no convierte algo en flor, así que el razonamiento falla aunque la conclusión resulte ser cierta. Una conclusión creíble ocultó un mal argumento.',
    counterMove: 'Cambia la conclusión por una con la que no estés de acuerdo y comprueba si la lógica sigue pareciéndote bien.',
  },
  'self-serving-bias': {
    name: 'Sesgo de autoservicio',
    definition: 'Atribuirnos los éxitos y culpar a las circunstancias de los fracasos.',
    scenario:
      'Cuando la presentación de Óscar sale bien, lo atribuye a su preparación. Cuando la siguiente fracasa, culpa al proyector y a un público difícil.',
    options: ['Sesgo de autoservicio', 'Error fundamental de atribución', 'Sesgo retrospectivo'],
    explanation:
      'Atribuirnos los aciertos y culpar a factores externos de los fallos protege cómo nos sentimos con nosotros mismos, pero dificulta aprender de los errores.',
    counterMove: 'Pregúntate: ¿qué parte de este resultado fue mía, haya salido bien o mal?',
  },
  'zero-risk-bias': {
    name: 'Sesgo del riesgo cero',
    definition: 'Preferir eliminar del todo un riesgo pequeño antes que reducir más un riesgo mayor.',
    scenario:
      'Una ciudad puede eliminar un contaminante poco común de un pozo, lo que reduce los casos de enfermedad esperados de 5 a 0, o reducir un contaminante común en toda la ciudad, lo que baja los casos de 50 a 25. Muchos vecinos prefieren el primer plan.',
    options: ['Efecto marco', 'Sesgo del riesgo cero', 'Sesgo del statu quo'],
    explanation:
      'El segundo plan evita 25 casos en vez de 5, pero llevar un riesgo hasta cero se siente más seguro.',
    counterMove: 'Compara el daño total que se evita, no si un riesgo llega a cero.',
  },
  'forer-effect': {
    name: 'Efecto Forer',
    definition: 'Considerar que descripciones vagas y generales nos retratan con una precisión única.',
    scenario:
      'Un test en línea le dice a Sofía: «Tienes mucho potencial sin aprovechar y a veces dudas de si tomaste la decisión correcta». Ella está asombrada de lo bien que la conoce.',
    options: ['Sesgo de confirmación', 'Sesgo del punto ciego', 'Efecto Forer'],
    explanation:
      'Frases así encajan con casi todo el mundo, así que parecen personales sin decir nada concreto.',
    counterMove: 'Pregúntate: ¿esta descripción encajaría con la mayoría de la gente que conozco?',
  },
  'outcome-bias': {
    name: 'Sesgo de resultado',
    definition: 'Juzgar una decisión por cómo salió y no por lo que se sabía al tomarla.',
    scenario:
      'Julia pone todos sus ahorros en una sola acción arriesgada porque se lo recomendó un amigo, y su valor se triplica. Sus amigos lo elogian como una decisión inteligente.',
    options: ['Sesgo de resultado', 'Sesgo de supervivencia', 'Falacia del jugador'],
    explanation:
      'Salió bien, pero la decisión era una apuesta con la misma información en cualquier caso. Las buenas consecuencias pueden seguir a malas decisiones, y al revés.',
    counterMove: 'Pregúntate: ¿seguiría pareciendo una buena decisión si hubiera salido mal?',
  },
  'illusory-truth-effect': {
    name: 'Efecto de la verdad ilusoria',
    definition: 'Creer más una afirmación después de oírla varias veces.',
    scenario:
      'Mateo ha visto en varios videos la afirmación de que «solo usamos el 10 % del cerebro». No recuerda ninguna fuente, pero ahora le parece obviamente cierta.',
    options: ['Heurística de disponibilidad', 'Efecto de la verdad ilusoria', 'Sesgo de autoridad'],
    explanation:
      'La repetición hace que una frase resulte familiar, y lo familiar parece verdadero. Lo del 10 % es un mito.',
    counterMove: 'Pregúntate: ¿sé por qué esto es cierto, o solo lo he oído muchas veces?',
  },
  'availability-heuristic-review': {
    name: 'Heurística de disponibilidad',
    definition: 'Juzgar la probabilidad de algo por lo fácil que nos vienen ejemplos a la mente.',
    scenario:
      'Después de enterarse del robo en la casa de un vecino, Isabel calcula que los robos en su barrio son mucho más frecuentes de lo que muestran los registros de la policía.',
    options: ['Efecto ancla', 'Sesgo de resultado', 'Heurística de disponibilidad'],
    explanation:
      'Una sola historia vívida y reciente hizo que los robos fueran fáciles de imaginar, así que parecieron más comunes de lo que son.',
    counterMove: 'Pregúntate: ¿qué dicen las cifras reales, no los ejemplos que más recuerdo?',
  },
  'bandwagon-effect': {
    name: 'Efecto arrastre',
    definition: 'Adoptar una elección o una creencia porque muchos otros ya lo hicieron.',
    scenario:
      'Hay dos restaurantes uno al lado del otro. Uno tiene una fila que sale por la puerta y el otro está vacío. Natalia se pone en la fila sin mirar el menú ni ninguna reseña.',
    options: ['Sesgo del statu quo', 'Efecto halo', 'Efecto arrastre'],
    explanation:
      'Una multitud puede ser una señal útil, pero también puede significar solo que otros siguieron a la multitud. Natalia no comprobó nada más.',
    counterMove: 'Pregúntate: ¿qué sé de esto, aparte de cuántas personas lo eligieron?',
  },
  'spotlight-effect': {
    name: 'Efecto reflector',
    definition: 'Sobrestimar cuánto notan los demás nuestro aspecto y nuestros errores.',
    scenario:
      'Hugo se derrama café en la camisa antes de una reunión y pasa la hora seguro de que todos miran la mancha. Después, nadie la recuerda.',
    options: ['Efecto reflector', 'Maldición del conocimiento', 'Sesgo de negatividad'],
    explanation:
      'Somos el centro de nuestra propia atención, así que suponemos que somos el centro de la de todos. Los estudios muestran que la gente cree que la notan cerca del doble de lo que en realidad ocurre.',
    counterMove: 'Pregúntate: ¿cuánto me fijé yo la última vez que a otra persona le pasó esto?',
  },
  'ikea-effect': {
    name: 'Efecto IKEA',
    definition: 'Valorar más las cosas porque las hicimos nosotros mismos.',
    scenario:
      'Después de dos horas armando una estantería algo inestable, Marta la valora más que otra más firme de la tienda y no la vendería por lo que pagó.',
    options: ['Falacia del costo hundido', 'Efecto IKEA', 'Sesgo del statu quo'],
    explanation:
      'Construir algo con éxito por nuestra cuenta aumenta cuánto lo valoramos, más allá de lo que valdría para cualquier otra persona.',
    counterMove: 'Pregúntate: ¿lo valoraría tanto si lo hubiera hecho otra persona?',
  },
  'conjunction-fallacy': {
    name: 'Falacia de la conjunción',
    definition: 'Juzgar una combinación concreta de hechos como más probable que una de sus partes.',
    scenario:
      '¿Qué es más probable el próximo año: «un gran terremoto en Chile» o «un gran terremoto en Chile que provoque una inundación»? Mucha gente elige la segunda.',
    options: ['Heurística de disponibilidad', 'Efecto ancla', 'Falacia de la conjunción'],
    explanation:
      'Todo terremoto que provoca una inundación también es un terremoto, así que la segunda opción nunca puede ser más probable. Los detalles extra hacen la historia más vívida, no más probable.',
    counterMove: 'Pregúntate: ¿este detalle extra lo hace más probable o solo más convincente?',
  },
  'negativity-bias': {
    name: 'Sesgo de negatividad',
    definition: 'Dar más peso a las malas experiencias e informaciones que a las buenas de igual intensidad.',
    scenario:
      'Rocío recibe diez comentarios amables y uno crítico sobre su charla. Esa noche, solo puede pensar en la crítica.',
    options: ['Sesgo de negatividad', 'Efecto reflector', 'Sesgo de confirmación'],
    explanation:
      'La información negativa capta más atención y pesa más, así que una crítica puede pesar más que diez elogios.',
    counterMove: 'Pregúntate: si doy el mismo peso a lo bueno y a lo malo, ¿cuál es el panorama general?',
  },
  'naive-realism': {
    name: 'Realismo ingenuo',
    definition: 'Suponer que vemos el mundo tal como es, así que quien no está de acuerdo debe de estar mal informado o tener sesgos.',
    scenario:
      'Dos amigos ven una jugada dudosa que pita el árbitro. Cada uno está seguro de que su visión es simplemente obvia y de que el otro solo la ve distinto por el equipo al que apoya.',
    options: ['Efecto del falso consenso', 'Realismo ingenuo', 'Sesgo de autoservicio'],
    explanation:
      'Cada amigo trata su propia visión como la realidad pura y busca excusas para la del otro. Rara vez notamos que nuestra perspectiva es una perspectiva.',
    counterMove: 'Pregúntate: ¿qué tendría que creer una persona razonable para verlo al revés?',
  },
  'framing-effect-review': {
    name: 'Efecto marco',
    definition: 'Reaccionar distinto ante la misma información según cómo se presente.',
    scenario:
      'Los compradores prefieren carne molida etiquetada «75 % magra» a la misma carne etiquetada «25 % grasa».',
    options: ['Efecto marco', 'Efecto halo', 'Efecto ancla'],
    explanation:
      'Las dos etiquetas describen la misma carne. Describirla por lo bueno en vez de por lo malo cambió la elección.',
    counterMove: 'Plantea la elección al revés y comprueba si tu respuesta cambia.',
  },
  'clustering-illusion': {
    name: 'Ilusión de agrupamiento',
    definition: 'Ver patrones con sentido en rachas aleatorias.',
    scenario:
      'La lista de reproducción de Clara está en modo aleatorio y pone tres canciones seguidas del mismo artista. Ella decide que el modo aleatorio no es realmente aleatorio.',
    options: ['Falacia del jugador', 'Sesgo de confirmación', 'Ilusión de agrupamiento'],
    explanation:
      'Las secuencias aleatorias producen rachas más a menudo de lo que esperamos. Un orden de verdad aleatorio suele parecer menos aleatorio que uno diseñado para evitar repeticiones.',
    counterMove: 'Pregúntate: ¿con qué frecuencia pasaría esto solo por azar?',
  },
  reactance: {
    name: 'Reactancia psicológica',
    definition: 'Resistirnos a una petición porque la sentimos como una amenaza a nuestra libertad.',
    scenario:
      'Un cartel dice: «Terminantemente prohibido usar el teléfono a partir de aquí». Roberto, que no pensaba usar el suyo, de pronto siente unas ganas enormes de mirarlo.',
    options: ['Reactancia psicológica', 'Sesgo del statu quo', 'Efecto arrastre'],
    explanation:
      'Que nos digan que no podemos hacer algo puede volverlo más atractivo, como una forma de recuperar nuestra libertad de elegir.',
    counterMove: 'Pregúntate: ¿de verdad quiero esto, o solo no me gusta que me digan que no?',
  },
  'third-person-effect': {
    name: 'Efecto de tercera persona',
    definition: 'Pensar que los mensajes de los medios influyen más en los demás que en nosotros.',
    scenario:
      'Tras una ola de anuncios llamativos de una nueva bebida energética, Nicolás dice que a sus amigos los manipulan los anuncios, pero que a él no le afectan.',
    options: ['Efecto halo', 'Efecto de tercera persona', 'Reactancia psicológica'],
    explanation:
      'Tendemos a ver a los demás como más fáciles de influir que nosotros, lo que nos deja menos en guardia ante los mismos mensajes.',
    counterMove: 'Pregúntate: si este anuncio funciona con otras personas, ¿por qué no funcionaría conmigo?',
  },
  'false-memory': {
    name: 'Falsos recuerdos',
    definition: 'Recordar con seguridad hechos que nunca ocurrieron, o que ocurrieron de otra manera.',
    scenario:
      'Años después, dos hermanas recuerdan con todo detalle haber sido la que encontró al perro perdido de la familia. Solo una de ellas puede tener razón.',
    options: ['Sesgo retrospectivo', 'Sesgo de autoservicio', 'Falsos recuerdos'],
    explanation:
      'La memoria se reconstruye cada vez que evocamos algo, así que un recuerdo vívido y seguro puede ser erróneo.',
    counterMove: 'Pregúntate: ¿hay algún registro que pueda comprobar este recuerdo?',
  },
  suggestibility: {
    name: 'Sugestionabilidad',
    definition: 'Dejar que las preguntas tendenciosas o la información posterior cambien lo que recordamos.',
    scenario:
      'Tras ver un video de un choque, las personas a las que se pregunta «¿A qué velocidad iban los autos cuando se estrellaron uno contra otro?» recuerdan velocidades más altas, y algunas recuerdan vidrios rotos que nunca estuvieron ahí.',
    options: ['Sugestionabilidad', 'Maldición del conocimiento', 'Sesgo del statu quo'],
    explanation:
      'La palabra «estrellaron» cambió el propio recuerdo, no solo la respuesta. Lo que oímos después puede reescribir en silencio lo que creemos haber visto.',
    counterMove: 'Pregúntate: ¿pudo la forma en que me preguntaron moldear lo que recuerdo?',
  },
  'in-group-favoritism': {
    name: 'Favoritismo endogrupal',
    definition: 'Favorecer a la gente de nuestro propio grupo, aunque los grupos sean arbitrarios.',
    scenario:
      'Se divide a unos voluntarios en dos equipos lanzando una moneda. Cuando se les pide repartir un premio, la mayoría da más a su propio equipo, aunque no conocen a nadie de ninguno de los dos.',
    options: ['Efecto arrastre', 'Favoritismo endogrupal', 'Efecto del falso consenso'],
    explanation:
      'Un equipo asignado con una moneda bastó para que la gente favoreciera a «nosotros» frente a «ellos».',
    counterMove: 'Pregúntate: ¿decidiría lo mismo si esta persona estuviera en el otro equipo?',
  },
  'survivorship-bias-review': {
    name: 'Sesgo de supervivencia',
    definition: 'Sacar conclusiones solo de los casos que salieron adelante.',
    scenario:
      'Una aficionada a las casas antiguas dice que hace un siglo se construía mejor, y señala las sólidas casas viejas que siguen en pie en el pueblo.',
    options: ['Sesgo retrospectivo', 'Sesgo de supervivencia', 'Efecto halo'],
    explanation:
      'Las casas mal construidas de esa época se han derribado casi todas, así que solo quedan a la vista las mejores.',
    counterMove: 'Pregúntate: ¿quién intentó lo mismo y fracasó, y por qué no lo veo?',
  },
  'loss-aversion': {
    name: 'Aversión a la pérdida',
    definition: 'Sentir una pérdida con más fuerza que una ganancia del mismo tamaño.',
    scenario:
      'A Bruno le ofrecen lanzar una moneda: si sale cara, gana $120; si sale cruz, pierde $100. Las probabilidades lo favorecen, pero lo rechaza porque perder $100 le dolería demasiado.',
    options: ['Efecto marco', 'Aversión a la pérdida', 'Sesgo del statu quo'],
    explanation:
      'Para Bruno, perder $100 pesa más que ganar $120, así que rechaza una apuesta que le conviene.',
    counterMove: 'Pregúntate: si hiciera apuestas como esta muchas veces, ¿saldría ganando?',
  },
  'endowment-effect': {
    name: 'Efecto dotación',
    definition: 'Valorar más algo solo porque es nuestro.',
    scenario:
      'Rosa consiguió gratis una entrada para un concierto. Nunca pagaría más de $40 por una, pero rechaza una oferta de $90 por la suya.',
    options: ['Falacia del costo hundido', 'Efecto ancla', 'Efecto dotación'],
    explanation:
      'Tener la entrada hizo que Rosa la valorara más. Venderla se siente como una pérdida, así que pide mucho más de lo que ella pagaría.',
    counterMove: 'Pregúntate: si esto no fuera mío, ¿cuánto pagaría por conseguirlo?',
  },
  'decoy-effect': {
    name: 'Efecto señuelo',
    definition: 'Cambiar nuestra elección entre dos opciones cuando se añade una tercera claramente peor.',
    scenario:
      'Un cine vende palomitas pequeñas a $3 y grandes a $7. Pocos compran las grandes. Luego añade unas medianas a $6,50, y las ventas de las grandes se disparan, aunque casi nadie compra las medianas.',
    options: ['Efecto señuelo', 'Efecto ancla', 'Efecto arrastre'],
    explanation:
      'Las medianas existen para que las grandes parezcan una ganga. Cambiaron cuál de las dos opciones originales elegía la gente.',
    counterMove: 'Quita la opción que nunca elegirías y luego decide entre las demás.',
  },
  'mere-exposure-effect': {
    name: 'Efecto de mera exposición',
    definition: 'Que algo nos guste más solo porque lo hemos visto muchas veces.',
    scenario:
      'A Omar le pareció aburrida una canción nueva de la radio. Después de oírla todo el mes en tiendas y anuncios, se sorprende tarareándola y ahora dice que le gusta.',
    options: ['Efecto de la verdad ilusoria', 'Efecto de mera exposición', 'Efecto arrastre'],
    explanation:
      'La canción no cambió en nada. El simple contacto repetido la volvió familiar, y lo familiar resulta agradable.',
    counterMove: 'Pregúntate: ¿de verdad me gusta, o solo lo he visto mucho?',
  },
  'peak-end-rule': {
    name: 'Regla del pico y el final',
    definition: 'Juzgar una experiencia sobre todo por su momento más intenso y por cómo terminó.',
    scenario:
      'Una familia pasa en la playa una semana casi siempre lluviosa y aburrida. La última tarde ven una puesta de sol espectacular. De vuelta en casa, todos dicen que fueron unas vacaciones estupendas.',
    options: ['Sesgo retrospectivo', 'Sesgo de negatividad', 'Regla del pico y el final'],
    explanation:
      'La memoria dio un peso extra al mejor momento y al cierre. Los muchos días grises apenas contaron.',
    counterMove: 'Pregúntate: ¿cómo me sentí día a día, no solo en el mejor momento y al final?',
  },
  'overconfidence-effect': {
    name: 'Efecto de exceso de confianza',
    definition: 'Estar más seguros de nuestros juicios de lo que justifica nuestro nivel de acierto.',
    scenario:
      'En un concurso de preguntas, Tania marca cada respuesta de la que está «segura al 99 %». Después descubre que más o menos una de cada cinco de esas respuestas estaba mal.',
    options: ['Efecto de exceso de confianza', 'Maldición del conocimiento', 'Sesgo del punto ciego'],
    explanation:
      'Si Tania estuviera bien calibrada, unas 99 de cada 100 de esas respuestas serían correctas. Su confianza iba muy por delante de su acierto.',
    counterMove: 'Lleva un registro de tus predicciones y comprueba cuántas veces «seguro» resultó cierto.',
  },
  'halo-effect-review': {
    name: 'Efecto halo',
    definition: 'Dejar que una buena impresión tiña nuestro juicio sobre cualidades que no tienen relación.',
    scenario:
      'Un restaurante tiene una decoración preciosa y un personal amable. Los comensales califican la comida de excelente, aunque una cata a ciegas muestra después que es normal.',
    options: ['Sesgo de autoridad', 'Efecto halo', 'Efecto arrastre'],
    explanation:
      'El local agradable y el buen servicio se trasladaron a la comida, que los comensales juzgaron como si compartiera esas cualidades.',
    counterMove: 'Valora cada cualidad por separado, usando solo las pruebas de esa cualidad.',
  },
  'illusion-of-control': {
    name: 'Ilusión de control',
    definition: 'Creer que podemos influir en resultados que en realidad dependen del azar.',
    scenario:
      'En un juego de dados, León lanza con fuerza cuando necesita un número alto y con suavidad cuando necesita uno bajo. Está seguro de que eso ayuda.',
    options: ['Falacia del jugador', 'Ilusión de agrupamiento', 'Ilusión de control'],
    explanation:
      'La forma de lanzar no afecta a un dado equilibrado. Participar activamente hace que el azar parezca habilidad.',
    counterMove: 'Pregúntate: ¿el resultado sería distinto si otra persona lo hiciera por mí?',
  },
  'regression-fallacy': {
    name: 'Falacia de la regresión',
    definition: 'Atribuir a una causa un cambio que solo fue una vuelta a lo normal.',
    scenario:
      'Un entrenador les grita a sus jugadores después del peor partido de la temporada. En el siguiente partido juegan mejor, y el entrenador concluye que gritar funciona.',
    options: ['Falacia de la regresión', 'Sesgo de resultado', 'Sesgo de autoservicio'],
    explanation:
      'A un partido inusualmente malo suele seguirle uno más normal, con gritos o sin ellos. La mejora probablemente habría llegado de todos modos.',
    counterMove: 'Pregúntate: ¿el punto de partida era inusual, y las cosas habrían vuelto a lo normal de todos modos?',
  },
  'scope-insensitivity': {
    name: 'Insensibilidad al alcance',
    definition: 'No ajustar cuánto nos importa algo al tamaño del problema.',
    scenario:
      'A un grupo se le pregunta cuánto daría para salvar a 2000 aves de un derrame de petróleo. A otro, para salvar a 200 000 aves. Los dos grupos ofrecen más o menos la misma cantidad.',
    options: ['Falacia de la tasa base', 'Insensibilidad al alcance', 'Efecto ancla'],
    explanation:
      'Cien veces más aves apenas cambiaron lo que la gente daría. El sentimiento responde a una imagen, no al número.',
    counterMove: 'Pregúntate: si el número fuera diez veces mayor o menor, ¿debería cambiar mi respuesta?',
  },
  'present-bias': {
    name: 'Sesgo del presente',
    definition: 'Dar demasiado peso a las recompensas inmediatas frente a recompensas mayores más adelante.',
    scenario:
      'En enero, Nuria dice que empezará a ahorrar en marzo. Cuando llega marzo, prefiere gastarse el dinero ya y planea empezar a ahorrar en junio.',
    options: ['Falacia de la planificación', 'Sesgo del statu quo', 'Sesgo del presente'],
    explanation:
      'Visto de lejos, el beneficio futuro parece valer la pena. Cuando el costo es hoy, el presente vuelve a ganar.',
    counterMove: 'Decide con antelación y hazlo automático, para que el «ahora» nunca tenga voto.',
  },
  'omission-bias': {
    name: 'Sesgo de omisión',
    definition: 'Juzgar el daño causado por actuar como peor que un daño igual causado por no hacer nada.',
    scenario:
      'Una madre decide no ponerle a su hijo una vacuna que tiene un riesgo mínimo de efectos secundarios, aunque no vacunarlo implica un riesgo mucho mayor de contraer la enfermedad.',
    options: ['Sesgo de omisión', 'Sesgo del riesgo cero', 'Sesgo de negatividad'],
    explanation:
      'El daño por actuar se siente como culpa nuestra, mientras que el daño por no actuar se siente como mala suerte. Por eso se aceptó el riesgo mayor de no hacer nada.',
    counterMove: 'Compara los resultados de actuar y de no actuar como si ambos fueran decisiones.',
  },
  'ambiguity-aversion': {
    name: 'Aversión a la ambigüedad',
    definition: 'Preferir riesgos conocidos a riesgos desconocidos, aunque lo desconocido pueda ser mejor.',
    scenario:
      'El frasco A tiene 50 canicas rojas y 50 azules. El frasco B tiene 100 canicas en una proporción desconocida. Cuando se pide a la gente apostar a sacar una roja, la mayoría elige el frasco A, y también lo elige cuando se le pide apostar a la azul.',
    options: ['Aversión a la pérdida', 'Sesgo del statu quo', 'Aversión a la ambigüedad'],
    explanation:
      'Elegir el frasco A para las dos apuestas no se explica por lo que se crea sobre la mezcla. La gente simplemente evita las probabilidades que no puede ver.',
    counterMove: 'Pregúntate: ¿evito esto porque es peor, o solo porque lo conozco menos?',
  },
  'gamblers-fallacy-review': {
    name: 'Falacia del jugador',
    definition: 'Creer que los resultados aleatorios pasados cambian las probabilidades de los futuros.',
    scenario:
      'Una pareja tiene tres hijas. Mientras esperan a su cuarto bebé, les dicen a sus amigos que «esta vez seguro que es niño».',
    options: ['Falacia del jugador', 'Ilusión de agrupamiento', 'Sesgo retrospectivo'],
    explanation:
      'Cada nacimiento es más o menos 50/50, sin importar lo que vino antes. Las hijas anteriores no hacen que «ya toque» un niño.',
    counterMove: 'Pregúntate: ¿este proceso tiene alguna memoria de los resultados anteriores?',
  },
  'certainty-effect': {
    name: 'Efecto certeza',
    definition: 'Valorar en exceso algo seguro frente a un resultado que solo es muy probable.',
    scenario:
      'La gente paga mucho más por reducir un riesgo del 1 % al 0 % que por reducirlo del 4 % al 3 %, aunque en los dos casos el riesgo baja lo mismo.',
    options: ['Efecto marco', 'Efecto certeza', 'Falacia de la tasa base'],
    explanation:
      'Eliminar el último resto de riesgo se siente especial. La misma bajada de un punto en otro lugar apenas parece valer la pena.',
    counterMove: 'Compara el tamaño de cada cambio, no si termina en cero o en cien.',
  },
  'mental-accounting': {
    name: 'Contabilidad mental',
    definition: 'Tratar el dinero de forma distinta según de dónde vino o para qué lo apartamos.',
    scenario:
      'Carlos arrastra una deuda en su tarjeta de crédito al 20 % de interés. Cuando recibe una devolución de impuestos de $500, se la gasta en un fin de semana fuera porque la siente como «dinero extra».',
    options: ['Sesgo del presente', 'Falacia del costo hundido', 'Contabilidad mental'],
    explanation:
      'Un peso es un peso. Carlos guardó la devolución en el apartado de «diversión» en vez de usarla para pagar una deuda cara.',
    counterMove: 'Pregúntate: ¿lo gastaría así si viniera de mi sueldo normal?',
  },
  'projection-bias': {
    name: 'Sesgo de proyección',
    definition: 'Suponer que nuestros gustos y necesidades futuros serán como lo que sentimos ahora.',
    scenario:
      'Ana va al supermercado con el estómago vacío y llena el carrito de cosas para picar. Semanas después, la mayoría sigue en la alacena.',
    options: ['Sesgo de proyección', 'Sesgo del presente', 'Falacia de la planificación'],
    explanation:
      'Ana compró para la persona hambrienta que era en la tienda, no para la que comería en casa.',
    counterMove: 'Pregúntate: ¿seguiré queriendo esto cuando se me pase el cansancio, el hambre o la emoción?',
  },
  'hot-cold-empathy-gap': {
    name: 'Brecha de empatía caliente-frío',
    definition: 'Subestimar cuánto cambiarán nuestra conducta las emociones intensas.',
    scenario:
      'Tranquilo y lleno después de comer, Rubén promete que en la fiesta de esta noche no se acercará a la mesa de postres. A las nueve de la noche va por su tercera porción de pastel.',
    options: ['Sesgo de contención', 'Brecha de empatía caliente-frío', 'Sesgo de optimismo'],
    explanation:
      'En calma, Rubén no podía imaginar lo fuerte que sería el antojo. Planeó para una versión equivocada de sí mismo.',
    counterMove: 'Planea según cómo te sentirás en el momento, no según cómo te sientes mientras planeas.',
  },
  'affect-heuristic': {
    name: 'Heurística del afecto',
    definition: 'Dejar que lo que sentimos por algo guíe nuestro juicio sobre sus riesgos y beneficios.',
    scenario:
      'A Mercedes le encanta la cadena de cafeterías de su barrio y no le gusta una nueva bebida energética. Cuando le preguntan por la salud, califica el café como de bajo riesgo y alto beneficio, y la bebida al revés, aunque ambos tienen una cantidad parecida de cafeína.',
    options: ['Efecto halo', 'Sesgo de confirmación', 'Heurística del afecto'],
    explanation:
      'Una sensación agradable hizo que los riesgos parecieran pequeños y los beneficios grandes; una desagradable hizo lo contrario. Los hechos no decidieron nada.',
    counterMove: 'Juzga los riesgos y los beneficios por separado, cada uno con sus propias pruebas.',
  },
  'representativeness-heuristic': {
    name: 'Heurística de representatividad',
    definition: 'Juzgar la probabilidad de algo por cuánto se parece a un caso típico.',
    scenario:
      'Sonia es callada y le encanta la poesía. Si se pregunta si es más probable que sea bibliotecaria o vendedora, la mayoría dice bibliotecaria, aunque hay muchísimas más vendedoras.',
    options: ['Heurística de representatividad', 'Efecto halo', 'Efecto Forer'],
    explanation:
      'Sonia encaja con la imagen de una bibliotecaria, así que esa respuesta parece correcta. Casi nadie pensó en lo común que es cada trabajo.',
    counterMove: 'Pregúntate: antes de la descripción, ¿qué probabilidad tenía cada opción?',
  },
  'planning-fallacy-review': {
    name: 'Falacia de la planificación',
    definition: 'Subestimar cuánto tardarán nuestras propias tareas, aunque ya nos hayamos retrasado antes.',
    scenario:
      'Cada año, Eduardo planea hacer su declaración de impuestos en una tarde. Cada año le lleva casi todo un fin de semana. Este año vuelve a reservar una sola tarde.',
    options: ['Falacia de la planificación', 'Efecto de exceso de confianza', 'Sesgo del presente'],
    explanation:
      'Eduardo planea a partir del mejor escenario para la tarea de este año e ignora su propio historial de lo que de verdad tarda.',
    counterMove: 'Parte de lo que de verdad te llevaron tareas parecidas y luego ajusta.',
  },
  'law-of-small-numbers': {
    name: 'Ley de los pequeños números',
    definition: 'Sacar conclusiones firmes de muy pocos ejemplos.',
    scenario:
      'Un restaurante nuevo recibe tres reseñas de cinco estrellas en su primera semana. Nicolás le dice a todo el mundo que es el mejor restaurante de la ciudad.',
    options: ['Efecto arrastre', 'Ley de los pequeños números', 'Efecto halo'],
    explanation:
      'Tres reseñas pueden ser fácilmente de amigos o pura suerte. Las muestras pequeñas varían muchísimo, así que dicen poco sobre el largo plazo.',
    counterMove: 'Pregúntate: ¿en cuántos casos se basa esto, y podría explicarlo el azar?',
  },
  'illusory-correlation': {
    name: 'Correlación ilusoria',
    definition: 'Ver una relación entre dos cosas que en realidad no están relacionadas.',
    scenario:
      'Las enfermeras de una planta de un hospital están seguras de que nacen más bebés con luna llena. Los registros del hospital no muestran ninguna diferencia.',
    options: ['Heurística de disponibilidad', 'Falacia del jugador', 'Correlación ilusoria'],
    explanation:
      'Las noches de mucho trabajo con luna llena se recuerdan, y las noches de mucho trabajo sin ella se olvidan. Así aparece una relación donde no la hay.',
    counterMove: 'Cuenta los cuatro casos: con y sin la causa, con y sin el efecto.',
  },
  'belief-perseverance': {
    name: 'Perseverancia de la creencia',
    definition: 'Aferrarnos a una creencia incluso después de que las pruebas que la sostenían quedan desacreditadas.',
    scenario:
      'A unos estudiantes les dicen que les fue muy bien en una tarea. Más tarde se enteran de que las puntuaciones eran inventadas. Aun así, siguen creyendo que son especialmente buenos en ella.',
    options: ['Perseverancia de la creencia', 'Sesgo de autoservicio', 'Efecto ancla'],
    explanation:
      'Los estudiantes habían construido razones en torno a la valoración falsa. Cuando se retiró la prueba, la creencia siguió en pie.',
    counterMove: 'Pregúntate: si nunca hubiera visto esa prueba, ¿creería esto?',
  },
  'effort-justification': {
    name: 'Justificación del esfuerzo',
    definition: 'Valorar más algo porque nos costó mucho esfuerzo o sufrimiento.',
    scenario:
      'Los miembros de un club que pasaron por una iniciación dura y vergonzosa califican una reunión aburrida del club como más interesante que quienes entraron sin iniciación.',
    options: ['Falacia del costo hundido', 'Justificación del esfuerzo', 'Efecto IKEA'],
    explanation:
      'Después de pagar un precio alto por entrar, incomoda admitir que el club es aburrido, así que los miembros lo valoran más.',
    counterMove: 'Pregúntate: ¿lo valoraría igual si me hubiera resultado fácil conseguirlo?',
  },
  'choice-supportive-bias': {
    name: 'Sesgo de apoyo a la elección',
    definition: 'Recordar nuestras decisiones pasadas como mejores de lo que fueron.',
    scenario:
      'Un año después de elegir entre dos ofertas de trabajo, Lina recuerda que el empleo que eligió pagaba mejor y que el otro tenía un trayecto largo. Ninguna de las dos cosas es cierta.',
    options: ['Sesgo retrospectivo', 'Sesgo de autoservicio', 'Sesgo de apoyo a la elección'],
    explanation:
      'La memoria de Lina le atribuyó buenas cualidades a su elección y cargó de defectos la opción que rechazó.',
    counterMove: 'Anota los pros y los contras cuando decidas, y vuelve a leerlos más adelante.',
  },
  'rosy-retrospection': {
    name: 'Retrospección rosada',
    definition: 'Recordar hechos pasados como más agradables de lo que fueron en su momento.',
    scenario:
      'Durante un viaje en bicicleta, los ciclistas hablan de lluvia, piernas doloridas y discusiones. Semanas después, describen el viaje como maravilloso y apenas recuerdan las partes malas.',
    options: ['Retrospección rosada', 'Regla del pico y el final', 'Falsos recuerdos'],
    explanation:
      'Las molestias del día a día se borraron de la memoria más rápido que los buenos momentos, así que el viaje parece mejor visto desde lejos.',
    counterMove: 'Revisa notas o mensajes de aquel momento, no solo tu recuerdo.',
  },
  'hindsight-bias-review': {
    name: 'Sesgo retrospectivo',
    definition: 'Creer, después de que algo pasa, que lo veíamos venir.',
    scenario:
      'Antes de un partido importante, Zoe dice que puede ganar cualquiera. Después de que gana el equipo menos favorito, les dice a sus amigos que siempre supo que lo lograrían.',
    options: ['Sesgo de apoyo a la elección', 'Sesgo de resultado', 'Sesgo retrospectivo'],
    explanation:
      'Conocer el resultado hizo que pareciera obvio, y Zoe reescribió su recuerdo de lo insegura que había estado.',
    counterMove: 'Anota tus predicciones antes de saber el resultado y luego compáralas.',
  },
  'illusion-of-explanatory-depth': {
    name: 'Ilusión de profundidad explicativa',
    definition: 'Creer que entendemos cómo funciona algo con más detalle del que realmente entendemos.',
    scenario:
      'Cuando le piden calificar del 1 al 7 cuánto entiende un cierre de cremallera, Fernando dice 6. Cuando le piden explicar paso a paso cómo funciona, se traba y baja su nota a 2.',
    options: ['Efecto de exceso de confianza', 'Maldición del conocimiento', 'Ilusión de profundidad explicativa'],
    explanation:
      'Estar familiarizado con el cierre se sentía como entenderlo. Intentar explicarlo mostró lo superficial que era ese conocimiento.',
    counterMove: 'Intenta explicarlo paso a paso, en voz alta o por escrito, antes de calificar lo que entiendes.',
  },
  'illusion-of-transparency': {
    name: 'Ilusión de transparencia',
    definition: 'Sobrestimar lo claramente que los demás ven nuestros pensamientos y sentimientos.',
    scenario:
      'Antes de dar un discurso, a Irene le tiemblan las manos y se le acelera el corazón. Después está segura de que el público notó lo nerviosa que estaba. La mayoría no notó nada.',
    options: ['Ilusión de transparencia', 'Sesgo de negatividad', 'Efecto del falso consenso'],
    explanation:
      'Irene sentía sus nervios con tanta fuerza que dio por hecho que se veían. Los estados internos se notan mucho menos de lo que creemos.',
    counterMove: 'Pregúntate: ¿qué podían ver los demás de verdad, aparte de lo que yo sentía?',
  },
  'actor-observer-bias': {
    name: 'Sesgo actor-observador',
    definition: 'Culpar a la situación de nuestros errores, pero al carácter de los demás de los suyos.',
    scenario:
      'Cuando Óliver llega tarde, es por el tráfico. Cuando su compañera llega tarde, Óliver piensa que es simplemente desorganizada.',
    options: ['Sesgo de autoservicio', 'Sesgo actor-observador', 'Efecto halo'],
    explanation:
      'Óliver ve las circunstancias detrás de su propio retraso, pero solo a la persona detrás del de ella. El mismo acto recibe dos explicaciones distintas.',
    counterMove: 'Pregúntate: ¿qué excusa daría yo si hubiera hecho exactamente lo mismo?',
  },
  'just-world-hypothesis': {
    name: 'Hipótesis del mundo justo',
    definition: 'Suponer que, en general, cada persona recibe lo que se merece.',
    scenario:
      'Al enterarse de que le robaron la bicicleta a una vecina, lo primero que piensa Pablo es que ella debió de ser descuidada, aunque la había dejado bien asegurada con candado.',
    options: ['Error fundamental de atribución', 'Sesgo retrospectivo', 'Hipótesis del mundo justo'],
    explanation:
      'Creer que las cosas malas solo les pasan a los descuidados hace que el mundo parezca más seguro. Por eso Pablo buscó una culpa que no existía.',
    counterMove: 'Pregúntate: ¿esto le podría haber pasado a alguien que lo hizo todo bien?',
  },
  'out-group-homogeneity': {
    name: 'Homogeneidad del exogrupo',
    definition: 'Ver a los miembros de otros grupos como más parecidos entre sí que a los del nuestro.',
    scenario:
      'Los estudiantes de una universidad describen a sus compañeros como muy distintos entre sí, pero a los de la universidad rival como «todos del mismo tipo».',
    options: ['Homogeneidad del exogrupo', 'Efecto del falso consenso', 'Efecto arrastre'],
    explanation:
      'Conocemos a mucha gente de nuestro grupo y vemos sus diferencias. Con los de fuera, vemos más la etiqueta que a las personas.',
    counterMove: 'Pregúntate: ¿a cuántas personas de ese grupo conozco bien de verdad?',
  },
  'reactive-devaluation': {
    name: 'Devaluación reactiva',
    definition: 'Valorar menos una propuesta porque viene del otro lado.',
    scenario:
      'Dos vecinos discuten por una cerca compartida. Cuando uno propone dividir el costo a partes iguales, el otro lo rechaza como una trampa, aunque era justo lo que él quería desde el principio.',
    options: ['Reactancia psicológica', 'Sesgo de creencia', 'Devaluación reactiva'],
    explanation:
      'La oferta en sí era justa. Que viniera de la otra parte la hizo parecer sospechosa y menos valiosa.',
    counterMove: 'Pregúntate: ¿cómo valoraría esta oferta si viniera de alguien de mi lado?',
  },
  'base-rate-neglect-review': {
    name: 'Falacia de la tasa base',
    definition: 'Ignorar lo común que es algo en general al juzgar un caso concreto.',
    scenario:
      'Una prueba para una enfermedad poco común acierta el 95 % de las veces. Hugo da positivo y está seguro de tenerla, aunque solo 1 de cada 1000 personas la tiene, así que la mayoría de los positivos son falsas alarmas.',
    options: ['Falacia de la tasa base', 'Heurística de disponibilidad', 'Heurística de representatividad'],
    explanation:
      'Cuando una enfermedad es muy rara, incluso una buena prueba da muchos más falsos positivos que verdaderos. Hugo solo miró la prueba, no lo rara que es la enfermedad.',
    counterMove: 'Pregúntate: antes de mirar los detalles, ¿con qué frecuencia se da cada posibilidad?',
  },
  'hostile-attribution-bias': {
    name: 'Sesgo de atribución hostil',
    definition: 'Ver intenciones hostiles en acciones ajenas que no están claras.',
    scenario:
      'Alguien choca con Teo en un pasillo lleno de gente y le tira el café. Teo está seguro de que fue a propósito, aunque el pasillo está repleto.',
    options: ['Sesgo de negatividad', 'Sesgo de atribución hostil', 'Efecto reflector'],
    explanation:
      'Entre tanta gente, un accidente es la explicación más probable. Teo llenó el hueco con mala intención.',
    counterMove: 'Pregúntate: ¿cuál es la explicación más inocente, y qué tan probable es?',
  },
  'not-invented-here-bias': {
    name: 'Sesgo de lo no inventado aquí',
    definition: 'Rechazar ideas o herramientas porque vienen de fuera de nuestro grupo.',
    scenario:
      'Un equipo de software pasa seis meses creando su propio sistema de inicio de sesión, aunque ya existe uno gratuito y bien probado, porque «conocemos mejor nuestro código».',
    options: ['Efecto IKEA', 'Sesgo del statu quo', 'Sesgo de lo no inventado aquí'],
    explanation:
      'La solución externa era lo bastante buena y más barata. Su origen externo hizo que el equipo desconfiara de ella.',
    counterMove: 'Juzga las ideas de fuera con las mismas pruebas que usarías para las tuyas.',
  },
  'ostrich-effect': {
    name: 'Efecto avestruz',
    definition: 'Evitar información que tememos que traiga malas noticias.',
    scenario:
      'Cuando la bolsa cae, Lucía deja de revisar su cuenta de ahorros durante semanas. Cuando sube, la revisa todos los días.',
    options: ['Efecto avestruz', 'Aversión a la pérdida', 'Sesgo de confirmación'],
    explanation:
      'Lucía evita mirar cuando la noticia podría doler. No mirar no cambia las cifras, solo su capacidad de actuar sobre ellas.',
    counterMove: 'Fija un momento regular para revisar, esperes lo que esperes encontrar.',
  },
  'information-bias': {
    name: 'Sesgo de información',
    definition: 'Buscar más información aunque no pueda cambiar la decisión.',
    scenario:
      'Julia ha reducido su elección a dos laptops con las mismas características y el mismo precio. Pasa otra semana leyendo reseñas, aunque ya dijo que ninguna reseña la sacaría de dudas.',
    options: ['Sesgo del statu quo', 'Sesgo de información', 'Falacia de la planificación'],
    explanation:
      'Más información solo ayuda si puede cambiar la elección. Aquí no podía, así que buscar más solo le costó tiempo.',
    counterMove: 'Pregúntate: ¿qué podría descubrir que me hiciera elegir distinto?',
  },
  'restraint-bias': {
    name: 'Sesgo de contención',
    definition: 'Sobrestimar nuestra capacidad de resistir la tentación.',
    scenario:
      'Seguro de su fuerza de voluntad, Marcos deja una bolsa grande de papas fritas en su escritorio «para demostrar que no se las comerá». Para el viernes, la bolsa está vacía.',
    options: ['Efecto de exceso de confianza', 'Sesgo del presente', 'Sesgo de contención'],
    explanation:
      'Marcos confió en su autocontrol y se puso junto a la tentación. Quienes más confían en su autocontrol a menudo se exponen a más tentaciones.',
    counterMove: 'Haz que la tentación sea difícil de alcanzar en vez de depender de la fuerza de voluntad.',
  },
  'hard-easy-effect': {
    name: 'Efecto difícil-fácil',
    definition: 'Confiar demasiado en las respuestas a preguntas difíciles y muy poco en las de preguntas fáciles.',
    scenario:
      'En un juego de preguntas, Amir se siente inseguro con preguntas fáciles que acierta, pero está bastante seguro de sus respuestas a las más difíciles, que casi siempre falla.',
    options: ['Efecto difícil-fácil', 'Efecto de exceso de confianza', 'Sesgo del punto ciego'],
    explanation:
      'La confianza de Amir no seguía la dificultad. Era demasiado baja donde era fuerte y demasiado alta donde era débil.',
    counterMove: 'En las preguntas difíciles, baja tu confianza; en las fáciles, confía un poco más.',
  },
  'loss-aversion-review': {
    name: 'Aversión a la pérdida',
    definition: 'Sentir una pérdida con más fuerza que una ganancia del mismo tamaño.',
    scenario:
      'Una tienda les dice a sus clientes que pagar en efectivo evita un recargo de $2 por usar tarjeta. Otra tienda llama a la misma diferencia de precio un descuento de $2 por pagar en efectivo. Muchas más personas pagan en efectivo en la primera tienda.',
    options: ['Efecto señuelo', 'Aversión a la pérdida', 'Efecto ancla'],
    explanation:
      'Un recargo se siente como perder $2, mientras que un descuento se siente como ganar $2. La pérdida empujó a más gente a cambiar su forma de pago.',
    counterMove: 'Pregúntate: si hiciera apuestas como esta muchas veces, ¿saldría ganando?',
  },
  'better-than-average-effect': {
    name: 'Efecto mejor que el promedio',
    definition: 'Considerarnos por encima del promedio en la mayoría de los rasgos positivos.',
    scenario:
      'En una encuesta, la mayoría de los conductores se califican como más prudentes y más hábiles que el conductor medio.',
    options: ['Efecto mejor que el promedio', 'Sesgo de autoservicio', 'Efecto del falso consenso'],
    explanation:
      'No es posible que la mayoría esté por encima de la media. Conocemos nuestras buenas intenciones y juzgamos a los demás por sus peores momentos.',
    counterMove: 'Pregúntate: ¿qué pruebas usaría un observador neutral para clasificarme?',
  },
  'egocentric-bias': {
    name: 'Sesgo egocéntrico',
    definition: 'Sobrestimar nuestra parte en un esfuerzo compartido.',
    scenario:
      'Se le pregunta a cada persona que comparte un departamento qué parte de las tareas de la casa hace. Las respuestas suman 150 %.',
    options: ['Efecto reflector', 'Sesgo egocéntrico', 'Efecto mejor que el promedio'],
    explanation:
      'Cada persona recuerda su propio trabajo con detalle, pero solo ve parte de lo que hacen los demás, así que todos se atribuyen de más.',
    counterMove: 'Pregúntate: ¿qué han hecho los demás que quizá yo no haya visto?',
  },
  'social-desirability-bias': {
    name: 'Sesgo de deseabilidad social',
    definition: 'Responder a las preguntas de la forma que nos haga quedar bien ante los demás.',
    scenario:
      'En una encuesta cara a cara, la mayoría dice que hace ejercicio tres veces por semana. Las pulseras de actividad que llevan esas mismas personas muestran más o menos la mitad.',
    options: ['Ilusión de transparencia', 'Efecto arrastre', 'Sesgo de deseabilidad social'],
    explanation:
      'La gente dio la respuesta que suena bien, no la verdadera. Esto distorsiona las encuestas sobre cualquier tema que tenga una respuesta «correcta».',
    counterMove: 'Pregúntate: ¿respondería igual si nadie pudiera verlo nunca?',
  },
  'observer-expectancy-effect': {
    name: 'Efecto de expectativa del observador',
    definition: 'Que las expectativas de quien mide algo influyan en el resultado.',
    scenario:
      'A unos estudiantes que cronometran ratas en un laberinto les dicen que algunas ratas son «listas» y otras «torpes». Las ratas son idénticas, pero las «listas» consiguen mejores tiempos.',
    options: ['Efecto de expectativa del observador', 'Sesgo de confirmación', 'Sesgo de autoridad'],
    explanation:
      'Las expectativas de los estudiantes cambiaron cómo manejaban y cronometraban a las ratas. Las etiquetas moldearon los datos.',
    counterMove: 'Siempre que puedas, mide sin saber qué grupo es cuál.',
  },
  'compromise-effect': {
    name: 'Efecto compromiso',
    definition: 'Elegir la opción intermedia porque parece un término medio seguro.',
    scenario:
      'Una tienda vende una cámara básica a $150 y una de gama media a $300. Cuando añade un modelo profesional de $600, las ventas de la cámara de $300 suben mucho.',
    options: ['Efecto ancla', 'Efecto compromiso', 'Efecto arrastre'],
    explanation:
      'El nuevo modelo de gama alta convirtió la cámara de $300 en la opción intermedia. Las opciones intermedias parecen razonables, así que más gente la eligió.',
    counterMove: 'Pregúntate: ¿qué opción elegiría si solo se ofrecieran estas dos?',
  },
  'contrast-effect': {
    name: 'Efecto contraste',
    definition: 'Juzgar algo comparándolo con lo que acabamos de ver, no por sí mismo.',
    scenario:
      'Un agente inmobiliario le enseña primero a una pareja un departamento descuidado y caro. El siguiente, que es solo normal, de repente les parece estupendo.',
    options: ['Efecto halo', 'Efecto marco', 'Efecto contraste'],
    explanation:
      'El primer departamento, tan malo, fijó la comparación. A su lado, uno corriente pareció mejor de lo que era.',
    counterMove: 'Pregúntate: ¿cómo lo valoraría si lo hubiera visto primero?',
  },
  'fundamental-attribution-error-review': {
    name: 'Error fundamental de atribución',
    definition: 'Explicar la conducta ajena por el carácter de la persona y pasar por alto su situación.',
    scenario:
      'Unas personas leen un ensayo y se les dice que al autor le asignaron la postura, sin poder elegirla. Aun así, suponen que el ensayo muestra la opinión real del autor.',
    options: ['Error fundamental de atribución', 'Sesgo de confirmación', 'Sesgo de autoridad'],
    explanation:
      'Incluso sabiendo que la postura era asignada, los lectores la atribuyeron a las ideas del autor y no a las instrucciones.',
    counterMove: 'Pregúntate: ¿qué situación haría que una persona razonable actuara así?',
  },
  'distinction-bias': {
    name: 'Sesgo de distinción',
    definition: 'Sobrevalorar pequeñas diferencias al comparar opciones una al lado de la otra.',
    scenario:
      'En la tienda, Hana paga $300 más por un televisor con una imagen un poco más nítida. En casa, viéndolo solo, no nota ninguna diferencia.',
    options: ['Efecto contraste', 'Efecto señuelo', 'Sesgo de distinción'],
    explanation:
      'Uno al lado del otro, una diferencia mínima parecía importante. En el uso diario, nadie hace esa comparación.',
    counterMove: 'Pregúntate: ¿notaría esta diferencia si solo tuviera uno de los dos?',
  },
  'unit-bias': {
    name: 'Sesgo de la unidad',
    definition: 'Tomar una porción como la cantidad adecuada, sea del tamaño que sea.',
    scenario:
      'En una fiesta, los invitados se sirven una cucharada de nueces cada vez que pasan junto al tazón. Cuando cambian la cuchara por una más grande, comen muchas más.',
    options: ['Sesgo de la unidad', 'Efecto de mera exposición', 'Efecto ancla'],
    explanation:
      'Una cucharada parecía una ración normal, cupiera lo que cupiera en la cuchara. El tamaño de la porción marcó cuánto comía la gente.',
    counterMove: 'Decide primero cuánto quieres y luego sírvete esa cantidad.',
  },
  'focusing-illusion': {
    name: 'Ilusión de enfoque',
    definition: 'Sobrestimar cuánto influye un factor en la felicidad mientras pensamos en él.',
    scenario:
      'Cuando se le pregunta si la gente de lugares soleados es más feliz, la mayoría dice que sí. Las encuestas muestran que la gente de regiones soleadas y lluviosas está igual de satisfecha con su vida.',
    options: ['Heurística de disponibilidad', 'Ilusión de enfoque', 'Efecto halo'],
    explanation:
      'Pensar en el clima hizo que pareciera importante. En la vida diaria, la gente piensa sobre todo en otras cosas.',
    counterMove: 'Pregúntate: ¿cuánto pensaré de verdad en esto en un día normal?',
  },
  'impact-bias': {
    name: 'Sesgo de impacto',
    definition: 'Sobrestimar la intensidad y la duración de nuestros sentimientos futuros.',
    scenario:
      'Antes de conocer los resultados, Javier predice que reprobar el examen de manejo le arruinaría el mes. Lo reprueba, se siente mal un día o dos y para el fin de semana ya está bien.',
    options: ['Sesgo de negatividad', 'Falacia de la planificación', 'Sesgo de impacto'],
    explanation:
      'Nos adaptamos más rápido de lo que esperamos. Javier pronosticó un bajón largo y profundo que nunca llegó.',
    counterMove: 'Pregúntate: ¿cómo me sentía una semana después de un tropiezo parecido en el pasado?',
  },
  'identifiable-victim-effect': {
    name: 'Efecto de la víctima identificable',
    definition: 'Ayudar más fácilmente a una persona con nombre que a muchas personas anónimas.',
    scenario:
      'Una campaña muestra la foto de una sola niña con hambre llamada Rokia. Otra da estadísticas sobre millones de niños con hambre. La gente dona mucho más a la primera.',
    options: ['Efecto de la víctima identificable', 'Insensibilidad al alcance', 'Efecto marco'],
    explanation:
      'Una cara y un nombre despiertan sentimientos que los números no despiertan, aunque los números describan una necesidad mucho mayor.',
    counterMove: 'Pregúntate: ¿a cuántas personas ayuda esto, y cómo se compara con otras opciones?',
  },
  'money-illusion': {
    name: 'Ilusión monetaria',
    definition: 'Pensar en cantidades de dinero en vez de en lo que ese dinero puede comprar.',
    scenario:
      'A Tomás le suben el sueldo un 2 % en un año en que los precios suben un 4 %. Se siente más rico, aunque ahora su sueldo compra menos.',
    options: ['Contabilidad mental', 'Ilusión monetaria', 'Efecto ancla'],
    explanation:
      'La cifra de su recibo de sueldo subió, pero su poder de compra bajó. Tomás juzgó la cifra, no el valor.',
    counterMove: 'Pregúntate: con los precios más altos, ¿puedo comprar más o menos que antes?',
  },
  'status-quo-bias-review': {
    name: 'Sesgo del statu quo',
    definition: 'Preferir que las cosas sigan como están, aunque un cambio fuera mejor.',
    scenario:
      'Estela lleva seis años con el mismo plan de teléfono. Un plan más barato y con más datos está a dos minutos de distancia, pero nunca encuentra el momento de cambiarse.',
    options: ['Falacia del costo hundido', 'Aversión a la pérdida', 'Sesgo del statu quo'],
    explanation:
      'Quedarse donde está no se siente como una decisión, así que la mejor opción sigue perdiendo por defecto.',
    counterMove: 'Pregúntate: si la opción por defecto fuera la otra, ¿me cambiaría a esta?',
  },
  'less-is-more-effect': {
    name: 'Efecto menos es más',
    definition: 'Valorar más un conjunto pequeño que uno más grande que lo incluye, cuando se juzgan por separado.',
    scenario:
      'Un grupo pone precio a un juego de 24 platos en buen estado. Otro pone precio a esos mismos 24 platos más otros 16, algunos rotos. Al segundo juego, más grande, le dan un precio más bajo.',
    options: ['Efecto contraste', 'Efecto menos es más', 'Efecto señuelo'],
    explanation:
      'Las piezas rotas bajaron la calidad media, y la gente juzgó por la media, no por el total.',
    counterMove: 'Pregúntate: ¿añadir esto de verdad me quita algo de lo que recibo?',
  },
  'pluralistic-ignorance': {
    name: 'Ignorancia pluralista',
    definition: 'No estar de acuerdo en privado con una norma mientras creemos, equivocadamente, que todos los demás la aceptan.',
    scenario:
      'Un profesor pregunta si hay dudas. Nadie levanta la mano, aunque la mayoría de los estudiantes está confundida. Cada uno supone que los demás entendieron.',
    options: ['Efecto arrastre', 'Efecto reflector', 'Ignorancia pluralista'],
    explanation:
      'Todos interpretaron el silencio de los demás como comprensión, así que cada uno escondió también su propia confusión.',
    counterMove: 'Pregúntate: ¿el silencio de los demás es de verdad acuerdo, o están esperando como yo?',
  },
  'bystander-effect': {
    name: 'Efecto espectador',
    definition: 'Tener menos probabilidad de ayudar cuando hay otras personas alrededor.',
    scenario:
      'A un hombre se le caen las bolsas de la compra en un andén lleno de gente. Decenas de personas pasan de largo. En una calle tranquila, la primera persona que pasa se detiene a ayudar.',
    options: ['Efecto espectador', 'Ignorancia pluralista', 'Error fundamental de atribución'],
    explanation:
      'En una multitud, cada persona se siente menos responsable y supone que otra intervendrá.',
    counterMove: 'Actúa como si fueras la única persona ahí, y ayuda o señala a alguien concreto para que ayude.',
  },
  groupthink: {
    name: 'Pensamiento de grupo',
    definition: 'Que un grupo unido presione para llegar a un acuerdo y deje fuera las dudas.',
    scenario:
      'Un comité organizador adora su nueva idea para un festival. Dos miembros tienen dudas sobre el presupuesto, pero se callan para no estropear el ambiente. El festival pierde dinero.',
    options: ['Efecto arrastre', 'Pensamiento de grupo', 'Falacia de la planificación'],
    explanation:
      'El deseo de mantenerse unidos silenció justo las dudas que el grupo más necesitaba oír.',
    counterMove: 'Pide a alguien que argumente en contra del plan, e invita a expresar dudas antes de decidir.',
  },
  'shared-information-bias': {
    name: 'Sesgo de información compartida',
    definition: 'Que los grupos dediquen su tiempo a lo que todos ya saben.',
    scenario:
      'Un comité de selección comenta los datos que todos leyeron en el currículum. Cada miembro conoce un detalle único sobre la candidata, pero casi no se mencionan.',
    options: ['Sesgo de confirmación', 'Pensamiento de grupo', 'Sesgo de información compartida'],
    explanation:
      'Los datos comunes son fáciles de sacar y se repiten. Los datos únicos, que son los que más aportan, se quedan sin decir.',
    counterMove: 'Pregunta a cada persona: ¿qué sabes tú que quizá el resto no sepamos?',
  },
  'illusion-of-validity': {
    name: 'Ilusión de validez',
    definition: 'Confiar en nuestras predicciones porque las pruebas parecen coherentes, aunque predigan mal.',
    scenario:
      'Tras una charla breve y amable, los entrevistadores se sienten seguros de qué candidatos tendrán éxito. Sus valoraciones resultan predecir el desempeño en el trabajo apenas mejor que el azar.',
    options: ['Ilusión de validez', 'Efecto de exceso de confianza', 'Efecto halo'],
    explanation:
      'Una impresión coherente se sintió como un pronóstico fiable. Lo seguros que nos sentimos dice poco de lo acertados que estamos.',
    counterMove: 'Comprueba qué tan bien ha predicho resultados este tipo de juicio en el pasado.',
  },
  'bandwagon-effect-review': {
    name: 'Efecto arrastre',
    definition: 'Adoptar una elección o una creencia porque muchos otros ya lo hicieron.',
    scenario:
      'Dos puestos de comida parecen iguales, pero uno tiene una fila larga. Lisa se pone en la fila larga, segura de que ahí la comida debe de ser mejor.',
    options: ['Ignorancia pluralista', 'Efecto arrastre', 'Efecto halo'],
    explanation:
      'La fila puede deberse solo a la hora de la comida o a un cocinero lento. Lisa tomó a la multitud como prueba de calidad.',
    counterMove: 'Pregúntate: ¿qué sé de esto, aparte de cuántas personas lo eligieron?',
  },
  'texas-sharpshooter-fallacy': {
    name: 'Falacia del francotirador de Texas',
    definition: 'Escoger un patrón después de los hechos y tratarlo como si significara algo.',
    scenario:
      'En un pueblo se dan cuenta de que cinco personas de la misma calle enfermaron el mismo año. Los vecinos culpan a la antena de telefonía cercana, sin comprobar con qué frecuencia aparecen grupos así por azar en todas las calles.',
    options: ['Falacia del francotirador de Texas', 'Sesgo retrospectivo', 'Sesgo de autoridad'],
    explanation:
      'Con miles de calles, algunas tendrán casos agrupados por azar. Dibujar la diana alrededor de un grupo después de verlo hace que el azar parezca una causa.',
    counterMove: 'Pregúntate: ¿predije este patrón antes de mirar, o lo encontré después?',
  },
  'frequency-illusion': {
    name: 'Ilusión de frecuencia',
    definition: 'Notar algo por todas partes justo después de conocerlo.',
    scenario:
      'La semana después de comprarse un auto amarillo, Sara ve autos amarillos en todas las calles y decide que de repente se han puesto de moda.',
    options: ['Efecto arrastre', 'Ilusión de frecuencia', 'Correlación ilusoria'],
    explanation:
      'La cantidad de autos amarillos no cambió. Cambió la atención de Sara, así que ahora nota los que antes pasaba por alto.',
    counterMove: 'Pregúntate: ¿de verdad esto es más común ahora, o solo me fijo más?',
  },
  'inattentional-blindness': {
    name: 'Ceguera inatencional',
    definition: 'No ver algo evidente porque nuestra atención está en otra parte.',
    scenario:
      'A unos espectadores se les pide contar los pases en un video de baloncesto. La mitad no nota a una persona disfrazada de gorila que cruza por en medio del juego.',
    options: ['Ceguera inatencional', 'Falsos recuerdos', 'Maldición del conocimiento'],
    explanation:
      'Concentrarse mucho en una tarea deja poca atención para todo lo demás, incluso para algo grande y extraño.',
    counterMove: 'Cuando hay mucho en juego, haz una pausa y busca lo que no estabas buscando.',
  },
  'end-of-history-illusion': {
    name: 'Ilusión del fin de la historia',
    definition: 'Creer que hemos cambiado mucho en el pasado, pero que cambiaremos poco en el futuro.',
    scenario:
      'Cuando se le pregunta a la gente cuánto cambiaron sus gustos en los últimos diez años, dice que «mucho». Cuando se le pregunta cuánto cambiarán en los próximos diez, dice que «muy poco», a cualquier edad.',
    options: ['Sesgo del statu quo', 'Sesgo retrospectivo', 'Ilusión del fin de la historia'],
    explanation:
      'El cambio es fácil de ver mirando atrás, pero difícil de imaginar mirando adelante, así que la gente supone que su yo de hoy es la versión final.',
    counterMove: 'Pregúntate: ¿qué tan distinto era yo hace diez años, y por qué los próximos diez serían diferentes?',
  },
  'telescoping-effect': {
    name: 'Efecto telescopio',
    definition: 'Equivocarnos sobre cuándo ocurrieron hechos pasados, a menudo situando los antiguos como más recientes.',
    scenario:
      'Cuando le preguntan cuándo fue al dentista por última vez, Mía dice que «hace unos seis meses». Sus registros muestran que fue hace más de un año.',
    options: ['Falsos recuerdos', 'Efecto telescopio', 'Retrospección rosada'],
    explanation:
      'Los recuerdos vívidos parecen recientes, así que Mía situó la visita mucho más cerca de hoy de lo que fue.',
    counterMove: 'Consulta un calendario, un recibo o un registro en vez de fiarte de la sensación de cuándo fue.',
  },
  'primacy-effect': {
    name: 'Efecto de primacía',
    definition: 'Dar un peso extra a la información que llega primero.',
    scenario:
      'A un grupo le describen a un hombre como «inteligente, trabajador, impulsivo, crítico, terco, envidioso». Otro grupo oye las mismas palabras en orden inverso. Al primer grupo le cae mucho mejor.',
    options: ['Efecto ancla', 'Efecto halo', 'Efecto de primacía'],
    explanation:
      'Los mismos seis rasgos causaron una impresión distinta según cuál llegó primero. La información inicial tiñó el resto.',
    counterMove: 'Pregúntate: ¿lo vería igual si lo hubiera oído en el orden contrario?',
  },
  'endowment-effect-review': {
    name: 'Efecto dotación',
    definition: 'Valorar más algo solo porque es nuestro.',
    scenario:
      'A la mitad de los estudiantes de una clase les regalan una taza. Los dueños no la venden por menos de unos $7, mientras que quienes no tienen taza no pagan más de unos $3 por una igual.',
    options: ['Efecto ancla', 'Efecto dotación', 'Aversión a la pérdida'],
    explanation:
      'Unos minutos siendo dueños de la taza duplicaron su valor para ellos. Desprenderse de ella se sentía como una pérdida.',
    counterMove: 'Pregúntate: si esto no fuera mío, ¿cuánto pagaría por conseguirlo?',
  },
  'salience-bias': {
    name: 'Sesgo de prominencia',
    definition: 'Fijarnos en lo que llama la atención y pasar por alto lo que se nota menos pero importa más.',
    scenario:
      'Al elegir un gimnasio, Raúl compara las fotos de las piscinas llamativas y del sauna. No se fija en la letra pequeña que dice que el contrato tiene una penalización de $300 por cancelación.',
    options: ['Sesgo de prominencia', 'Efecto halo', 'Efecto marco'],
    explanation:
      'Lo vistoso se llevó toda la atención de Raúl. El costo menos visible importaba más, pero apenas lo registró.',
    counterMove: 'Haz primero una lista de lo que más importa y luego revisa cada punto, no solo los más vistosos.',
  },
  'naive-diversification': {
    name: 'Diversificación ingenua',
    definition: 'Repartir nuestras elecciones a partes iguales entre las opciones solo porque se ofrecen.',
    scenario:
      'Un plan de jubilación ofrece cuatro fondos de acciones y un fondo de bonos. Muchos trabajadores reparten su dinero a partes iguales entre los cinco y terminan con un 80 % en acciones sin proponérselo.',
    options: ['Sesgo del statu quo', 'Diversificación ingenua', 'Efecto señuelo'],
    explanation:
      'Repartir a partes iguales parece equilibrado, pero el resultado depende de qué opciones haya en el menú.',
    counterMove: 'Decide primero la mezcla que quieres y luego elige las opciones que encajen con ella.',
  },
  'zero-sum-bias': {
    name: 'Sesgo de suma cero',
    definition: 'Suponer que lo que gana una persona lo pierde otra, cuando ambas podrían ganar.',
    scenario:
      'Una maestra anuncia que todos los que saquen más del 80 % tendrán un 10. Aun así, algunos estudiantes se niegan a compartir sus apuntes por miedo a que ayudar a otros baje su propia nota.',
    options: ['Sesgo de suma cero', 'Favoritismo endogrupal', 'Devaluación reactiva'],
    explanation:
      'Las notas no dependen de las de los demás, así que ayudar no cuesta nada. Aun así, los estudiantes lo trataron como una competencia.',
    counterMove: 'Pregúntate: ¿que otra persona gane aquí me quita algo de verdad?',
  },
  'probability-neglect': {
    name: 'Desatención a la probabilidad',
    definition: 'Reaccionar a lo malo que sería un resultado sin tener en cuenta lo probable que es.',
    scenario:
      'Le dicen a Inés que un medicamento tiene una probabilidad entre un millón de causar un efecto secundario grave, y lo rechaza. Cuando le dicen que la probabilidad es de una entre diez mil, reacciona exactamente igual.',
    options: ['Sesgo del riesgo cero', 'Sesgo de negatividad', 'Desatención a la probabilidad'],
    explanation:
      'Las probabilidades cambiaron cien veces, pero la reacción de Inés no. Solo contó la imagen del daño.',
    counterMove: 'Pregúntate: ¿qué tan probable es esto, y cambia mi reacción si cambian las probabilidades?',
  },
  'wishful-thinking': {
    name: 'Pensamiento ilusorio',
    definition: 'Creer que algo es cierto o probable porque queremos que lo sea.',
    scenario:
      'Los aficionados de un equipo de fútbol le dan a su equipo muchas más probabilidades de ganar que los expertos neutrales, con la misma información.',
    options: ['Efecto de exceso de confianza', 'Pensamiento ilusorio', 'Favoritismo endogrupal'],
    explanation:
      'Querer que su equipo ganara cambió los pronósticos de los aficionados, sin ninguna prueba nueva.',
    counterMove: 'Pregúntate: ¿qué probabilidades daría si no me importara cómo termina esto?',
  },
  'false-uniqueness-effect': {
    name: 'Efecto de la falsa singularidad',
    definition: 'Subestimar cuántas personas comparten nuestros buenos rasgos o costumbres.',
    scenario:
      'Rut recicla con cuidado y dona sangre. Cree que pocos de sus vecinos hacen lo mismo, aunque las encuestas muestran que la mayoría sí lo hace.',
    options: ['Efecto del falso consenso', 'Efecto mejor que el promedio', 'Efecto de la falsa singularidad'],
    explanation:
      'Rut ve sus buenas costumbres como algo raro, lo que hace que se sientan más especiales. En realidad son comunes.',
    counterMove: 'Pregúntate: ¿cómo podría averiguar de verdad cuántas personas hacen esto?',
  },
  'overconfidence-effect-review': {
    name: 'Efecto de exceso de confianza',
    definition: 'Estar más seguros de nuestros juicios de lo que justifica nuestro nivel de acierto.',
    scenario:
      'Cuando se les pide dar un rango que contenga la longitud del Nilo con un 90 % de seguridad, la mayoría da un rango tan estrecho que la longitud real queda fuera más o menos la mitad de las veces.',
    options: ['Efecto de exceso de confianza', 'Efecto ancla', 'Ilusión de validez'],
    explanation:
      'Un rango al 90 % solo debería fallar 1 vez de cada 10. Rangos que fallan la mitad de las veces muestran una confianza muy por encima del conocimiento.',
    counterMove: 'Lleva un registro de tus predicciones y comprueba cuántas veces «seguro» resultó cierto.',
  },
  'illusion-of-asymmetric-insight': {
    name: 'Ilusión de conocimiento asimétrico',
    definition: 'Creer que entendemos a los demás mejor de lo que ellos nos entienden a nosotros.',
    scenario:
      'Diego dice que unas pocas palabras de una compañera nueva le bastaron para saber exactamente cómo es. Pero insiste en que nadie podría juzgarlo a él por una charla tan corta.',
    options: ['Realismo ingenuo', 'Ilusión de conocimiento asimétrico', 'Efecto reflector'],
    explanation:
      'Diego confía en pequeñas pistas sobre los demás, pero siente que sus propias profundidades están ocultas. Los dos son igual de difíciles de leer.',
    counterMove: 'Pregúntate: si me juzgaran por tan poco, ¿me parecería justo?',
  },
  'overjustification-effect': {
    name: 'Efecto de sobrejustificación',
    definition: 'Perder el interés por una actividad que disfrutamos después de recibir una recompensa por hacerla.',
    scenario:
      'A unos niños a los que les encanta dibujar les prometen un premio por cada dibujo. Cuando se acaban los premios, dibujan mucho menos que los niños que nunca recibieron recompensa.',
    options: ['Reactancia psicológica', 'Efecto de sobrejustificación', 'Falacia del costo hundido'],
    explanation:
      'El premio convirtió el dibujo de juego en trabajo. Cuando terminó la recompensa, también terminó la razón para dibujar.',
    counterMove: 'Pregúntate: ¿seguiría haciendo esto si nadie me pagara ni me elogiara por ello?',
  },
  'change-blindness': {
    name: 'Ceguera al cambio',
    definition: 'No notar cambios grandes cuando ocurren durante una breve interrupción.',
    scenario:
      'Un desconocido pide indicaciones. Mientras dos trabajadores pasan cargando una puerta entre los dos, cambian al desconocido por otra persona. La mitad de quienes dan las indicaciones no se dan cuenta.',
    options: ['Ceguera inatencional', 'Falsos recuerdos', 'Ceguera al cambio'],
    explanation:
      'Retenemos menos detalles de los que creemos. Una breve interrupción bastó para ocultar un cambio completo.',
    counterMove: 'Compara directamente el antes y el después en vez de confiar en que lo notarías.',
  },
  'choice-blindness': {
    name: 'Ceguera a la elección',
    definition: 'No notar que han cambiado lo que elegimos, y luego defender el cambio.',
    scenario:
      'Unas personas eligen la más atractiva de dos fotos. Con un truco de manos, les dan la otra foto y les preguntan por qué la eligieron. La mayoría explica su «elección» sin notar nada.',
    options: ['Ceguera a la elección', 'Sesgo de apoyo a la elección', 'Ceguera al cambio'],
    explanation:
      'La gente dio razones detalladas para una elección que nunca hizo. A menudo construimos nuestras razones después de los hechos.',
    counterMove: 'Anota tu elección y tus razones en el momento, y compáralas más adelante.',
  },
  'post-hoc-fallacy': {
    name: 'Falacia post hoc',
    definition: 'Suponer que, como una cosa ocurrió después de otra, la primera la causó.',
    scenario:
      'A Kim se le quita el resfriado dos días después de empezar a tomar un remedio de hierbas. Les dice a sus amigos que el remedio la curó.',
    options: ['Correlación ilusoria', 'Falacia de la regresión', 'Falacia post hoc'],
    explanation:
      'Los resfriados se curan solos en más o menos una semana. El remedio vino primero, pero eso no significa que hiciera algo.',
    counterMove: 'Pregúntate: ¿habría pasado esto de todos modos, sin lo que le estoy atribuyendo?',
  },
  'liking-gap': {
    name: 'Brecha de simpatía',
    definition: 'Subestimar cuánto les gustamos a las personas que acabamos de conocer.',
    scenario:
      'Después de charlar con una desconocida en un congreso, Noemí piensa que la otra persona la encontró aburrida. La desconocida calificó la charla como una de las mejores del día.',
    options: ['Brecha de simpatía', 'Efecto reflector', 'Sesgo de negatividad'],
    explanation:
      'Noemí se fijó en sus propios momentos incómodos. La otra persona recordaba sobre todo una conversación agradable.',
    counterMove: 'Pregúntate: ¿juzgo la charla por cómo fue, o por los nervios que sentí?',
  },
  'representativeness-heuristic-review': {
    name: 'Heurística de representatividad',
    definition: 'Juzgar la probabilidad de algo por cuánto se parece a un caso típico.',
    scenario:
      'Cuando se le pregunta a la gente qué boleto de lotería tiene más probabilidades de ganar, 1-2-3-4-5-6 o 8-15-23-31-37-42, la mayoría elige el segundo, aunque los dos son igual de probables.',
    options: ['Heurística de representatividad', 'Falacia del jugador', 'Ilusión de agrupamiento'],
    explanation:
      'La segunda serie se parece a lo que los números al azar «deberían» parecer. Cada combinación concreta tiene exactamente las mismas probabilidades.',
    counterMove: 'Pregúntate: antes de la descripción, ¿qué probabilidad tenía cada opción?',
  },
  'exponential-growth-bias': {
    name: 'Sesgo del crecimiento exponencial',
    definition: 'Subestimar lo rápido que crece algo cuando crece en un porcentaje.',
    scenario:
      'Cuando se le pregunta a la gente en cuánto se convierten $1000 en 30 años al 10 % anual, la mayoría calcula unos $4000. La respuesta real es más de $17 000.',
    options: ['Efecto ancla', 'Sesgo del crecimiento exponencial', 'Falacia de la planificación'],
    explanation:
      'La gente suma mentalmente la misma cantidad cada año. El crecimiento compuesto multiplica, así que se acelera con el tiempo.',
    counterMove: 'Usa una calculadora para todo lo que se componga, y comprueba el tiempo que tarda en duplicarse.',
  },
  'denominator-neglect': {
    name: 'Desatención al denominador',
    definition: 'Fijarnos en el número de casos y no tener en cuenta el total del que salen.',
    scenario:
      'Para ganar, hay que sacar una judía roja. El tazón A tiene 1 roja de 10. El tazón B tiene 8 rojas de 100. Muchos eligen el tazón B porque tiene más judías rojas, aunque sus probabilidades son peores.',
    options: ['Desatención al denominador', 'Falacia de la tasa base', 'Desatención a la probabilidad'],
    explanation:
      'Ocho judías rojas parecen más oportunidades, pero de 100 son un 8 %, por debajo del 10 % del tazón A.',
    counterMove: 'Convierte cada recuento en un porcentaje antes de comparar.',
  },
  'scarcity-effect': {
    name: 'Efecto escasez',
    definition: 'Valorar más algo porque parece raro o a punto de agotarse.',
    scenario:
      'La gente califica las mismas galletas como más sabrosas cuando salen de un frasco con dos galletas que cuando salen de uno con diez.',
    options: ['Efecto arrastre', 'Efecto señuelo', 'Efecto escasez'],
    explanation:
      'Las galletas eran idénticas. Parecer escasas las hizo parecer más deseables.',
    counterMove: 'Pregúntate: ¿lo querría igual si hubiera mucho?',
  },
  'disposition-effect': {
    name: 'Efecto disposición',
    definition: 'Vender demasiado pronto lo que gana y aferrarse demasiado a lo que pierde.',
    scenario:
      'Alí vende una acción en cuanto sube un 10 % para «asegurar la ganancia». Se queda con otra que ha bajado un 30 %, esperando a que «se recupere», aunque hoy no la compraría.',
    options: ['Falacia del costo hundido', 'Efecto disposición', 'Efecto dotación'],
    explanation:
      'Vender con pérdidas se siente como admitir un error, así que Alí la conserva. El precio que pagó no debería decidir lo que hace a continuación.',
    counterMove: 'Pregúntate: si no tuviera esta acción, ¿la compraría al precio de hoy?',
  },
  'fading-affect-bias': {
    name: 'Sesgo del afecto desvanecido',
    definition: 'Que las emociones negativas ligadas a los recuerdos se desvanezcan más rápido que las positivas.',
    scenario:
      'Años después de mudarse a otra ciudad, Clara recuerda con claridad la emoción de las primeras semanas, pero la soledad que sintió entonces ya casi no le duele.',
    options: ['Retrospección rosada', 'Sesgo retrospectivo', 'Sesgo del afecto desvanecido'],
    explanation:
      'La emoción ligada a los malos recuerdos se desgasta más rápido que la ligada a los buenos.',
    counterMove: 'Pregúntate: ¿cómo se sintió esto de verdad entonces, según mis notas o según otras personas?',
  },
  'next-in-line-effect': {
    name: 'Efecto del siguiente en la fila',
    definition: 'Olvidar lo que se dijo justo antes de nuestro turno para hablar.',
    scenario:
      'En una reunión, todos se presentan por turnos. Después, José recuerda la mayoría de los nombres, salvo el de la persona que habló justo antes que él.',
    options: ['Efecto del siguiente en la fila', 'Efecto reflector', 'Ceguera inatencional'],
    explanation:
      'José estaba ocupado preparando lo que iba a decir, así que apenas prestó atención a la persona anterior.',
    counterMove: 'Prepara tus palabras con tiempo y luego escucha con toda tu atención a quien habla antes que tú.',
  },
  'outcome-bias-review': {
    name: 'Sesgo de resultado',
    definition: 'Juzgar una decisión por cómo salió y no por lo que se sabía al tomarla.',
    scenario:
      'Dos conductores vuelven a casa manejando después de tomar unas copas. Uno llega sin problemas; el otro choca contra un auto estacionado. Sus amigos solo llaman imprudente a la decisión del segundo.',
    options: ['Sesgo retrospectivo', 'Sesgo de resultado', 'Error fundamental de atribución'],
    explanation:
      'Los dos tomaron la misma decisión con el mismo riesgo. La suerte decidió qué resultado vino después.',
    counterMove: 'Pregúntate: ¿seguiría pareciendo una buena decisión si hubiera salido mal?',
  },
  'time-saving-bias': {
    name: 'Sesgo del ahorro de tiempo',
    definition: 'Calcular mal cuánto tiempo ahorramos al ir más rápido.',
    scenario:
      'A Pía le quedan 10 km. Cree que acelerar de 110 a 130 km/h en la autopista ahorra tanto tiempo como pasar de 30 a 50 km/h en la ciudad. En la ciudad ahorraría 8 minutos; en la autopista, menos de uno.',
    options: ['Sesgo del crecimiento exponencial', 'Falacia de la planificación', 'Sesgo del ahorro de tiempo'],
    explanation:
      'Acelerar desde una velocidad baja ahorra mucho más tiempo que el mismo aumento a alta velocidad. La intuición los trata como iguales.',
    counterMove: 'Calcula los minutos que de verdad ahorras antes de correr el riesgo.',
  },
  'denomination-effect': {
    name: 'Efecto denominación',
    definition: 'Gastar el dinero con más facilidad cuando está en cantidades pequeñas que en un solo billete grande.',
    scenario:
      'Los estudiantes que reciben cinco monedas de $1 gastan más en una máquina expendedora que los que reciben un solo billete de $5.',
    options: ['Efecto denominación', 'Contabilidad mental', 'Sesgo de la unidad'],
    explanation:
      'Cambiar un billete grande se siente como un paso más importante. El cambio suelto se escapa con más facilidad, aunque el valor sea el mismo.',
    counterMove: 'Pregúntate: ¿gastaría esto si tuviera que pagarlo con un solo billete grande?',
  },
  'intentionality-bias': {
    name: 'Sesgo de intencionalidad',
    definition: 'Suponer que las acciones se hicieron a propósito cuando pueden haber sido accidentes.',
    scenario:
      'Al leer «Ella rompió el jarrón», las personas que deben responder rápido tienden a suponer que fue deliberado. Con más tiempo, la mayoría dice que probablemente fue un accidente.',
    options: ['Sesgo de atribución hostil', 'Sesgo de intencionalidad', 'Error fundamental de atribución'],
    explanation:
      'Nuestra lectura rápida de las acciones da por hecho un propósito. Hace falta pensarlo dos veces para considerar un accidente.',
    counterMove: 'Antes de juzgar, pregúntate: ¿esto fue claramente intencional, o pudo ser un accidente?',
  },
  'recency-bias': {
    name: 'Sesgo de recencia',
    definition: 'Dar demasiado peso a los hechos más recientes.',
    scenario:
      'En la evaluación anual, un jefe califica mal a Lena por un plazo que no cumplió el mes pasado y pasa por alto once meses de buen trabajo.',
    options: ['Sesgo de negatividad', 'Regla del pico y el final', 'Sesgo de recencia'],
    explanation:
      'El último hecho era el más fácil de recordar, así que desplazó al resto del año.',
    counterMove: 'Toma notas durante todo el periodo y revísalas todas, no solo las últimas.',
  },
  cryptomnesia: {
    name: 'Criptomnesia',
    definition: 'Confundir un recuerdo olvidado con una idea nueva y original.',
    scenario:
      'En una lluvia de ideas, Félix propone con orgullo un eslogan. Una compañera señala que ella propuso el mismo eslogan en la reunión del mes pasado, a la que Félix asistió.',
    options: ['Criptomnesia', 'Sesgo egocéntrico', 'Falsos recuerdos'],
    explanation:
      'Félix recordaba la idea, pero no de dónde venía, así que le pareció suya.',
    counterMove: 'Pregúntate: ¿pude haber oído o leído esto en algún lugar antes?',
  },
  'source-confusion': {
    name: 'Confusión de la fuente',
    definition: 'Recordar un dato, pero recordar mal dónde lo aprendimos.',
    scenario:
      'Gina está segura de que leyó un consejo de salud en una revista médica. En realidad lo vio en una publicación de redes sociales, en la que ahora confía más porque la considera investigación.',
    options: ['Efecto de la verdad ilusoria', 'Confusión de la fuente', 'Sesgo de autoridad'],
    explanation:
      'La afirmación se quedó en la memoria, mientras que su origen se cambió por otro más confiable.',
    counterMove: 'Antes de repetir un dato, busca de dónde salió realmente.',
  },
  'present-bias-review': {
    name: 'Sesgo del presente',
    definition: 'Dar demasiado peso a las recompensas inmediatas frente a recompensas mayores más adelante.',
    scenario:
      'Si a la gente le ofrecen $100 hoy o $110 dentro de una semana, la mayoría se queda con los $100 ahora. Si le ofrecen $100 dentro de un año o $110 dentro de un año y una semana, la mayoría espera los $110.',
    options: ['Sesgo del presente', 'Efecto certeza', 'Aversión a la pérdida'],
    explanation:
      'Es la misma semana de espera por los mismos $10. Cuando el «ahora» es una opción, tira con más fuerza.',
    counterMove: 'Decide con antelación y hazlo automático, para que el «ahora» nunca tenga voto.',
  },
};
