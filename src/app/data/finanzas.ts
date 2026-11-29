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
</table></div>`,
      },
      {
        title: 'Sistema de valor y cuellos de botella',
        html: `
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
<p>Pueden ser <strong>temporales o permanentes</strong>.</p>`,
      },
      {
        title: 'Cadena de valor de una EBT deep tech',
        html: `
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
<span class="warn"><strong>Rentabilidad ≠ margen.</strong> La rentabilidad compara la ganancia con el <strong>costo</strong> o la inversión; el margen la compara con el <strong>precio</strong> o las ventas. Con los mismos números, la rentabilidad siempre da más alta que el margen.</span>`,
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
<span class="formula big">VF = VP · (1 + i)<sup>n</sup> &nbsp;⟺&nbsp; VP = VF / (1 + i)<sup>n</sup></span>`,
      },
      {
        title: 'Interés simple y compuesto',
        widget: 'interes',
        html: `
<div class="tablewrap"><table>
<tr><th></th><th>Interés simple</th><th>Interés compuesto</th></tr>
<tr><td>Idea</td><td>Los intereses <strong>no</strong> se suman al capital: siempre trabaja el capital original</td><td>Cada período los intereses <strong>se suman al capital</strong> y también generan intereses</td></tr>
<tr><td>Valor futuro</td><td><span class="formula">VF = P · (1 + i · n)</span></td><td><span class="formula">VF = P · (1 + i)<sup>n</sup></span></td></tr>
<tr><td>Interés</td><td><span class="formula">I = P · i · n</span></td><td><span class="formula">I = VF − P</span></td></tr>
<tr><td>Crecimiento</td><td>Lineal</td><td>Exponencial</td></tr>
</table></div>
<p>El ejemplo de la clase: 10.000 euros al 10% anual durante 30 años. Con interés simple llegan a 40.000; con compuesto, a unos 174.500.</p>
<span class="tip">En el primer período dan lo mismo. La diferencia aparece después y crece cada vez más rápido.</span>`,
      },
      {
        title: 'TNA, TEA y tasas equivalentes',
        widget: 'tasas',
        html: `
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
<span class="tip">Dos tasas nominales distintas son <strong>equivalentes</strong> cuando, al pasarlas a tasa efectiva en un mismo período, dan el mismo valor. Para comparar alternativas, siempre hay que llevarlas a la misma tasa efectiva.</span>`,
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
<p>Para pasar de una <strong>tasa nominal</strong> a la tasa del período se <strong>divide</strong> por el número de capitalizaciones. Hacer lo mismo entre dos <strong>tasas efectivas</strong> de distinto plazo está <strong>mal</strong>, porque hay capitalizaciones dentro del período.</p>
<span class="formula big">TEA = (1 + TE<sub>x</sub>)<sup>Y</sup> − 1 &nbsp;⟺&nbsp; TE<sub>x</sub> = (1 + TEA)<sup>1/Y</sup> − 1</span>
<p><em>TE<sub>x</sub></em> es la tasa equivalente de un período e <em>Y</em> la cantidad de veces que ese período entra en un año.</p>
<span class="warn">Una TEA del 60% <strong>no</strong> es 5% mensual. Es (1,60)<sup>1/12</sup> − 1 = <strong>3,99%</strong> mensual. Las tasas efectivas se convierten con potencias, no con regla de tres.</span>`,
      },
      {
        title: 'Flujos múltiples, anualidades y perpetuidades',
        html: `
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
</ul>`,
      },
      {
        title: 'Devolución de préstamos: los cuatro sistemas',
        widget: 'loan',
        html: `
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
<span class="warn">El sistema <strong>directo</strong> es engañoso: como calcula el interés sobre la deuda original y no sobre el saldo, permite publicar una tasa más baja que la que realmente se paga.</span>`,
      },
      {
        title: 'Refinanciación de préstamos',
        html: `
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
<p>Con inflación hay que revisar el cálculo de las tasas. La tasa efectiva es "<strong>nominal respecto de la inflación</strong>"; para saber cuánto se gana de verdad hay que calcular la <strong>tasa real</strong>.</p>
<span class="formula big">(1 + i<sub>nominal</sub>) = (1 + i<sub>real</sub>) · (1 + inflación) &nbsp;⟹&nbsp; i<sub>real</sub> = (1 + i<sub>nominal</sub>) / (1 + inflación) − 1</span>
<span class="warn">Es un error calcular la tasa real como <strong>tasa efectiva − inflación</strong>. Esa resta solo vale como aproximación cuando la inflación ronda el 1% o 2% anual.</span>
<p><strong>Tipo de cambio.</strong> Una inversión en moneda local puede atraer por su rendimiento alto y, en el mismo período, el tipo de cambio puede subir mucho. El resultado: una <strong>ganancia en pesos</strong> que, dividida por el tipo de cambio del final, da <strong>menos dólares que al principio</strong>.</p>
<p><em>Ejemplo:</em> invertís $1.000.000 con el dólar a $1.000 (USD 1.000). Ganás 40% y terminás con $1.400.000, pero el dólar subió 60%, a $1.600. Tenés USD 875: perdiste 12,5% en dólares.</p>`,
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
<span class="warn">Un VAN positivo no significa que el proyecto tenga la mayor ganancia contable: significa que agrega valor <strong>después</strong> de considerar el costo de oportunidad (la TREMA).</span>`,
      },
      {
        title: 'Capital de trabajo operativo (KTOP)',
        html: `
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
<p>El <strong>flujo de fondos (cash flow)</strong> es un documento contable-financiero que mide los movimientos de efectivo y sus variaciones en un período. Su objetivo es controlar la situación financiera y garantizar que en todo período haya efectivo, evitando el <strong>bache o quiebre de caja</strong>.</p>
<p>Los flujos de un proyecto de inversión cumplen dos condiciones:</p>
<ol>
<li>Todos los valores son <strong>dinero en efectivo</strong> y están ubicados en la <strong>fecha</strong> en que se produce el ingreso o el egreso.</li>
<li>Todos los valores son <strong>marginales</strong>: si un ingreso o egreso va a ocurrir igual, se haga o no el proyecto, no forma parte del flujo.</li>
</ol>
<p><strong>Enfoque descendente:</strong> primero se calcula el impuesto a las ganancias con los cuadros de resultados proyectados y después se arma el flujo de fondos: ventas, luego costos y al final impuestos. Existen también el enfoque <strong>ascendente</strong> y el <strong>fiscal</strong>.</p>
<span class="warn"><strong>Flujo de fondos ≠ resultado contable.</strong> La amortización baja el resultado (y por eso el impuesto), pero no es una salida de caja: aparece en el Cuadro de Resultados y no en el flujo.</span>`,
      },
      {
        title: 'Ejemplo de la clase: del resultado al VAN',
        widget: 'van',
        html: `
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
<p>Las <em>F<sub>t</sub></em> son los flujos <strong>descontados</strong> (traídos al año 0), y su suma es el precio P<sub>0</sub>. Se suele preferir una duration <strong>corta</strong>, porque el baricentro de los ingresos queda más cerca del bolsillo. Pero si se sabe que las tasas van a <strong>bajar</strong>, conviene una duration <strong>larga</strong>.</p>`,
      },
      {
        title: 'Acciones: PER y modelo de Gordon',
        html: `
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
];
