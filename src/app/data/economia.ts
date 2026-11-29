import { Section } from './types';

export const ECONOMIA: Section[] = [
  /* ================================================================ */
  {
    slug: 'ebt',
    title: 'La materia y las EBT',
    short: 'La materia y las EBT',
    icon: '🚀',
    color: '#58a6ff',
    tag: 'Presentación · 20/08',
    tagline: 'Cómo se cursa, qué es una Empresa de Base Tecnológica y en qué contexto nace.',
    topics: [
      {
        title: 'Modalidad y programa',
        html: `
<p>EBT I es la primera de dos materias pensadas para que un ingeniero pueda <strong>crear y gestionar una empresa de base tecnológica</strong>. La idea de fondo es que las habilidades técnicas no alcanzan: para que una tecnología llegue al mercado hace falta entender cómo se forma un precio, cómo se registra lo que pasa en una empresa, cómo se decide si un proyecto vale la pena y qué marco legal lo permite.</p>
<p>Por eso la materia se arma en dos bloques. El primero (economía, contabilidad y finanzas) da las herramientas para leer y tomar decisiones sobre una empresa. El segundo (derecho) explica las reglas de juego: qué es un contrato, qué tipo de sociedad conviene y qué beneficios da el Estado a las empresas de conocimiento.</p>
<ul>
<li>Correlativas: 120 créditos. Cursada híbrida (presencial + virtual). Comunicación por Slack y mail.</li>
<li><strong>6 Master Classes obligatorias</strong> con especialistas, con <strong>75% de asistencia mínima</strong>.</li>
<li><strong>2 parciales teórico-prácticos</strong> con 2 recuperatorios. Para <strong>promocionar</strong> hay que aprobar los dos parciales antes del segundo recuperatorio.</li>
</ul>
<p><strong>Objetivos:</strong> familiarizarse con cuestiones legales, económicas y financieras aplicadas a empresas; entender el ecosistema tecnológico nacional e internacional; sumar habilidades de gestión a las técnicas. El objetivo integrador de EBT I y II es poder <strong>gestionar y crear</strong> Empresas de Base Tecnológica.</p>
<div class="tablewrap"><table>
<tr><th>Parte</th><th>Contenido</th></tr>
<tr><td>1ª parte</td><td>Economía (variaciones, inflación, crecimiento, contexto argentino e internacional), nociones contables e impositivas, costos, finanzas corporativas, creación de valor, acciones y bonos, capital de trabajo, evaluación de proyectos.</td></tr>
<tr><td>2ª parte</td><td>Derecho (fuentes, jerarquía, civil y comercial), personas físicas y jurídicas, contratos, sociedades, licitaciones, ejercicio profesional y código de ética, propiedad intelectual, regímenes de promoción.</td></tr>
</table></div>
<span class="tip">El primer parcial es de desarrollo y se concentra en <strong>Economía, Contabilidad y Finanzas</strong>. El segundo es de opción múltiple y toma <strong>Derecho</strong>: Constitución, actos jurídicos, contratos, sociedades, trabajo y Economía del Conocimiento. Este sitio cubre las dos partes.</span>`,
      },
      {
        title: 'Contexto internacional y nacional',
        html: `
<p>La materia arranca ubicando a las EBT en el mundo real. A nivel global, la tecnología se volvió un tema geopolítico: los países compiten por recursos, por talento y por las industrias del futuro (inteligencia artificial, biotecnología, energía), y muchos vuelven a proteger su industria. El financiamiento de riesgo, a su vez, se concentra en muy pocas apuestas grandes.</p>
<p>En Argentina, la lectura de la cátedra es que las EBT pueden responder a problemas estructurales del país: generan <strong>dólares genuinos</strong> cuando exportan conocimiento, retienen talento que de otra forma emigra y crean capital nacional. Una empresa de software que vende servicios afuera no depende del precio de la soja ni necesita grandes inversiones en infraestructura para crecer.</p>
<p><strong>En el mundo:</strong></p>
<ul>
<li>Recursos naturales y energéticos en disputa (biotecnología).</li>
<li>Nueva economía financiera (blockchain, descentralización).</li>
<li>Transición tecnológica (IA y robótica).</li>
<li>Proteccionismo: cierre de fronteras y desarrollo industrial interno.</li>
<li><strong>La IA concentró cerca del 80% de la inversión de venture capital global en el 1er trimestre de 2026</strong> (contra ~55% un año antes). El VC global sumó US$510.000 M en el 1er semestre de 2026, más que todo 2025. OpenAI, Anthropic, xAI y Waymo explican cerca de 2/3 de lo invertido en ese trimestre.</li>
</ul>
<p><strong>En Argentina</strong>, el problema y la solución que proponen las EBT:</p>
<div class="tablewrap"><table>
<tr><th>Problema</th><th>Solución</th></tr>
<tr><td>Falta de USD genuinos / deuda externa</td><td>Ingreso de divisas, exportación con valor agregado</td></tr>
<tr><td>Fuga de talentos</td><td>Ecosistema de innovación atractivo</td></tr>
<tr><td>Salida de capitales</td><td>Creación de capital nacional, EBTs</td></tr>
<tr><td>Dependencia del agro y la minería</td><td>Exportar con valor agregado</td></tr>
<tr><td>Incertidumbre económica</td><td>Previsibilidad, políticas de Estado</td></tr>
</table></div>
<span class="warn">Según la cátedra, Argentina va en sentido inverso al modelo internacional: apertura y desincentivo a la industria, mientras el mundo se vuelve proteccionista.</span>`,
      },
      {
        title: '¿Qué es una EBT? Spin-off y startup',
        html: `
<p>Una <strong>Empresa de Base Tecnológica</strong> es una empresa cuya ventaja competitiva sale del <strong>conocimiento científico o tecnológico</strong>: lo que vende no se podría hacer sin ese conocimiento. No alcanza con usar tecnología (hoy todas las empresas la usan): tiene que ser la fuente de su valor agregado.</p>
<p>Hay dos caminos típicos para que nazca una. El <strong>spin-off</strong> sale de la universidad o de un laboratorio: un grupo de investigadores decide llevar al mercado algo que desarrolló. La <strong>startup</strong> nace directamente como empresa, muchas veces sin vínculo académico, y crece con financiamiento de riesgo. Las dos comparten lo esencial: alto valor agregado, desarrollo tecnológico propio y la vinculación entre ciencia y mercado.</p>
<ul>
<li><strong>Spin-off</strong> (definición de la UNL): iniciativas empresariales promovidas por académicos o profesionales que comercializan capacidades o tecnologías desarrolladas en la <strong>universidad</strong>. Producen procesos, productos o servicios de <strong>alto valor agregado</strong> basados en conocimiento.</li>
<li><strong>Origen:</strong> la posguerra de la 2ª Guerra Mundial, por transferencia de conocimiento de universidades y laboratorios al sector productivo.</li>
<li>Desde <strong>1960</strong> aparece el <strong>venture capital</strong> (financiamiento privado de alto riesgo) y con él las startups, sobre todo en Silicon Valley.</li>
</ul>
<div class="flow"><span>Investigación científica</span><span>Emprendedores tecnológicos</span><span>Capital de riesgo</span><span>Innovación</span></div>
<p><strong>Inversión en EBTs (2024–2026):</strong></p>
<ul>
<li>2022–2024: corrección global post-pandemia (suba de tasas de la FED, menos liquidez, despidos tech).</li>
<li>Desde 2025, recuperación: Argentina tuvo <strong>73 rondas y US$270 M en 2025</strong>; en 2026 ya superó los <strong>US$400 M</strong>.</li>
<li>Fondos que vuelven a la región: Kaszek, Riverwood, Accel, PayPal Ventures.</li>
<li>Inversión en I+D de Argentina: <strong>0,16% del PBI en 2025</strong>.</li>
</ul>
<span class="tip">En los parciales: "una empresa es de base tecnológica si <strong>tiene alto valor agregado</strong>". No hace falta que surja de la universidad (eso describe solo al spin-off) ni que sustituya importaciones. Y "optimización de costos" <strong>no</strong> es una característica de las EBT.</span>`,
      },
      {
        title: 'Cómo se crea una EBT y el Triángulo de Sábato',
        html: `
<p>Crear una EBT no es lineal, pero la cátedra lo ordena en siete pasos que van de la idea a la empresa. Todo empieza con una <strong>oportunidad tecnológica</strong>: algo que la tecnología permite hacer y que alguien necesita. Después hay que comprobar que ese alguien existe y está dispuesto a pagar (validación de mercado), armar un equipo que combine perfiles técnicos y de negocio, desarrollar el producto en ciclos de prueba y mejora, conseguir financiamiento, proteger lo que se creó y mantenerse atento a lo que hacen los demás (vigilancia tecnológica).</p>
<ol>
<li>Identificación de una oportunidad tecnológica.</li>
<li>Validación del mercado (investigación, competidores, demanda).</li>
<li>Formación de un equipo multidisciplinario.</li>
<li>Desarrollo tecnológico (I+D, iteraciones).</li>
<li>Búsqueda de financiamiento: incubación y aceleración.</li>
<li>Consideraciones legales y de propiedad intelectual.</li>
<li>Vigilancia tecnológica.</li>
</ol>
<p><strong>Triángulo de Sábato</strong> (Sábato y Botana, 1970): la innovación surge de la interacción entre tres vértices.</p>
<div class="tablewrap"><table>
<tr><th>Vértice</th><th>Quiénes</th></tr>
<tr><td>Gobierno</td><td>El Estado: regula, financia y fija políticas</td></tr>
<tr><td>Estructura productiva</td><td>Las empresas</td></tr>
<tr><td>Infraestructura científico-tecnológica</td><td>Universidades y laboratorios</td></tr>
</table></div>
<p>El <strong>Triángulo de Sábato</strong> explica por qué una EBT no puede vivir aislada. Jorge Sábato y Natalio Botana (1970) plantearon que un país solo innova de verdad cuando se conectan tres actores: el <strong>Estado</strong>, que fija políticas y financia; la <strong>estructura productiva</strong>, que convierte conocimiento en productos; y la <strong>infraestructura científico-tecnológica</strong>, que genera ese conocimiento. Si un vértice falla o no se habla con los otros, la innovación no llega al mercado.</p>
<span class="tip">En los parciales, "¿qué representa el triángulo de Sábato?" → <strong>todas las anteriores</strong>: el ecosistema de innovación, los pilares para el desarrollo tecnológico y la distribución de responsabilidades e interdependencia entre los tres vértices.</span>`,
      },
      {
        title: 'Valor agregado, incubación y aceleración',
        html: `
<p>El <strong>valor agregado</strong> es la idea central de toda la materia. No es la ganancia ni el impuesto (IVA): es cuánto valor suma una empresa a lo que compra. Si un insumo vale $10 y el producto final vale $50, el proceso agregó $40 de valor. Las EBT viven de eso: su valor agregado es alto porque lo que ponen arriba de los insumos es conocimiento difícil de copiar.</p>
<p><strong>Valor agregado:</strong> la diferencia entre el valor de los insumos y el valor del producto final. Una empresa compra acero a $10, lo convierte en piezas y las vende a $50: agregó <strong>$40</strong>.</p>
<div class="tablewrap"><table>
<tr><th>Tipo de valor agregado</th><th>Qué es</th><th>Ejemplo</th></tr>
<tr><td>Funcional</td><td>Mejoras técnicas o prácticas</td><td>Una API de geolocalización que mejora una app de delivery</td></tr>
<tr><td>Emocional</td><td>Una conexión emocional con el consumidor</td><td>Una startup de salud mental digital</td></tr>
<tr><td>Estético</td><td>Diseño o presentación</td><td>Una fintech con una UX excepcional</td></tr>
</table></div>
<p>Importa porque mide la <strong>eficiencia</strong>, da <strong>competitividad</strong>, permite cobrar <strong>más precio y margen</strong> y aumenta la <strong>satisfacción</strong> del cliente. En una EBT el valor agregado viene de la <strong>innovación continua</strong>, de resolver <strong>problemas complejos</strong>, de la <strong>propiedad intelectual</strong> (patentes que se pueden licenciar) y de integrarse a <strong>ecosistemas</strong> tecnológicos.</p>
<p><strong>Ecosistema de innovación:</strong> empresas, universidades, gobierno, inversores, incubadoras y aceleradoras interactuando. En el Triángulo de Sábato <strong>el valor está en las interacciones</strong>, no en cada vértice: una universidad que investiga sin conectarse con empresas no genera impacto económico.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Incubadora</th><th>Aceleradora</th></tr>
<tr><td>Etapa</td><td>Temprana: validar la idea, armar el MVP</td><td>Crecimiento: escalar</td></tr>
<tr><td>Duración</td><td>Larga, puede durar años</td><td><strong>3 a 6 meses</strong>, intensivo</td></tr>
<tr><td>Financiamiento</td><td>Generalmente no da plata directa</td><td>Capital semilla o acceso a inversores, <strong>a cambio de acciones</strong></td></tr>
<tr><td>Networking</td><td>Mentores y recursos básicos</td><td>Inversores y mentores de alto nivel</td></tr>
<tr><td>Espacio físico</td><td>Da oficinas y recursos compartidos</td><td>Suele no darlo</td></tr>
</table></div>
<p>Una <strong>aceleradora</strong> es una entidad privada (generalmente un fondo) que invierte a cambio de participación, entrena con expertos y mentorías, fija un plan con hitos tecnológicos y ayuda a atraer otras inversiones (ángeles, fondos).</p>
<p><strong>TRL</strong> (<em>Technology Readiness Level</em>): escala del <strong>1 al 9</strong> que mide la madurez de una tecnología, desde la idea hasta el producto desplegado en el mercado. La creó la NASA en los 70 y hoy la usan agencias, aceleradoras e inversores.</p>
<p>En la UBA: el primer <strong>Reglamento de creación y promoción de EBT</strong> y el programa <strong>Hecho en UBA</strong>.</p>
<p>El valor agregado <strong>funcional</strong> es el que más pesa en las empresas que le venden a otras empresas (B2B): una empresa no compra un software porque le emocione, sino porque resuelve algo. El <strong>emocional</strong> y el <strong>estético</strong> pesan más en el consumo masivo, donde la marca y la experiencia definen la compra.</p>
<p>La <strong>incubadora</strong> y la <strong>aceleradora</strong> acompañan etapas distintas. La incubadora es la "sala de partos": ayuda a pasar de una idea a un producto mínimo viable, con espacio, mentores y recursos básicos, y puede durar años. La aceleradora es el "gimnasio": toma una empresa que ya funciona y la empuja a crecer rápido en un programa intensivo, a cambio de acciones. Un <strong>pitch</strong> (una presentación de 4 a 5 minutos frente a inversores) es parte de la búsqueda de financiamiento en las dos.</p>
<p>El <strong>TRL</strong> se suele leer en tres tramos: del 1 al 3 es investigación (la idea y la prueba de concepto), del 4 al 6 es desarrollo (prototipos que funcionan en condiciones cada vez más reales) y del 7 al 9 es despliegue (el producto operando en el mercado). Una EBT con TRL alto tiene una tecnología <strong>suficientemente madura</strong>.</p>`,
      },
      {
        title: 'EBTs en LATAM y debilidades del ecosistema',
        html: `
<p>América Latina tiene buenos científicos y una tradición universitaria fuerte, pero históricamente le costó convertir ese conocimiento en empresas. El diagnóstico del BID (2020) identifica seis debilidades: poca formación para emprender, investigación desconectada de los problemas productivos, académicos que no se integran al mundo empresarial, falta de financiamiento para todas las etapas, regulaciones que traban y poca demanda de tecnología local.</p>
<p>Lo interesante es que cada debilidad tiene una respuesta concreta, y varias aparecen en la propia materia: EBT I y II son la respuesta a la falta de formación, y la Ley de Economía del Conocimiento (que se ve en el segundo parcial) es la respuesta a las regulaciones.</p>
<ul>
<li>Argentina lidera en startups <strong>deep tech: 103</strong>, seguida por Brasil (101) y Chile (65).</li>
<li>El ecosistema deep tech de LATAM es un negocio de <strong>US$8.000 M</strong> y más de <strong>10.000 empleos</strong>.</li>
<li>Por sectores (Agencia I+D+i, 2020): <strong>Ingeniería y TICs = 35%</strong> (fintech, IA, realidad aumentada y virtual, blockchain, e-commerce).</li>
</ul>
<p>Debilidades para el surgimiento de EBTs en LATAM (BID, 2020) y la respuesta a cada una:</p>
<div class="tablewrap"><table>
<tr><th>Debilidad</th><th>Respuesta</th></tr>
<tr><td>Falta de formación para emprender</td><td>Materias como EBT I y II</td></tr>
<tr><td>Investigación desconectada de los problemas productivos</td><td>Plan Nacional de CyT 2030</td></tr>
<tr><td>Falta de integración de los "académicos emprendedores"</td><td>Reglamento para EBT universitarias, incubación temprana</td></tr>
<tr><td>Falta de financiamiento para todas las etapas</td><td>Aceleradoras, VC, inversores ángeles, convocatorias públicas (Agencia I+D+i)</td></tr>
<tr><td>Regulaciones que dificultan</td><td><strong>Ley 27.506</strong> (Economía del Conocimiento), <strong>Ley 23.877</strong> (Promoción de la Innovación Tecnológica)</td></tr>
<tr><td>Falta de estímulo a la demanda</td><td>Oferta tecnológica</td></tr>
</table></div>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'economia',
    title: 'Introducción a la Economía',
    short: 'Intro a la Economía',
    icon: '🌎',
    color: '#34d399',
    tag: 'Clase 01 · Economía',
    tagline: 'Escasez, costo de oportunidad, PBI, circuito macroeconómico y balanza de pagos.',
    topics: [
      {
        title: 'Qué es la Economía',
        html: `
<p>La economía parte de un problema que no se puede resolver del todo: las necesidades humanas tienden a ser <strong>infinitas</strong> (siempre se vuelve a tener hambre, siempre aparece algo nuevo que se quiere), pero los recursos para satisfacerlas son <strong>limitados</strong>. La economía estudia cómo una sociedad decide qué producir, cómo producirlo y para quién, cuando no le alcanza para todo.</p>
<p>Por eso es una <strong>ciencia social</strong>: no estudia cosas sino decisiones de personas, empresas y gobiernos. Esas decisiones se dan en cuatro momentos: la <strong>producción</strong> de bienes y servicios, su <strong>distribución</strong>, su <strong>comercialización</strong> y su <strong>consumo</strong>.</p>
<p><strong>Economía:</strong> ciencia social que estudia cómo se administran <strong>recursos escasos</strong> para satisfacer <strong>necesidades ilimitadas</strong>, a través de la producción, distribución, comercialización y consumo de bienes y servicios. La palabra clave es <strong>escasez</strong>: sin escasez no habría problema económico.</p>
<div class="tablewrap"><table>
<tr><th>Escuela / autor</th><th>Época</th><th>Idea central</th></tr>
<tr><td>Mercantilismo</td><td>S. XV–XVII</td><td>La riqueza es el metal acumulado por el Estado: exportar más que importar</td></tr>
<tr><td>Fisiocracia</td><td>S. XVIII</td><td>Solo la tierra (la agricultura) crea valor</td></tr>
<tr><td>Adam Smith</td><td>1723–1790</td><td>División del trabajo y <strong>mano invisible</strong>: el interés propio coordina</td></tr>
<tr><td>David Ricardo</td><td>1772–1823</td><td><strong>Ventajas comparativas</strong>: conviene comerciar aunque el otro produzca todo mejor; teoría de la renta</td></tr>
<tr><td>Thomas Malthus</td><td>1766–1834</td><td>La población crece más rápido que los alimentos</td></tr>
<tr><td>Karl Marx</td><td>1818–1883</td><td>La ganancia sale del <strong>trabajo no pagado</strong>; el capitalismo genera sus propias crisis</td></tr>
<tr><td>J. M. Keynes</td><td>1883–1946</td><td>Estancamiento por <strong>falta de demanda agregada</strong>; el Estado puede sostenerla (post crisis de 1929)</td></tr>
<tr><td>Joseph Schumpeter</td><td>1883–1950</td><td>La <strong>innovación</strong> y la <strong>destrucción creativa</strong>; el empresario innovador es el motor</td></tr>
<tr><td>Robert Solow</td><td>1956 (Nobel 1987)</td><td>El crecimiento de largo plazo viene del <strong>progreso técnico</strong>, no de acumular capital</td></tr>
<tr><td>Paul Romer</td><td>1990 (Nobel 2018)</td><td>El progreso técnico sale de <strong>invertir en conocimiento</strong>, que no se gasta al usarse: <strong>crecimiento endógeno</strong></td></tr>
</table></div>
<span class="tip">Solow y Romer son "la razón por la que esta materia existe": el crecimiento viene del conocimiento, y una EBT es justamente una empresa que vive de él.</span>
<p>El pensamiento económico fue cambiando con los problemas de cada época. Los mercantilistas vivían en un mundo de imperios que acumulaban oro; Smith y Ricardo, en plena revolución industrial y comercial; Marx vio las condiciones de los obreros de esa industria; Keynes escribió después de la crisis de 1929, cuando el desempleo masivo parecía no tener salida. Los últimos de la tabla, Schumpeter, Solow y Romer, son los que explican el mundo de las EBT: el crecimiento sale de la innovación y del conocimiento.</p>`,
      },
      {
        title: 'Enfoques, sistemas, micro y macro',
        html: `
<p>Hay dos formas de mirar la economía. La <strong>positiva</strong> describe cómo funcionan las cosas sin opinar ("si sube el precio, baja la cantidad demandada"). La <strong>normativa</strong> dice qué habría que hacer ("el Estado debería subsidiar la energía"). La primera se puede verificar con datos; la segunda depende de valores y objetivos.</p>
<p>Los países también se diferencian por quién toma las decisiones económicas. En una economía <strong>de mercado</strong> deciden las personas y las empresas privadas; en una <strong>planificada</strong> (Cuba o Corea del Norte) decide el Estado. En la práctica casi todas son <strong>mixtas</strong>, con más o menos intervención estatal.</p>
<ul>
<li><strong>Economía positiva:</strong> describe <strong>lo que es</strong>. Incluye la teoría económica (micro y macro) y la economía descriptiva.</li>
<li><strong>Economía normativa:</strong> propone <strong>lo que debería ser</strong>. Es la política económica: fiscal, monetaria, exterior y de rentas.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Sistema económico</th><th>Quién decide qué se produce y cómo se reparte</th></tr>
<tr><td>De mercado</td><td>Individuos y empresas privadas</td></tr>
<tr><td>Planificada</td><td>El gobierno</td></tr>
<tr><td>Mixta</td><td>Ambos (casi todos los países)</td></tr>
</table></div>
<ul>
<li><strong>Microeconomía:</strong> comportamiento y decisiones de agentes <strong>individuales</strong> (personas, familias, organizaciones) y sus interacciones en los mercados.</li>
<li><strong>Macroeconomía:</strong> variables <strong>agregadas</strong>: PBI, inflación, crecimiento, empleo y desempleo, tasa de interés, deuda pública y privada.</li>
<li>El puente: el consumo de una familia es micro; la <strong>C</strong> del circuito macro es la suma de todas.</li>
</ul>
<p><strong>Factores de la producción y su remuneración:</strong></p>
<div class="tablewrap"><table>
<tr><th>Factor</th><th>Remuneración</th></tr>
<tr><td>Tierra</td><td>Renta</td></tr>
<tr><td>Trabajo</td><td>Salario</td></tr>
<tr><td>Capital</td><td>Interés</td></tr>
<tr><td>Empresario / Estado</td><td>Beneficio</td></tr>
<tr><td>Conocimiento y tecnología (el 5º factor, el que define a una EBT)</td><td><strong>Renta de innovación</strong></td></tr>
</table></div>
<p>La <strong>microeconomía</strong> mira de cerca: cómo decide una persona qué comprar, cuánto produce una empresa, a qué precio vende, cómo funciona un mercado específico. Sus temas son la oferta y la demanda, la elasticidad, los costos y las estructuras de mercado. La <strong>macroeconomía</strong> mira desde lejos: el país o el mundo como un todo, con el PBI, la inflación, el desempleo, la tasa de interés y el comercio internacional.</p>
<p>Los <strong>factores de la producción</strong> son los recursos con los que se produce, y cada uno tiene su remuneración: la tierra cobra una renta, el trabajo un salario, el capital un interés y el empresario (o el Estado) un beneficio por organizar todo y asumir el riesgo.</p>
<span class="warn">En los parciales: los factores son <strong>tierra, trabajo, capital y empresario/Estado</strong>. "Renta, salario, interés y beneficio" no son factores: son sus remuneraciones.</span>`,
      },
      {
        title: 'Escasez, costo de oportunidad y FPP',
        widget: 'fpp',
        html: `
<p>Si los recursos son escasos, toda elección implica renunciar a algo. Eso que se resigna es el <strong>costo de oportunidad</strong>: no lo que se paga, sino lo mejor que se deja de hacer. Si decidís estudiar full time, el costo de oportunidad es el sueldo que podrías estar cobrando. Si una EBT pone a sus dos mejores desarrolladores en un producto nuevo, el costo de oportunidad es lo que esos dos hubieran hecho en el producto que ya factura.</p>
<p>La <strong>Frontera de Posibilidades de Producción</strong> lleva esa idea a un gráfico. Con los recursos y la tecnología disponibles, una economía (o una empresa) puede producir distintas combinaciones de dos bienes. La curva marca el máximo posible: para producir más de uno, hay que producir menos del otro, porque todos los recursos ya están en uso.</p>
<ul>
<li><strong>Costo de oportunidad:</strong> la cantidad de otros bienes a la que hay que renunciar para obtener uno. Presupone <strong>pleno empleo de recursos</strong>: si hay capacidad ociosa, no hace falta resignar nada.</li>
<li><strong>Frontera de Posibilidades de Producción (FPP):</strong> el máximo que se puede producir de dos bienes con todos los factores a máxima capacidad. <strong>Su pendiente (negativa) es el costo de oportunidad.</strong></li>
</ul>
<div class="tablewrap"><table class="num">
<tr><th>Combinación</th><th>Peces (kg)</th><th>Vegetales (kg)</th></tr>
<tr><td>A</td><td>0</td><td>60</td></tr>
<tr><td>B</td><td>10</td><td>55</td></tr>
<tr><td>C</td><td>20</td><td>45</td></tr>
<tr><td>D</td><td>30</td><td>30</td></tr>
<tr><td>E</td><td>40</td><td>0</td></tr>
</table></div>
<ul>
<li>De A a C: 20 peces cuestan 15 vegetales. De E a D: 30 vegetales cuestan 10 peces.</li>
<li><strong>El costo de oportunidad es creciente:</strong> cada kilo extra cuesta más que el anterior. Por eso la curva es cóncava.</li>
<li><strong>Sobre la curva:</strong> puntos eficientes (todos los factores en uso). Todos son igualmente eficientes.</li>
<li><strong>Debajo:</strong> ineficientes (hay recursos ociosos). <strong>Por encima:</strong> inalcanzables (no alcanzan los factores).</li>
<li>La FPP <strong>se desplaza hacia afuera</strong> con más capital, más fuerza laboral, mejoras tecnológicas o nuevos recursos; <strong>hacia adentro</strong> cuando se pierden recursos.</li>
</ul>
<span class="tip">Cuatro conclusiones de la FPP: muestra la escasez (sin escasez no hay frontera), todos los puntos de la curva son eficientes, no es estática y su pendiente es el costo de oportunidad.</span>
<p>La curva es <strong>cóncava</strong> (abombada hacia afuera) porque los recursos no son igual de buenos para todo. Al principio, para producir más peces se pasa a pescar a los trabajadores que mejor pescan; cuando se quiere seguir, hay que usar a los que eran muy buenos cultivando, y cada kilo de pescado cuesta cada vez más vegetales. Por eso el costo de oportunidad es <strong>creciente</strong>.</p>
<span class="tip">En los parciales, "la FPP…" → <strong>todas las anteriores</strong>: muestra todos los puntos eficientes de producción, el óptimo posible entre dos bienes y el concepto de escasez. Y si no hubiera escasez, no habría frontera.</span>`,
      },
      {
        title: 'Medir la economía: PBI y deflactor',
        html: `
<p>Para saber si una economía crece o se achica hace falta medirla, y la medida principal es el <strong>Producto Bruto Interno</strong>: el valor de todos los bienes y servicios <strong>finales</strong> producidos dentro de un país en un período, generalmente un año o un trimestre.</p>
<p>Tres detalles de la definición importan. Solo se cuentan los bienes <strong>finales</strong> (el pan, no la harina con la que se hizo), para no contar dos veces lo mismo. Solo cuenta lo producido <strong>dentro del territorio</strong>, sea la empresa nacional o extranjera. Y se mide a <strong>precios de mercado</strong>, con la fórmula del gasto: <span class="formula">PBI = C + I + G + (X − M)</span>. Las importaciones se restan porque no son producción interna.</p>
<p><strong>PBI:</strong> suma de todos los bienes y servicios producidos en una economía en un período (normalmente un año).</p>
<ul>
<li><strong>A precios corrientes:</strong> <span class="formula">Σ p<sub>t</sub> · q<sub>t</sub></span> (precios del período × cantidades del período).</li>
<li><strong>A precios constantes:</strong> <span class="formula">Σ p<sub>0</sub> · q<sub>t</sub></span> (precios del año base × cantidades del período).</li>
<li>Lo único que cambia es el precio con el que se valúa, así que <strong>la diferencia entre las dos series es la inflación</strong>.</li>
<li><strong>Deflactor del PBI</strong> = <span class="formula">PBI corriente / PBI constante × 100</span>.</li>
</ul>
<p><strong>Argentina 2008 → 2017:</strong> el PBI nominal creció <strong>+818%</strong> (×9,2) y el real (constantes de 2004) apenas <strong>+12,7%</strong> (×1,13). Los precios se multiplicaron por <strong>8,1</strong>. Con base 2004 = 100, la serie corriente llega a 3.062 y la constante a 143. Entre 2004 y 2018 los precios se multiplicaron por ~21.</p>
<span class="warn">Nominal y real se relacionan <strong>multiplicando</strong>: <span class="formula">(1 + g nominal) = (1 + g real) × (1 + inflación)</span>. Si el PBI nominal crece 100% y el real 5%, los precios subieron 2 / 1,05 − 1 ≈ <strong>90,5%</strong>, no 95%.</span>
<p><strong>Ciclo económico:</strong> oscilaciones del PBI real alrededor de la <strong>tendencia de largo plazo</strong> (que explica el progreso técnico, Solow).</p>
<div class="tablewrap"><table>
<tr><th>Fase</th><th>Qué pasa</th><th>Decisión empresarial</th></tr>
<tr><td>Expansión</td><td>Suben producción y empleo</td><td>Contratar, invertir, tomar deuda barata</td></tr>
<tr><td>Pico</td><td>La economía toca su techo</td><td>Cuidar el margen: los costos ya subieron</td></tr>
<tr><td>Recesión</td><td>Cae la actividad <strong>2 trimestres o más</strong></td><td>Cuidar la caja y el financiamiento</td></tr>
<tr><td>Valle</td><td>El piso, antes de la recuperación</td><td>Comprar barato, preparar lo que viene</td></tr>
</table></div>
<p>En Argentina hubo <strong>5 años de caída en 14</strong>: 2009 (−5,9%), 2012 (−1,0%), 2014 (−2,5%), 2016 (−3,5%) y 2018 (−4,6%). "El ciclo no es la excepción, es el clima".</p>
<p>El problema de medir en pesos es que los precios cambian. Si el PBI en pesos sube 50% pero los precios subieron 45%, la economía casi no creció: solo se encareció. Por eso se separa el PBI <strong>nominal</strong> (a precios corrientes) del <strong>real</strong> (a precios de un año base). Lo que crece el PBI real es lo que de verdad aumentó la producción.</p>`,
      },
      {
        title: 'PBI, PBN, PNI y PNN',
        html: `
<p>El PBI tiene "parientes" que corrigen alguna de sus limitaciones. La pregunta que responde cada uno es distinta: el PBI mide lo que se produce <strong>dentro</strong> del país; el producto <strong>nacional</strong> mide lo que producen los factores <strong>de</strong> ese país, estén donde estén; y el producto <strong>neto</strong> descuenta el desgaste de las máquinas y edificios que se usaron para producir.</p>
<p>La diferencia entre interno y nacional es importante en países como Argentina, donde muchas empresas son extranjeras y giran ganancias afuera, y donde se pagan intereses de deuda externa. Esos pagos se producen acá pero no quedan acá: el producto nacional es menor que el interno.</p>
<div class="tablewrap"><table>
<tr><th>Agregado</th><th>Fórmula</th></tr>
<tr><td>PBI a precios de mercado</td><td><span class="formula">PBIpm = PBIcf + Ti − Ts</span> (Ti = impuestos indirectos, Ts = subsidios)</td></tr>
<tr><td>PBN (Nacional)</td><td><span class="formula">PBN = PBI + RF</span> (RF = remuneración neta de factores del exterior)</td></tr>
<tr><td>PNI (Neto Interno)</td><td><span class="formula">PNI = PBI − D</span> (D = amortizaciones o depreciaciones)</td></tr>
<tr><td>PNN (Neto Nacional)</td><td><span class="formula">PNN = PBI + RF − D</span></td></tr>
</table></div>
<ul>
<li><strong>pm</strong> = a precios de mercado; <strong>cf</strong> = a costo de factores.</li>
<li><strong>Interno</strong> = producido dentro del país. <strong>Nacional</strong> = producido por factores nacionales (suma RF).</li>
<li><strong>Bruto</strong> = sin restar la depreciación. <strong>Neto</strong> = restándola.</li>
</ul>
<span class="tip">Cada letra cambia una sola cosa: I → N suma RF; B → N resta D; cf → pm suma impuestos indirectos y resta subsidios.</span>`,
      },
      {
        title: 'Circuito macroeconómico y balanza de pagos',
        html: `
<p>El circuito macroeconómico es un mapa de cómo circula el dinero en una economía. Las familias trabajan para las empresas y cobran salarios; con esos salarios compran lo que producen las empresas; pagan impuestos al Estado, que los gasta; ahorran en el sistema financiero, que presta a las empresas para que inviertan; y las empresas le compran y le venden al resto del mundo. Todo gasto de un sector es el ingreso de otro.</p>
<p>Los sectores son Familias, Empresas, Gobierno, Financiero y Externo. La regla que ordena todo: <strong>lo que un sector gasta es ingreso de otro</strong>.</p>
<div class="tablewrap"><table>
<tr><th>De</th><th>Hacia</th><th>Flujo</th></tr>
<tr><td>Familias</td><td>Empresas</td><td>Consumo (C)</td></tr>
<tr><td>Empresas</td><td>Familias</td><td>Salarios y dividendos</td></tr>
<tr><td>Empresas y familias</td><td>Estado</td><td>Impuestos (T)</td></tr>
<tr><td>Estado</td><td>Familias y empresas</td><td>Gasto (G), transferencias y compras públicas</td></tr>
<tr><td>Familias</td><td>Sistema financiero</td><td>Ahorro</td></tr>
<tr><td>Sistema financiero</td><td>Empresas</td><td>Crédito e inversión (I)</td></tr>
<tr><td>Empresas</td><td>Sector externo</td><td>Exportaciones (X) e importaciones (M)</td></tr>
</table></div>
<div class="tablewrap"><table>
<tr><th>Identidad</th><th>Fórmula</th></tr>
<tr><td>Demanda agregada</td><td><span class="formula">DA = C + G + I + (X − M) = Q = Y</span></td></tr>
<tr><td>Familias</td><td><span class="formula">YNd = YN − T = SNP + C</span></td></tr>
<tr><td>Gobierno</td><td><span class="formula">T = Tt − Tr = SG + G</span></td></tr>
<tr><td>Sector financiero</td><td><span class="formula">I + ΔR = SNP + CKF + SG</span></td></tr>
<tr><td>Sector externo</td><td><span class="formula">ΔR = CKF + (X − M) + RF</span></td></tr>
<tr><td>Cuenta corriente</td><td><span class="formula">CC = RF + X − M</span></td></tr>
</table></div>
<p><em>Referencias: C consumo · G gasto público · I inversión · X/M exportaciones/importaciones · T impuestos · Tr transferencias · SG ahorro del gobierno · SNP ahorro nacional privado · YN ingreso nacional · RF remuneración de factores · CKF cuenta capital y financiera · ΔR variación de reservas.</em></p>
<p><strong>Balanza de pagos:</strong></p>
<ul>
<li><span class="formula">CC = RF + X − M</span> · <span class="formula">CKF + CC = ΔR</span> · <span class="formula">SE = CKF − ΔR = −CC</span></li>
<li><strong>Entran divisas (+)</strong> con exportaciones, deuda nueva e inversión que entra. <strong>Salen (−)</strong> con importaciones, pago de deuda y giro de dividendos.</li>
<li><span class="formula">YN = Y + RF</span>: el ingreso nacional puede ser bastante menor que Y si hay grandes pagos de dividendos o intereses al exterior.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Cuenta corriente</th><th>Significado</th><th>Cómo se compensa</th></tr>
<tr><td>CC &lt; 0</td><td>Insostenible a largo plazo</td><td>Tomar deuda (CKF &gt; 0) o bajar reservas (ΔR &lt; 0)</td></tr>
<tr><td>CC &gt; 0</td><td>Se acumula poder de compra externo</td><td>Acumular reservas (ΔR &gt; 0) o reducir deuda (CKF &lt; 0)</td></tr>
</table></div>
<p>La <strong>cuenta corriente</strong> muestra cuántos dólares genera un país con su actividad: las exportaciones menos las importaciones, más lo que cobra o paga al exterior por intereses, dividendos y utilidades. Si da negativa, el país gasta más divisas de las que genera, y la diferencia tiene que cubrirse con deuda, con inversión que entra o perdiendo reservas.</p>
<p>Si un gobierno enfrenta una cuenta corriente negativa, en el <strong>corto plazo</strong> puede endeudarse, atraer inversiones o usar reservas, y también frenar importaciones o incentivar exportaciones (con el tipo de cambio, retenciones o aranceles). Ninguna medida de corto plazo es sostenible si el déficit se repite año tras año.</p>`,
      },
      {
        title: 'De la Economía a las Finanzas',
        html: `
<p>Las finanzas son la parte de la economía que se ocupa del <strong>dinero</strong>: cómo se consigue, cómo se invierte, cuánto cuesta y cómo cambia su valor con el tiempo. La economía puede hablar de bienes y servicios sin mencionar plata; las finanzas hablan exclusivamente de flujos de dinero.</p>
<p><strong>Finanzas:</strong> área de la Economía que estudia <strong>cómo se obtiene y se administra el dinero</strong> (financiación, inversión, ahorro, tasas de interés, valor tiempo del dinero). Pueden ser personales, privadas (empresa), públicas (Estado) o internacionales.</p>
<div class="tablewrap"><table>
<tr><th>Económico</th><th>Financiero</th></tr>
<tr><td>Mira la <strong>creación de valor</strong> (perspectiva general)</td><td>Mira el <strong>dinero y su momento</strong> (perspectiva concreta)</td></tr>
<tr><td>Producción, consumo, oferta y demanda, inflación</td><td>Optimización de recursos, flujos de dinero, inversiones</td></tr>
<tr><td>¿La actividad genera utilidad o pérdida?</td><td>¿Hay dinero disponible para pagar?</td></tr>
<tr><td><strong>Devengado:</strong> cuando el hecho ocurre</td><td><strong>Percibido:</strong> cuando el dinero se mueve (principio de caja)</td></tr>
</table></div>
<span class="tip">Una venta a 90 días es económica hoy y financiera recién dentro de 90 días.</span>
<p>Ejemplo: una persona recién contratada puede estar económicamente bien por su ingreso futuro, pero financieramente ajustada hasta cobrar. Quien recibe una indemnización puede estar financieramente bien hoy aunque su situación económica futura sea mala.</p>
<span class="ebt">Costo de oportunidad: dos devs en el producto nuevo no están en el que factura. PBI y ciclo: cuándo vender y cuándo cuidar la caja. Balanza de pagos: si facturás en USD y pagás sueldos en pesos, el tipo de cambio es parte del margen. Conocimiento como factor: de Romer a la Ley de Economía del Conocimiento.</span>
<p>Esta diferencia entre lo económico y lo financiero aparece en toda la materia y es pregunta fija de parcial. La respuesta que se toma: <strong>lo económico tiene que ver con lo patrimonial</strong> (si la empresa gana o pierde, si su patrimonio crece) y <strong>lo financiero con la liquidez</strong> (si tiene plata para pagar hoy). Una empresa puede estar económicamente bien y financieramente mal, y al revés.</p>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'mercado',
    title: 'Demanda, oferta y equilibrio',
    short: 'Oferta y demanda',
    icon: '⚖️',
    color: '#f0883e',
    tag: 'Clase 02 · Economía',
    tagline: 'Cómo se forma un precio, qué mueve cada curva y qué pasa cuando el Estado lo fija.',
    topics: [
      {
        title: 'El mercado',
        html: `
<p>Un mercado es cualquier ámbito donde se encuentran quienes quieren comprar algo y quienes quieren venderlo. Puede ser una feria, una bolsa de comercio o una app; lo que importa es que ahí se forma un <strong>precio</strong> y se intercambia una <strong>cantidad</strong>.</p>
<p><strong>Mercado:</strong> ámbito donde <strong>compradores (demandantes)</strong> y <strong>vendedores (oferentes)</strong> intercambian bienes y servicios. No hace falta que sea un lugar físico: puede ser una app. Las dos variables que mandan son <strong>precio y cantidad</strong>.</p>
<p>Cuatro cosas definen un mercado:</p>
<ol>
<li>Cuántos venden (cantidad de empresas).</li>
<li>Qué tan parecidos son los productos (diferenciación y sustitución).</li>
<li>Quién fija el precio (poder de mercado).</li>
<li>Qué tan fácil se entra (barreras de entrada y salida).</li>
</ol>
<span class="tip"><strong>Ceteris paribus</strong> = "todo lo demás constante". Se mueve una variable por vez; en matemática es una <strong>derivada parcial</strong>.</span>
<p>Las cuatro características que definen un mercado sirven para entender cuánto poder tiene cada empresa. Si hay una sola, fija el precio que quiere (monopolio). Si los productos son muy parecidos, el cliente se va con el más barato; si se diferencian, la empresa puede cobrar más. Las <strong>barreras de entrada</strong> dicen qué tan difícil es entrar (por ejemplo, la enorme inversión que necesita una petrolera) y las <strong>de salida</strong>, qué tan difícil es irse (una planta automotriz solo se la podés vender a otra automotriz).</p>
<p>La <strong>sustitución</strong> también importa: si sube mucho el precio de la carne, la gente compra pollo o pescado. Cuantos más sustitutos tenga un producto, menos poder tiene quien lo vende.</p>`,
      },
      {
        title: 'La demanda',
        html: `
<p>La demanda resume cuánto de un bien están dispuestos a comprar los consumidores según su precio. Lo intuitivo es que, cuanto más caro, menos se compra: es la <strong>ley de la demanda</strong>. Cuando sube el precio de los helados, algunos compran menos, otros compran otra cosa y otros dejan de comprar.</p>
<p><strong>Demanda:</strong> cantidad que los compradores están dispuestos a adquirir a distintos precios en un período. <strong>Ley de la demanda:</strong> relación <strong>inversa</strong> entre precio y cantidad demandada (pendiente negativa).</p>
<div class="tablewrap"><table class="num">
<tr><th>Precio ($)</th><th>0</th><th>0,50</th><th>1</th><th>1,50</th><th>2</th><th>2,50</th><th>3</th></tr>
<tr><td>Cantidad demandada (helados)</td><td>12</td><td>10</td><td>8</td><td>6</td><td>4</td><td>2</td><td>0</td></tr>
</table></div>
<p><strong>Función de demanda:</strong> <span class="formula">QD = f(PBS, Y, PS, PC, X)</span></p>
<ul>
<li><strong>PBS</strong> precio del bien · <strong>Y</strong> ingreso disponible · <strong>PS</strong> precio del sustituto · <strong>PC</strong> precio del complementario · <strong>X</strong> gustos, tamaño del mercado, expectativas.</li>
<li>La demanda <strong>se desplaza a la derecha</strong> (aumenta) si sube el ingreso, sube el precio de un sustituto, baja el precio de un complementario, cambian gustos o expectativas a favor, o crece el mercado.</li>
</ul>
<span class="warn"><strong>Demanda ≠ cantidad demandada.</strong> La demanda es toda la curva: si cambia, la curva se <strong>desplaza</strong>. La cantidad demandada es un punto: si cambia por el precio, hay un <strong>movimiento sobre la curva</strong>. El precio mueve sobre la curva; todo lo demás la desplaza.</span>
<p>Pero el precio no es lo único que importa. Si a la gente le aumenta el sueldo, compra más de casi todo aunque los precios no cambien. Si sube el precio de un sustituto (otra marca), conviene comprar la nuestra. Si baja el precio de un complemento (la impresora), se venden más cartuchos. Todo eso <strong>desplaza</strong> la curva de demanda completa. Distinguir entre moverse sobre la curva y desplazarla es la clave de todos los ejercicios de esta clase.</p>`,
      },
      {
        title: 'La oferta',
        html: `
<p>La oferta es el lado de los vendedores: cuánto están dispuestos a producir y vender a cada precio. La <strong>ley de la oferta</strong> dice que, cuanto más alto el precio, más quieren vender, porque producir se vuelve más rentable y más empresas se animan a entrar.</p>
<p><strong>Oferta:</strong> cantidad que los vendedores están dispuestos a vender a distintos precios en un período. <strong>Ley de la oferta:</strong> relación <strong>directa</strong> entre precio y cantidad ofrecida (pendiente positiva).</p>
<div class="tablewrap"><table class="num">
<tr><th>Precio ($)</th><th>0</th><th>0,50</th><th>1</th><th>1,50</th><th>2</th><th>2,50</th><th>3</th></tr>
<tr><td>Cantidad ofertada</td><td>0</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
</table></div>
<p>Por debajo de $1 no conviene producir.</p>
<p><strong>Función de oferta:</strong> <span class="formula">QO = f(PBS, PF, Z, X)</span></p>
<ul>
<li><strong>PBS</strong> precio del bien · <strong>PF</strong> precio de los factores · <strong>Z</strong> tecnología (el 5º factor) · <strong>X</strong> cantidad de oferentes, expectativas.</li>
<li>La oferta <strong>se desplaza a la derecha</strong> si baja el precio de los factores, mejora la tecnología, entran más empresas o cambian las expectativas.</li>
<li>Igual que en la demanda: <strong>oferta ≠ cantidad ofertada</strong>.</li>
</ul>
<p>Igual que en la demanda, hay variables que desplazan toda la curva. Si suben los sueldos de los programadores (el precio de un factor), producir software cuesta más y la oferta se corre a la izquierda. Si aparece una herramienta que automatiza parte del trabajo (tecnología), se puede producir más con lo mismo y la oferta se corre a la derecha.</p>
<span class="warn">Ingresos, precio de los sustitutos y de los complementarios son variables de la <strong>demanda</strong>, no de la oferta. La oferta depende del precio del bien, del precio de los factores, de la tecnología y de cuántas empresas producen.</span>`,
      },
      {
        title: 'El equilibrio y los cuatro movimientos',
        widget: 'market',
        html: `
<p>Oferta y demanda se encuentran en un único punto: el <strong>equilibrio</strong>. A ese precio, lo que los compradores quieren comprar es exactamente lo que los vendedores quieren vender. No lo fija nadie: es el resultado de que, si sobra producto, los vendedores bajan precios para colocarlo, y si falta, los compradores pagan más para conseguirlo.</p>
<p><strong>Equilibrio:</strong> el punto donde la cantidad demandada es igual a la ofrecida. Ahí se cruzan las curvas y salen el <strong>precio y la cantidad de equilibrio</strong>. Nadie lo decide.</p>
<p>Ejemplo: <span class="formula">QD = 19 − 6P</span> y <span class="formula">QO = 6P − 5</span> dan <strong>P = $2 y Q = 7 helados</strong>.</p>
<ul>
<li><strong>Precio por encima del equilibrio → excedente:</strong> sobra producto y el precio baja.</li>
<li><strong>Precio por debajo → escasez:</strong> falta producto y el precio sube.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Cambio</th><th>Precio de equilibrio</th><th>Cantidad de equilibrio</th></tr>
<tr><td>Aumenta la demanda (D → derecha)</td><td class="ok-c">▲ sube</td><td class="ok-c">▲ sube</td></tr>
<tr><td>Cae la demanda (D → izquierda)</td><td class="no-c">▼ baja</td><td class="no-c">▼ baja</td></tr>
<tr><td>Aumenta la oferta (O → derecha)</td><td class="no-c">▼ baja</td><td class="ok-c">▲ sube</td></tr>
<tr><td>Cae la oferta (O → izquierda)</td><td class="ok-c">▲ sube</td><td class="no-c">▼ baja</td></tr>
</table></div>
<span class="warn">Si se mueven <strong>las dos curvas a la vez</strong>, una de las dos variables queda <strong>indeterminada</strong>: depende de cuál se movió más.</span>
<p>Ejemplo: un verano caluroso desplaza la demanda a la derecha. El precio pasa de $2 a $2,50 y la cantidad de 7 a 10.</p>
<p>Los "cuatro movimientos" son el ejercicio típico de parcial: se cuenta qué pasó (subió el sueldo de los programadores, se puso de moda un producto, bajó el precio de un sustituto), y hay que decir qué curva se mueve, hacia dónde, y qué pasa con el precio y la cantidad de equilibrio. El método es siempre el mismo: identificar si el cambio afecta a compradores (demanda) o a vendedores (oferta), y después mirar la tabla.</p>`,
      },
      {
        title: 'Excedentes y precios máximos y mínimos',
        html: `
<p>El equilibrio no solo fija un precio: también reparte un beneficio entre compradores y vendedores. Muchos compradores habrían pagado más que el precio de mercado, y esa diferencia es su ganancia. Muchos vendedores habrían aceptado menos, y esa diferencia es la de ellos. Esas dos áreas son los <strong>excedentes</strong>.</p>
<ul>
<li><strong>Excedente del consumidor (EC):</strong> lo que el comprador estaba dispuesto a pagar menos lo que pagó. Es el triángulo entre la demanda y el precio.</li>
<li><strong>Excedente del productor (EP):</strong> lo que cobró menos el mínimo por el que hubiera vendido. Es el triángulo entre el precio y la oferta.</li>
<li>En el equilibrio competitivo, <strong>EC + EP es máximo</strong>.</li>
</ul>
<span class="warn">Acá "excedente" es bienestar, <strong>no</strong> sobrante de mercadería. Son dos usos distintos de la misma palabra.</span>
<div class="tablewrap"><table>
<tr><th></th><th>Dónde se fija</th><th>Efecto</th><th>Ejemplos</th></tr>
<tr><td>Precio máximo</td><td><strong>Por debajo</strong> del equilibrio</td><td><strong>Escasez</strong> permanente</td><td>Alquileres regulados, tarifas congeladas</td></tr>
<tr><td>Precio mínimo</td><td><strong>Por encima</strong> del equilibrio</td><td><strong>Excedente</strong></td><td>Salario mínimo, precios sostén de cultivos</td></tr>
</table></div>
<ul>
<li>En los dos casos se comercia <strong>la menor de las dos cantidades</strong> y se pierde parte del excedente total.</li>
<li>Un precio máximo <strong>por encima</strong> del equilibrio (o un mínimo por debajo) <strong>no tiene efecto</strong>: no es "operativo".</li>
</ul>
<p>Cuando el Estado fija un precio distinto del de equilibrio, rompe ese reparto. Un <strong>precio máximo</strong> busca proteger a los compradores, pero si queda por debajo del equilibrio, a ese precio se quiere comprar más de lo que se ofrece: aparece la escasez, las colas o el mercado negro. Un <strong>precio mínimo</strong> busca proteger a los vendedores, pero si queda por encima, sobra producto sin vender. En los dos casos se comercia menos que en el equilibrio.</p>`,
      },
      {
        title: 'Supuestos del modelo y el caso del software',
        html: `
<p>El modelo de oferta y demanda es una simplificación muy útil, pero funciona mejor en mercados con muchos vendedores de productos parecidos (trigo, soja, yerba). En el mundo real casi siempre falla algún supuesto, y en el software fallan varios a la vez.</p>
<p>El modelo supone muchos compradores y vendedores, producto homogéneo, información perfecta, libre entrada y salida, y que nadie fija el precio. <strong>Casi nunca se cumplen todos.</strong></p>
<span class="ebt">Con <strong>costo marginal cero</strong>, el precio no sale del costo sino de lo que el cliente valora. El <strong>freemium</strong> desplaza la demanda a la derecha. Si baja el precio de la nube (un complemento), sube tu demanda. Automatizar (tecnología Z) corre la oferta a la derecha. Con efectos de red y lock-in, "el software nace imperfecto".</span>
<p>Producir una copia más de un software no cuesta casi nada, así que el precio no puede salir del costo: sale de lo que el cliente valora y de lo que cobran las alternativas. Además, muchos productos digitales valen más cuantos más usuarios tienen (efectos de red), y cambiarse de proveedor cuesta (lock-in). Por eso estos mercados tienden a concentrarse en pocas empresas grandes, y por eso entender el modelo "ideal" sirve para ver dónde y por qué se rompe.</p>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'elasticidad',
    title: 'Elasticidad y mercados imperfectos',
    short: 'Elasticidad y mercados',
    icon: '📐',
    color: '#ffd54f',
    tag: 'Clase 03 · Economía',
    tagline: 'Cuánto reacciona la cantidad al precio, qué le pasa a la facturación y quién tiene poder de mercado.',
    topics: [
      {
        title: 'Elasticidad-precio y la fórmula del punto medio',
        html: `
<p>Saber que "si sube el precio, se vende menos" no alcanza para decidir. Lo que una empresa necesita saber es <strong>cuánto menos</strong>. La elasticidad mide esa sensibilidad: si el precio sube 1%, ¿la cantidad cae 0,2% o cae 3%? Con esa respuesta se puede anticipar si conviene subir o bajar el precio.</p>
<p>Se mide en porcentajes (y no en unidades) para poder comparar cualquier cosa: no importa si se venden helados o licencias de software, ni si el precio está en pesos o en dólares.</p>
<p><strong>Elasticidad:</strong> sensibilidad de una variable respecto de otra: la variación porcentual de una cuando la otra varía 1%. Es un <strong>número sin unidades</strong>, y por eso permite comparar cualquier cosa.</p>
<span class="formula big">Ep = %ΔQ / %ΔP = (ΔQ/Q) / (ΔP/P) = (P/Q) · (ΔQ/ΔP)</span>
<p>Casi siempre es <strong>negativa</strong>; por convención se usa el <strong>valor absoluto</strong> (Ep = −2 se dice "elasticidad 2").</p>
<p><strong>El problema del punto de partida.</strong> A $2 se venden 7; a $2,50 se venden 4:</p>
<ul>
<li>De $2 a $2,50: %ΔP = +25%, %ΔQ = −42,9% → Ep = 1,71.</li>
<li>De $2,50 a $2: %ΔP = −20%, %ΔQ = +75% → Ep = 3,75.</li>
</ul>
<p>La <strong>fórmula del punto medio</strong> (elasticidad arco) usa los promedios y da lo mismo en las dos direcciones:</p>
<span class="formula big">Ep = [ΔQ / promedio(Q)] / [ΔP / promedio(P)] = (3 / 5,5) / (0,5 / 2,25) = 2,45</span>
<span class="tip">En un ejercicio de parcial, usá siempre el punto medio y trabajá en valor absoluto.</span>`,
      },
      {
        title: 'Los cinco tipos y la facturación',
        widget: 'elasticity',
        html: `
<p>Según cuánto reacciona la cantidad, la demanda de un bien se clasifica en cinco tipos. En un extremo, la demanda <strong>perfectamente inelástica</strong>: se compra lo mismo cueste lo que cueste (medicamentos esenciales). En el otro, la <strong>perfectamente elástica</strong>: a un precio se vende todo y a uno apenas mayor no se vende nada (un caso teórico, cercano a frutas y verduras en un mercado muy competitivo).</p>
<p>Entre los dos están los casos reales: <strong>inelástica</strong> si la cantidad cambia poco (combustible, electricidad: se necesitan igual), <strong>elástica</strong> si cambia mucho (pasajes de avión, ropa de moda, marcas de cereales: hay alternativas) y <strong>unitaria</strong> si cambia en la misma proporción que el precio.</p>
<div class="tablewrap"><table>
<tr><th>Tipo</th><th>Variaciones</th><th>Ep</th><th>Ejemplo</th></tr>
<tr><td>Perfectamente inelástica</td><td>%ΔQ = 0</td><td>0</td><td>Medicamentos, pan (curva vertical)</td></tr>
<tr><td>Inelástica</td><td>%ΔQ &lt; %ΔP</td><td>entre 0 y 1</td><td>Electricidad</td></tr>
<tr><td>Unitaria</td><td>%ΔQ = %ΔP</td><td>1</td><td>Casos particulares (el gasto total no cambia)</td></tr>
<tr><td>Elástica</td><td>%ΔQ &gt; %ΔP</td><td>&gt; 1</td><td>Pasajes de avión, golosinas</td></tr>
<tr><td>Perfectamente elástica</td><td>%ΔP = 0</td><td>∞</td><td>La soja de un productor individual (curva horizontal)</td></tr>
</table></div>
<p>Cuanto más <strong>acostada</strong> la curva, <strong>más elástica</strong>.</p>
<p><strong>Elasticidad e ingreso total.</strong> Si subo el precio 10%:</p>
<div class="tablewrap"><table>
<tr><th>Demanda</th><th>Ep</th><th>Cantidad</th><th>Facturación</th></tr>
<tr><td>Inelástica</td><td>0,5</td><td>−5%</td><td class="ok-c"><strong>sube</strong> 4,5% (1,10 × 0,95)</td></tr>
<tr><td>Unitaria</td><td>1</td><td>−10%</td><td><strong>no cambia</strong> (aprox.)</td></tr>
<tr><td>Elástica</td><td>2</td><td>−20%</td><td class="no-c"><strong>cae</strong> 12% (1,10 × 0,80)</td></tr>
</table></div>
<span class="tip">Con demanda <strong>elástica</strong>, subir el precio <strong>baja</strong> la facturación. Con demanda <strong>inelástica</strong>, subirlo la <strong>sube</strong>. La variación del ingreso total es <span class="formula">(1 + %ΔP)(1 + %ΔQ) − 1</span>.</span>
<p>La consecuencia práctica más importante es sobre la <strong>facturación</strong>. Con demanda inelástica, subir el precio aumenta lo que se factura, porque la cantidad cae proporcionalmente menos. Con demanda elástica pasa lo contrario: conviene bajar el precio, porque lo que se pierde por unidad se recupera con creces en cantidad. Por eso a una empresa le conviene vender bienes con demanda inelástica: tiene más margen para fijar precios.</p>`,
      },
      {
        title: 'Elasticidad-ingreso, cruzada y de la oferta',
        html: `
<p>La misma idea de sensibilidad se aplica a otras variables. La <strong>elasticidad-ingreso</strong> dice qué pasa con la demanda cuando la gente gana más: la de los bienes de lujo sube más que el ingreso, la de los normales sube menos y la de los inferiores cae (cuando se puede, se cambia el colectivo por el auto). La <strong>elasticidad cruzada</strong> dice si dos bienes compiten (sustitutos) o se usan juntos (complementarios).</p>
<div class="tablewrap"><table>
<tr><th>Elasticidad-ingreso <span class="formula">Ey = %ΔQ / %ΔY</span></th><th>Tipo de bien</th></tr>
<tr><td>Ey &gt; 1</td><td><strong>Bien de lujo</strong></td></tr>
<tr><td>0 &lt; Ey &lt; 1</td><td><strong>Bien normal</strong></td></tr>
<tr><td>Ey &lt; 0</td><td><strong>Bien inferior</strong></td></tr>
</table></div>
<div class="tablewrap"><table>
<tr><th>Elasticidad cruzada <span class="formula">Exy = %ΔQx / %ΔPy</span></th><th>Relación</th></tr>
<tr><td>Exy &gt; 0</td><td><strong>Sustitutos</strong> (Pepsi y Coca-Cola)</td></tr>
<tr><td>Exy &lt; 0</td><td><strong>Complementarios</strong> (impresora y cartucho)</td></tr>
<tr><td>Exy ≈ 0</td><td><strong>Independientes</strong> (pan y bicicletas)</td></tr>
</table></div>
<p><strong>Elasticidad de la oferta:</strong> <span class="formula">Eo = %ΔQo / %ΔP</span>, normalmente <strong>positiva</strong>. Tiene los mismos cinco tipos que la demanda, con la pendiente al revés. La variable que más manda es <strong>el tiempo</strong>: en el corto plazo casi toda oferta es inelástica.</p>
<div class="tablewrap"><table>
<tr><th>La demanda es más elástica si…</th><th>La oferta es más elástica si…</th></tr>
<tr><td>Hay sustitutos cercanos</td><td>Hay capacidad ociosa</td></tr>
<tr><td>No es de primera necesidad</td><td>Los insumos se consiguen fácil</td></tr>
<tr><td>Pesa mucho en el presupuesto</td><td>El producto se puede almacenar</td></tr>
<tr><td>El comprador tiene tiempo para reaccionar</td><td>El vendedor tiene tiempo para reaccionar</td></tr>
<tr><td>El mercado se define de forma estrecha</td><td></td></tr>
</table></div>
<span class="tip">Casi todo es más elástico en el largo plazo.</span>
<p>La <strong>elasticidad de la oferta</strong> mide cuánto pueden reaccionar los productores ante un cambio de precio. Depende sobre todo del tiempo: si mañana sube el precio del trigo, nadie puede cosechar más hasta la próxima campaña; en un año, sí. Las empresas de software suelen tener una oferta muy elástica, porque producir una copia más es inmediato.</p>`,
      },
      {
        title: 'Competencia perfecta y mercados imperfectos',
        html: `
<p>Los mercados se ordenan según cuánto poder tiene cada empresa para fijar el precio. En un extremo está la <strong>competencia perfecta</strong>: muchísimas empresas venden lo mismo, todos tienen toda la información, cualquiera puede entrar o salir y nadie puede influir en el precio. Es casi un ideal: se acerca a algunos mercados agrícolas, como el del trigo o la soja.</p>
<p>En el mundo real casi todos los mercados son <strong>imperfectos</strong>: hay pocas empresas, los productos se diferencian, hay barreras para entrar o falta información. Ahí las empresas tienen algún poder sobre el precio, y cuánto depende del tipo de mercado.</p>
<p>La <strong>competencia perfecta</strong> exige cinco condiciones: muchos oferentes, información perfecta, bien homogéneo, sin barreras de entrada ni salida, y que nadie fije el precio. Es un <strong>caso límite</strong>, casi imposible en la realidad. Cuando alguna no se cumple, el mercado es <strong>imperfecto</strong>.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Competencia perfecta</th><th>Monopolio</th><th>Oligopolio</th><th>Competencia monopólica</th></tr>
<tr><td>Cantidad de empresas</td><td>Muchas</td><td>Una</td><td>Pocas (2–3)</td><td>Muchas</td></tr>
<tr><td>Información</td><td>Perfecta</td><td>Perfecta</td><td>Imperfecta</td><td>Imperfecta</td></tr>
<tr><td>Bien</td><td>Homogéneo</td><td>Uno solo</td><td>Homogéneo o diferenciado</td><td>Diferenciado</td></tr>
<tr><td>Barreras de entrada</td><td>No hay</td><td>Monopolio natural, patentes, tecnología única (muy alto o imposible entrar)</td><td>Inversiones y ventaja en costos</td><td>Bajas</td></tr>
<tr><td>Influencia en el precio</td><td>Ninguna</td><td>Muchísima (lo fija)</td><td>Mucha</td><td>Poca, pero existe</td></tr>
<tr><td>Ejemplo</td><td>Soja</td><td>WhatsApp / Instagram / Facebook (un dueño), agua corriente</td><td>Nubes públicas (AWS, Azure, GCP)</td><td>Jeans, panaderías de barrio, software de aplicaciones</td></tr>
</table></div>
<span class="tip">La fila de las <strong>barreras</strong> explica todas las demás: sin barreras, la competencia vuelve.</span>
<p>La <strong>competencia monopólica</strong> es la más común en el comercio de todos los días: muchas empresas venden productos parecidos pero no iguales, como los jeans o los restaurantes. Cada una tiene un poco de poder sobre su precio (su marca, su estilo), pero si cobra demasiado, el cliente se va a otra. Entrar y salir es relativamente fácil.</p>
<span class="tip">En el parcial de 2024: competencia perfecta = <strong>muchas</strong> empresas, información <strong>perfecta</strong>, <strong>ninguna</strong> influencia en el precio. Oligopolio = <strong>pocas</strong> empresas, información <strong>imperfecta</strong>, <strong>mucha</strong> influencia.</span>`,
      },
      {
        title: 'Monopolio, monopsonio y barreras de entrada',
        html: `
<p>En un <strong>monopolio</strong> hay una sola empresa y no hay sustitutos cercanos, así que puede elegir el precio. Pero no puede cobrar lo que quiera y vender lo mismo: si sube el precio, la gente compra menos. El monopolista elige entonces el punto que más ganancia le da, que siempre tiene <strong>menos cantidad y más precio</strong> que en competencia.</p>
<p>En un <strong>oligopolio</strong> hay pocas empresas grandes (Coca-Cola y Pepsi, Intel y AMD) que se vigilan entre sí: cada decisión de una afecta a las otras. Esa interdependencia hace que muchas veces prefieran no competir por precio sino por marca, publicidad o calidad.</p>
<p><strong>Qué hace el monopolista:</strong></p>
<ul>
<li>Decide mirando el <strong>ingreso marginal (Img)</strong>, que cae más rápido que la demanda: para vender una unidad más tiene que bajar el precio de todas.</li>
<li>Produce donde <strong>Img = Cmg</strong>, así que <strong>produce menos y cobra más</strong> (en el ejemplo, 4 unidades a $6 en vez de 8 a $2 en competencia).</li>
<li>El triángulo de valor que no se crea (<strong>pérdida de eficiencia</strong>) es el argumento para <strong>regular</strong> el monopolio.</li>
</ul>
<p><strong>Del lado del comprador:</strong></p>
<ul>
<li><strong>Monopsonio:</strong> un solo comprador frente a muchos vendedores (una empresa que compra toda la producción de una zona).</li>
<li><strong>Oligopsonio:</strong> pocos compradores (un puñado de cadenas frente a miles de productores).</li>
<li>El que tiene poder lo usa para <strong>pagar menos y comprar menos</strong>. Regla mnemotécnica: <em>-polio</em> = vender; <em>-psonio</em> = comprar.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Barrera de entrada</th><th>Ejemplo</th></tr>
<tr><td>Monopolio natural: el costo unitario baja tanto con la escala que un solo oferente es más barato</td><td>Redes de distribución (agua, luz)</td></tr>
<tr><td>Control de un factor o insumo</td><td>Litio, espectro radioeléctrico</td></tr>
<tr><td>Patentes y regulación (exclusividad temporal para incentivar la invención)</td><td>Medicamentos, software patentado</td></tr>
<tr><td>Tecnología y efectos de red (cada usuario nuevo hace más valioso el producto)</td><td>Redes sociales, marketplaces</td></tr>
</table></div>
<span class="ebt">Un contrato anual vuelve la demanda inelástica. Con efectos de red, "el ganador se lo lleva todo". Con muchos oferentes, el margen sale de <strong>diferenciarse</strong>. Las barreras propias de una EBT son <strong>patentes, datos propietarios y costos de cambio</strong>.</span>
<p>Las <strong>barreras de entrada</strong> explican por qué un monopolio o un oligopolio se sostienen en el tiempo. Algunas son naturales (un servicio que solo es eficiente con una única red, como la distribución eléctrica), otras son legales (las patentes, que protegen un invento por años) y otras son económicas (la inversión necesaria para competir, o los efectos de red de una plataforma que ya tiene a todos los usuarios).</p>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'dinero',
    title: 'Dinero e inflación',
    short: 'Dinero e inflación',
    icon: '💸',
    color: '#ef5350',
    tag: 'Clase 04 · Economía',
    tagline: 'Qué es el dinero, cuánto hay, por qué suben los precios y cómo se frena.',
    topics: [
      {
        title: 'El dinero: tipos y funciones',
        html: `
<p>Antes del dinero estaba el trueque, y el trueque tiene un problema enorme: para cambiar zapatos por pan hay que encontrar a alguien que tenga pan y justo quiera zapatos. El dinero resuelve eso porque <strong>todos lo aceptan</strong>: es el activo más líquido que existe, y tenerlo es poder comprar cualquier otra cosa.</p>
<p><em>Gancho de la clase: la meta de inflación para 2018 era 10%; cerró en <strong>47,6%</strong> (IPC INDEC).</em></p>
<p><strong>Dinero:</strong> todo activo <strong>generalmente aceptado como medio de pago</strong>. Es un activo plenamente líquido que evita las ineficiencias del trueque.</p>
<div class="tablewrap"><table>
<tr><th>Tipo</th><th>Por qué vale</th></tr>
<tr><td>Mercancía</td><td>Por lo que es (oro, sal)</td></tr>
<tr><td>Fiduciario</td><td>Por confianza y ley (peso, dólar)</td></tr>
<tr><td>Electrónico</td><td>Sin soporte físico (transferencias, billeteras)</td></tr>
<tr><td>Signo</td><td>Es un símbolo que vale más que su material</td></tr>
</table></div>
<p><strong>Tres funciones:</strong></p>
<ol>
<li><strong>Medio de pago:</strong> se acepta para intercambiarlo (liviano, fácil de guardar y transportar).</li>
<li><strong>Unidad de cuenta:</strong> mide todo en una escala común. Es la base de la contabilidad.</li>
<li><strong>Depósito de valor:</strong> "morada temporaria del poder de compra".</li>
</ol>
<span class="warn">La inflación ataca las tres funciones; la primera que se pierde es la de <strong>depósito de valor</strong>.</span>
<p><strong>Criterios para evaluar un activo:</strong></p>
<ul>
<li><strong>Liquidez:</strong> rapidez para convertirse en dinero sin perder valor (efectivo &gt; caja de ahorro &gt; plazo fijo &gt; inmueble).</li>
<li><strong>Rendimiento:</strong> cuánto paga por tenerlo. El efectivo no rinde, así que tenerlo tiene un costo.</li>
<li><strong>Riesgo:</strong> posibilidad de que pierda su calidad de reserva de valor. A mayor riesgo, mayor rendimiento exigido.</li>
<li>Se compensan: <strong>más liquidez, menos rendimiento</strong>.</li>
</ul>
<p>Las tres funciones del dinero se pierden en un orden: cuando hay inflación alta, lo primero que deja de cumplir es la de <strong>depósito de valor</strong> (nadie ahorra en una moneda que se desvaloriza), después la de <strong>unidad de cuenta</strong> (los precios se empiezan a pensar en dólares) y por último la de <strong>medio de pago</strong>.</p>
<p>El dinero se evalúa por tres características: su <strong>liquidez</strong> (qué tan rápido se convierte en efectivo sin perder valor), su <strong>rendimiento</strong> (cuánto paga tenerlo) y su <strong>riesgo</strong>. En general, a menor liquidez, mayor rendimiento: un plazo fijo rinde más que una caja de ahorro porque inmoviliza la plata.</p>
<span class="warn">"Rendimiento" es una característica del dinero, no una de sus funciones. Es una trampa de parcial.</span>`,
      },
      {
        title: 'Agregados monetarios y los tres balances',
        html: `
<p>"Cuánto dinero hay" depende de qué se cuente. Los billetes en el bolsillo son dinero, pero también lo es la plata en una cuenta corriente, que se puede usar con una transferencia. ¿Y un plazo fijo, que no se puede usar hasta que vence? Para ordenar eso existen los <strong>agregados monetarios</strong>, que van del más líquido al menos líquido.</p>
<p><strong>C</strong> es el efectivo en manos del público, <strong>R</strong> las reservas bancarias y <strong>D</strong> los depósitos (CC cuenta corriente, CA caja de ahorro, PF plazo fijo).</p>
<div class="tablewrap"><table>
<tr><th>Agregado</th><th>Fórmula</th></tr>
<tr><td>Base monetaria</td><td><span class="formula">BM = C + R</span></td></tr>
<tr><td>Oferta monetaria</td><td><span class="formula">M = C + D</span></td></tr>
<tr><td>M1</td><td><span class="formula">C + CC</span></td></tr>
<tr><td>M2</td><td><span class="formula">M1 + CA + PF &lt; 1 año</span></td></tr>
<tr><td>M3</td><td><span class="formula">M2 + PF &gt; 1 año + otros</span> (el más amplio)</td></tr>
</table></div>
<span class="tip">Cuanto más alto el número (M1 → M3), <strong>menos líquido</strong>.</span>
<div class="tablewrap"><table>
<tr><th></th><th>Banco Central</th><th>Bancos comerciales</th><th>Personas</th></tr>
<tr><td>Activo</td><td>Oro y divisas, otros activos, préstamos al Gobierno</td><td>Préstamos (P), reservas (R)</td><td>Circulante (C), depósitos (D)</td></tr>
<tr><td>Pasivo</td><td>Circulante (C), reservas (R), bonos del BCRA</td><td>Depósitos (D)</td><td>Riqueza (W)</td></tr>
</table></div>
<p>De ahí salen <span class="formula">D = P + R</span> y <span class="formula">BM = C + R</span>. El pasivo del BCRA es el activo de todos los demás.</p>
<p><strong>Demanda de dinero:</strong></p>
<div class="tablewrap"><table>
<tr><th>Motivo</th><th>Para qué</th><th>Depende de</th></tr>
<tr><td>Transacciones</td><td>Comprar bienes y servicios</td><td>Ingreso</td></tr>
<tr><td>Precaución</td><td>Necesidades imprevistas</td><td>Ingreso</td></tr>
<tr><td>Especulación</td><td>Tener liquidez tiene un costo: la tasa que se resigna</td><td><strong>Tasa de interés</strong></td></tr>
</table></div>
<p><strong>Tasa de interés:</strong> el <strong>precio del dinero</strong> en un período. También mide <strong>riesgo</strong>: a mayor riesgo, mayor tasa.</p>
<p>El truco para entender los balances es que <strong>lo que es activo para uno es pasivo para otro</strong>. Los billetes son un activo para quien los tiene y un pasivo para el Banco Central, que los emitió y tiene que respaldar su valor con sus reservas de oro y divisas. Un depósito es un activo para la persona y un pasivo para el banco, que debe devolverlo. Y el préstamo que el banco hace con ese depósito es un activo para el banco.</p>
<p>La gente demanda dinero por tres motivos: para hacer <strong>transacciones</strong> (pagar las compras del mes), por <strong>precaución</strong> (tener algo ante imprevistos) y por <strong>especulación</strong> (esperar una mejor oportunidad de inversión). Los dos primeros dependen del ingreso; el tercero, de la tasa de interés.</p>`,
      },
      {
        title: 'La inflación y cómo se mide',
        html: `
<p>La inflación es el <strong>aumento sostenido y generalizado</strong> de los precios. Las dos palabras importan: que suba el precio del tomate por una helada no es inflación; que suban casi todos los precios, mes tras mes, sí. Su efecto principal es que el dinero compra cada vez menos: se pierde poder adquisitivo.</p>
<p><strong>Inflación:</strong> <strong>aumento sostenido</strong> (no un salto aislado) <strong>del nivel general</strong> (no de un bien) <strong>de precios durante un período</strong>. Reduce el poder adquisitivo.</p>
<ul>
<li><strong>IPC</strong> = costo de una canasta fija hoy / costo en el año base. Se fijan las cantidades para comparar precios (en el PBI constante era al revés: se fijaban precios para comparar cantidades).</li>
<li><strong>Deflactor del PBI</strong> (ver Clase 01).</li>
<li>La inflación es un <strong>promedio ponderado</strong> de todos los precios.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Nivel</th><th>Rango</th></tr>
<tr><td>Baja</td><td>&lt; 10% anual (la media mundial pre-pandemia era &lt; 5%)</td></tr>
<tr><td>Media</td><td>10% a 20% anual (se empieza a hablar de inflación mensual)</td></tr>
<tr><td>Alta</td><td>&gt; 20% anual</td></tr>
<tr><td>Hiperinflación</td><td>&gt; <strong>50% mensual durante 3 meses seguidos</strong></td></tr>
</table></div>
<p>En 2022 casi todo el mundo tenía inflación de un dígito; Argentina estaba en la corta lista de países con más de 50%.</p>
<p>Cuando la inflación es baja se corrige con relativa facilidad. Cuando es alta y crónica, como en Argentina, se vuelve parte de la cultura: los contratos se indexan, los precios se remarcan "por las dudas" y bajarla lleva años y un plan integral.</p>`,
      },
      {
        title: 'Tipos de inflación y teoría cuantitativa',
        widget: 'inflacion',
        html: `
<p>No toda la inflación tiene la misma causa, y por eso no se cura con el mismo remedio. Saber de qué tipo es una inflación es saber dónde atacarla.</p>
<ul>
<li><strong>De demanda:</strong> la gente quiere comprar más de lo que la economía puede producir (sube el consumo, la inversión, el gasto público o bajan los impuestos), y los vendedores suben precios. Ejemplo: más plata en el bolsillo en diciembre presiona el precio de la carne.</li>
<li><strong>De costos:</strong> sube lo que cuesta producir (salarios, energía, insumos, el margen que cobran las empresas) y se traslada a precios. Ejemplo: en los años 70 el barril de petróleo pasó de unos US$3 a más de US$10 y disparó los precios en todo el mundo.</li>
<li><strong>Inercial:</strong> se aumenta porque "siempre aumenta". Es una profecía autocumplida: como todos esperan inflación, todos remarcan, y la inflación se repite.</li>
<li><strong>Estructural:</strong> la economía tiene cuellos de botella (sectores atrasados que no pueden producir más) y, cuando crece la demanda, esos sectores suben precios.</li>
<li><strong>Monetaria:</strong> se emite más dinero del que la gente quiere tener, por ejemplo para financiar el déficit del Estado. Es la más conocida, pero no la única.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Tipo</th><th>Causa</th><th>Efecto</th></tr>
<tr><td>1. De demanda</td><td>La demanda agregada crece por encima de la oferta (más consumo, inversión, gasto público, salario real u oferta monetaria; menos impuestos)</td><td>La demanda se corre a la derecha: <strong>sube P y, en el corto plazo, sube Q</strong></td></tr>
<tr><td>2. De costos</td><td>Suben los costos y se trasladan a precios (salario nominal, mayor mark-up, caída de productividad)</td><td>La oferta de corto plazo se contrae: <strong>sube P y cae Q = estanflación</strong></td></tr>
<tr><td>3. Inercial o por expectativas</td><td>Los precios suben porque todos esperan que suban: profecía autocumplida, <strong>espiral inflacionaria</strong></td><td>Q no se mueve; solo sube P</td></tr>
<tr><td>4. Estructural</td><td>Estructura productiva atrasada, <strong>cuellos de botella</strong> sectoriales</td><td>La más lenta de corregir: requiere inversión</td></tr>
<tr><td>5. Monetaria</td><td>La oferta de dinero crece más que su demanda (financiar el déficit, pandemia)</td><td>Su fundamento es la <strong>teoría cuantitativa</strong></td></tr>
</table></div>
<span class="warn">No son excluyentes: en una economía con inflación alta conviven varias, y por eso <strong>ninguna medida aislada alcanza</strong>.</span>
<p><strong>Teoría cuantitativa del dinero:</strong></p>
<span class="formula big">M · V = P · Q</span>
<p>M es la cantidad de dinero, V la velocidad de circulación, P el nivel de precios y Q el producto real. Si V y Q se mueven poco, <strong>todo aumento de M termina en P</strong>. La discusión es qué tan estables son V y Q. En tasas: <span class="formula">%ΔM + %ΔV ≈ %ΔP + %ΔQ</span>.</p>`,
      },
      {
        title: 'Cómo se baja la inflación',
        html: `
<p>Como la inflación puede tener varias causas a la vez, ninguna medida aislada alcanza. Subir las tasas sin bajar la emisión, o congelar precios sin corregir los costos, solo posterga el problema. La conclusión de la cátedra es que en Argentina hace falta un <strong>plan integral</strong>, donde las medidas se refuercen entre sí.</p>
<p>Hace falta un <strong>plan integral</strong>, no medidas sueltas:</p>
<ul>
<li>Pacto social (precios y salarios).</li>
<li>Corrección de precios relativos.</li>
<li>Metas de inflación creíbles.</li>
<li>Evitar fluctuaciones bruscas del tipo de cambio.</li>
<li>Subir la tasa de interés.</li>
<li>Moderar la emisión.</li>
</ul>
<span class="ebt">Con inflación alta, la lista de precios es una decisión <strong>mensual</strong>. Facturar en USD o indexar <strong>cambia el riesgo de lugar, no lo elimina</strong>. El salario es el mayor costo y el que más rápido reacciona. <strong>Tener caja quieta cuesta.</strong></span>`,
      },
    ],
  },
];
