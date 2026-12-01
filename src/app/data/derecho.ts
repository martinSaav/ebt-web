import { Section } from './types';

/*
 * Unidad de Derecho (segundo parcial). Sale de las tres clases de la carpeta
 * compartida "EBT Resumenes": El Derecho / Constitucional / Civil, Contratos y
 * Sociedades, y Regímenes de promoción. El tema laboral no tiene slides en la
 * carpeta: está armado a partir de lo que preguntan los parciales.
 */

export const DERECHO: Section[] = [
  /* ================================================================ */
  {
    slug: 'derecho',
    title: 'El Derecho, la Constitución y los actos jurídicos',
    short: 'Derecho y actos jurídicos',
    icon: '⚖️',
    color: '#f778ba',
    tag: '2° parcial · Clase 12 · 26/10',
    tagline: 'Para qué sirve el Derecho, cómo se organiza el Estado, qué normas mandan sobre cuáles y cuándo un hecho produce efectos jurídicos.',
    topics: [
      {
        title: 'Qué es el Derecho y sus tradiciones',
        html: `
<p>Para un ingeniero, el derecho puede parecer lejano, pero define las reglas de juego de cualquier empresa: qué se puede hacer, cómo se forma un contrato, quién responde si algo sale mal y qué beneficios da el Estado. Conocer las leyes importa porque influyen en las decisiones de una EBT y de las personas que la forman.</p>
<p>El derecho no es igual en todo el mundo: cada sociedad lo construye según su historia. Por eso conviene saber en qué tradición está Argentina, porque eso explica, por ejemplo, por qué casi todo está escrito en códigos y leyes.</p>
<p>El Derecho <strong>regula el funcionamiento de una comunidad determinada, en un tiempo y un espacio particular</strong>. Es producto del desarrollo histórico y geográfico de un pueblo. En concreto:</p>
<ul>
<li>Establece pautas de conducta y regula las interacciones entre individuos.</li>
<li>Estipula declaraciones, obligaciones, derechos y garantías.</li>
<li>Establece pautas de acceso y permanencia a los recursos.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Tradición</th><th>Cómo funciona</th><th>Dónde</th></tr>
<tr><td><strong>Derecho continental</strong> (romano-germánico)</td><td>Las normas están escritas y codificadas: la ley es la fuente principal</td><td>Europa continental, América Latina, <strong>Argentina</strong></td></tr>
<tr><td><strong>Common law</strong> (anglosajón)</td><td>Pesa el precedente: lo que resolvieron los jueces antes</td><td>Reino Unido, EE.UU.</td></tr>
<tr><td>Mixto</td><td>Combina las dos</td><td>Escocia, Sudáfrica, Quebec</td></tr>
<tr><td>Fiqh (derecho islámico)</td><td>Basado en fuentes religiosas</td><td>Países de tradición islámica</td></tr>
</table></div>
<p><strong>¿Qué tiene que ver esto con las EBT?</strong> Permite entender por qué la sociedad opera así en términos de empresas, entender la tradición normativa que le permite al Estado <strong>impulsar regímenes de promoción por ley</strong> (bajando cargas impositivas), y comparar marcos normativos con otros países.</p>`,
      },
      {
        title: 'La Constitución: representativa, republicana y federal',
        html: `
<p>La Constitución es la ley que está por encima de todas las demás: organiza el Estado, reparte el poder y fija los derechos y garantías de las personas. Cualquier norma que la contradiga es inválida. El artículo 1 define en tres palabras cómo se gobierna el país, y las tres son pregunta frecuente de parcial.</p>
<p>La Constitución es la <strong>base de todo el ordenamiento jurídico</strong> del Estado. Es una rama del <strong>Derecho Público</strong>: establece obligaciones, derechos y garantías, y el orden jurídico-político del país.</p>
<p><strong>Artículo 1°:</strong> "La Nación Argentina adopta para su gobierno la forma <strong>representativa republicana federal</strong>".</p>
<div class="tablewrap"><table>
<tr><th>Forma</th><th>Qué significa</th></tr>
<tr><td><strong>Representativa</strong></td><td>Las autoridades son electas en representación del pueblo, que les <strong>delega</strong> el poder. El pueblo no delibera ni gobierna sino a través de sus representantes.</td></tr>
<tr><td><strong>Republicana</strong></td><td>La soberanía reside en el <strong>pueblo</strong> y, por el imperio de la ley, se le ponen frenos al poder: <strong>división de poderes horizontal</strong> (Legislativo, Ejecutivo, Judicial).</td></tr>
<tr><td><strong>Federal</strong></td><td><strong>División de poder vertical</strong>: estados preexistentes (las provincias) se unen y ceden competencias a una administración central.</td></tr>
</table></div>
<span class="warn"><strong>Trampa de parcial:</strong> "división de poderes" es <strong>republicana</strong>; "las provincias ceden poder al Estado nacional" es <strong>federal</strong>; "el pueblo delega en autoridades electas" es <strong>representativa</strong>. Las tres opciones aparecen juntas y hay que elegir la que corresponde.</span>
<p><strong>Pesos y contrapesos</strong> (checks &amp; balances):</p>
<div class="tablewrap"><table>
<tr><th>Poder</th><th>Qué hace</th><th>Cómo está integrado</th></tr>
<tr><td>Legislativo</td><td>Discute y aprueba las políticas de Estado (<strong>leyes</strong>)</td><td>Colegiado y bicameral (Diputados y Senadores)</td></tr>
<tr><td>Ejecutivo</td><td>Administra, <strong>reglamenta</strong> y aplica las políticas de Estado</td><td>Unipersonal (el Presidente)</td></tr>
<tr><td>Judicial</td><td>Garantiza el cumplimiento de los derechos, las garantías y las políticas de Estado</td><td>Corte Suprema, tribunales federales, cámaras</td></tr>
</table></div>
<p>La idea de fondo de los "pesos y contrapesos" es que ningún poder pueda imponerse solo: el Congreso hace las leyes, pero el Presidente puede vetarlas; el Presidente las aplica, pero los jueces pueden declarar que algo es inconstitucional; los jueces deciden, pero los nombra el Ejecutivo con acuerdo del Senado. Para una EBT esto importa porque un régimen de promoción, por ejemplo, necesita pasar por los tres poderes para existir y sostenerse.</p>`,
      },
      {
        title: 'Fuentes del derecho y jerarquía de normas',
        html: `
<p>Las <strong>fuentes del derecho</strong> son de dónde sale una norma. Las <strong>formales</strong> obligan por sí mismas: la ley, los usos y costumbres cuando la ley los admite y los fallos plenarios de los tribunales. Las <strong>materiales</strong> no obligan pero orientan a quien interpreta: lo que escriben los juristas (doctrina), lo que resolvieron otros jueces (jurisprudencia), los principios generales y el derecho de otros países.</p>
<div class="tablewrap"><table>
<tr><th>Fuentes formales</th><th>Fuentes materiales</th></tr>
<tr><td>
<ul>
<li>La <strong>ley</strong></li>
<li><strong>Usos, prácticas y costumbres</strong> jurídicas</li>
<li><strong>Fallos plenarios</strong></li>
</ul>
</td><td>
<ul>
<li>Principios generales del derecho</li>
<li><strong>Doctrina</strong> (lo que escriben los juristas)</li>
<li>Derecho comparado</li>
<li><strong>Jurisprudencia</strong> (vale entre las partes del juicio)</li>
</ul>
</td></tr>
</table></div>
<span class="warn"><strong>Pregunta típica:</strong> "¿Cuál NO es una fuente formal?" → la <strong>doctrina</strong>. Es una fuente material.</span>
<p><strong>Jerarquía (prelación normativa):</strong></p>
<div class="flow"><span>Constitución + tratados con jerarquía constitucional (art. 75 inc. 22)</span><span>Leyes nacionales</span><span>Leyes provinciales</span><span>Otras normas (decretos, resoluciones)</span></div>
<span class="tip">Los tratados de derechos humanos del art. 75 inc. 22 están <strong>al mismo nivel</strong> que la Constitución, "en las condiciones de su vigencia". Por eso la respuesta correcta no pone a los tratados ni por encima ni por debajo de la Constitución: los pone <strong>junto</strong> a ella.</span>
<p>La <strong>jerarquía</strong> ordena qué norma gana cuando dos se contradicen: la de mayor rango. Una ley no puede ir contra la Constitución, un decreto no puede ir contra una ley y una resolución de un organismo no puede ir contra un decreto. Por eso los beneficios impositivos de un régimen de promoción tienen que estar en una ley: un decreto o una resolución solos no alcanzan.</p>`,
      },
      {
        title: 'Derecho civil: el Código y sus principios',
        html: `
<p>El derecho se divide en <strong>público</strong> (la organización del Estado y su relación con las personas: constitucional, administrativo, penal) y <strong>privado</strong> (las relaciones entre personas: civil y comercial). Todo lo que hace una empresa con sus clientes, proveedores y socios está regido por el derecho privado, que en Argentina está en el Código Civil y Comercial de la Nación, vigente desde 2015.</p>
<p>El Derecho Privado se divide en derecho de las personas y derecho patrimonial (parte general, derechos reales, familia, contratos, sucesiones, obligaciones). Lo rige el <strong>Código Civil y Comercial de la Nación</strong> (CCyCN, Ley 26.994).</p>
<p><strong>Constitucionalización del derecho privado:</strong> el derecho civil y comercial tiene que estar en armonía con la Constitución, no ser una doctrina aparte. Se da por la <strong>reforma constitucional de 1994</strong> y la <strong>Ley 26.994</strong> que aprobó el nuevo Código.</p>
<ul>
<li><strong>Art. 1 · Fuentes:</strong> los casos se resuelven según las leyes aplicables, conforme a la Constitución y los tratados de derechos humanos. Los usos y costumbres son vinculantes cuando la ley o los interesados se refieren a ellos, o en situaciones no regladas.</li>
<li><strong>Art. 2 · Interpretación:</strong> por sus palabras, sus finalidades, las leyes análogas, los tratados de DD.HH., los principios y valores jurídicos.</li>
<li><strong>Art. 4 · Ámbito:</strong> las leyes obligan a todos los que habitan el territorio, ciudadanos o extranjeros.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Fase</th><th>Qué es</th></tr>
<tr><td>Derecho objetivo</td><td>Busca <strong>prevenir</strong> conflictos entre personas y <strong>resolver</strong> los que ya existen</td></tr>
<tr><td>Derecho subjetivo</td><td>La facultad de una persona de <strong>exigir</strong> un comportamiento a un tercero (persona humana, jurídica o el Estado)</td></tr>
</table></div>
<p>Los derechos subjetivos son <strong>patrimoniales</strong> (tienen valor en dinero: créditos, derechos reales) o <strong>extrapatrimoniales</strong> (no lo tienen, salvo que se violen y se pida resarcimiento: los personalísimos como la imagen, la voz, la dignidad, o el ambiente sano).</p>
<p><strong>Principios para ejercer los derechos:</strong></p>
<ul>
<li><strong>Buena fe</strong> (art. 9).</li>
<li>Prohibición del <strong>abuso del derecho</strong> (art. 10) y del <strong>abuso de posición dominante</strong> en el mercado (viene de la Ley 25.156 de Defensa de la Competencia).</li>
<li><strong>Orden público</strong> y fraude a la ley (art. 12).</li>
<li>Está prohibida la <strong>renuncia general de las leyes</strong> (art. 13).</li>
</ul>`,
      },
      {
        title: 'Hechos y actos jurídicos',
        widget: 'actos',
        html: `
<p>No todo lo que pasa le importa al derecho. Un <strong>hecho jurídico</strong> es cualquier acontecimiento que hace nacer, cambiar o terminar una relación jurídica: un incendio que activa un seguro, la muerte de una persona que abre una sucesión, la firma de un contrato. Salir a pasear en auto, en cambio, no produce ninguna consecuencia jurídica.</p>
<p>Dentro de los hechos jurídicos, los más importantes para una empresa son los <strong>actos jurídicos</strong>: los que una persona hace <strong>a propósito</strong>, de forma lícita, para producir un efecto jurídico. Comprar, vender, alquilar, constituir una sociedad o firmar un contrato de trabajo son actos jurídicos.</p>
<div class="tablewrap"><table>
<tr><th>Concepto</th><th>Definición (CCyCN)</th></tr>
<tr><td><strong>Hecho jurídico</strong> (art. 257)</td><td>El acontecimiento que, conforme al ordenamiento jurídico, <strong>produce el nacimiento, modificación o extinción</strong> de relaciones o situaciones jurídicas. Puede venir de la naturaleza o de una persona.</td></tr>
<tr><td><strong>Acto lícito simple</strong> (art. 258)</td><td>Acción voluntaria no prohibida de la que resulta una consecuencia jurídica, <strong>sin buscarla</strong>.</td></tr>
<tr><td><strong>Acto jurídico</strong> (art. 259)</td><td>El acto <strong>voluntario lícito</strong> que tiene por <strong>fin inmediato</strong> adquirir, modificar o extinguir relaciones jurídicas. Es una especie dentro de los hechos jurídicos.</td></tr>
<tr><td><strong>Hecho ilícito</strong></td><td>Todo acto que cause un daño antijurídico. Con <strong>dolo</strong> (intención) es delito; con <strong>culpa</strong> (negligencia, imprudencia, impericia) es cuasi-delito.</td></tr>
</table></div>
<div class="flow"><span>Hecho jurídico</span><span>de la naturaleza · humano</span><span>humano: voluntario · involuntario</span><span>voluntario: lícito · ilícito</span><span>lícito: simple · acto jurídico</span></div>
<span class="warn"><strong>Todo acto jurídico es un hecho jurídico, pero no al revés.</strong> Y un acto jurídico siempre es <strong>lícito y voluntario</strong>: si es ilícito, ya no es acto jurídico.</span>
<p><strong>Acto voluntario</strong> = discernimiento + intención + libertad (condición interna), manifestados por un hecho exterior (condición externa).</p>
<ul>
<li><strong>Discernimiento:</strong> aptitud de evaluar un hecho y sus consecuencias. No es lo mismo que capacidad (un niño puede tener discernimiento sin capacidad).</li>
<li><strong>Intención:</strong> determinación de hacer el acto sabiendo lo que se hace.</li>
<li><strong>Libertad:</strong> poder hacerlo según el propio deseo y conveniencia.</li>
</ul>
<p>El acto es <strong>involuntario</strong> por falta de discernimiento si lo hace quien está <strong>privado de la razón</strong>, si es un acto <strong>ilícito de un menor de 10 años</strong> o un acto <strong>lícito de un menor de 13</strong>.</p>
<p><strong>Manifestación de la voluntad:</strong></p>
<ul>
<li><strong>Art. 262:</strong> oralmente, por escrito, por signos inequívocos o por la ejecución de un hecho material. <em>(Pregunta de parcial: la respuesta es "todas las anteriores".)</em></li>
<li><strong>Art. 263 · Silencio:</strong> <strong>no</strong> es manifestación de voluntad, salvo que haya un <strong>deber de expedirse</strong> (por ley, por acuerdo de partes, por usos o por la relación con declaraciones anteriores).</li>
<li><strong>Art. 264 · Tácita:</strong> la que se conoce con certeza por los actos de la persona. No vale cuando la ley o el acuerdo exigen manifestación expresa.</li>
</ul>
<span class="warn"><strong>Caso de parcial:</strong> la EBT manda una carta oferta con "aceptación tácita si el cliente no contesta en 10 días". <strong>Falso</strong> que sea válido: el silencio del cliente no es aceptación, porque el cliente no tiene ningún deber de expedirse.</span>
<p><strong>Elementos del acto jurídico:</strong></p>
<div class="tablewrap"><table>
<tr><th>Elemento</th><th>Qué es</th></tr>
<tr><td>Sujeto</td><td>Las personas de las que emana el acto. Tienen que ser capaces.</td></tr>
<tr><td>Objeto</td><td>El hecho o la cosa sobre la que recae el acto. Tiene que ser posible, lícito y estar en el comercio.</td></tr>
<tr><td>Forma</td><td>El medio por el que se exterioriza la voluntad. Hay actos <strong>formales</strong> (la ley exige una forma) y <strong>no formales</strong>.</td></tr>
<tr><td>Causa</td><td>La <strong>finalidad</strong> que persiguen las partes al hacer el acto.</td></tr>
</table></div>
<p><strong>Vicios y sanciones:</strong></p>
<ul>
<li><strong>Lesión</strong> (art. 332): una parte se aprovecha de la necesidad, debilidad o inexperiencia de la otra y obtiene una ventaja <strong>notablemente desproporcionada</strong>.</li>
<li><strong>Simulación</strong> (arts. 333 a 337): las partes, de acuerdo, declaran algo que no es real para <strong>engañar a terceros</strong>.</li>
<li><strong>Fraude</strong> (arts. 338 a 342): el deudor insolvente se desprende de bienes para sustraerlos a sus acreedores. La acción revocatoria o pauliana vuelve el acto <strong>inoponible</strong> al acreedor perjudicado, hasta el monto de su crédito.</li>
<li><strong>Nulidad:</strong> la sanción legal que priva al acto de sus efectos. <strong>Inexistencia:</strong> cuando falta un elemento (sujeto, objeto, forma o causa).</li>
</ul>`,
      },
      {
        title: 'Obligaciones',
        html: `
<p>Casi todo lo que hace una empresa genera <strong>obligaciones</strong>: pagar a un proveedor, entregar un producto, prestar un servicio, no revelar un secreto. Una obligación es un vínculo jurídico entre un acreedor (quien puede exigir) y un deudor (quien debe cumplir), y su característica central es que, si el deudor no cumple, el acreedor puede recurrir a la justicia para obtener lo que se le debe o una indemnización.</p>
<p><strong>Art. 724:</strong> la obligación es una relación jurídica en la que el <strong>acreedor</strong> tiene derecho a exigir del <strong>deudor</strong> una prestación para satisfacer un interés lícito y, si no se cumple, a obtenerla <strong>forzadamente</strong>.</p>
<p>Elementos: <strong>sujetos</strong> (acreedor y deudor, pueden ser varios), <strong>prestación</strong>, <strong>interés</strong> y <strong>vínculo</strong>. Una relación jurídica en general se compone de sujeto, objeto, causa y contenido (derechos y obligaciones).</p>
<ul>
<li><strong>Doble instancia:</strong> primero el deudor debe pagar. Si no lo hace, el acreedor puede obtener la satisfacción forzadamente o por una indemnización, más costas (art. 730).</li>
<li>Cumpliendo exactamente, el deudor tiene derecho a <strong>liberarse</strong> y a rechazar las acciones del acreedor (art. 731).</li>
<li>La <strong>prestación</strong> (art. 725) tiene que ser material y jurídicamente <strong>posible</strong>, <strong>lícita</strong>, <strong>determinada o determinable</strong>, susceptible de <strong>valoración económica</strong>, y corresponder a un interés del acreedor.</li>
</ul>
<p><strong>Por la naturaleza de la prestación:</strong> de <strong>dar</strong> (cosa cierta, dinero, para restituir, de género), de <strong>hacer</strong> (prestar un servicio o realizar un hecho) y de <strong>no hacer</strong>.</p>
<div class="tablewrap"><table>
<tr><th>Obligación de hacer</th><th>Qué se promete</th><th>Cuándo hay incumplimiento</th><th>Ejemplo EBT</th></tr>
<tr><td><strong>De medios</strong></td><td>Una actividad diligente, independientemente del éxito ("mejores esfuerzos")</td><td>Si no se puso la diligencia debida</td><td>Contratar a un desarrollador <strong>por horas</strong> para un proyecto</td></tr>
<tr><td><strong>De resultado</strong></td><td>Un resultado concreto ("llave en mano")</td><td>Si no se logra el resultado</td><td>Contratar el desarrollo de un <strong>MVP</strong></td></tr>
</table></div>
<p><strong>Modos de extinción:</strong> pago, compensación, confusión, novación, dación en pago, renuncia y remisión, e imposibilidad de cumplimiento.</p>
<p>Otras clases que menciona la cátedra: alternativas, facultativas, con cláusula penal, divisibles e indivisibles, de sujeto plural, concurrentes, disyuntivas, principales y accesorias.</p>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'contratos',
    title: 'Derecho comercial: contratos y sociedades',
    short: 'Contratos y sociedades',
    icon: '🤝',
    color: '#ff7b72',
    tag: '2° parcial · 29/10',
    tagline: 'Qué hace válido a un contrato, cuáles son sus elementos, qué tipo societario le conviene a una EBT y quién manda en una SA.',
    topics: [
      {
        title: 'El contrato y la autonomía de la voluntad',
        html: `
<p>El contrato es la herramienta principal de cualquier empresa: con contratos se compra, se vende, se contrata gente, se alquila una oficina, se licencia un software y se forma una sociedad. Es un acuerdo entre partes que crea obligaciones que la ley hace cumplir.</p>
<p>La regla de fondo es la <strong>libertad</strong>: las partes pueden acordar lo que quieran, con el contenido que quieran. Pero esa libertad tiene un límite, el <strong>orden público</strong>: las normas que la ley considera tan importantes que nadie puede dejarlas de lado por contrato.</p>
<p><strong>Art. 957 CCyCN:</strong> contrato es el <strong>acto jurídico</strong> mediante el cual dos o más partes manifiestan su consentimiento para <strong>crear, regular, modificar, transferir o extinguir</strong> relaciones jurídicas <strong>patrimoniales</strong>.</p>
<p><strong>Autonomía de la voluntad:</strong> las personas pueden crear sus propias normas para autorregularse (consagrada en los arts. 14, 17 y 19 de la Constitución). <em>Pacta sunt servanda</em>: los pactos son para cumplirse. <strong>El contrato es ley entre las partes</strong>: se obligan a cumplirlo.</p>
<p><strong>Límites:</strong></p>
<ul>
<li>El <strong>orden público</strong> (art. 958): las partes son libres de contratar y fijar el contenido, dentro de los límites de la ley y el orden público. Las normas legales son supletorias de la voluntad de las partes, salvo que sean imperativas.</li>
<li>La moral y las buenas costumbres, que según la slide de la cátedra fue <strong>eliminado por el DNU 70/2023</strong>.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Elemento del contrato</th><th>Qué es</th></tr>
<tr><td>Consentimiento</td><td>La expresión de la voluntad de las partes</td></tr>
<tr><td>Causa</td><td>La motivación de las partes</td></tr>
<tr><td>Objeto</td><td>Lícito, posible, determinado o determinable, con valor económico y que corresponda a un interés de las partes</td></tr>
<tr><td>Forma</td><td>Rige la <strong>libertad de formas</strong>. Excepciones: forma escrita (instrumento privado) y solemnidad absoluta (escritura pública)</td></tr>
<tr><td>Capacidad</td><td>Si falta, hay <strong>nulidad</strong>: el contrato no surte efecto</td></tr>
</table></div>
<span class="warn">Consentimiento, causa y objeto son <strong>elementos</strong> del contrato, no "partes". Partes son las personas que lo otorgan (art. 1023).</span>
<p><strong>Efectos:</strong></p>
<ul>
<li><strong>Relativo</strong> (art. 1021): el contrato solo tiene efecto <strong>entre las partes</strong>, no respecto de terceros, salvo excepciones legales.</li>
<li><strong>Vinculante</strong> (art. 959): obliga a las partes; solo se modifica o extingue por acuerdo o cuando la ley lo prevé.</li>
<li><strong>Jueces</strong> (art. 960): no pueden modificar el contrato, salvo a pedido de parte cuando la ley lo autoriza, o de oficio si se afecta de modo manifiesto el orden público.</li>
</ul>`,
      },
      {
        title: 'Clasificación de los contratos',
        html: `
<p>Clasificar los contratos no es un ejercicio teórico: según en qué categoría caiga un contrato, se le aplican reglas distintas. Un contrato de consumo, por ejemplo, tiene protecciones extra para el consumidor que no tiene un contrato entre dos empresas, y uno de trabajo se rige por una ley propia que protege al trabajador.</p>
<div class="tablewrap"><table>
<tr><th>Criterio</th><th>Tipos</th></tr>
<tr><td>Según las obligaciones</td><td><strong>Unilaterales</strong> (una sola parte se obliga: donación) · <strong>Bilaterales</strong> (obligaciones recíprocas: la mayoría) · <strong>Plurilaterales</strong> (como el de sociedad)</td></tr>
<tr><td>Según la contraprestación</td><td><strong>Gratuitos</strong> (sin contraprestación: comodato) · <strong>Onerosos</strong> (con compensación; se presume que todos lo son)</td></tr>
<tr><td>Según su regulación</td><td><strong>Nominados o típicos</strong> (tienen regulación legal) · <strong>Innominados o atípicos</strong></td></tr>
<tr><td>Según su gestación</td><td><strong>Paritarios</strong> (las partes acuerdan de igual a igual todo el contrato) · <strong>De adhesión</strong> (una parte predispone cláusulas y la otra acepta)</td></tr>
<tr><td>Según la relación</td><td><strong>Civiles y comerciales</strong> (régimen general del CCyCN) · <strong>De consumo</strong> (una parte usa el bien o servicio para sí, su familia o grupo social: Ley de Defensa del Consumidor) · <strong>Laborales</strong> (Ley de Contrato de Trabajo)</td></tr>
</table></div>
<span class="tip">Los términos y condiciones de una app que aceptás con un clic son un contrato <strong>de adhesión</strong>; si sos usuario final, además es <strong>de consumo</strong>.</span>`,
      },
      {
        title: 'La sociedad como persona jurídica',
        html: `
<p>Cuando varias personas arman una empresa, lo habitual es crear una <strong>sociedad</strong>: una persona jurídica distinta de sus socios, con su propio nombre, patrimonio y domicilio. Es una ficción legal, pero una muy útil: la sociedad puede firmar contratos, tener bienes y endeudarse, y en los tipos de responsabilidad limitada los socios no responden con su patrimonio personal por las deudas de la empresa.</p>
<p><strong>Ley General de Sociedades, art. 1:</strong> hay sociedad si una o más personas, en forma organizada según uno de los <strong>tipos</strong> de la ley, se obligan a realizar <strong>aportes</strong> para producir o intercambiar bienes o servicios, <strong>participando de los beneficios y soportando las pérdidas</strong>.</p>
<ul>
<li>La sociedad <strong>unipersonal</strong> solo puede ser <strong>SA</strong> (SAU), y no puede constituirla otra sociedad unipersonal. Excepción: la <strong>SAS</strong> de la Ley 27.349.</li>
<li>Es una <strong>ficción legal</strong>: para el Derecho es una persona jurídica privada que puede adquirir derechos y contraer obligaciones para cumplir su objeto.</li>
<li>Tiene personalidad <strong>porque la ley se la confiere</strong>, a diferencia de las personas humanas, que tienen derechos por su sola razón de existir.</li>
<li><strong>Art. 142:</strong> su existencia comienza desde su <strong>constitución</strong>. No necesita autorización para funcionar, salvo disposición legal.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Atributo</th><th>Regla</th></tr>
<tr><td>Nombre (art. 151)</td><td>Con el aditamento de la forma jurídica (SA, SRL, SAS). Veraz, novedoso y distintivo.</td></tr>
<tr><td>Domicilio (art. 152)</td><td>El fijado en el estatuto. Cambiarlo requiere modificar el estatuto.</td></tr>
<tr><td>Patrimonio (art. 154)</td><td>Obligatorio. En formación, puede inscribir bienes registrables a su nombre.</td></tr>
<tr><td>Duración (art. 155)</td><td>Ilimitada, salvo que la ley o el estatuto digan otra cosa.</td></tr>
<tr><td>Objeto (art. 156)</td><td>Preciso y determinado.</td></tr>
</table></div>
<p><strong>Inscripción:</strong> el acto constitutivo y sus modificaciones se inscriben en el Registro Público (en CABA, la <strong>IGJ</strong>). Los actos <strong>no inscriptos son inoponibles a terceros</strong>.</p>
<p><strong>Balances:</strong> de ejercicio (todas las sociedades), especiales (cuando se necesitan), trimestrales (las que cotizan en bolsa) y consolidados (grupos económicos).</p>
<p>El <strong>acto constitutivo</strong> (Ley General de Sociedades, art. 11) tiene que incluir: los datos de los socios; la razón social y el domicilio; el objeto; el capital, en moneda argentina, con el aporte de cada socio; un plazo de duración determinado; cómo se organizan la administración, la fiscalización y las reuniones de socios; las reglas para repartir utilidades y soportar pérdidas (si no se dice nada, en proporción a los aportes); y las cláusulas sobre derechos y obligaciones de los socios, el funcionamiento, la disolución y la liquidación.</p>
<p>El <strong>balance de ejercicio</strong> que presenta una sociedad no es un solo documento: incluye los cuatro estados contables básicos (situación patrimonial, resultados, evolución del patrimonio neto y flujo de efectivo), las notas y anexos, el informe del auditor, el del síndico y la memoria del directorio.</p>`,
      },
      {
        title: 'Tipos societarios: SRL, SA y SAS',
        widget: 'sociedad',
        html: `
<p>La ley ofrece varios "moldes" de sociedad, y elegir uno es una de las primeras decisiones de una EBT. Cambia cuánto cuesta y tarda constituirla, cuántos socios puede tener, si puede salir a buscar inversores con acciones y qué controles tiene. En la práctica, las EBT argentinas eligen casi siempre entre tres: SRL, SA y SAS.</p>
<div class="tablewrap"><table>
<tr><th></th><th>SRL</th><th>SA</th><th>SAS (Ley 27.349)</th></tr>
<tr><td>Pensada para</td><td>PyMEs y empresas familiares</td><td>Grandes empresas, muchos socios</td><td>Emprendedores: constitución express</td></tr>
<tr><td>Capital dividido en</td><td><strong>Cuotas</strong> (cada una da un voto; se pueden ceder)</td><td><strong>Acciones</strong> (puede haber clases con distintos derechos)</td><td><strong>Acciones</strong></td></tr>
<tr><td>Socios</td><td>Máximo <strong>50</strong></td><td>Sin límite; puede ser unipersonal (SAU)</td><td>Uno o más</td></tr>
<tr><td>Capital mínimo</td><td>—</td><td>AR$ 100.000 según la LGS (la IGJ puede pedir más según el objeto)</td><td>2 salarios mínimos vitales y móviles</td></tr>
<tr><td>Cotiza en bolsa</td><td>No (tiene cuotas, no acciones)</td><td><strong>Sí puede</strong></td><td>La clase no la presenta para eso</td></tr>
<tr><td>Administración</td><td>Uno o más <strong>gerentes</strong>, pueden durar indefinidamente</td><td><strong>Directorio</strong>, hasta 3 años, reelegibles</td><td>Órgano de administración, plazo indeterminado posible</td></tr>
<tr><td>Gobierno</td><td>Reunión de socios</td><td><strong>Asamblea</strong></td><td>Reunión de socios</td></tr>
<tr><td>Fiscalización</td><td>Optativa; obligatoria si el capital alcanza el monto del art. 299</td><td>Sindicatura obligatoria en los casos del art. 299</td><td>Optativa</td></tr>
<tr><td>Constitución</td><td>Instrumento e inscripción</td><td>Más requisitos, más costosa y más controles</td><td><strong>Digital, con firma digital; CUIT en 24 h</strong>. Libros y actas digitales</td></tr>
</table></div>
<span class="warn"><strong>Lo que tienen en común las tres:</strong> la <strong>responsabilidad limitada</strong>. Los socios responden solo hasta su aporte.</span>
<p>Las SAS <strong>no pueden</strong> ser de economía mixta, explotar concesiones o servicios públicos, ni ser entidades financieras. La IGJ las tuvo en la mira entre 2019 y 2023 por supuesto favorecimiento al lavado de activos; hoy está regularizado.</p>`,
      },
      {
        title: 'Órganos de la sociedad y los tres sombreros del founder',
        html: `
<p>Una sociedad funciona como un pequeño Estado, con funciones separadas. El <strong>gobierno</strong> (la asamblea de accionistas) toma las grandes decisiones y elige a quienes administran. La <strong>administración</strong> (el directorio) maneja la empresa día a día. La <strong>representación</strong> (el presidente) firma en nombre de la sociedad. Y la <strong>fiscalización</strong> (la sindicatura) controla que todo se haga según la ley y el estatuto.</p>
<div class="tablewrap"><table>
<tr><th>Órgano</th><th>En la SA</th><th>Qué hace</th></tr>
<tr><td><strong>Gobierno</strong></td><td>Asamblea de accionistas</td><td>Órgano <strong>no permanente</strong>: se reúne por convocatoria. Sus decisiones obligan a todos los socios. La <strong>ordinaria</strong> (una vez al año) aprueba el balance, designa y remueve directores, aprueba su gestión, decide los dividendos y los aumentos de capital. La <strong>extraordinaria</strong>, cualquier otro asunto con orden del día específico.</td></tr>
<tr><td><strong>Administración</strong></td><td>Directorio</td><td>Órgano <strong>permanente</strong>, elegido por la asamblea. Uno o más miembros, accionistas o no, la mayoría residentes en el país. Prepara el balance y la memoria. Deber de <strong>lealtad</strong> y diligencia del <strong>buen hombre de negocios</strong>. Si fallan, responden <strong>ilimitada y solidariamente</strong>. Cobran <strong>honorarios</strong>.</td></tr>
<tr><td><strong>Representación</strong></td><td>Presidente del directorio</td><td>Representa a la sociedad y tiene la firma.</td></tr>
<tr><td><strong>Fiscalización</strong></td><td>Sindicatura</td><td>Obligatoria en las SA del art. 299 (oferta pública, economía mixta, concesiones, entidades financieras) o con capital mayor a $50 M. Síndicos contadores o abogados; si es plural, Comisión Fiscalizadora.</td></tr>
</table></div>
<p><strong>Socios:</strong> sus derechos empiezan en la fecha fijada en el contrato (art. 36).</p>
<ul>
<li><strong>Derechos:</strong> a las utilidades (<strong>dividendos</strong>, que salen de un balance aprobado), a la cuota de liquidación, a participar del gobierno, a la información.</li>
<li><strong>Obligaciones:</strong> hacer los aportes, participar del gobierno, soportar las pérdidas, deber de lealtad.</li>
<li>Los derechos (voto, dividendos) están <strong>vinculados a su participación en el capital social</strong>.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Sombrero del founder</th><th>Qué cobra</th></tr>
<tr><td>Accionista (socio)</td><td><strong>Dividendos</strong></td></tr>
<tr><td>Director</td><td><strong>Honorarios</strong></td></tr>
<tr><td>Empleado</td><td><strong>Sueldo</strong></td></tr>
</table></div>
<span class="tip">En una SA <strong>la misma persona puede ser director, socio y empleado a la vez</strong>. Es lo normal en una EBT chica: el founder usa los tres sombreros.</span>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'trabajo',
    title: 'Derecho del trabajo y previsión social',
    short: 'Trabajo y previsión',
    icon: '👷',
    color: '#d2a8ff',
    tag: '2° parcial · 02/11',
    tagline: 'Qué protege la ley laboral, cuándo hay relación de dependencia y cómo funciona la seguridad social.',
    topics: [
      {
        title: 'Contrato de trabajo y sus principios',
        html: `
<p>El derecho del trabajo nace de una constatación: entre un empleador y un trabajador no hay igualdad. El trabajador necesita el empleo para vivir y negocia en desventaja. Por eso la ley no deja todo librado a lo que acuerden las partes, como en los demás contratos, sino que fija un piso de derechos que no se puede perforar.</p>
<p><em>Esta clase no tiene slides ni grabación en la carpeta. El tema está armado a partir de las preguntas de los segundos parciales de 2024 y 2025, con lo que establece la Ley de Contrato de Trabajo (LCT).</em></p>
<ul>
<li><strong>Relación de dependencia:</strong> se da cuando hay <strong>tres dependencias</strong>, la <strong>técnica, la económica y la jurídica</strong>. Hay subordinación y se aplica la normativa laboral, aunque el trabajador esté facturando como monotributista.</li>
<li><strong>Principio protectorio:</strong> la ley laboral existe para <strong>compensar la desigualdad estructural</strong> entre empleador y trabajador.</li>
<li><strong>Norma más favorable:</strong> si dos normas pueden aplicarse, se aplica <strong>la más favorable al trabajador</strong> (y en la duda, a favor del trabajador).</li>
<li><strong>Irrenunciabilidad:</strong> es nula toda convención que <strong>suprima o reduzca</strong> los derechos de la LCT, los estatutos, los convenios colectivos o el contrato. Mejorarlos sí se puede. Tampoco se admiten <strong>presunciones en contra del trabajador</strong> que lleven a sostener que renunció a un derecho.</li>
<li><strong>Poder de dirección:</strong> el empleador puede organizar, orientar y supervisar las tareas, <strong>sin afectar la dignidad</strong> del trabajador. No puede modificar libremente las condiciones de trabajo.</li>
<li><strong>Invenciones del trabajador:</strong> depende del <strong>tipo de invención</strong> y de su relación con el objeto del contrato. Las de <strong>servicio</strong> (para lo que lo contrataron) son del empleador; las <strong>personales</strong>, del trabajador; en las <strong>ocasionales</strong> el empleador tiene preferencia.</li>
<li><strong>Art. 14 bis de la Constitución</strong>, protección contra el despido arbitrario: no significa que no se pueda despedir sin causa, sino que <strong>si se despide sin causa hay que indemnizar</strong>.</li>
<li><strong>Construcción (sistema UOCRA):</strong> la indemnización se reemplaza por un <strong>fondo de cese laboral</strong>, porque la naturaleza <strong>temporal y discontinua</strong> de las obras no genera expectativa de estabilidad.</li>
</ul>
<span class="warn"><strong>Trampa:</strong> una opción de parcial dice que la irrenunciabilidad prohíbe convenciones que "supriman, reduzcan <strong>o mejoren</strong>" los derechos. Mejorarlos está permitido: esa opción está mal.</span>`,
      },
      {
        title: 'Previsión social: la seguridad social',
        html: `
<p><em>Sin slides en la carpeta: es el contenido general del sistema argentino de seguridad social, para completar la parte de "previsión social" del título de la clase. Hasta ahora ningún parcial conocido lo preguntó.</em></p>
<p>La <strong>seguridad social</strong> es el sistema que protege a las personas frente a las contingencias que les impiden trabajar o aumentan sus gastos: la vejez, la invalidez, la muerte, la enfermedad, el desempleo, los accidentes de trabajo y las cargas de familia. Tiene base constitucional: el <strong>art. 14 bis</strong> dice que el Estado otorgará los beneficios de la seguridad social, con carácter de <strong>integral e irrenunciable</strong>, y menciona el seguro social obligatorio, las jubilaciones y pensiones móviles y la protección integral de la familia.</p>
<div class="tablewrap"><table>
<tr><th>Subsistema</th><th>Qué cubre</th></tr>
<tr><td><strong>Jubilaciones y pensiones</strong> (SIPA, administrado por ANSES)</td><td>Vejez, invalidez y muerte</td></tr>
<tr><td><strong>Obras sociales</strong> y PAMI (INSSJP)</td><td>Salud del trabajador y su familia; PAMI, la de los jubilados</td></tr>
<tr><td><strong>Asignaciones familiares</strong></td><td>Cargas de familia: hijos, matrimonio, nacimiento</td></tr>
<tr><td><strong>Seguro de desempleo</strong></td><td>Pérdida del empleo sin causa</td></tr>
<tr><td><strong>Riesgos del trabajo</strong> (ART, Ley 24.557)</td><td>Accidentes de trabajo y enfermedades profesionales</td></tr>
</table></div>
<p><strong>Cómo se financia:</strong></p>
<ul>
<li><strong>Aportes:</strong> los paga el <strong>trabajador</strong>; el empleador los descuenta del sueldo y los deposita. Son el 17% del sueldo bruto: 11% jubilación, 3% PAMI y 3% obra social. Por eso el sueldo "de bolsillo" es menor que el bruto.</li>
<li><strong>Contribuciones:</strong> las paga el <strong>empleador</strong>, encima del sueldo. Son las "cargas sociales" o contribuciones patronales.</li>
<li>La <strong>ART</strong> es un seguro obligatorio que contrata y paga el empleador.</li>
<li>Los <strong>monotributistas y autónomos</strong> pagan sus propios aportes: no tienen empleador que los descuente.</li>
</ul>
<span class="ebt">Conexión con el resto del parcial: el <strong>bono de crédito fiscal</strong> de la Ley de Economía del Conocimiento es un porcentaje de las <strong>contribuciones patronales</strong>; para inscribirse hay que estar al día con las obligaciones <strong>previsionales</strong> (se acredita con el formulario 931), y tener trabajadores no registrados hace caer los beneficios.</span>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'promocion',
    title: 'Regímenes de promoción y Economía del Conocimiento',
    short: 'Economía del Conocimiento',
    icon: '🏛️',
    color: '#e3b341',
    tag: '2° parcial · Clase 15 · 12/11',
    tagline: 'Qué es un régimen de promoción, quién puede entrar a la Ley 27.506, qué tiene que cumplir para quedarse y qué beneficios da.',
    topics: [
      {
        title: 'Qué son los regímenes de promoción',
        html: `
<p>Un régimen de promoción es una decisión del Estado de favorecer a un sector que considera estratégico, generalmente con beneficios impositivos. La lógica es que ese sector genera algo valioso para todo el país (empleo calificado, exportaciones, conocimiento) que justifica cobrarle menos impuestos, al menos durante un tiempo.</p>
<p>Son un conjunto de <strong>programas, medidas administrativas y criterios</strong> que adopta el Estado (en sus distintos niveles) para favorecer la expansión, el desarrollo, la modernización y la inversión de ciertas actividades productivas, para hacer más <strong>competitivo</strong> a ese sector.</p>
<ul>
<li>Tienen que tener un <strong>tiempo máximo</strong>: si no, el sector se vuelve <em>rent-seeker</em> y vive del beneficio (Ha-Joon Chang, <em>Retirar la escalera</em>).</li>
<li>Nacen de las políticas de <strong>promoción industrial</strong>: ventajas de costos por beneficios impositivos y logísticos (zonas francas).</li>
<li>En paralelo, los países suelen agregar <strong>barreras arancelarias</strong> (impuestos a las importaciones) y <strong>paraarancelarias</strong> (trámites, normas y certificaciones para entrar al mercado).</li>
<li>Con el tiempo la lógica pasó de "industrial" a <strong>"desarrollo productivo"</strong>, que incluye servicios y actividades científicas.</li>
</ul>
<p><strong>Beneficios típicos:</strong> bonos de crédito fiscal (contra Ganancias, IVA y otros impuestos), descuentos de impuestos (sellos, inmobiliario), <strong>amortización acelerada</strong> en Ganancias, <strong>devolución anticipada del IVA</strong> de bienes de capital, y bonos por el 50% de los gastos en servicios de I+D.</p>
<p><strong>¿Cómo se crea un régimen?</strong> Por <strong>ley del Congreso</strong>: los incentivos fiscales y tributarios son materia de ley. Para que exista y esté vigente en la práctica hace falta la cadena completa:</p>
<div class="flow"><span>Ley del Congreso</span><span>Decreto reglamentario del Ejecutivo</span><span>Resolución de la autoridad de aplicación</span></div>
<span class="warn">Un <strong>DNU</strong> o una resolución de AFIP/ARCA <strong>no</strong> pueden crear un régimen con beneficios impositivos.</span>`,
      },
      {
        title: 'La Ley 27.506 de Economía del Conocimiento',
        html: `
<p>La Ley de Economía del Conocimiento es el régimen de promoción más importante para las EBT argentinas. Reemplazó y amplió a la vieja ley de software de 2004: ya no se limita a la programación, sino que abarca todas las actividades que aplican conocimiento intensivo, de la biotecnología a la industria aeroespacial.</p>
<p><strong>Objeto (art. 1):</strong> promocionar actividades económicas que apliquen el uso del <strong>conocimiento y la digitalización de la información</strong>, apoyado en la ciencia y la tecnología, para obtener bienes, prestar servicios o mejorar procesos.</p>
<p><strong>Marco normativo:</strong></p>
<div class="tablewrap"><table>
<tr><th>Norma</th><th>Qué es</th></tr>
<tr><td>Ley 25.922 (2004)</td><td>Promoción de la Industria del <strong>Software</strong>: el antecedente</td></tr>
<tr><td><strong>Ley 27.506</strong> (10/06/2019)</td><td>Crea el Régimen de Promoción de la Economía del Conocimiento</td></tr>
<tr><td>Ley 27.570 (26/10/2020)</td><td>Modifica el régimen</td></tr>
<tr><td>Ley 24.467</td><td>Marco de las PyME: define micro, pequeña y mediana empresa</td></tr>
<tr><td>Ley 24.013</td><td>Empleo no registrado</td></tr>
<tr><td>Decreto 1034/2020</td><td>Decreto <strong>reglamentario</strong></td></tr>
<tr><td>Resolución 449/2019 SEPyME</td><td>Procedimiento de inscripción; anexos con las actividades (clasificación CLAE)</td></tr>
</table></div>
<p><strong>Actividades promovidas (art. 2):</strong></p>
<ol type="a">
<li>Software y servicios informáticos y digitales.</li>
<li>Producción y postproducción audiovisual.</li>
<li>Biotecnología, bioeconomía, bioinformática, ingeniería genética, neurotecnología.</li>
<li>Servicios geológicos y de prospección, electrónica y comunicaciones.</li>
<li><strong>Servicios profesionales</strong>, solo si son de <strong>exportación</strong> (jurídicos, contables, consultoría, traducción, RR.HH., publicidad, diseño, arquitectura e ingeniería).</li>
<li>Nanotecnología y nanociencia.</li>
<li>Industria aeroespacial y satelital.</li>
<li>Ingeniería para la industria nuclear.</li>
<li>Automatización e industria 4.0.</li>
</ol>
<p>También aparecen ciencias agropecuarias y médicas aplicadas. La autoridad de aplicación precisa el alcance, y el Ejecutivo puede <strong>ampliar los rubros</strong> por tecnologías emergentes.</p>
<span class="tip"><strong>Pregunta de parcial:</strong> ¿la ley define quién es la autoridad de aplicación? <strong>No</strong>: la designa el Poder Ejecutivo. Hoy es la Secretaría de la Pequeña y Mediana Empresa, Emprendedores y Economía del Conocimiento (SEPyMEEC).</span>
<p><strong>Inscripción</strong> (Res. 449/2019): formulario de ARCA con clave fiscal nivel 3 (los datos salen de las DDJJ de IVA y del F. 931), documentación de los <strong>6 meses</strong> anteriores por la plataforma TAD, y el formulario de inscripción del Anexo III.</p>`,
      },
      {
        title: 'Quién puede entrar: requisitos',
        widget: 'edc',
        html: `
<p>Entrar al régimen no es automático: hay que cumplir requisitos que buscan asegurar que el beneficio vaya a empresas que realmente hacen las actividades promovidas, que están en regla y que invierten en crecer. La lógica es "doble": un requisito de base (que la actividad sea la principal de la empresa) y requisitos adicionales que muestran compromiso con la calidad, la capacitación, la investigación o la exportación.</p>
<p><strong>Sujetos alcanzados (art. 4):</strong> las <strong>personas jurídicas</strong> constituidas en Argentina o habilitadas para actuar en el país que:</p>
<ul>
<li>Estén al día con sus obligaciones <strong>fiscales, laborales, gremiales y previsionales</strong> (con certificado de libre deuda).</li>
<li>Desarrollen como <strong>actividad principal</strong>, por cuenta propia, alguna actividad del art. 2.</li>
</ul>
<span class="warn"><strong>¿Puede un monotributista entrar?</strong> <strong>No.</strong> El régimen es solo para personas jurídicas, y el monotributista es una persona humana.</span>
<p><strong>Requisito de la actividad:</strong></p>
<ul>
<li>El <strong>70% de la facturación total</strong> del último año tiene que venir de actividades promovidas, <strong>o</strong></li>
<li>Si todavía no factura, acreditar fehacientemente que desarrolla esas actividades.</li>
</ul>
<p><strong>Además, al menos 2 de estos 3:</strong></p>
<div class="tablewrap"><table>
<tr><th>Requisito</th><th>Micro</th><th>PyME</th><th>Grande</th></tr>
<tr><td>1. <strong>Mejora continua</strong> o una norma de calidad reconocida</td><td colspan="3">Acreditarla</td></tr>
<tr><td>2a. Inversión en <strong>capacitación</strong> (% de la masa salarial)</td><td>1%</td><td>2%</td><td>5%</td></tr>
<tr><td>2b. Inversión en <strong>I+D</strong> (% de la facturación)</td><td>1%</td><td>2%</td><td>3%</td></tr>
<tr><td>3. <strong>Exportaciones</strong> (% de la facturación)</td><td>4%</td><td>10%</td><td>13%</td></tr>
</table></div>
<ul>
<li>La capacitación de desocupados menores de 25 o mayores de 45 años, de mujeres en su primer empleo formal y de otros grupos vulnerables <strong>cuenta doble</strong>. Siempre con entidades del sistema educativo.</li>
<li>Las empresas de <strong>servicios profesionales</strong> (inciso e) usan los porcentajes de <strong>gran empresa</strong>, sea cual sea su tamaño.</li>
</ul>
<span class="tip"><strong>¿Exportar es obligatorio?</strong> No: es uno de los tres requisitos, y alcanza con cumplir dos. (Pero para usar el bono contra Ganancias sí hay que acreditar exportaciones.)</span>
<p><strong>Las preguntas de la cátedra, respondidas:</strong></p>
<details><summary>¿La ley segmenta los requisitos solo por tamaño de empresa?</summary><p>No. También según la <strong>actividad</strong>: las de servicios profesionales (inciso e) usan siempre los porcentajes de gran empresa.</p></details>
<details><summary>¿Hay distinción según la personería (jurídica o física)?</summary><p>Sí: el régimen es solo para <strong>personas jurídicas</strong>. Una persona humana no entra.</p></details>
<details><summary>¿Puede entrar una empresa que todavía no está constituida?</summary><p>No: tiene que ser una persona jurídica constituida en el país o habilitada para actuar en él.</p></details>
<details><summary>Una EBT ya constituida que todavía no factura porque está en desarrollo, ¿puede entrar?</summary><p>Sí, acreditando fehacientemente que desarrolla las actividades promovidas (art. 4, punto II b).</p></details>
<details><summary>Si desarrolla software para otra empresa de su mismo grupo y se lo factura, ¿cuenta?</summary><p>No. Es <strong>autodesarrollo</strong> (art. 5): lo hecho para uso propio o para empresas vinculadas, como usuario final, no computa para el 70% de facturación del software.</p></details>`,
      },
      {
        title: 'Cómo mantenerse en el régimen',
        html: `
<p>Entrar al régimen es solo el principio. La ley exige que la empresa siga cumpliendo y, además, que <strong>mejore</strong>: cada dos años tiene que demostrar que sigue en regla, que no achicó su plantilla y que aumentó sus inversiones en calidad, capacitación, I+D o exportación. Si no cumple, pierde los beneficios e incluso puede tener que devolverlos.</p>
<div class="flow"><span>Revalidación bianual</span><span>Controles anuales</span><span>Auditorías</span></div>
<p><strong>Revalidación cada 2 años</strong> (art. 4, punto III). Hay que acreditar que la empresa:</p>
<ol>
<li>Sigue al día con sus obligaciones fiscales, laborales, gremiales y previsionales.</li>
<li><strong>Mantuvo o aumentó su nómina de personal</strong> respecto de la declarada al inscribirse (se puede auditar todos los años).</li>
<li>Sigue cumpliendo las exigencias de las actividades promovidas.</li>
<li>Aumentó los requisitos adicionales en el porcentaje que fije la autoridad de aplicación según tamaño y actividad.</li>
</ol>
<span class="tip">En el parcial, "¿qué exige la revalidación?" → <strong>todas las anteriores</strong>. Y "más allá de la revalidación, ¿qué más exige?" → <strong>controles anuales y auditorías</strong> (B y C). No exige empezar a exportar.</span>
<p><strong>Sanciones (art. 15)</strong> por incumplir o por información falsa, solas o combinadas:</p>
<ol type="a">
<li>Suspensión de los beneficios de <strong>3 meses a 1 año</strong> (sin poder usar el bono).</li>
<li>Baja del régimen.</li>
<li>Revocación de la inscripción, con efecto desde la inscripción o desde el incumplimiento grave.</li>
<li>Pago de los tributos no ingresados, con intereses.</li>
<li>Devolución del bono de crédito fiscal no aplicado.</li>
<li>Inhabilitación para volver a inscribirse.</li>
<li>Multas de hasta el <strong>100% del beneficio</strong>.</li>
</ol>
<p><strong>Decaimiento de pleno derecho (art. 15 bis):</strong> los beneficios caen solos si la empresa <strong>reduce la plantilla</strong> afectada a la actividad por más de 60 días, si se detectan <strong>trabajadores no registrados</strong>, si entra al <strong>REPSAL</strong> (registro de empleadores sancionados) o si usó <strong>prácticas fraudulentas</strong>.</p>`,
      },
      {
        title: 'Beneficios de la Ley 27.506',
        html: `
<p>Los beneficios apuntan a bajar el costo de las dos cosas que más pesan en una empresa de conocimiento: los <strong>sueldos</strong> (con un bono de crédito fiscal sobre las contribuciones patronales) y los <strong>impuestos sobre la ganancia</strong> (con una reducción de Ganancias). Además dan previsibilidad, porque los beneficios se mantienen mientras la empresa siga inscripta.</p>
<div class="tablewrap"><table>
<tr><th>Beneficio</th><th>Detalle</th></tr>
<tr><td>Estabilidad fiscal</td><td>Previsibilidad: los beneficios se mantienen mientras dure la inscripción</td></tr>
<tr><td>Reducción de Ganancias</td><td>Desde el primer ejercicio luego de inscribirse: <strong>60%</strong> micro, <strong>40%</strong> PyME, <strong>20%</strong> grandes</td></tr>
<tr><td>Bono de crédito fiscal</td><td>Hasta el <strong>70% de las contribuciones patronales</strong>. Nominativo e <strong>intransferible</strong>, vigente 24 meses (prorrogable 12). Sirve contra IVA y otros impuestos federales; contra Ganancias, solo si se acreditan exportaciones</td></tr>
<tr><td>Incentivo adicional</td><td>El bono sube al <strong>80%</strong> si se incorporan mujeres, personas trans, profesionales con posgrado en ingeniería o ciencias exactas o naturales, personas con discapacidad, residentes en zonas desfavorables o beneficiarios de planes sociales</td></tr>
<tr><td>IVA</td><td>Exclusión de los regímenes de retención y percepción (solo para quienes exportan)</td></tr>
<tr><td>Impuestos en el exterior</td><td>Lo retenido o pagado afuera por las actividades promovidas se deduce como gasto en Ganancias</td></tr>
<tr><td>Derecho de exportación</td><td><strong>0%</strong>, pero fijado por el <strong>Decreto 1034/2020</strong>, no por la ley: el Ejecutivo lo puede cambiar</td></tr>
</table></div>
<span class="warn">El bono de la Ley 27.506 es <strong>intransferible</strong>. En otros regímenes de promoción los bonos suelen ser transferibles: no confundirlos.</span>`,
      },
    ],
  },
];
