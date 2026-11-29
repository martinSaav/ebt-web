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
</ul>`,
      },
      {
        title: 'Cómo se crea una EBT y el Triángulo de Sábato',
        html: `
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
</table></div>`,
      },
      {
        title: 'Valor agregado, incubación y aceleración',
        html: `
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
<p>En la UBA: el primer <strong>Reglamento de creación y promoción de EBT</strong> y el programa <strong>Hecho en UBA</strong>.</p>`,
      },
      {
        title: 'EBTs en LATAM y debilidades del ecosistema',
        html: `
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
<span class="tip">Solow y Romer son "la razón por la que esta materia existe": el crecimiento viene del conocimiento, y una EBT es justamente una empresa que vive de él.</span>`,
      },
      {
        title: 'Enfoques, sistemas, micro y macro',
        html: `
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
</table></div>`,
      },
      {
        title: 'Escasez, costo de oportunidad y FPP',
        widget: 'fpp',
        html: `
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
<span class="tip">Cuatro conclusiones de la FPP: muestra la escasez (sin escasez no hay frontera), todos los puntos de la curva son eficientes, no es estática y su pendiente es el costo de oportunidad.</span>`,
      },
      {
        title: 'Medir la economía: PBI y deflactor',
        html: `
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
<p>En Argentina hubo <strong>5 años de caída en 14</strong>: 2009 (−5,9%), 2012 (−1,0%), 2014 (−2,5%), 2016 (−3,5%) y 2018 (−4,6%). "El ciclo no es la excepción, es el clima".</p>`,
      },
      {
        title: 'PBI, PBN, PNI y PNN',
        html: `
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
</table></div>`,
      },
      {
        title: 'De la Economía a las Finanzas',
        html: `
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
<span class="ebt">Costo de oportunidad: dos devs en el producto nuevo no están en el que factura. PBI y ciclo: cuándo vender y cuándo cuidar la caja. Balanza de pagos: si facturás en USD y pagás sueldos en pesos, el tipo de cambio es parte del margen. Conocimiento como factor: de Romer a la Ley de Economía del Conocimiento.</span>`,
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
<p><strong>Mercado:</strong> ámbito donde <strong>compradores (demandantes)</strong> y <strong>vendedores (oferentes)</strong> intercambian bienes y servicios. No hace falta que sea un lugar físico: puede ser una app. Las dos variables que mandan son <strong>precio y cantidad</strong>.</p>
<p>Cuatro cosas definen un mercado:</p>
<ol>
<li>Cuántos venden (cantidad de empresas).</li>
<li>Qué tan parecidos son los productos (diferenciación y sustitución).</li>
<li>Quién fija el precio (poder de mercado).</li>
<li>Qué tan fácil se entra (barreras de entrada y salida).</li>
</ol>
<span class="tip"><strong>Ceteris paribus</strong> = "todo lo demás constante". Se mueve una variable por vez; en matemática es una <strong>derivada parcial</strong>.</span>`,
      },
      {
        title: 'La demanda',
        html: `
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
<span class="warn"><strong>Demanda ≠ cantidad demandada.</strong> La demanda es toda la curva: si cambia, la curva se <strong>desplaza</strong>. La cantidad demandada es un punto: si cambia por el precio, hay un <strong>movimiento sobre la curva</strong>. El precio mueve sobre la curva; todo lo demás la desplaza.</span>`,
      },
      {
        title: 'La oferta',
        html: `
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
</ul>`,
      },
      {
        title: 'El equilibrio y los cuatro movimientos',
        widget: 'market',
        html: `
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
<p>Ejemplo: un verano caluroso desplaza la demanda a la derecha. El precio pasa de $2 a $2,50 y la cantidad de 7 a 10.</p>`,
      },
      {
        title: 'Excedentes y precios máximos y mínimos',
        html: `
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
</ul>`,
      },
      {
        title: 'Supuestos del modelo y el caso del software',
        html: `
<p>El modelo supone muchos compradores y vendedores, producto homogéneo, información perfecta, libre entrada y salida, y que nadie fija el precio. <strong>Casi nunca se cumplen todos.</strong></p>
<span class="ebt">Con <strong>costo marginal cero</strong>, el precio no sale del costo sino de lo que el cliente valora. El <strong>freemium</strong> desplaza la demanda a la derecha. Si baja el precio de la nube (un complemento), sube tu demanda. Automatizar (tecnología Z) corre la oferta a la derecha. Con efectos de red y lock-in, "el software nace imperfecto".</span>`,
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
<span class="tip">Con demanda <strong>elástica</strong>, subir el precio <strong>baja</strong> la facturación. Con demanda <strong>inelástica</strong>, subirlo la <strong>sube</strong>. La variación del ingreso total es <span class="formula">(1 + %ΔP)(1 + %ΔQ) − 1</span>.</span>`,
      },
      {
        title: 'Elasticidad-ingreso, cruzada y de la oferta',
        html: `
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
<span class="tip">Casi todo es más elástico en el largo plazo.</span>`,
      },
      {
        title: 'Competencia perfecta y mercados imperfectos',
        html: `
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
<span class="tip">La fila de las <strong>barreras</strong> explica todas las demás: sin barreras, la competencia vuelve.</span>`,
      },
      {
        title: 'Monopolio, monopsonio y barreras de entrada',
        html: `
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
<span class="ebt">Un contrato anual vuelve la demanda inelástica. Con efectos de red, "el ganador se lo lleva todo". Con muchos oferentes, el margen sale de <strong>diferenciarse</strong>. Las barreras propias de una EBT son <strong>patentes, datos propietarios y costos de cambio</strong>.</span>`,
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
</ul>`,
      },
      {
        title: 'Agregados monetarios y los tres balances',
        html: `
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
<p><strong>Tasa de interés:</strong> el <strong>precio del dinero</strong> en un período. También mide <strong>riesgo</strong>: a mayor riesgo, mayor tasa.</p>`,
      },
      {
        title: 'La inflación y cómo se mide',
        html: `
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
<p>En 2022 casi todo el mundo tenía inflación de un dígito; Argentina estaba en la corta lista de países con más de 50%.</p>`,
      },
      {
        title: 'Tipos de inflación y teoría cuantitativa',
        widget: 'inflacion',
        html: `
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
