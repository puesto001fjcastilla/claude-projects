// Contenido de las páginas de servicios y lesiones.
// Para editar un texto, cámbialo aquí y vuelve a ejecutar:  node _herramientas/build-pages.js .
// Cada página tiene contenido propio (nada copiado entre páginas) para que Google no la vea como duplicada.

module.exports = [
  /* ===================== SERVICIOS ===================== */
  {
    slug: 'fisioterapia-deportiva-granada', kind: 'servicio', emo: '⚡',
    nav: 'Fisioterapia deportiva',
    title: 'Fisioterapia Deportiva en Granada | Isra Fisio',
    desc: 'Fisioterapia deportiva en Granada: tratamiento de lesiones, readaptación y prevención para volver a entrenar y competir. Pide cita con Isra por WhatsApp.',
    h1: 'Fisioterapia deportiva <em>en Granada</em>',
    lead: 'Tratamiento de lesiones del deporte con un objetivo claro: que vuelvas a entrenar y a competir con seguridad, y que la lesión no se repita.',
    card: 'Lesiones musculares, articulares y tendinosas, con readaptación hasta la vuelta a la competición.',
    service: 'Fisioterapia deportiva',
    wa: 'Hola Isra, me he lesionado haciendo deporte y me gustaría pedir cita de fisioterapia deportiva.',
    body: `
<h2>Fisioterapia pensada para quien entrena</h2>
<p>Un deportista no solo quiere dejar de tener dolor: quiere volver a rendir. Por eso la fisioterapia deportiva va más allá de tratar la zona que duele. Analizamos cómo se produjo la lesión, qué carga soportas en tus entrenamientos y qué necesitas recuperar para volver a tu nivel.</p>
<p>Trabajo con deportistas de fútbol, running, pádel, gimnasio, CrossFit y, especialmente, <a href="/fisioterapia-artes-marciales-granada">artes marciales y deportes de contacto</a>. Cada deporte tiene sus lesiones típicas y sus exigencias, y el tratamiento se adapta a ellas.</p>

<h2>Lesiones que trato con más frecuencia</h2>
<ul>
<li><strong><a href="/lesiones-musculares-granada">Lesiones musculares</a>:</strong> roturas fibrilares, contracturas y sobrecargas de isquiotibiales, cuádriceps o gemelos.</li>
<li><strong><a href="/esguince-de-tobillo-granada">Esguinces</a>:</strong> de tobillo, de rodilla y de dedos.</li>
<li><strong>Tendinopatías:</strong> rotuliana, de Aquiles, del manguito rotador o epicondilalgia.</li>
<li><strong>Dolor articular:</strong> <a href="/dolor-de-hombro-granada">hombro</a>, <a href="/fisioterapia-rodilla-granada">rodilla</a> y cadera.</li>
<li><strong><a href="/dolor-lumbar-granada">Dolor lumbar</a></strong> relacionado con el entrenamiento de fuerza.</li>
</ul>

<h2>Cómo es el tratamiento</h2>
<ol>
<li><strong>Valoración:</strong> historia de la lesión, pruebas de movimiento y fuerza, y tus objetivos deportivos (fechas de competición incluidas).</li>
<li><strong>Control del dolor:</strong> terapia manual y ejercicio adaptado para que el dolor deje de mandar.</li>
<li><strong>Readaptación:</strong> fuerza progresiva y gestos específicos de tu deporte. Puedes ver más en <a href="/readaptacion-lesiones-granada">readaptación de lesiones</a>.</li>
<li><strong>Vuelta al deporte:</strong> con criterios objetivos, no solo porque «ya no duele».</li>
</ol>
<div class="callout"><b>¿Tengo que dejar de entrenar?</b><p>No siempre. En muchas lesiones se puede seguir entrenando lo que no agrava el problema. Mantener la actividad suele acelerar la vuelta y evita perder forma física.</p></div>

<h2>Prevención: el mejor tratamiento</h2>
<p>Muchas lesiones deportivas tienen que ver con picos de carga, poca recuperación o falta de fuerza en zonas concretas. Con una valoración preventiva detectamos tus puntos débiles y te doy un plan de fuerza y movilidad para entrenar más años y con menos parones.</p>`,
    faqs: [
      { q: '¿Qué diferencia hay entre fisioterapia deportiva y fisioterapia general?', a: 'La fisioterapia deportiva tiene en cuenta las exigencias de tu deporte y el objetivo de volver a rendir. Además de tratar el dolor, incluye readaptación con fuerza y gestos específicos y criterios para volver a competir.' },
      { q: '¿Cuándo debo ir al fisio después de una lesión deportiva?', a: 'Cuanto antes, mejor. Una valoración en los primeros días permite orientar bien la recuperación y saber qué puedes seguir entrenando. Si hay deformidad, imposibilidad de apoyar o un golpe fuerte, consulta antes con un médico.' },
      { q: '¿Trabajas con deportistas que no son profesionales?', a: 'Sí. La mayoría de las personas con las que trabajo entrenan por gusto: gimnasio, running, fútbol de fin de semana o artes marciales. El tratamiento se adapta a tu nivel y tus objetivos.' },
    ],
    related: ['readaptacion-lesiones-granada', 'lesiones-musculares-granada', 'fisioterapia-artes-marciales-granada'],
  },
  {
    slug: 'fisioterapia-artes-marciales-granada', kind: 'servicio', emo: '🥋',
    nav: 'Fisioterapia para artes marciales',
    title: 'Fisioterapia para BJJ, Judo y MMA en Granada | Isra Fisio',
    desc: 'Fisioterapeuta en Granada para artes marciales: BJJ, judo, MMA y kárate. Lesiones de hombro, rodilla, cuello y dedos. Vuelve al tatami con seguridad.',
    h1: 'Fisioterapia para <em>artes marciales</em> en Granada',
    lead: 'BJJ, judo, MMA, kárate, lucha… Conozco el tatami desde dentro y sé lo que exige tu cuerpo. Te ayudo a tratar la lesión y a volver a rodar sin miedo.',
    card: 'BJJ, judo, MMA y deportes de contacto: tratamiento y vuelta al tatami con criterio.',
    service: 'Fisioterapia para deportistas de artes marciales',
    wa: 'Hola Isra, entreno artes marciales y tengo una lesión que quiero tratar.',
    body: `
<h2>Un fisio que habla tu idioma</h2>
<p>Las artes marciales someten al cuerpo a cargas muy particulares: palancas articulares, estrangulaciones, proyecciones, agarres mantenidos y mucho tiempo con el cuello y la espalda en flexión. Entender qué es una guardia cerrada, un kimura o un ippon seoi nage ayuda a saber por qué te has lesionado y qué tienes que recuperar.</p>
<p>Por eso el tratamiento no termina cuando desaparece el dolor: termina cuando puedes volver a hacer <strong>drills, sparring y competición</strong> con confianza.</p>

<h2>Lesiones típicas del tatami</h2>
<ul>
<li><strong><a href="/dolor-de-hombro-granada">Hombro</a>:</strong> sobrecargas por palancas y caídas, tendinopatías e inestabilidad.</li>
<li><strong><a href="/fisioterapia-rodilla-granada">Rodilla</a>:</strong> esguinces por torsión en guardias, pasajes y derribos; dolor de menisco y ligamentos.</li>
<li><strong><a href="/dolor-cervical-granada">Cuello</a>:</strong> rigidez y dolor cervical por presión, puentes y defensa de estrangulaciones.</li>
<li><strong>Dedos y muñeca:</strong> esguinces por agarres al kimono y golpeo.</li>
<li><strong>Costillas y <a href="/dolor-lumbar-granada">zona lumbar</a>:</strong> golpes, presión y sobrecarga.</li>
<li><strong><a href="/lesiones-musculares-granada">Lesiones musculares</a></strong> en derribos y explosividad.</li>
</ul>

<h2>Volver al tatami por fases</h2>
<ol>
<li><strong>Entrenar con adaptaciones:</strong> técnica y drills que no carguen la zona lesionada.</li>
<li><strong>Fuerza específica:</strong> cuello, hombro, cadera y agarre, con progresión de cargas.</li>
<li><strong>Sparring controlado:</strong> rondas posicionales y con compañeros de confianza.</li>
<li><strong>Sparring libre y competición:</strong> cuando la fuerza y la confianza lo permiten.</li>
</ol>
<div class="callout"><b>Prevenir también es entrenar</b><p>Un trabajo de fuerza de cuello, hombro y cadera dos veces por semana es de lo más útil para seguir rodando muchos años. Te enseño a integrarlo en tu rutina sin quitarte tiempo de tatami.</p></div>

<h2>Antes de una competición</h2>
<p>Si tienes un campeonato cerca y arrastras molestias, una valoración te ayuda a decidir qué entrenar, qué evitar y cómo llegar en las mejores condiciones posibles.</p>`,
    faqs: [
      { q: '¿Puedo seguir entrenando BJJ o judo con una lesión?', a: 'Muchas veces sí, adaptando lo que haces: evitar ciertas posiciones, trabajar técnica o drills y mantener la fuerza. Lo decidimos según la lesión y el momento de la temporada.' },
      { q: '¿Cómo prevengo lesiones de cuello en artes marciales?', a: 'Con fuerza específica de cuello y de la parte alta de la espalda, buena movilidad y una progresión sensata de la intensidad. También ayuda descansar lo suficiente entre sesiones duras.' },
      { q: '¿Trabajas con luchadores de MMA y kárate además de BJJ?', a: 'Sí. Trato a deportistas de cualquier arte marcial y deporte de contacto. Cada disciplina tiene sus lesiones típicas y el plan se adapta a ellas.' },
    ],
    related: ['fisioterapia-deportiva-granada', 'dolor-de-hombro-granada', 'dolor-cervical-granada'],
  },
  {
    slug: 'readaptacion-lesiones-granada', kind: 'servicio', emo: '🏋️',
    nav: 'Readaptación y fuerza',
    title: 'Readaptación de Lesiones y Fuerza en Granada | Isra Fisio',
    desc: 'Readaptación de lesiones en Granada con entrenamiento de fuerza guiado por un fisioterapeuta. Recupera tu capacidad y vuelve al deporte sin recaídas.',
    h1: 'Readaptación de lesiones <em>y fuerza</em>',
    lead: 'El dolor se va, pero la fuerza no vuelve sola. La readaptación es el puente entre «ya no me duele» y «estoy listo para volver».',
    card: 'Entrenamiento de fuerza guiado para recuperar la capacidad que tenías antes de la lesión.',
    service: 'Readaptación de lesiones y entrenamiento de fuerza',
    wa: 'Hola Isra, quiero hacer readaptación para volver a entrenar después de una lesión.',
    body: `
<h2>Por qué muchas lesiones se repiten</h2>
<p>Tras una lesión, el tejido se recupera, pero la fuerza, la potencia y la confianza tardan más. Si vuelves al ritmo de antes demasiado pronto, el cuerpo todavía no tolera esa carga y aparece la recaída. Es muy habitual en roturas de isquiotibiales, esguinces de tobillo y tendinopatías.</p>
<p>La readaptación consiste en <strong>devolver al cuerpo su capacidad de forma progresiva y medible</strong>, hasta que esté preparado para lo que le vas a pedir.</p>

<h2>El entrenamiento de fuerza como tratamiento</h2>
<p>La fuerza no es algo para «cuando estés bien»: es parte del tratamiento desde el principio. Ajustando la carga, el rango de movimiento y el volumen, la mayoría de las personas pueden empezar a cargar la zona lesionada muy pronto, de forma segura.</p>
<ul>
<li>Ejercicios de fuerza adaptados a tu lesión y a tu material (gimnasio o casa).</li>
<li>Progresiones claras: sabrás cuándo subir peso o dificultad.</li>
<li>Trabajo de potencia, velocidad y cambios de dirección si tu deporte lo pide.</li>
<li>Gestos específicos de tu deporte en la fase final.</li>
</ul>

<h2>Criterios para volver</h2>
<p>No volvemos por fechas, sino por criterios. Antes de darte el alta comprobamos que:</p>
<ol>
<li>No hay dolor o es mínimo y estable durante y después del esfuerzo.</li>
<li>La fuerza del lado lesionado es similar a la del lado sano.</li>
<li>Puedes hacer los gestos de tu deporte a intensidad alta.</li>
<li>Te sientes seguro, que también cuenta.</li>
</ol>
<div class="callout"><b>Ideal tras una lesión o una operación</b><p>Si ya terminaste la rehabilitación inicial pero no te ves al nivel de antes, la readaptación es justo lo que necesitas para cerrar el proceso.</p></div>`,
    faqs: [
      { q: '¿Qué es la readaptación de lesiones?', a: 'Es la fase de la recuperación en la que se devuelve al cuerpo la fuerza, la potencia y la confianza necesarias para volver a la actividad. Va después del control del dolor y antes de la vuelta completa al deporte.' },
      { q: '¿Necesito ir a un gimnasio para hacer la readaptación?', a: 'No necesariamente. El plan se adapta al material que tengas. En casa se puede avanzar mucho con bandas elásticas, peso corporal y algunas mancuernas.' },
      { q: '¿Cuánto dura la readaptación?', a: 'Depende de la lesión, del tiempo que llevas parado y de tu objetivo. Tras la valoración te doy una estimación realista, que vamos ajustando según tu evolución.' },
    ],
    related: ['fisioterapia-deportiva-granada', 'lesiones-musculares-granada', 'fisioterapia-rodilla-granada'],
  },
  {
    slug: 'terapia-manual-granada', kind: 'servicio', emo: '🤲',
    nav: 'Terapia manual',
    title: 'Terapia Manual y Masoterapia en Granada | Isra Fisio',
    desc: 'Terapia manual en Granada: masoterapia, movilizaciones articulares y técnicas manuales para aliviar el dolor de espalda, cuello y articulaciones. Pide cita.',
    h1: 'Terapia manual <em>en Granada</em>',
    lead: 'Masoterapia, movilizaciones y técnicas manuales para aliviar el dolor y recuperar movilidad, siempre combinadas con ejercicio para que el resultado dure.',
    card: 'Masoterapia y movilizaciones para aliviar el dolor y ganar movilidad.',
    service: 'Terapia manual y masoterapia',
    wa: 'Hola Isra, me gustaría pedir cita de terapia manual.',
    body: `
<h2>Qué es la terapia manual</h2>
<p>La terapia manual agrupa las técnicas que el fisioterapeuta aplica con las manos: <strong>masoterapia</strong> (masaje terapéutico), <strong>movilizaciones articulares</strong>, técnicas sobre tejido blando y estiramientos asistidos. Su objetivo principal es reducir el dolor, disminuir la sensación de rigidez y facilitar el movimiento.</p>
<p>Es especialmente útil en las primeras fases, cuando el dolor no te deja moverte con normalidad, y como apoyo durante todo el tratamiento.</p>

<h2>Para qué la uso</h2>
<ul>
<li><a href="/dolor-cervical-granada">Dolor de cuello</a> y tensión en la zona alta de la espalda.</li>
<li><a href="/dolor-lumbar-granada">Dolor lumbar</a> y rigidez de espalda.</li>
<li>Sobrecargas musculares tras entrenamientos o competiciones.</li>
<li>Falta de movilidad en hombro, cadera o tobillo.</li>
<li>Recuperación entre sesiones de alta carga.</li>
</ul>

<h2>Manos + movimiento: por qué combino ambos</h2>
<p>La terapia manual alivia, pero por sí sola suele tener un efecto temporal. Lo que consolida la mejora es el movimiento: ejercicios adaptados que enseñan al cuerpo a tolerar de nuevo la carga. Por eso cada sesión combina técnicas manuales con <strong>ejercicio terapéutico</strong> y te llevas pautas para casa.</p>
<div class="callout"><b>Sin promesas mágicas</b><p>No «coloco vértebras» ni «saco contracturas». La terapia manual modula el dolor y facilita el movimiento, y eso, combinado con ejercicio, es lo que de verdad funciona.</p></div>

<h2>Cómo es una sesión</h2>
<ol>
<li>Repasamos cómo has estado desde la última sesión.</li>
<li>Aplico las técnicas manuales indicadas para tu caso.</li>
<li>Hacemos ejercicio para fijar la movilidad ganada.</li>
<li>Ajustamos tu rutina para casa.</li>
</ol>`,
    faqs: [
      { q: '¿La terapia manual duele?', a: 'Puede ser algo intensa en zonas sensibles, pero siempre dentro de lo que toleras. Me vas diciendo cómo lo notas y ajusto la presión en todo momento.' },
      { q: '¿Es lo mismo terapia manual que un masaje?', a: 'El masaje terapéutico es una de las técnicas de terapia manual, pero no la única. Además se usan movilizaciones articulares y otras técnicas, siempre dentro de un plan con un objetivo concreto.' },
      { q: '¿Cuántas sesiones de terapia manual necesito?', a: 'Depende del problema. Lo habitual es combinar unas pocas sesiones con ejercicios en casa, e ir espaciándolas según mejoras.' },
    ],
    related: ['dolor-lumbar-granada', 'dolor-cervical-granada', 'fisioterapia-deportiva-granada'],
  },

  /* ===================== LESIONES ===================== */
  {
    slug: 'dolor-lumbar-granada', kind: 'lesion', emo: '🦴',
    nav: 'Dolor lumbar',
    title: 'Fisioterapia para el Dolor Lumbar en Granada | Isra Fisio',
    desc: '¿Dolor lumbar o de espalda? Fisioterapeuta en Granada: valoración, terapia manual y ejercicio para aliviar la lumbalgia y volver a moverte sin miedo.',
    h1: 'Fisioterapia para el <em>dolor lumbar</em>',
    lead: 'El dolor de espalda baja es una de las consultas más habituales. La buena noticia: en la gran mayoría de casos mejora, y el movimiento bien dosificado es parte de la solución.',
    card: 'Lumbalgia aguda o persistente, dolor al levantar peso y rigidez de espalda.',
    condition: 'Dolor lumbar (lumbalgia)',
    wa: 'Hola Isra, tengo dolor lumbar y me gustaría que me valorases.',
    body: `
<h2>Entender el dolor lumbar</h2>
<p>La mayoría de los dolores lumbares son lo que se llama <strong>dolor lumbar inespecífico</strong>: no se debe a una lesión grave, sino a una combinación de factores como sobrecarga, cambios bruscos de actividad, estrés, poco descanso o falta de condición física. Puede doler mucho y, aun así, no significar que haya un daño importante.</p>
<p>Las pruebas de imagen muchas veces muestran hallazgos (discos «desgastados», protrusiones) que también aparecen en personas sin dolor. Por eso la valoración se centra en cómo te mueves y qué te impide hacer, no solo en la resonancia.</p>

<h2>Qué suele ayudar</h2>
<ul>
<li><strong>Mantenerte activo</strong> dentro de lo tolerable: caminar suele sentar bien.</li>
<li><strong>Evitar el reposo absoluto</strong>, que tiende a retrasar la recuperación.</li>
<li><strong>Ejercicio progresivo</strong> de movilidad y fuerza de tronco, cadera y piernas.</li>
<li><strong>Terapia manual</strong> para aliviar el dolor en las fases más molestas.</li>
<li><strong>Entender qué pasa</strong>, para perderle el miedo al movimiento.</li>
</ul>

<h2>Cómo lo trato</h2>
<ol>
<li><strong>Valoración:</strong> cómo empezó, qué lo empeora y qué lo alivia, y descartar signos de alarma.</li>
<li><strong>Alivio:</strong> <a href="/terapia-manual-granada">terapia manual</a> y movimientos que reducen el dolor.</li>
<li><strong>Recuperar la confianza:</strong> volver a agacharte, coger peso y girar sin miedo.</li>
<li><strong>Fuerza:</strong> un plan para que tu espalda tolere tu trabajo, tu deporte y tu día a día.</li>
</ol>
<div class="callout warn"><b>Cuándo consultar antes con un médico</b><p>Si el dolor de espalda viene con pérdida de fuerza en las piernas, hormigueo en la zona genital, problemas para orinar o controlar el intestino, fiebre, pérdida de peso sin explicación o tras un traumatismo fuerte, acude a tu médico o a urgencias.</p></div>

<h2>Dolor lumbar y gimnasio</h2>
<p>Si te duele al hacer peso muerto o sentadilla, no siempre hay que dejarlo. Ajustando la carga, el rango y la técnica, muchas personas siguen entrenando mientras se recuperan. Más en <a href="/fisioterapia-deportiva-granada">fisioterapia deportiva</a>.</p>`,
    faqs: [
      { q: '¿Es bueno hacer reposo con dolor lumbar?', a: 'En la mayoría de los casos, no. Mantenerse activo dentro de lo tolerable suele ayudar más que guardar cama. El reposo absoluto tiende a aumentar la rigidez y a retrasar la recuperación.' },
      { q: '¿Necesito una resonancia para tratar mi dolor de espalda?', a: 'Normalmente no es necesaria para empezar el tratamiento. Se reserva para casos con signos de alarma o que no evolucionan bien, y la decide el médico. Si ya la tienes, tráela a la consulta.' },
      { q: '¿Cuánto tarda en curarse un dolor lumbar?', a: 'Muchos episodios agudos mejoran en pocas semanas. Si el dolor se alarga o se repite a menudo, conviene un plan de ejercicio para recuperar la confianza y la capacidad de la espalda.' },
    ],
    related: ['terapia-manual-granada', 'dolor-cervical-granada', 'readaptacion-lesiones-granada'],
  },
  {
    slug: 'dolor-cervical-granada', kind: 'lesion', emo: '🧠',
    nav: 'Dolor de cuello',
    title: 'Fisioterapia para el Dolor de Cuello y Cervical en Granada',
    desc: 'Fisioterapia para el dolor de cuello y cervicalgia en Granada. Rigidez, tensión y dolor cervical en oficina o deporte. Tratamiento manual y ejercicio.',
    h1: 'Dolor de cuello <em>y cervicales</em>',
    lead: 'Rigidez al girar la cabeza, tensión en los hombros o dolor que sube hacia la cabeza. El dolor cervical es muy común y tiene buen pronóstico con el enfoque adecuado.',
    card: 'Cervicalgia, rigidez y tensión en cuello y parte alta de la espalda.',
    condition: 'Dolor cervical (cervicalgia)',
    wa: 'Hola Isra, tengo dolor de cuello y me gustaría que me valorases.',
    body: `
<h2>Por qué duele el cuello</h2>
<p>El dolor cervical suele aparecer por una suma de factores: muchas horas en la misma postura frente al ordenador o el móvil, estrés, mal descanso o un aumento brusco de la actividad. En deportistas de <a href="/fisioterapia-artes-marciales-granada">artes marciales</a> y contacto, también por presión, puentes o defensas de estrangulación.</p>
<p>La postura no es «buena» o «mala» en sí misma: el problema suele ser mantener cualquier postura demasiado tiempo. Moverse más a lo largo del día ayuda mucho.</p>

<h2>Síntomas habituales</h2>
<ul>
<li>Rigidez y dolor al girar o inclinar la cabeza.</li>
<li>Tensión en la zona alta de la espalda y entre los omóplatos.</li>
<li>Dolor de cabeza que empieza en la nuca.</li>
<li>Molestias que empeoran al final de la jornada.</li>
</ul>

<h2>Cómo lo trato</h2>
<ol>
<li><strong>Valoración</strong> de la movilidad del cuello, la zona dorsal y los hombros.</li>
<li><strong><a href="/terapia-manual-granada">Terapia manual</a></strong> para reducir el dolor y la sensación de rigidez.</li>
<li><strong>Ejercicio:</strong> movilidad y fuerza de cuello y de la parte alta de la espalda.</li>
<li><strong>Pautas para tu día a día:</strong> pausas activas, puesto de trabajo y descanso.</li>
</ol>
<div class="callout warn"><b>Cuándo ir antes al médico</b><p>Si el dolor de cuello aparece tras un accidente o golpe fuerte, o se acompaña de mareos intensos, dificultad para hablar o tragar, pérdida de fuerza en brazos, alteraciones de la visión o fiebre, consulta con un médico o acude a urgencias.</p></div>

<h2>Cuello y entrenamiento</h2>
<p>En deportes de contacto, un cuello fuerte es una protección. Te enseño ejercicios de fuerza cervical seguros y progresivos para integrar en tu rutina.</p>`,
    faqs: [
      { q: '¿El dolor cervical puede causar dolor de cabeza?', a: 'Sí. Algunos dolores de cabeza tienen origen en el cuello y empiezan en la nuca. La valoración ayuda a identificarlos y a tratarlos con terapia manual y ejercicio.' },
      { q: '¿Qué ejercicios van bien para el dolor de cuello?', a: 'Suelen ayudar los ejercicios de movilidad suave y, después, los de fuerza de cuello y espalda alta. Lo ideal es que estén adaptados a tu caso, por eso te doy una rutina concreta tras la valoración.' },
      { q: '¿Tengo que cambiar mi silla o mi mesa de trabajo?', a: 'A veces ayuda, pero lo más importante es no pasar horas sin moverte. Pequeñas pausas activas cada cierto tiempo suelen ser más útiles que la silla perfecta.' },
    ],
    related: ['dolor-lumbar-granada', 'terapia-manual-granada', 'dolor-de-hombro-granada'],
  },
  {
    slug: 'dolor-de-hombro-granada', kind: 'lesion', emo: '💪🏻',
    nav: 'Dolor de hombro',
    title: 'Fisioterapia para el Dolor de Hombro en Granada | Isra Fisio',
    desc: 'Fisioterapia para el dolor de hombro en Granada: tendinopatía del manguito rotador, dolor al levantar el brazo e inestabilidad. Vuelve a entrenar sin dolor.',
    h1: 'Fisioterapia para el <em>dolor de hombro</em>',
    lead: 'Dolor al levantar el brazo, al hacer press o al dormir sobre ese lado. El hombro es muy móvil y muy exigido, y responde muy bien a un plan de fuerza bien dosificado.',
    card: 'Manguito rotador, dolor al levantar el brazo e inestabilidad de hombro.',
    condition: 'Dolor de hombro',
    wa: 'Hola Isra, tengo dolor de hombro y me gustaría que me valorases.',
    body: `
<h2>Un hombro muy móvil y muy exigido</h2>
<p>El hombro es la articulación con más movilidad del cuerpo, y eso lo hace vulnerable a la sobrecarga. Es habitual en personas que entrenan press, dominadas o movimientos por encima de la cabeza, en deportes de lanzamiento y raqueta, y en <a href="/fisioterapia-artes-marciales-granada">artes marciales</a> por palancas y caídas.</p>

<h2>Problemas de hombro que trato</h2>
<ul>
<li><strong>Tendinopatía del manguito rotador:</strong> dolor en la parte lateral del hombro al levantar el brazo.</li>
<li><strong>Dolor al hacer press o dominadas</strong> por exceso de carga.</li>
<li><strong>Inestabilidad:</strong> sensación de que el hombro «se sale» o falla.</li>
<li><strong>Rigidez</strong> y pérdida de movilidad.</li>
<li><strong>Readaptación</strong> tras luxaciones o después de una cirugía.</li>
</ul>

<h2>Cómo lo trato</h2>
<ol>
<li><strong>Valoración:</strong> qué movimientos duelen, fuerza, movilidad y la carga de tu entrenamiento.</li>
<li><strong>Gestión de la carga:</strong> adaptamos tus entrenamientos, sin parar del todo si no hace falta.</li>
<li><strong>Fuerza progresiva:</strong> manguito rotador, escápula y cadena completa. Los tendones responden muy bien a la carga progresiva.</li>
<li><strong>Vuelta a tus ejercicios:</strong> press, dominadas, lanzamientos o tatami, paso a paso.</li>
</ol>
<div class="callout"><b>¿Dejo de entrenar?</b><p>En la mayoría de problemas de hombro no hace falta parar del todo. Quitamos lo que más irrita y mantenemos el resto, mientras recuperamos fuerza.</p></div>
<div class="callout warn"><b>Consulta con un médico si…</b><p>el hombro se deforma tras una caída, no puedes mover el brazo en absoluto, o el dolor aparece junto a falta de aire o dolor en el pecho.</p></div>`,
    faqs: [
      { q: '¿Por qué me duele el hombro al levantar el brazo?', a: 'Una causa frecuente es la sobrecarga de los tendones del manguito rotador. Suele mejorar ajustando la carga de entrenamiento y con un programa de fuerza progresivo.' },
      { q: '¿Puedo seguir haciendo press de banca con dolor de hombro?', a: 'Depende del caso. A menudo se puede mantener con menos carga, otro agarre o menor rango, mientras recuperas fuerza. Lo valoramos juntos.' },
      { q: '¿El hombro se recupera sin cirugía?', a: 'Muchos problemas de hombro, como las tendinopatías, mejoran con fisioterapia y ejercicio. Cuando hay una lesión que puede necesitar cirugía, te derivo al especialista.' },
    ],
    related: ['fisioterapia-artes-marciales-granada', 'readaptacion-lesiones-granada', 'dolor-cervical-granada'],
  },
  {
    slug: 'fisioterapia-rodilla-granada', kind: 'lesion', emo: '🦵',
    nav: 'Dolor de rodilla',
    title: 'Fisioterapia de Rodilla en Granada | Isra Fisio',
    desc: 'Fisioterapia de rodilla en Granada: dolor al correr o agacharse, tendinopatía rotuliana, esguinces y readaptación de ligamentos y menisco.',
    h1: 'Fisioterapia <em>de rodilla</em> en Granada',
    lead: 'Dolor al correr, al subir escaleras, al agacharte o tras una torsión. La rodilla soporta mucha carga, y casi siempre mejora cuando aprendemos a dosificarla.',
    card: 'Dolor patelofemoral, tendinopatía rotuliana, esguinces y ligamentos.',
    condition: 'Dolor y lesiones de rodilla',
    wa: 'Hola Isra, tengo dolor de rodilla y me gustaría que me valorases.',
    body: `
<h2>Dolor de rodilla: causas frecuentes</h2>
<ul>
<li><strong>Dolor patelofemoral:</strong> dolor alrededor o detrás de la rótula al agacharte, subir escaleras o estar mucho tiempo sentado. Muy común en corredores.</li>
<li><strong>Tendinopatía rotuliana:</strong> dolor justo debajo de la rótula al saltar o hacer sentadilla.</li>
<li><strong>Esguinces y lesiones ligamentosas:</strong> por torsión o golpe en fútbol, artes marciales o esquí.</li>
<li><strong>Molestias de menisco:</strong> dolor en la línea de la articulación, a veces con chasquidos o bloqueos.</li>
<li><strong>Readaptación</strong> tras una operación de ligamento cruzado o menisco.</li>
</ul>

<h2>Cómo lo trato</h2>
<ol>
<li><strong>Valoración:</strong> cómo empezó, qué actividades duelen y cómo responde la rodilla a la carga.</li>
<li><strong>Ajuste de carga:</strong> reducimos temporalmente lo que más irrita y mantenemos el resto.</li>
<li><strong>Fuerza:</strong> cuádriceps, glúteo y gemelo, de forma progresiva. Es la base del tratamiento en casi todos los problemas de rodilla.</li>
<li><strong>Vuelta a la actividad:</strong> carrera, saltos, cambios de dirección o tatami, por fases.</li>
</ol>
<p>Si vienes de una operación, la <a href="/readaptacion-lesiones-granada">readaptación</a> es clave para recuperar la fuerza y volver al deporte con garantías.</p>
<div class="callout warn"><b>Consulta con un médico si…</b><p>tras una torsión la rodilla se hincha mucho en pocas horas, no puedes apoyar, se bloquea y no puedes estirarla, o está caliente y roja sin motivo.</p></div>

<h2>Correr con dolor de rodilla</h2>
<p>No siempre hay que dejar de correr. A menudo basta con ajustar el volumen, el ritmo o el terreno mientras fortalecemos. Lo importante es que el dolor sea tolerable y no empeore al día siguiente.</p>`,
    faqs: [
      { q: '¿Por qué me duele la rodilla al bajar escaleras?', a: 'Una causa frecuente es el dolor patelofemoral, relacionado con cómo tolera la rodilla la carga. Suele mejorar con un programa de fuerza de cuádriceps y cadera y un ajuste temporal de la actividad.' },
      { q: '¿Puedo hacer sentadillas con dolor de rodilla?', a: 'En muchos casos sí, adaptando la profundidad, la carga y la velocidad. Bien dosificada, la sentadilla suele formar parte del tratamiento.' },
      { q: '¿Haces rehabilitación después de una operación de ligamento cruzado?', a: 'Sí, especialmente la fase de readaptación: recuperar fuerza, saltos y cambios de dirección hasta volver al deporte, coordinándonos con las indicaciones de tu cirujano.' },
    ],
    related: ['readaptacion-lesiones-granada', 'esguince-de-tobillo-granada', 'fisioterapia-deportiva-granada'],
  },
  {
    slug: 'esguince-de-tobillo-granada', kind: 'lesion', emo: '🦶',
    nav: 'Esguince de tobillo',
    title: 'Esguince de Tobillo: Fisioterapia en Granada | Isra Fisio',
    desc: 'Esguince de tobillo en Granada: fisioterapia y readaptación para recuperar fuerza y estabilidad y que no se repita. También Aquiles y dolor de pie.',
    h1: 'Esguince de tobillo <em>y dolor de pie</em>',
    lead: 'El esguince de tobillo es de las lesiones deportivas más frecuentes y, si no se recupera bien, tiende a repetirse. Un buen tratamiento marca la diferencia.',
    card: 'Esguince de tobillo, tendón de Aquiles, fascitis e inestabilidad.',
    condition: 'Esguince de tobillo',
    wa: 'Hola Isra, me he hecho un esguince de tobillo y me gustaría que me valorases.',
    body: `
<h2>Por qué se repiten los esguinces</h2>
<p>Tras un esguince, muchas personas vuelven a su actividad en cuanto pueden caminar sin dolor. Pero el tobillo todavía no ha recuperado su fuerza ni su capacidad de reaccionar ante un mal apoyo. Por eso es tan habitual torcerse una y otra vez el mismo tobillo e incluso acabar con <strong>inestabilidad crónica</strong>.</p>

<h2>Cómo lo trato</h2>
<ol>
<li><strong>Primeros días:</strong> controlar la inflamación, proteger sin inmovilizar más de lo necesario y empezar a apoyar en cuanto se tolere.</li>
<li><strong>Movilidad:</strong> recuperar la flexión del tobillo, clave para caminar, correr y agacharse.</li>
<li><strong>Fuerza y equilibrio:</strong> gemelos, peroneos y ejercicios de estabilidad progresivos.</li>
<li><strong>Vuelta al deporte:</strong> saltos, carrera y cambios de dirección con criterios objetivos.</li>
</ol>
<div class="callout warn"><b>Cuándo hacerse una radiografía</b><p>Si tras la torcedura no puedes dar cuatro pasos seguidos o tienes mucho dolor al presionar sobre los huesos del tobillo o del pie, consulta con un médico para descartar una fractura.</p></div>

<h2>Otros problemas de tobillo y pie</h2>
<ul>
<li><strong>Tendinopatía de Aquiles:</strong> dolor en el tendón por encima del talón, típico en corredores. Responde bien a la carga progresiva.</li>
<li><strong>Dolor plantar (fascitis):</strong> dolor en el talón con los primeros pasos de la mañana.</li>
<li><strong>Inestabilidad crónica:</strong> sensación de que el tobillo falla en terrenos irregulares.</li>
</ul>
<p>Si el esguince es de un deportista, el trabajo encaja dentro de la <a href="/fisioterapia-deportiva-granada">fisioterapia deportiva</a> y la <a href="/readaptacion-lesiones-granada">readaptación</a>.</p>`,
    faqs: [
      { q: '¿Cuánto tarda en curarse un esguince de tobillo?', a: 'Depende de la gravedad: los leves pueden mejorar en una o dos semanas y los más graves tardar varias semanas. Recuperar la fuerza y la estabilidad completas suele llevar más tiempo que la desaparición del dolor.' },
      { q: '¿Es bueno apoyar el pie después de un esguince?', a: 'En la mayoría de esguinces, empezar a apoyar en cuanto se tolera ayuda a recuperarse antes que la inmovilización prolongada. Si no puedes apoyar en absoluto, consulta con un médico.' },
      { q: '¿Cómo evito volver a torcerme el tobillo?', a: 'Completando la readaptación: fuerza de gemelos y peroneos, ejercicios de equilibrio y saltos progresivos antes de volver al deporte.' },
    ],
    related: ['fisioterapia-rodilla-granada', 'readaptacion-lesiones-granada', 'lesiones-musculares-granada'],
  },
  {
    slug: 'lesiones-musculares-granada', kind: 'lesion', emo: '🏃',
    nav: 'Lesiones musculares',
    title: 'Rotura Fibrilar y Lesiones Musculares en Granada | Isra Fisio',
    desc: 'Fisioterapia para roturas fibrilares, contracturas y sobrecargas en Granada. Readaptación de isquiotibiales, cuádriceps y gemelos para volver sin recaídas.',
    h1: 'Rotura fibrilar <em>y lesiones musculares</em>',
    lead: 'Un pinchazo al esprintar, al chutar o en un derribo. Las lesiones musculares tienen un alto riesgo de recaída si se vuelve demasiado pronto, y la readaptación lo cambia todo.',
    card: 'Roturas fibrilares, contracturas y sobrecargas de isquios, cuádriceps y gemelos.',
    condition: 'Rotura fibrilar y lesiones musculares',
    wa: 'Hola Isra, tengo una lesión muscular y me gustaría que me valorases.',
    body: `
<h2>Tipos de lesión muscular</h2>
<ul>
<li><strong>Sobrecarga o contractura:</strong> sensación de tensión y dolor difuso tras un esfuerzo, sin un momento claro de lesión.</li>
<li><strong>Rotura fibrilar:</strong> dolor agudo y repentino («pinchazo») durante un esprint, un salto o un cambio de ritmo, que obliga a parar.</li>
<li><strong>Lesiones más extensas:</strong> con gran pérdida de fuerza, hematoma o dolor intenso, que requieren valoración médica.</li>
</ul>
<p>Las más frecuentes son las de <strong>isquiotibiales</strong> (parte posterior del muslo), <strong>cuádriceps</strong> y <strong>gemelo</strong>.</p>

<h2>Cómo lo trato</h2>
<ol>
<li><strong>Primeros días:</strong> proteger la zona sin parar del todo y empezar con ejercicios suaves sin dolor.</li>
<li><strong>Carga progresiva:</strong> fuerza del músculo lesionado desde muy pronto, aumentando poco a poco.</li>
<li><strong>Velocidad y potencia:</strong> carrera progresiva, aceleraciones y esprints.</li>
<li><strong>Vuelta al deporte:</strong> cuando la fuerza y la velocidad son similares a las del lado sano.</li>
</ol>
<div class="callout"><b>La clave para no recaer</b><p>Los isquiotibiales tienen un riesgo alto de volver a lesionarse. Trabajar la fuerza excéntrica y respetar los criterios de vuelta reduce mucho ese riesgo. Más en <a href="/readaptacion-lesiones-granada">readaptación de lesiones</a>.</p></div>

<h2>Prevención</h2>
<p>Un programa de fuerza de dos sesiones semanales, con ejercicios específicos para isquiotibiales y gemelos, es de lo más eficaz para prevenir lesiones musculares en fútbol, carrera y deportes de velocidad.</p>
<div class="callout warn"><b>Consulta con un médico si…</b><p>notas un «hueco» en el músculo, aparece un hematoma grande, no puedes caminar con normalidad o la pierna se hincha de forma importante.</p></div>`,
    faqs: [
      { q: '¿Cuánto tarda en curarse una rotura fibrilar?', a: 'Varía mucho según la zona y la gravedad: desde un par de semanas en las más leves hasta varios meses en las más extensas. Más que el tiempo, importa cumplir los criterios de fuerza y velocidad antes de volver.' },
      { q: '¿Es bueno dar masaje a una rotura fibrilar?', a: 'En los primeros días no se trabaja directamente sobre la lesión. Más adelante, la terapia manual puede ayudar, pero lo que de verdad acelera la recuperación es el ejercicio progresivo.' },
      { q: '¿Qué diferencia hay entre una contractura y una rotura?', a: 'La contractura o sobrecarga da una tensión y dolor difusos sin un momento claro de lesión. La rotura fibrilar suele notarse como un pinchazo repentino durante un esfuerzo, que obliga a parar.' },
    ],
    related: ['readaptacion-lesiones-granada', 'fisioterapia-deportiva-granada', 'esguince-de-tobillo-granada'],
  },
];
