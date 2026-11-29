import { Section } from './types';

export const FINANZAS: Section[] = [
  /* ================================================================ */
  {
    slug: 'valor',
    title: 'Cadena de valor y rentabilidad',
    short: 'Cadena de valor',
    icon: '⛓️',
    color: '#7ee787',
    tag: 'Clase 17/09 · Valor',
    tagline: '¿Cómo sabe una empresa si está ganando o perdiendo en cada paso de lo que hace?',
    topics: [
      {
        title: 'Cadena de valor',
        html: `
<p>Una empresa no crea valor de una sola vez: lo va sumando a lo largo de muchas actividades. La <strong>cadena de valor</strong> de Michael Porter las ordena para poder analizarlas una por una y preguntarse, en cada eslabón, cuánto cuesta y cuánto valor le suma al cliente. Ahí aparecen las oportunidades: un eslabón caro que el cliente no valora se puede achicar; uno que el cliente valora mucho se puede reforzar.</p>
<p>Las actividades <strong>primarias</strong> son las que tocan directamente el producto: conseguir los insumos (logística interna), producir (operaciones), entregar (logística externa), vender (marketing y ventas) y atender después de la venta (servicio). Las de <strong>apoyo</strong> no tocan el producto pero hacen que todo lo anterior funcione: infraestructura de la empresa, recursos humanos, desarrollo tecnológico y compras.</p>
<p>La <strong>cadena de valor</strong> es un concepto de Michael Porter ("Ventaja competitiva", 1985): el conjunto de actividades que una empresa realiza para <strong>crear, producir y entregar</strong> un producto o servicio a sus clientes.</p>
<p>Sirve para entender <strong>cómo se generan los costos y el valor en cada etapa</strong>, y así detectar mejoras y ventajas competitivas. La pregunta de la clase: pensando en Mercado Libre, ¿en qué parte de su proceso crea más valor?</p>
<div class="tablewrap"><table>
<tr><th>Tipo de actividad</th><th>Qué son</th><th>Ejemplos</th></tr>
<tr><td>Primarias</td><td>Las directamente involucradas en crear y entregar el producto o servicio</td><td>Insumos y proveedores, operaciones, logística y entrega, ventas y marketing, servicio y soporte</td></tr>
<tr><td>De apoyo</td><td>Las que respaldan a las primarias y hacen eficiente toda la cadena</td><td>I+D y tecnología, recursos humanos, finanzas, infraestructura</td></tr>
</table></div>
<div class="flow"><span>Proveedores e insumos</span><span>Operaciones</span><span>Logística y entrega</span><span>Ventas y marketing</span><span>Servicio y soporte</span></div>
<p>Al optimizar las actividades, la empresa puede <strong>crear un producto de mayor valor</strong> o <strong>reducir costos</strong>.</p>
<div class="tablewrap"><table>
<tr><th>Estrategia</th><th>En qué consiste</th><th>Ejemplo</th></tr>
<tr><td>Liderazgo en costos</td><td>Reducir costos en las actividades de la cadena sin sacrificar calidad</td><td>AWS: infraestructura barata a escala</td></tr>
<tr><td>Diferenciación</td><td>Mejorar las actividades para ofrecer algo único que los clientes valoren</td><td>Apple: diseño + ecosistema</td></tr>
<tr><td>Enfoque</td><td>Especializarse en un segmento y optimizar la cadena para ese nicho</td><td>Un SaaS de nicho, como software de gestión para clínicas</td></tr>
</table></div>
<span class="tip">En los parciales: "¿cuál es una actividad de apoyo?" → <strong>la gestión de recursos humanos</strong>. Producción, ventas, logística de salida y atención al cliente son primarias.</span>
<p>Las tres estrategias de Porter son caminos excluyentes para competir. El <strong>liderazgo en costos</strong> es ser el más barato sin sacrificar calidad (como muchos productos industriales chinos). La <strong>diferenciación</strong> es ofrecer algo único por lo que el cliente paga más: se gana margen y un público fiel, pero se le vende a menos gente. El <strong>enfoque</strong> es especializarse en un nicho y atenderlo mejor que nadie. Una práctica que la cátedra menciona aparte es el <strong>dumping</strong>: vender por debajo del costo durante un tiempo para sacar a la competencia del mercado.</p>`,
      },
      {
        title: 'Sistema de valor y cuellos de botella',
        html: `
<p>Ninguna empresa crea valor sola. Sus proveedores tienen su propia cadena de valor, y también sus distribuidores y sus clientes. El <strong>sistema de valor</strong> es la conexión de todas esas cadenas: el ecosistema de negocios en el que la empresa está metida. Mejorar el sistema puede valer tanto como mejorar la propia cadena, por ejemplo trabajando con los proveedores para bajar costos, innovando junto con socios o integrando lo que dicen los clientes.</p>
<p>El <strong>sistema de valor</strong> es la interconexión entre las cadenas de valor de varias empresas que trabajan juntas: la empresa principal, sus proveedores, distribuidores y otros actores. Abarca todo el <strong>ecosistema de negocios</strong> que influye en la capacidad de una empresa para ofrecer valor.</p>
<ul>
<li><strong>Colaboración estratégica:</strong> trabajar con proveedores para mejorar la calidad o reducir costos.</li>
<li><strong>Innovación compartida:</strong> crear productos o soluciones tecnológicas con socios.</li>
<li><strong>Optimización logística:</strong> mejorar la distribución para reducir tiempos y costos de entrega.</li>
<li><strong>Satisfacción del cliente:</strong> integrar su retroalimentación en toda la cadena.</li>
</ul>
<p>Un <strong>cuello de botella</strong> es una limitación en un proceso que ralentiza o detiene el flujo de trabajo. Tiene tres características:</p>
<ol>
<li><strong>Limitación en la capacidad:</strong> una etapa tiene menos capacidad o velocidad que las anteriores o posteriores.</li>
<li><strong>Reducción del rendimiento general:</strong> la eficiencia del proceso completo la fija el ritmo del cuello de botella, aunque otras etapas sean más rápidas.</li>
<li><strong>Acumulación:</strong> el trabajo se junta antes de la etapa limitada, lo que puede causar sobrecarga o interrupciones.</li>
</ol>
<p>Pueden ser <strong>temporales o permanentes</strong>.</p>
<p>Un <strong>cuello de botella</strong> es la etapa más lenta de un proceso, y es la que marca el ritmo de todo lo demás: de nada sirve que el desarrollo sea rapidísimo si las pruebas tardan una semana, porque el trabajo se acumula esperando. Se reconocen por tres síntomas: una etapa con menos capacidad que las otras, el rendimiento total limitado por esa etapa y la acumulación de trabajo antes de ella. Pueden ser temporales o permanentes, y aparecer en cualquier parte de la cadena, incluida la comunicación con el cliente.</p>
<span class="tip">En los parciales, un cuello de botella son "limitaciones o restricciones de un proceso que ralentizan el flujo de trabajo, reduciendo la eficiencia general". No es un depósito ni una etapa que ya funciona al máximo y no se puede mejorar.</span>`,
      },
      {
        title: 'Cadena de valor de una EBT deep tech',
        html: `
<p>En una EBT deep tech (biotecnología, materiales, espacial) la cadena de valor es distinta a la de una empresa tradicional: el eslabón más largo y caro es la <strong>investigación y desarrollo</strong>, que puede durar años antes de que haya algo para vender. Por eso el financiamiento, la propiedad intelectual y la relación con universidades y laboratorios ocupan un lugar central.</p>
<div class="tablewrap"><table>
<tr><th>Rol o equipo</th><th>Qué hace</th></tr>
<tr><td>CEO (y eventualmente CFO, CTO)</td><td>Encabeza la empresa, toma las decisiones estratégicas y lidera la visión</td></tr>
<tr><td>Directorio</td><td>Los fundadores pueden ocupar roles clave en la dirección y la toma de decisiones</td></tr>
<tr><td>I+D</td><td>Investiga y desarrolla tecnologías avanzadas: científicos, ingenieros, investigadores, desarrolladores</td></tr>
<tr><td>Ingeniería</td><td>Convierte la tecnología de I+D en productos</td></tr>
<tr><td>Ventas y marketing</td><td>Comercialización, adquisición de clientes y expansión del mercado</td></tr>
<tr><td>Operaciones</td><td>Logística, cadena de suministro, producción</td></tr>
<tr><td>Finanzas y administración</td><td>Finanzas, contabilidad, recursos humanos, gestión legal y regulatoria</td></tr>
<tr><td>Servicio al cliente y soporte técnico</td><td>Atención posterior a la venta</td></tr>
</table></div>`,
      },
      {
        title: 'Rentabilidad, margen, punto de equilibrio y ROI',
        widget: 'breakeven',
        html: `
<p>La <strong>rentabilidad</strong> es la capacidad de un negocio de generar ganancias en relación con lo que se puso. Responde a la pregunta "¿cuánto gané comparado con lo que invertí?". Vender mucho no garantiza ser rentable: si los costos crecen más que las ventas, se puede facturar más y ganar menos.</p>
<p>Los factores que la mueven son los costos, las ventas, el precio y el margen, la productividad, el uso de deuda y la inflación (que puede hacer parecer rentable algo que no lo es en términos reales).</p>
<p><strong>¿Una empresa que vende mucho siempre es rentable?</strong> No: hay que comparar los ingresos con todos los costos.</p>
<div class="tablewrap"><table>
<tr><th>Indicador</th><th>Fórmula</th><th>Ejemplo de la clase</th></tr>
<tr><td>Ganancia neta</td><td><span class="formula">Ingresos − Costos totales</span></td><td>Mantenimiento de servidores: $10.000 − $7.000 = $3.000 por cliente</td></tr>
<tr><td>Rentabilidad</td><td><span class="formula">Ganancia neta / Costos totales × 100</span></td><td>3.000 / 7.000 = <strong>42,86%</strong>: por cada peso invertido ganás 42,86 centavos</td></tr>
<tr><td>Rentabilidad unitaria</td><td><span class="formula">(Precio − Costo unitario) / Costo unitario × 100</span></td><td>Lo mismo, mirado por unidad vendida</td></tr>
<tr><td>Margen</td><td><span class="formula">Ganancia / Precio de venta × 100</span></td><td>3.000 / 10.000 = 30%</td></tr>
<tr><td>Punto de equilibrio</td><td><span class="formula">Costos fijos / (Precio unitario − Costo variable unitario)</span></td><td>App SaaS: 10.000 / (10 − 2) = <strong>1.250 usuarios</strong></td></tr>
<tr><td>ROI</td><td><span class="formula">Ganancia neta / Inversión total × 100</span></td><td>(25.000 − 15.000) / 15.000 = <strong>66,67%</strong></td></tr>
</table></div>
<span class="warn"><strong>Rentabilidad ≠ margen.</strong> La rentabilidad compara la ganancia con el <strong>costo</strong> o la inversión; el margen la compara con el <strong>precio</strong> o las ventas. Con los mismos números, la rentabilidad siempre da más alta que el margen.</span>
<p>El <strong>punto de equilibrio</strong> es la cantidad que hay que vender para que los ingresos cubran todos los costos: por debajo se pierde, por encima se gana. En una EBT de software es una métrica clave, porque casi todos los costos son fijos (sueldos, infraestructura) y cada usuario extra cuesta poco: una vez superado el punto de equilibrio, la ganancia crece muy rápido.</p>
<p>El <strong>ROI</strong> compara la ganancia con la inversión total, y sirve para decidir entre alternativas: entre dos proyectos con el mismo riesgo, conviene el de mayor ROI. Un ROI negativo significa que el proyecto destruye valor.</p>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'costos',
    title: 'Costos: master class de Fernando Dos Santos',
    short: 'Costos',
    icon: '🧾',
    color: '#ffa657',
    tag: 'Master class',
    tagline: 'Qué es un costo, en qué se diferencia de un gasto y de una inversión, y cómo se clasifican. Lo toman los parciales.',
    topics: [
      {
        title: 'Costo, valor, precio y beneficio',
        html: `
<p><em>Esta sección sale de los apuntes de alumnos de 2024 y 2025 sobre la master class de costos. Los parciales de 2023 y 2024 la preguntan.</em></p>
<div class="tablewrap"><table>
<tr><th>Concepto</th><th>Qué es</th></tr>
<tr><td><strong>Valor</strong></td><td>La estimación o percepción que cada persona le da a un producto o servicio. Es subjetivo.</td></tr>
<tr><td><strong>Precio</strong></td><td>El dinero que el consumidor paga para obtenerlo.</td></tr>
<tr><td><strong>Costo</strong></td><td>El dinero que la empresa invierte para diseñar, producir, vender y distribuir el producto.</td></tr>
<tr><td><strong>Beneficio</strong></td><td>La diferencia entre el precio de venta y el costo.</td></tr>
</table></div>
<p><strong>Costo:</strong> el <strong>sacrificio económico y necesario</strong> para obtener un producto determinado. Si un sacrificio no se puede expresar en dinero, no es costo. Todo costo tiene una cuota de subjetividad.</p>
<span class="tip">El precio no sale del costo: lo pone lo que el cliente <strong>valora</strong> y lo que paga el mercado. El costo marca el piso por debajo del cual se pierde plata.</span>
<p><strong>Contabilidad de costos:</strong> es parte de la contabilidad <strong>administrativa</strong> (para decidir puertas adentro), no de la financiera (para terceros). Sirve para calcular costos unitarios, valuar inventarios, fijar políticas de precio, calcular utilidades, planear compras, producción, recursos y financiamiento, y tomar decisiones racionales.</p>
<p><strong>Objeto de costo:</strong> cualquier cosa de la que se quiere saber cuánto cuesta: un producto, un servicio, un proyecto, un cliente o un área. Es la definición general de contabilidad de costos; los apuntes de la charla no la transcriben, pero el parcial de 2024 la pregunta.</p>
<p><strong>Tipos de empresa:</strong> de <strong>servicios</strong> (prestan asesoramiento o apoyo), <strong>comerciales</strong> (compran y revenden sin transformar) y <strong>manufactureras</strong> (transforman materia prima).</p>`,
      },
      {
        title: 'Costo, gasto e inversión',
        html: `
<div class="tablewrap"><table>
<tr><th></th><th>Qué es</th><th>Dónde se ve</th></tr>
<tr><td><strong>Gasto</strong></td><td>Bienes y servicios <strong>adquiridos</strong> para la actividad. Se asocia al momento de la compra.</td><td>Estado de resultados</td></tr>
<tr><td><strong>Costo</strong></td><td>El gasto <strong>consumido en la producción</strong>. Se asocia al momento en que entra al proceso productivo.</td><td>Se <strong>capitaliza</strong> en el balance (por ejemplo, en el valor del inventario)</td></tr>
<tr><td><strong>Inversión</strong></td><td>Un gasto que se consume a lo largo de <strong>varios ejercicios</strong></td><td>Activo (bienes de uso), que se amortiza</td></tr>
</table></div>
<span class="warn"><strong>Respuesta de parcial:</strong> "los costos se capitalizan en el balance, mientras que los gastos se reflejan en el estado de resultados".</span>
<ul>
<li><strong>Costo vs inversión:</strong> los diferencia el <strong>tiempo</strong>. Un costo es una inversión de corto plazo y una inversión es un costo de largo plazo. La materia prima se transforma y se vende rápido; una propiedad tarda en devolver la utilidad.</li>
<li>Ejemplo: el flete es un costo, pero comprar un camión para hacer los fletes es una inversión para bajar ese costo.</li>
<li>La función de <strong>producción</strong> genera costos; la de <strong>administración</strong> y la de <strong>comercialización</strong> generan gastos.</li>
</ul>
<p><strong>Amortización</strong> (sentido económico): la pérdida de valor de un bien de uso por el paso del tiempo o por el uso. Se descuenta antes de calcular el impuesto a las ganancias, así que <strong>baja el impuesto</strong> aunque no salga plata. ARCA (ex AFIP) fija las pautas para amortizar.</p>`,
      },
      {
        title: 'Clasificación de los costos',
        widget: 'costos',
        html: `
<div class="tablewrap"><table>
<tr><th>Criterio</th><th>Tipos</th><th>Ejemplo EBT</th></tr>
<tr><td><strong>Variabilidad</strong> (con el volumen)</td><td><strong>Variables</strong> (proporcionales a lo producido) · <strong>fijos</strong> (no cambian con lo producido) · <strong>semifijos</strong> o mixtos</td><td>Comisión por venta (variable) · alquiler de la oficina (fijo) · comedor según cantidad de empleados (semifijo)</td></tr>
<tr><td><strong>Comportamiento</strong> (rastreabilidad)</td><td><strong>Directos</strong> (se pueden rastrear a un producto) · <strong>indirectos</strong></td><td>Sueldo de un dev asignado a un proyecto (directo) · electricidad de la oficina (indirecto)</td></tr>
<tr><td><strong>Función</strong></td><td>De <strong>producción</strong> (se consideran costo) · de <strong>operación</strong>: administración y ventas (se consideran gasto)</td><td>Desarrolladores (producción) · RR.HH., legales, comercialización (operación)</td></tr>
<tr><td><strong>Acumulación</strong></td><td>Por <strong>órdenes de trabajo</strong> (la demanda antecede a la oferta: se hace a pedido) · por <strong>proceso</strong> (la oferta antecede a la demanda: en serie o continuo)</td><td>Desarrollo a medida (órdenes) · SaaS para muchos clientes (proceso)</td></tr>
<tr><td><strong>Tiempo</strong></td><td><strong>Históricos</strong> (pasado) · <strong>reales</strong> (período actual) · <strong>predeterminados</strong> (estimados a futuro con los anteriores)</td><td>Presupuesto del año que viene (predeterminado)</td></tr>
</table></div>
<span class="warn">Directo o indirecto depende de <strong>respecto de qué</strong>: la escoba para limpiar la oficina es un costo directo del área de mantenimiento, pero indirecto para el producto.</span>
<p>Respuestas tomadas en parciales: <strong>"directo: pago de salarios de trabajadores; indirecto: suministros de oficina"</strong>. Los <strong>costos de operación</strong> son los que "incluyen gastos administrativos y de ventas". Un ejemplo de <strong>costo fijo</strong> es el software de gestión, que se paga igual venda lo que venda.</p>`,
      },
      {
        title: 'El triángulo de hierro',
        html: `
<p>Todo proyecto se mueve entre tres restricciones. Si se toca una, se mueven las otras, y en el medio queda la <strong>calidad</strong>.</p>
<div class="tablewrap"><table>
<tr><th>Vértice</th><th>Qué es</th></tr>
<tr><td><strong>Alcance</strong></td><td>Características y funcionalidades</td></tr>
<tr><td><strong>Costo</strong></td><td>Recursos y presupuesto</td></tr>
<tr><td><strong>Tiempo</strong></td><td>Planificación y plazos</td></tr>
</table></div>
<span class="tip">Si el cliente pide más funcionalidades (alcance) con el mismo plazo, sube el costo. Si recorta el presupuesto, hay que reducir el alcance o estirar los plazos. Si no se ajusta nada, lo que cae es la calidad.</span>
<span class="warn">No confundir con el <strong>Triángulo de Sábato</strong> (Estado, empresas, sistema científico), que es del ecosistema de innovación.</span>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'tiempo',
    title: 'Valor tiempo del dinero y tasas',
    short: 'Valor tiempo y tasas',
    icon: '⏳',
    color: '#ffa657',
    tag: 'PPT Clase 10 · Finanzas',
    tagline: 'Por qué un peso hoy vale más que uno mañana, interés simple y compuesto, TNA y TEA.',
    topics: [
      {
        title: 'Finanzas y objetivo de la empresa',
        html: `
<p>Para las finanzas, una empresa es una máquina que genera <strong>flujos de dinero</strong> a lo largo del tiempo: plata que entra (+) y plata que sale (−). El valor de la empresa es lo que valen hoy todos esos flujos futuros. Por eso la pregunta financiera central no es "¿cuánto gano este año?" sino "¿cuánto vale la empresa?".</p>
<p>Las <strong>finanzas</strong> estudian cómo se obtiene y se administra el dinero (el capital): financiación, inversión, ahorro, tasas de interés y valor tiempo del dinero.</p>
<ul>
<li>Se trabaja con <strong>flujos netos de efectivo</strong> que van hacia (+) y desde (−) la empresa. Con esos flujos se calcula el <strong>valor de la empresa</strong>.</li>
<li>El objetivo de la empresa es <strong>maximizar su valor</strong>, y las decisiones se toman en función de eso.</li>
</ul>
<span class="formula big">V = Σ FF<sub>t</sub> / (1 + costo del dinero)<sup>t</sup></span>
<p>El <strong>costo del dinero</strong> es el <strong>costo de oportunidad</strong> perdido por estar en este negocio y no en otro del mismo riesgo.</p>
<span class="warn">Maximizar la <strong>utilidad</strong> no sirve como objetivo, por tres razones: el período de referencia es ambiguo, no considera el <strong>riesgo</strong> de esa utilidad y deja afuera los <strong>negocios futuros</strong>.</span>`,
      },
      {
        title: 'Valor del dinero en el tiempo',
        html: `
<p>Todo el bloque de finanzas se apoya en una sola idea: <strong>un peso hoy vale más que un peso mañana</strong>. No es solo por la inflación. Aunque los precios no cambiaran, con el peso de hoy se puede invertir y tener más mañana, se evita el riesgo de no cobrarlo y se puede usar para algo que se necesita ahora.</p>
<p>Por eso no se pueden sumar pesos de distintos momentos como si fueran lo mismo. $100 hoy y $100 dentro de un año son cantidades distintas, y para compararlas hay que llevarlas a un mismo momento con una <strong>tasa de interés</strong>. Esa es la herramienta que se usa en todo lo que sigue: préstamos, proyectos, bonos y acciones.</p>
<p><strong>Un peso hoy vale más que un peso mañana.</strong> Las razones:</p>
<ol>
<li>Puedo <strong>invertirlo</strong> y generar un rendimiento, así que mañana valdrá más.</li>
<li>Al peso de hoy no lo afectan <strong>la inflación ni el riesgo</strong> de mañana.</li>
<li>Me permite <strong>satisfacer una necesidad</strong> o un deseo hoy.</li>
</ol>
<ul>
<li><strong>Valor nominal:</strong> el valor del dinero en un momento determinado, sin considerar tasa de interés, inflación, tipo de cambio ni otras variables.</li>
<li><strong>Valor tiempo del dinero:</strong> el valor que tiene en cuenta que una misma suma vale más hoy que en el futuro, porque hoy se la puede poner a rendir.</li>
<li><strong>Tasa de interés:</strong> el <strong>costo del dinero</strong> en un período. También mide el <strong>riesgo</strong> de una inversión: a mayor riesgo, mayor tasa.</li>
</ul>
<span class="formula big">VF = VP · (1 + i)<sup>n</sup> &nbsp;⟺&nbsp; VP = VF / (1 + i)<sup>n</sup></span>
<p>El <strong>valor nominal</strong> es un dato incompleto: no dice nada del momento ni del lugar. No es lo mismo USD 100 hoy que hace cien años, ni USD 100 en Argentina que en Hong Kong. El valor tiempo del dinero corrige lo primero.</p>`,
      },
      {
        title: 'Interés simple y compuesto',
        widget: 'interes',
        html: `
<p>La diferencia entre los dos está en qué pasa con los intereses que se van ganando. En el <strong>interés simple</strong>, los intereses no se suman al capital: siempre se calcula la tasa sobre el monto original, y la plata crece en línea recta. En el <strong>interés compuesto</strong>, los intereses se suman al capital y empiezan a generar intereses propios: es el "interés sobre interés", y la plata crece de forma exponencial.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Interés simple</th><th>Interés compuesto</th></tr>
<tr><td>Idea</td><td>Los intereses <strong>no</strong> se suman al capital: siempre trabaja el capital original</td><td>Cada período los intereses <strong>se suman al capital</strong> y también generan intereses</td></tr>
<tr><td>Valor futuro</td><td><span class="formula">VF = P · (1 + i · n)</span></td><td><span class="formula">VF = P · (1 + i)<sup>n</sup></span></td></tr>
<tr><td>Interés</td><td><span class="formula">I = P · i · n</span></td><td><span class="formula">I = VF − P</span></td></tr>
<tr><td>Crecimiento</td><td>Lineal</td><td>Exponencial</td></tr>
</table></div>
<p>El ejemplo de la clase: 10.000 euros al 10% anual durante 30 años. Con interés simple llegan a 40.000; con compuesto, a unos 174.500.</p>
<span class="tip">En el primer período dan lo mismo. La diferencia aparece después y crece cada vez más rápido.</span>
<span class="tip">En los parciales: en interés <strong>simple</strong>, los intereses al cabo de n períodos son <strong>la sumatoria de los intereses de cada período</strong>. En interés <strong>compuesto</strong>, son <strong>la diferencia entre el valor futuro y el valor presente</strong>.</span>
<p>Con plazos cortos la diferencia es chica, pero con plazos largos se vuelve enorme. Por eso el interés compuesto es la herramienta para cualquier decisión de más de un período, y por eso las deudas que no se pagan crecen tan rápido.</p>`,
      },
      {
        title: 'TNA, TEA y tasas equivalentes',
        widget: 'tasas',
        html: `
<p>Un banco puede decir "pagamos 40% anual", pero eso no alcanza para saber cuánto se gana: depende de cada cuánto se capitalizan los intereses. La <strong>TNA</strong> (tasa nominal anual) es la tasa que se anuncia y aparece en los contratos, pero no dice cuántas veces se capitaliza. La <strong>TEA</strong> (tasa efectiva anual) es la que realmente se paga o se cobra en un año, con todas las capitalizaciones incluidas.</p>
<p>Cuanto más seguido se capitaliza, más alta es la TEA respecto de la TNA, porque los intereses empiezan a ganar intereses antes. Con capitalización anual, las dos coinciden.</p>
<ul>
<li><strong>TNA (Tasa Nominal Anual):</strong> la que se declara en las operaciones financieras, en la documentación legal y con fines comerciales. Su problema es que da información <strong>incompleta</strong>: no dice cuántas veces se capitalizan los intereses en el año.</li>
<li><strong>TEA (Tasa Efectiva Anual):</strong> incluye la cantidad de capitalizaciones del año. Es la tasa que <strong>realmente pagamos o cobramos</strong>, y la que interesa conocer.</li>
</ul>
<span class="formula big">i<sub>período</sub> = TNA / m &nbsp;&nbsp;·&nbsp;&nbsp; TEA = (1 + TNA/m)<sup>m</sup> − 1</span>
<p><em>m</em> es la cantidad de veces que los intereses se capitalizan en el año: mensual = 12, trimestral = 4, anual = 1.</p>
<div class="tablewrap"><table>
<tr><th>Plazo fijo</th><th>Tasa del período</th><th>TEA</th></tr>
<tr><td>TNA 16% con capitalización trimestral</td><td>16% / 4 = 4%</td><td>(1,04)<sup>4</sup> − 1 = <strong>16,99%</strong></td></tr>
<tr><td>TNA 15,8% con capitalización mensual</td><td>15,8% / 12 = 1,317%</td><td>(1,01317)<sup>12</sup> − 1 = <strong>17,00%</strong></td></tr>
</table></div>
<span class="tip">Dos tasas nominales distintas son <strong>equivalentes</strong> cuando, al pasarlas a tasa efectiva en un mismo período, dan el mismo valor. Para comparar alternativas, siempre hay que llevarlas a la misma tasa efectiva.</span>
<span class="warn">"Capitalización trimestral" significa capitalizar <strong>cada</strong> 3 meses, o sea <strong>4 veces por año</strong>, no 3. Es el error más común en los ejercicios.</span>
<span class="tip">En los parciales, la tasa <strong>efectiva</strong> es la que "incluye la cantidad de veces que los intereses se capitalizan en un período". Para comparar préstamos o inversiones, siempre hay que pasar todo a tasa efectiva del mismo período.</span>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'prestamos',
    title: 'Flujos, anualidades y préstamos',
    short: 'Anualidades y préstamos',
    icon: '🏦',
    color: '#56d4dd',
    tag: 'PPT Clase 11 · Finanzas',
    tagline: 'Convertir tasas, mover flujos en el tiempo y los cuatro sistemas para devolver un préstamo.',
    topics: [
      {
        title: 'Cómo pasar de una tasa equivalente a otra',
        html: `
<p>Dos tasas son <strong>equivalentes</strong> si, aplicadas al mismo capital durante el mismo tiempo, dan el mismo resultado. Un 1% mensual y un 12,68% anual son equivalentes: depositar $100 doce meses al 1% mensual da lo mismo que un año al 12,68%. Pasar de una a otra es necesario cada vez que se comparan opciones con plazos distintos, como un préstamo con tasa mensual contra otro con tasa anual.</p>
<p>Para pasar de una <strong>tasa nominal</strong> a la tasa del período se <strong>divide</strong> por el número de capitalizaciones. Hacer lo mismo entre dos <strong>tasas efectivas</strong> de distinto plazo está <strong>mal</strong>, porque hay capitalizaciones dentro del período.</p>
<span class="formula big">TEA = (1 + TE<sub>x</sub>)<sup>Y</sup> − 1 &nbsp;⟺&nbsp; TE<sub>x</sub> = (1 + TEA)<sup>1/Y</sup> − 1</span>
<p><em>TE<sub>x</sub></em> es la tasa equivalente de un período e <em>Y</em> la cantidad de veces que ese período entra en un año.</p>
<span class="warn">Una TEA del 60% <strong>no</strong> es 5% mensual. Es (1,60)<sup>1/12</sup> − 1 = <strong>3,99%</strong> mensual. Las tasas efectivas se convierten con potencias, no con regla de tres.</span>`,
      },
      {
        title: 'Flujos múltiples, anualidades y perpetuidades',
        html: `
<p>En la vida real casi nunca hay un solo pago: un préstamo se devuelve en cuotas, un alquiler se cobra todos los meses, un proyecto genera plata durante años. Para saber cuánto vale hoy un conjunto de pagos, se lleva cada uno al presente con la tasa y se suman. Si los pagos tienen una forma regular, hay fórmulas que ahorran el trabajo.</p>
<p><strong>Flujos de efectivo múltiples:</strong> para conocer el valor presente o futuro de un flujo con importes y signos distintos, se llevan <strong>todos los importes a la fecha buscada</strong> y se suman algebraicamente. Es simple pero tedioso.</p>
<p>Una <strong>anualidad</strong> es un flujo múltiple que cumple cuatro condiciones:</p>
<ol>
<li>Todas las cuotas son <strong>iguales</strong>.</li>
<li>Todas están separadas por la <strong>misma distancia</strong> de tiempo.</li>
<li>Todas tienen el <strong>mismo signo</strong>.</li>
<li>Todas tienen la <strong>misma tasa</strong>.</li>
</ol>
<span class="formula big">VP = C · F &nbsp;&nbsp;con&nbsp;&nbsp; F = [1 − (1 + i)<sup>−n</sup>] / i</span>
<ul>
<li><em>C</em> es la cuota y <em>F</em> el <strong>Factor</strong>. El Factor siempre es <strong>menor que n</strong>: traer n cuotas al presente vale menos que sumarlas.</li>
<li>Valor futuro de una anualidad vencida: <span class="formula">VF = C · [(1 + i)<sup>n</sup> − 1] / i</span>.</li>
<li><strong>Perpetuidad:</strong> una anualidad con n que tiende a infinito: <span class="formula">VP = C / i</span>.</li>
</ul>
<p>La fórmula de la anualidad es la que se usa para calcular la cuota de un préstamo por sistema francés y para valuar los cupones de un bono. La de la perpetuidad parece teórica, pero es la base del modelo de Gordon para valuar acciones: una empresa que paga dividendos indefinidamente se valúa como una perpetuidad.</p>`,
      },
      {
        title: 'Devolución de préstamos: los cuatro sistemas',
        widget: 'loan',
        html: `
<p>Un préstamo es una operación en la que alguien presta dinero y el otro se compromete, por un documento legal, a devolverlo en ciertas cuotas, con cierto interés, en cierto plazo y con penalidades si no cumple. Cada cuota tiene dos partes: la <strong>amortización</strong>, que es la devolución del capital, y el <strong>interés</strong>, que es el costo de haber usado la plata.</p>
<span class="warn">La amortización de un préstamo (devolver capital) no tiene nada que ver con la amortización contable (la pérdida de valor de un bien de uso). Es la misma palabra para dos cosas distintas.</span>
<p>Un <strong>préstamo</strong> es una operación en la que un ente presta dinero a otro, que se compromete a devolverlo mediante un documento legal que fija cuotas, intereses, plazo y penalidades. Cada <strong>cuota (C)</strong> tiene dos partes:</p>
<span class="formula big">Cuota = Amortización (A) + Interés (I)</span>
<p>La <strong>amortización</strong> devuelve el capital prestado; el <strong>interés</strong> es el costo de ese dinero. La clase ve cuatro formas de devolverlo: el <strong>sistema francés</strong>, el <strong>sistema alemán</strong>, el <strong>sistema bullet</strong> y el <strong>sistema directo</strong>.</p>
<div class="tablewrap"><table>
<tr><th>Sistema</th><th>Cuota</th><th>Amortización</th><th>Intereses</th><th>Fórmulas</th><th>Dónde se usa</th></tr>
<tr><td>Francés</td><td>Constante</td><td>Creciente</td><td>Sobre saldos (decrecientes)</td><td>C = P / F · I<sub>k</sub> = saldo · i · A<sub>k</sub> = C − I<sub>k</sub></td><td>El más frecuente</td></tr>
<tr><td>Alemán</td><td>Decreciente</td><td>Constante</td><td>Sobre saldos (decrecientes)</td><td>A = P / n · I<sub>k</sub> = saldo · i · C<sub>k</sub> = A + I<sub>k</sub></td><td>Préstamos entre empresas</td></tr>
<tr><td>Bullet</td><td>Solo interés, y todo el capital al final</td><td>Toda en la última cuota</td><td>Sobre saldos (siempre todo el préstamo)</td><td>C = P · i · última: P + P · i</td><td>Grandes negocios que cobran todo junto al final</td></tr>
<tr><td>Directo</td><td>Constante</td><td>Constante</td><td>Sobre la <strong>deuda original</strong> (constantes)</td><td>C = P / n + P · i</td><td>"Efectivo rápido"</td></tr>
</table></div>
<span class="warn">El sistema <strong>directo</strong> es engañoso: como calcula el interés sobre la deuda original y no sobre el saldo, permite publicar una tasa más baja que la que realmente se paga.</span>
<ul>
<li><strong>Francés:</strong> cuota constante. Al principio casi toda la cuota es interés y al final casi toda es capital. Es el más usado (créditos hipotecarios, personales), y si se deja de pagar al principio duele más, porque todavía se debe casi todo el capital.</li>
<li><strong>Alemán:</strong> se devuelve siempre la misma cantidad de capital, así que el interés (y la cuota) baja con el tiempo. Se usa mucho entre empresas. Como se devuelve capital más rápido, se paga menos interés total y refinanciar es menos costoso.</li>
<li><strong>Bullet:</strong> durante el plazo solo se pagan intereses, y el capital se devuelve entero al final. Se usa en grandes negocios donde la plata entra toda junta al final (y es como funcionan muchos bonos).</li>
<li><strong>Directo:</strong> el interés se calcula siempre sobre la deuda original, aunque ya se haya devuelto parte. Es el de las financieras de "efectivo rápido" y el más caro: si hay que refinanciar, se siguen pagando intereses sobre el total.</li>
</ul>
<span class="tip">En los parciales: el alemán y el directo tienen los dos <strong>amortización constante</strong>; el directo calcula intereses sobre el capital inicial y el alemán sobre saldos; por eso el alemán tiene cuota <strong>decreciente</strong> y el directo, <strong>constante</strong>.</span>`,
      },
      {
        title: 'Refinanciación de préstamos',
        html: `
<p>Refinanciar es renegociar una deuda que no se puede pagar como estaba pactada. El método es siempre el mismo: se calcula cuánto se debe en el momento en que se dejó de pagar y esa deuda se trata como un <strong>préstamo nuevo</strong>, que puede tener otro sistema de devolución, otra tasa y otro plazo.</p>
<p>Si se interrumpen los pagos, hay que calcular <strong>cuál es la deuda a esa fecha</strong>: se trae a ese instante todo lo que se había pactado pagar desde el default hasta la fecha final. Esa suma se trata como un <strong>préstamo nuevo</strong>, eventualmente con otro sistema, otra tasa y otros plazos.</p>
<div class="tablewrap"><table>
<tr><th>Sistema</th><th>Qué pasa si hay que refinanciar</th></tr>
<tr><td>Francés</td><td>Al principio se pagó <strong>poca amortización</strong>, que es lo que realmente cancela el préstamo</td></tr>
<tr><td>Alemán</td><td>Para un mismo período se pagó <strong>más amortización</strong> que en el francés</td></tr>
<tr><td>Bullet</td><td>Mucho más costosa: <strong>nunca se paga amortización</strong> hasta la última cuota</td></tr>
<tr><td>Directo</td><td>La más costosa de todas: siempre se pagan intereses sobre el <strong>total</strong> de la deuda</td></tr>
</table></div>
<span class="tip">Cuanto menos capital se amortizó, más cara es la refinanciación.</span>`,
      },
      {
        title: 'Tasas, inflación y tipo de cambio',
        widget: 'tasas-real',
        html: `
<p>Una tasa de interés alta no significa ganar mucho si la inflación es todavía más alta. La tasa efectiva es <strong>nominal respecto de la inflación</strong>: dice cuántos pesos más se tienen, no cuántas cosas más se pueden comprar. Para eso está la <strong>tasa real</strong>, que descuenta la inflación. Si es negativa, el ahorro pierde poder de compra aunque los pesos crezcan.</p>
<p>Con inflación hay que revisar el cálculo de las tasas. La tasa efectiva es "<strong>nominal respecto de la inflación</strong>"; para saber cuánto se gana de verdad hay que calcular la <strong>tasa real</strong>.</p>
<span class="formula big">(1 + i<sub>nominal</sub>) = (1 + i<sub>real</sub>) · (1 + inflación) &nbsp;⟹&nbsp; i<sub>real</sub> = (1 + i<sub>nominal</sub>) / (1 + inflación) − 1</span>
<span class="warn">Es un error calcular la tasa real como <strong>tasa efectiva − inflación</strong>. Esa resta solo vale como aproximación cuando la inflación ronda el 1% o 2% anual.</span>
<p><strong>Tipo de cambio.</strong> Una inversión en moneda local puede atraer por su rendimiento alto y, en el mismo período, el tipo de cambio puede subir mucho. El resultado: una <strong>ganancia en pesos</strong> que, dividida por el tipo de cambio del final, da <strong>menos dólares que al principio</strong>.</p>
<p><em>Ejemplo:</em> invertís $1.000.000 con el dólar a $1.000 (USD 1.000). Ganás 40% y terminás con $1.400.000, pero el dólar subió 60%, a $1.600. Tenés USD 875: perdiste 12,5% en dólares.</p>
<p>Lo mismo pasa con el tipo de cambio: si una inversión en pesos rinde 50% pero el dólar sube 70%, medida en dólares se perdió plata. Para una EBT que cobra en dólares y paga sueldos en pesos, la relación entre inflación y tipo de cambio es parte del margen del negocio.</p>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'proyectos',
    title: 'Evaluación de proyectos, bonos y acciones',
    short: 'Proyectos, bonos y acciones',
    icon: '📈',
    color: '#d2a8ff',
    tag: 'PPT Clase 9 · Finanzas',
    tagline: 'VAN, TREMA, flujo de fondos y cómo se valúa un bono o una acción.',
    topics: [
      {
        title: 'Evaluación de proyectos: VAN y TREMA',
        html: `
<p>Un <strong>proyecto</strong> es cualquier decisión de invertir plata hoy para obtener más plata en el futuro: lanzar un producto, abrir un mercado, comprar una máquina para bajar costos o reemplazar equipos. Evaluarlo es responder si conviene hacerlo, y la herramienta es el <strong>VAN</strong>.</p>
<p>El VAN lleva todos los flujos del proyecto al presente con la <strong>TREMA</strong> (la tasa mínima que los inversores aceptarían, porque es lo que podrían ganar en otra inversión del mismo riesgo) y los suma. Si da positivo, el proyecto deja a la empresa más rica que la mejor alternativa: <strong>agrega valor</strong>. Si da cero, es indistinto. Si da negativo, destruye valor.</p>
<p><strong>Evaluar un proyecto</strong> es analizar la adquisición de un activo que va a generar dinero: un producto o servicio nuevo, una reducción de costos, el reemplazo de máquinas. Se parte de una propuesta, se la evalúa y se decide hacerla o no. Si el proyecto es beneficioso, <strong>la organización pasa a valer más</strong> que antes.</p>
<ul>
<li><strong>VAN (Valor Actual Neto):</strong> la herramienta típica de decisión. Es una magnitud <strong>en pesos</strong>; si es positiva, el proyecto agrega valor a la empresa.</li>
<li><strong>TREMA (Tasa REquerida Mínima Aceptable):</strong> el rendimiento mínimo para llevar adelante el proyecto. Sale de conocer qué otras alternativas de inversión tiene la organización: es su costo de oportunidad.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Mirada</th><th>Fórmula</th><th>Qué responde</th></tr>
<tr><td>Valor</td><td><span class="formula">VAN = Σ F<sub>t</sub> / (1 + r)<sup>t</sup></span></td><td>¿Cuánto valor agrega? (en pesos)</td></tr>
<tr><td>Rendimiento</td><td><span class="formula">Σ F<sub>t</sub> / (1 + r)<sup>t</sup> = 0 → r = TIR</span></td><td>¿A qué tasa rinde el proyecto?</td></tr>
<tr><td>Tiempo</td><td><span class="formula">Σ<sub>t ≤ x</sub> F<sub>t</sub> / (1 + r)<sup>t</sup> = 0 → x</span></td><td>¿Cuándo se recupera la inversión?</td></tr>
</table></div>
<p>En la suma, F<sub>0</sub> es la inversión inicial, con signo negativo.</p>
<div class="tablewrap"><table>
<tr><th>Resultado</th><th>Decisión</th></tr>
<tr><td class="ok-c">VAN &gt; 0</td><td>El proyecto agrega valor: en principio se acepta</td></tr>
<tr><td>VAN = 0</td><td>Es indiferente frente a la alternativa de inversión</td></tr>
<tr><td class="no-c">VAN &lt; 0</td><td>Destruye valor: en principio se rechaza</td></tr>
</table></div>
<span class="warn">Un VAN positivo no significa que el proyecto tenga la mayor ganancia contable: significa que agrega valor <strong>después</strong> de considerar el costo de oportunidad (la TREMA).</span>
<p>El VAN no es lo único que importa. El <strong>tiempo de recupero</strong> también pesa: cuanto más tarda un proyecto en devolver la inversión, más riesgoso es, porque el futuro lejano es más incierto. Y a veces hay motivos no financieros para hacer un proyecto (la imagen de la marca, una apuesta estratégica), aunque el VAN no lo justifique por sí solo.</p>
<span class="tip">En los parciales: un VAN igual a cero significa que el proyecto <strong>le es indistinto</strong> a la organización.</span>`,
      },
      {
        title: 'Capital de trabajo operativo (KTOP)',
        html: `
<p>Un proyecto no solo necesita plata para comprar máquinas: también necesita plata para funcionar día a día. Si se vende a 60 días y se paga a proveedores a 30, durante un mes hay que financiar la diferencia. Esa plata inmovilizada en la operación es el <strong>capital de trabajo operativo</strong>, y se trata como una inversión más del proyecto: se pone al principio y se recupera (total o parcialmente) al final.</p>
<p>El <strong>KTOP</strong> es el capital necesario para financiar las <strong>operaciones diarias</strong> de la empresa, sin contar los elementos financieros y no operativos.</p>
<span class="formula big">KTOP = Activo corriente operativo − Pasivo corriente operativo</span>
<div class="tablewrap"><table>
<tr><th></th><th>Qué incluye</th><th>Qué NO incluye</th></tr>
<tr><td>Activo corriente operativo</td><td>El activo de corto plazo vinculado al ciclo operativo: compra, producción y venta</td><td>Caja, bancos e inversiones (son activos financieros)</td></tr>
<tr><td>Pasivo corriente operativo</td><td>El pasivo de corto plazo que surge de la operación diaria</td><td>Préstamos financieros y deudas bancarias</td></tr>
</table></div>
<span class="warn"><strong>KTOP ≠ capital de trabajo total.</strong> El KTOP excluye caja, inversiones y deuda financiera: mide solo la necesidad operativa.</span>`,
      },
      {
        title: 'Flujo de fondos y enfoques',
        html: `
<p>El <strong>flujo de fondos</strong> (cash flow) es el registro de la plata que entra y sale en cada período. A diferencia del Cuadro de Resultados, que registra lo devengado, el flujo de fondos solo registra <strong>efectivo</strong>: una venta a crédito no entra hasta que se cobra. Su objetivo es asegurar que en ningún momento falte plata, es decir, evitar el <strong>quiebre de caja</strong>. Si se prevé uno, hay que cubrirlo con un préstamo o vendiendo algo, y eso también entra en el flujo.</p>
<p>El <strong>flujo de fondos (cash flow)</strong> es un documento contable-financiero que mide los movimientos de efectivo y sus variaciones en un período. Su objetivo es controlar la situación financiera y garantizar que en todo período haya efectivo, evitando el <strong>bache o quiebre de caja</strong>.</p>
<p>Los flujos de un proyecto de inversión cumplen dos condiciones:</p>
<ol>
<li>Todos los valores son <strong>dinero en efectivo</strong> y están ubicados en la <strong>fecha</strong> en que se produce el ingreso o el egreso.</li>
<li>Todos los valores son <strong>marginales</strong>: si un ingreso o egreso va a ocurrir igual, se haga o no el proyecto, no forma parte del flujo.</li>
</ol>
<p><strong>Enfoque descendente:</strong> primero se calcula el impuesto a las ganancias con los cuadros de resultados proyectados y después se arma el flujo de fondos: ventas, luego costos y al final impuestos. Existen también el enfoque <strong>ascendente</strong> y el <strong>fiscal</strong>.</p>
<span class="warn"><strong>Flujo de fondos ≠ resultado contable.</strong> La amortización baja el resultado (y por eso el impuesto), pero no es una salida de caja: aparece en el Cuadro de Resultados y no en el flujo.</span>
<p>La condición de que los valores sean <strong>marginales</strong> deja afuera los <strong>costos hundidos</strong>: si antes de decidir el proyecto se pagó un estudio de mercado, ese gasto ya está hecho, se haga o no el proyecto, así que no entra en el flujo para evaluarlo (aunque sí en el flujo de fondos de la empresa).</p>
<span class="tip">En los parciales: el flujo de fondos de un proyecto debe cumplir que <strong>todos los valores representen dinero en efectivo y sean exclusivos del proyecto</strong>.</span>`,
      },
      {
        title: 'Ejemplo de la clase: del resultado al VAN',
        widget: 'van',
        html: `
<p>Este ejemplo muestra el camino completo: de los datos de un proyecto al resultado contable de cada año, de ahí al flujo de fondos y del flujo al VAN. Lo importante es ver qué se suma y qué se resta en cada paso: la amortización no es salida de plata, pero baja el impuesto; el valor de rezago es plata que vuelve al vender el bien; y el capital de trabajo se recupera al final.</p>
<p><strong>Datos:</strong> vida comercial de 3 años. Inversión en bienes de uso: $1.200 (vida útil técnica y contable de 3 años). Valor de rezago <strong>técnico</strong> $230 y <strong>contable</strong> $120. Ventas $1.500 y costos $700 por año. Inversión en KTOP: $135, que se recupera al 90%. TREMA 10%. Impuesto a las ganancias 30%.</p>
<ul>
<li><strong>Amortización</strong> = (1.200 − 120) / 3 = <strong>$360</strong> por año.</li>
<li><strong>Utilidad por venta del bien de uso</strong> = 230 − 120 = <strong>$110</strong> (se vende por más que su valor contable; paga impuesto).</li>
<li><strong>Recupero del KTOP</strong> = 90% de 135 = $121,50. Los $13,50 que no se recuperan son una pérdida.</li>
</ul>
<div class="tablewrap"><table class="num">
<tr><th>Cuadro de Resultados</th><th>1</th><th>2</th><th>3</th></tr>
<tr><td>Ventas</td><td>1.500,00</td><td>1.500,00</td><td>1.500,00</td></tr>
<tr><td>Costos</td><td class="neg">(700,00)</td><td class="neg">(700,00)</td><td class="neg">(700,00)</td></tr>
<tr><td>Amortizaciones</td><td class="neg">(360,00)</td><td class="neg">(360,00)</td><td class="neg">(360,00)</td></tr>
<tr><td>Utilidad por venta del BU</td><td>0,00</td><td>0,00</td><td>110,00</td></tr>
<tr><td>Utilidad por venta del KTOP</td><td>0,00</td><td>0,00</td><td class="neg">(13,50)</td></tr>
<tr class="tot"><td>Utilidad antes de IG</td><td>440,00</td><td>440,00</td><td>536,50</td></tr>
<tr><td>IG (30%)</td><td class="neg">(132,00)</td><td class="neg">(132,00)</td><td class="neg">(160,95)</td></tr>
<tr class="tot"><td>Utilidad después de IG</td><td>308,00</td><td>308,00</td><td>375,55</td></tr>
</table></div>
<div class="tablewrap"><table class="num">
<tr><th>Flujo de fondos</th><th>0</th><th>1</th><th>2</th><th>3</th></tr>
<tr><td>Inversión en BU</td><td class="neg">(1.200,00)</td><td></td><td></td><td>230,00</td></tr>
<tr><td>Inversión en KTOP</td><td class="neg">(135,00)</td><td></td><td></td><td>121,50</td></tr>
<tr><td>Ventas</td><td></td><td>1.500,00</td><td>1.500,00</td><td>1.500,00</td></tr>
<tr><td>Costos</td><td></td><td class="neg">(700,00)</td><td class="neg">(700,00)</td><td class="neg">(700,00)</td></tr>
<tr><td>IG (30%)</td><td></td><td class="neg">(132,00)</td><td class="neg">(132,00)</td><td class="neg">(160,95)</td></tr>
<tr class="tot"><td>Flujo de fondos</td><td class="neg">(1.335,00)</td><td>668,00</td><td>668,00</td><td>990,55</td></tr>
</table></div>
<span class="formula big">VAN = −1.335 + 668 / 1,1 + 668 / 1,1² + 990,55 / 1,1³ = $568,55</span>
<span class="tip">El flujo usa el valor de rezago <strong>técnico</strong> ($230, lo que entra de verdad a la caja), mientras que el Cuadro de Resultados usa la <strong>utilidad</strong> de esa venta ($110) solo para calcular el impuesto. La amortización no aparece en el flujo.</span>`,
      },
      {
        title: 'Bonos: valuación, cláusulas y duration',
        widget: 'bond',
        html: `
<p>Un <strong>bono</strong> es un préstamo dividido en muchos títulos que se venden a inversores. Quien lo emite (una empresa o un Estado) recibe la plata hoy y promete pagar intereses periódicos (<strong>cupones</strong>) y devolver el capital (<strong>valor nominal</strong>) al vencimiento. Para el emisor es una deuda; para quien lo compra, un activo de <strong>renta fija</strong>, porque los pagos se conocen de antemano.</p>
<p>Los bonos se pueden revender antes de que venzan, y su precio cambia. Cae si aumenta el riesgo de que el emisor no pague, y se mueve <strong>al revés que las tasas de interés</strong>: si suben las tasas del mercado, un bono que paga un cupón fijo se vuelve menos atractivo y su precio baja.</p>
<p><strong>Principio de valuación de activos:</strong> ¿cuánto vale una acción, un bono, un proyecto o una oportunidad de negocio? Se usa la información de <strong>activos similares cuyos precios son conocidos</strong> y se compara.</p>
<p>Un <strong>bono</strong> es un instrumento de <strong>renta fija</strong>: la promesa de dinero que ofrece se conoce de antemano. Es una promesa de pagos en el tiempo que le permite a una organización o a un país financiarse. Está en el <strong>pasivo</strong> de quien lo emite y en el <strong>activo</strong> de quien lo compra.</p>
<span class="formula big">P<sub>0</sub> = C · F + VN / (1 + i)<sup>n</sup> &nbsp;&nbsp;con&nbsp;&nbsp; C = TC · VN</span>
<ul>
<li><em>C</em> son los cupones (tasa cupón × valor nominal), <em>F</em> el Factor de la anualidad y <em>VN</em> el valor nominal.</li>
<li><em>i</em> es la <strong>going rate</strong>: el costo de oportunidad, la tasa que hoy rinde un activo similar.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Cláusula</th><th>Qué permite</th></tr>
<tr><td>Rescatable</td><td>El emisor puede recomprarlo pagando una suma, y el tenedor está obligado a entregarlo. Suele pasar cuando el emisor puede volver a emitir a una tasa cupón menor</td></tr>
<tr><td>Convertible</td><td>El tenedor puede cambiarlo por acciones de la empresa</td></tr>
<tr><td>Exento de impuestos</td><td>Tiene una situación impositiva ventajosa</td></tr>
</table></div>
<p><strong>Duration:</strong> la distancia en el tiempo entre el instante de análisis y el <strong>baricentro de los ingresos</strong> que promete el bono.</p>
<span class="formula big">d = (1·F<sub>1</sub> + 2·F<sub>2</sub> + … + n·F<sub>n</sub>) / Σ F<sub>t</sub> &nbsp;&nbsp;·&nbsp;&nbsp; d ≈ ΔP(%) / Δr(%)</span>
<p>Las <em>F<sub>t</sub></em> son los flujos <strong>descontados</strong> (traídos al año 0), y su suma es el precio P<sub>0</sub>. Se suele preferir una duration <strong>corta</strong>, porque el baricentro de los ingresos queda más cerca del bolsillo. Pero si se sabe que las tasas van a <strong>bajar</strong>, conviene una duration <strong>larga</strong>.</p>
<p>La <strong>duration</strong> es el baricentro de los pagos de un bono: el momento "promedio" en que se cobra. Sirve para comparar bonos y medir su riesgo: cuanto más larga, más tarda en volver la plata y más se mueve el precio cuando cambian las tasas. En general se prefiere una duration corta, salvo que se espere que las tasas bajen, porque entonces los bonos largos son los que más suben.</p>`,
      },
      {
        title: 'Acciones: PER y modelo de Gordon',
        html: `
<p>Una <strong>acción</strong> es una parte del capital de una empresa. A diferencia del bono, no promete nada: es <strong>renta variable</strong>, porque lo que se cobra depende de cómo le vaya a la empresa y de cuánto decida repartir en dividendos. A cambio, da derechos políticos: votar en la asamblea de accionistas y participar de las decisiones.</p>
<p>Valuar una acción es estimar cuánto vale hoy algo cuyos pagos futuros no se conocen. La cátedra presenta dos caminos: comparar con una empresa parecida (el <strong>PER</strong>) o proyectar los dividendos y llevarlos al presente (el <strong>modelo de Gordon</strong>).</p>
<p>Una <strong>acción</strong> es un instrumento de <strong>renta variable</strong>: la promesa de dinero cambia en el tiempo y depende de la performance de la empresa y de cómo reparte sus beneficios. Además da derecho a <strong>votar</strong> en la junta de accionistas y a participar de las decisiones y de los beneficios.</p>
<p><strong>Valuación por comparables (PER):</strong> se toma el índice PER de una empresa muy similar.</p>
<span class="formula big">PER = PPA / UPA &nbsp;&nbsp;con&nbsp;&nbsp; UPA = utilidad neta / cantidad de acciones</span>
<p><em>PPA</em> es el precio por acción y <em>UPA</em> la utilidad por acción. Entonces el precio estimado es <span class="formula">PPA = PER comparable × UPA propia</span>.</p>
<span class="warn">El precio de mercado <strong>no tiene por qué coincidir</strong> con el valor de la acción en los libros contables. Puede ser mayor o menor, según las expectativas futuras.</span>
<p><strong>Modelo de Gordon:</strong> el precio es el valor presente de los dividendos pronosticados. Si se proyectan al infinito con una tasa de crecimiento constante <em>g</em>:</p>
<span class="formula big">P<sub>0</sub> = D<sub>1</sub> / (r<sub>s</sub> − g)</span>
<p><em>D<sub>1</sub></em> es el dividendo esperado del próximo período y <em>r<sub>s</sub></em> la tasa de rendimiento que el inversor requiere para invertir en esa acción: una suerte de costo de oportunidad. Hace falta que r<sub>s</sub> &gt; g.</p>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'maslaton',
    title: 'Mercados financieros: master class de Carlos Maslatón',
    short: 'Master class Maslatón',
    icon: '💹',
    color: '#ffa657',
    tag: 'Master class',
    tagline: 'Los cuatro activos, cómo funcionan los mercados, short selling, apalancamiento y cómo detectar un esquema Ponzi.',
    topics: [
      {
        title: 'Los cuatro activos financieros',
        html: `
<p><em>Sale de los apuntes de alumnos de 2024 y 2025 sobre la charla. El 1° parcial de 2025 preguntó: "¿Cuáles son los 4 activos más importantes que mencionó Maslatón?"</em></p>
<div class="tablewrap"><table>
<tr><th>Activo</th><th>Qué es</th><th>Detalles de la charla</th></tr>
<tr><td><strong>1. Acciones</strong></td><td>Participaciones en el capital de una empresa</td><td>Oferta pública y suscripción, market cap, opciones (call y put), short selling y apalancamiento. Ejemplo: YPF tiene unos 393 millones de acciones.</td></tr>
<tr><td><strong>2. Mercaderías</strong> (commodities)</td><td>Bienes físicos que se comercian en mercados globales</td><td>Ejemplo: compra y venta de soja. Sobre ellos también se arman productos financieros.</td></tr>
<tr><td><strong>3. Bonos</strong></td><td>Instrumentos de deuda de renta fija, emitidos por gobiernos y empresas</td><td>Se presta dinero a cambio de un interés fijo.</td></tr>
<tr><td><strong>4. Monedas</strong></td><td>Las divisas y su tipo de cambio</td><td>El mercado de monedas moderno empieza en <strong>1971</strong>, cuando EE.UU. abandona la convertibilidad del dólar en oro y se pasa de tipos de cambio fijos a <strong>flotantes</strong>. Hay muchas formas de negociarlas. <strong>Bitcoin</strong> (emitido por primera vez en 2009) es la criptomoneda más grande.</td></tr>
</table></div>
<span class="tip">Para el parcial: <strong>acciones, mercaderías (commodities), bonos y monedas</strong>.</span>
<p><strong>Economía ≠ finanzas</strong>, según el ejemplo de la charla: las finanzas hablan solo de <strong>flujos de dinero</strong> y miran el corto plazo; la economía incluye bienes y servicios y mira más largo. Si te despiden con una buena indemnización, estás <strong>financieramente bien</strong> pero <strong>económicamente mal</strong>. Si te acaban de contratar bien pago por 10 años, estás económicamente bien pero financieramente mal, porque todavía no cobraste.</p>`,
      },
      {
        title: 'Mercados, short selling y apalancamiento',
        html: `
<div class="tablewrap"><table>
<tr><th>Mercado</th><th>Qué pasa ahí</th></tr>
<tr><td><strong>Primario</strong></td><td>Se <strong>emiten</strong> los activos financieros. Se verifican liquidez y solvencia, las calificadoras valúan, y agentes autorizados los colocan. Es el primer filtro.</td></tr>
<tr><td><strong>Secundario</strong></td><td>Se <strong>negocian</strong> los activos ya emitidos, con oferta y demanda: cotización, trading, especulación.</td></tr>
</table></div>
<span class="warn">No son cosas separadas: van de la mano. <strong>El mercado secundario valida al primario</strong>, porque nadie compra en la emisión algo que después no pueda vender.</span>
<ul>
<li><strong>Vender acciones vs endeudarse:</strong> emitir acciones junta capital sin tomar deuda, pero si se venden de más se pierde el control de la propia empresa. Elegir entre una cosa y otra "es más un arte que una ciencia".</li>
<li><strong>Market cap</strong> (capitalización bursátil): lo que vale una empresa en bolsa, es decir, el precio de la acción por la cantidad de acciones. Cambia con la oferta y la demanda.</li>
<li><strong>Opciones:</strong> un <strong>call</strong> da el derecho (no la obligación) a <strong>comprar</strong> a un precio fijado; un <strong>put</strong>, el derecho a <strong>vender</strong>. Las empresas suelen dar a sus empleados opciones para comprar acciones.</li>
<li><strong>Short selling</strong> (venta en corto): vender un activo que <strong>no se tiene</strong>, tomándolo prestado (y pagando interés por el préstamo), apostando a que baja. Si se vende a $10 y se recompra a $8, se ganan $2 menos el interés; si sube, se pierde.</li>
<li><strong>Apalancamiento</strong> (leverage): endeudarse para financiar una operación, apostando a ganar más de lo que cuesta la deuda. Más crédito y menos capital propio = más apalancamiento y más riesgo.</li>
</ul>
<p>Para Maslatón, un mercado <strong>sin apalancamiento ni short selling no se mueve</strong>: sin riesgo no hay inversiones con posibilidad de ganancia. El problema aparece cuando se forman <strong>burbujas</strong> con riesgo que no está respaldado por hechos reales.</p>
<ul>
<li><strong>Riesgo país:</strong> cuántos <strong>puntos básicos</strong> por encima de los bonos del Tesoro de EE.UU. rinden los bonos de un país (100 puntos = 1%). Cuanto más alto, más le cuesta al país renovar su deuda.</li>
<li><strong>Corrida bancaria:</strong> cuando todos van a retirar del banco una plata que el banco no tiene (prestó la mayor parte de los depósitos).</li>
<li><strong>Patrón oro:</strong> cada billete estaba respaldado por oro, lo que limitaba la emisión. Se abandonó porque sin emisión es muy difícil enfrentar crisis como una deflación.</li>
<li><strong>Bitcoin:</strong> emisión decreciente; se estima que el último se emitirá alrededor de 2140.</li>
<li>Un gran accionista no puede vender todo de golpe porque movería el precio: muchas veces <strong>alquila</strong> sus acciones.</li>
</ul>`,
      },
      {
        title: 'Esquema Ponzi',
        html: `
<p>Pregunta del 1° parcial de 2024: <strong>"¿Cuáles son las 3 características principales para detectar un esquema Ponzi?"</strong></p>
<ol>
<li><strong>Captación de fondos</strong> del público.</li>
<li><strong>Promesa de resultados</strong> (rendimientos garantizados, algo que en un mercado real nadie puede prometer).</li>
<li><strong>Falsificación de documentos</strong> (estados y resultados inventados).</li>
</ol>
<p>Es un <strong>fraude</strong>: engaño y desplazamiento de fondos. Los rendimientos de los primeros se pagan con la plata de los que entran después, hasta que deja de entrar gente.</p>
<p><strong>No pierde solo el estafado: distorsiona la macroeconomía.</strong> El estafado gasta como si tuviera la plata que cree tener, los negocios que le venden creen tener ingresos que no son reales, y así en cadena.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Apalancamiento</th><th>Esquema Ponzi</th></tr>
<tr><td>Información</td><td>Verídica</td><td>Falsa</td></tr>
<tr><td>Consentimiento</td><td>El inversor <strong>elige</strong> tomar el riesgo</td><td>El estafado no consiente: le mienten</td></tr>
<tr><td>Qué es</td><td>Una decisión financiera riesgosa y legal</td><td>Una estafa</td></tr>
</table></div>`,
      },
    ],
  },
];
