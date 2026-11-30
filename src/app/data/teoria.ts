import { Section } from './types';

/*
 * Respuestas teóricas modelo para las preguntas que más se repiten en los
 * primeros parciales (análisis de 6 exámenes 2025–2026). Ordenadas por
 * frecuencia: primero lo que entró en los 6, al final lo que entró una sola vez.
 */

export const TEORIA: Section[] = [
  {
    slug: 'teoria',
    title: 'Teoría para el 1° parcial: las preguntas que siempre se toman',
    short: 'Teoría para el parcial',
    icon: '🎓',
    color: '#7ee787',
    tag: 'Repaso · ordenado por frecuencia',
    tagline: 'Respuestas teóricas completas, como para escribirlas en el examen, ordenadas por cuántas veces aparecieron en los últimos 6 parciales.',
    topics: [
      /* ============================ En los 6 exámenes ============================ */
      {
        title: '★ 6 de 6 · Tasa de interés: definición, riesgo y costo de oportunidad',
        html: `
<p><em>Cómo se pregunta: "Defina conceptualmente a la tasa de interés" o en opción múltiple "La tasa de interés es…" (la respuesta es "todas": costo del dinero, medida del riesgo y forma de medir el costo de oportunidad).</em></p>
<p><strong>Definición.</strong> La tasa de interés es el <strong>costo del dinero en un período de tiempo determinado</strong>: el precio que paga quien usa dinero ajeno y lo que cobra quien lo presta. Se expresa como un porcentaje del capital por período (por ejemplo, 3% mensual o 40% anual). El interés es el monto que resulta de aplicar esa tasa: <span class="formula">I = C · i</span> para un período.</p>
<p><strong>Por qué existe.</strong> Porque el dinero tiene <strong>valor en el tiempo</strong>: un peso hoy vale más que un peso mañana. Quien presta resigna tres cosas: la posibilidad de usar ese dinero ahora, la posibilidad de invertirlo en otra cosa y la seguridad de tenerlo (corre el riesgo de no cobrarlo y de que la inflación lo desvalorice). La tasa compensa esas tres renuncias.</p>
<p><strong>Relación con el costo de oportunidad.</strong> El costo de oportunidad es lo mejor a lo que se renuncia al elegir una alternativa. La tasa de interés es la forma de <strong>medirlo en dinero</strong>: si con un plazo fijo se gana 30% anual, cualquier proyecto que se haga con esa plata tiene un costo de oportunidad del 30%, porque es lo que se deja de ganar. Por eso, al evaluar proyectos se usa como tasa de descuento la TREMA, que es justamente el rendimiento de la mejor alternativa de igual riesgo.</p>
<p><strong>Relación con el riesgo.</strong> La tasa también es una <strong>medida del riesgo</strong> de una inversión: <strong>a mayor riesgo, mayor tasa</strong>. Quien presta a alguien con más probabilidad de no pagar exige una tasa más alta para compensar esa posibilidad. Por eso un bono de un país con mucho riesgo paga más que uno del Tesoro de EE.UU. (la diferencia es el <strong>riesgo país</strong>), y por eso una startup consigue crédito más caro que una empresa establecida.</p>
<p><strong>Componentes que conviene nombrar en el examen:</strong></p>
<ul>
<li><strong>Tasa nominal (TNA):</strong> la que se anuncia; no dice cuántas veces se capitaliza.</li>
<li><strong>Tasa efectiva (TEA, TEM):</strong> la que realmente se paga o cobra, con las capitalizaciones incluidas.</li>
<li><strong>Tasa real:</strong> la efectiva descontada la inflación; mide cuánto poder de compra se gana. <span class="formula">1 + r = (1 + i) / (1 + π)</span>.</li>
<li><strong>Tasa activa y pasiva:</strong> la activa es la que cobra un banco cuando presta; la pasiva, la que paga por los depósitos. La diferencia (spread) es el margen del banco.</li>
</ul>
<span class="tip"><strong>Respuesta corta para el examen:</strong> la tasa de interés es el costo del dinero en un período determinado. Refleja el valor tiempo del dinero, mide el costo de oportunidad de usar el capital en una alternativa y no en otra, y funciona como medida del riesgo: a mayor riesgo de la inversión, mayor es la tasa que se exige.</span>`,
      },
      {
        title: '★ 6 de 6 · Sistemas de préstamo: Francés, Alemán, Bullet y Directo',
        widget: 'loanshapes',
        html: `
<p><em>Cómo se pregunta: "Desarrolle las características de los sistemas Francés y Alemán, con ecuaciones y gráficos" o "calcule las cuotas, amortizaciones e intereses". En los 6 exámenes apareció al menos el francés y el alemán.</em></p>
<p><strong>Qué es un préstamo.</strong> Es una operación financiera por la que un ente presta una suma de dinero (el capital, <strong>P</strong>) y el otro se compromete, mediante un documento legal, a devolverla en un plazo, con un interés y con penalidades si no cumple. Cada <strong>cuota</strong> (C) tiene dos partes:</p>
<span class="formula big">Cuota = Amortización + Interés &nbsp;·&nbsp; C<sub>t</sub> = A<sub>t</sub> + I<sub>t</sub></span>
<ul>
<li>La <strong>amortización</strong> (A) es la parte que devuelve capital: baja la deuda.</li>
<li>El <strong>interés</strong> (I) es el costo de usar el dinero: se calcula sobre el <strong>saldo</strong> que se debe (salvo en el directo).</li>
<li>La suma de todas las amortizaciones es el capital: <span class="formula">Σ A<sub>t</sub> = P</span>.</li>
</ul>
<span class="warn">La amortización de un préstamo (devolver capital) no es la amortización contable (pérdida de valor de un bien de uso).</span>
<div class="tablewrap"><table>
<tr><th>Sistema</th><th>Amortización</th><th>Interés</th><th>Cuota</th><th>Ecuaciones</th></tr>
<tr><td><strong>Francés</strong></td><td>Creciente</td><td>Decreciente, sobre saldo</td><td><strong>Constante</strong></td><td><span class="formula">C = P / F</span> con <span class="formula">F = [1 − (1+i)<sup>−n</sup>] / i</span> · <span class="formula">I<sub>t</sub> = Saldo<sub>t−1</sub> · i</span> · <span class="formula">A<sub>t</sub> = C − I<sub>t</sub></span></td></tr>
<tr><td><strong>Alemán</strong></td><td><strong>Constante</strong></td><td>Decreciente, sobre saldo</td><td>Decreciente</td><td><span class="formula">A = P / n</span> · <span class="formula">I<sub>t</sub> = [P − (t−1)·A] · i</span> · <span class="formula">C<sub>t</sub> = A + I<sub>t</sub></span></td></tr>
<tr><td><strong>Bullet</strong> (americano)</td><td>0 hasta el final; todo el capital en la última</td><td>Constante, sobre todo el capital</td><td>Igual al interés; la última incluye el capital</td><td><span class="formula">I<sub>t</sub> = P · i</span> · <span class="formula">A<sub>t</sub> = 0</span> si t &lt; n, <span class="formula">A<sub>n</sub> = P</span></td></tr>
<tr><td><strong>Directo</strong></td><td><strong>Constante</strong></td><td><strong>Constante, sobre la deuda original</strong></td><td><strong>Constante</strong></td><td><span class="formula">A = P / n</span> · <span class="formula">I = P · i</span> · <span class="formula">C = P/n + P·i</span></td></tr>
</table></div>
<p><strong>Ejemplo de la clase:</strong> P = $1.000, i = 10% por período, n = 4.</p>
<div class="tablewrap"><table class="num">
<tr><th>Período</th><th>Francés (I / A / C)</th><th>Alemán (I / A / C)</th><th>Bullet (I / A / C)</th><th>Directo (I / A / C)</th></tr>
<tr><td>1</td><td>100,00 / 215,47 / 315,47</td><td>100 / 250 / 350</td><td>100 / 0 / 100</td><td>100 / 250 / 350</td></tr>
<tr><td>2</td><td>78,45 / 237,02 / 315,47</td><td>75 / 250 / 325</td><td>100 / 0 / 100</td><td>100 / 250 / 350</td></tr>
<tr><td>3</td><td>54,75 / 260,72 / 315,47</td><td>50 / 250 / 300</td><td>100 / 0 / 100</td><td>100 / 250 / 350</td></tr>
<tr><td>4</td><td>28,68 / 286,79 / 315,47</td><td>25 / 250 / 275</td><td>100 / 1.000 / 1.100</td><td>100 / 250 / 350</td></tr>
<tr class="tot"><td>Interés total</td><td>261,88</td><td>250</td><td>400</td><td>400</td></tr>
</table></div>
<p><strong>Características de cada uno (lo que hay que escribir):</strong></p>
<ul>
<li><strong>Francés:</strong> cuota fija, lo que lo hace fácil de presupuestar. Al principio casi toda la cuota es interés y al final casi toda es capital. Es el más usado en créditos personales e hipotecarios. Gráfico: barras de igual altura, con la franja de interés achicándose y la de amortización creciendo.</li>
<li><strong>Alemán:</strong> se devuelve el mismo capital cada período, así que el saldo baja más rápido, el interés cae y la cuota es decreciente. Las primeras cuotas son las más pesadas. Se usa mucho entre empresas. Paga <strong>menos interés total</strong> que el francés porque devuelve capital antes, y si hay que refinanciar duele menos: ya se pagó la mayor parte de los intereses. Gráfico: amortización constante (franja de igual altura) y cuotas que bajan en escalera.</li>
<li><strong>Bullet:</strong> solo se pagan intereses y el capital se devuelve entero al final. Sirve para negocios donde la plata entra toda junta al final de un proyecto, y es como pagan muchos bonos. Es el de mayor riesgo para el prestamista. Gráfico: cuotas bajas e iguales y una última muy alta.</li>
<li><strong>Directo:</strong> el interés se calcula siempre sobre la deuda <strong>original</strong>, aunque ya se haya devuelto parte. Por eso, aunque la tasa diga 10%, el costo efectivo es mucho mayor (en el ejemplo, la tasa que iguala las cuotas con el préstamo es <strong>14,96%</strong>). Es el sistema de las financieras de "efectivo rápido" y el más caro de refinanciar. Gráfico: barras iguales con amortización e interés constantes.</li>
</ul>
<span class="tip"><strong>Comparación para cerrar la respuesta:</strong> del más barato al más caro en intereses: <strong>alemán &lt; francés &lt; bullet = directo</strong>. El bullet y el directo pagan el mismo interés total, pero el directo es peor porque devuelve el capital antes y sigue pagando interés sobre lo que ya devolvió.</span>`,
      },

      /* ============================ En 5 de 6 ============================ */
      {
        title: '★ 5 de 6 · Cuenta corriente: composición y medidas cuando es negativa',
        html: `
<p><em>Cómo se pregunta: "¿Cómo está compuesta la cuenta corriente de un país? Cuando ésta es negativa, ¿qué medidas puede tomar un gobierno en el corto plazo?"</em></p>
<p><strong>Qué es.</strong> La cuenta corriente es una parte de la <strong>balanza de pagos</strong>, el registro de todas las transacciones de un país con el resto del mundo. Mide las divisas que el país <strong>genera o gasta</strong> con su actividad: lo que vende y compra afuera y lo que cobra y paga por usar factores de producción. La otra parte es la <strong>cuenta capital y financiera</strong>, que registra cómo se financia: deuda, inversiones y movimientos de capital. La diferencia entre ambas se refleja en las <strong>reservas</strong> del Banco Central.</p>
<span class="formula big">CC = (X − M) + RF &nbsp;·&nbsp; CC + CKF = ΔR</span>
<p><strong>Composición:</strong></p>
<ul>
<li><strong>Balanza comercial (X − M):</strong> exportaciones menos importaciones de <strong>bienes y servicios</strong>. Incluye la soja que se vende, los autos que se importan, el software que se exporta y el turismo.</li>
<li><strong>Rentas o remuneración neta de factores (RF):</strong> lo que el país cobra del exterior por sus factores de producción menos lo que paga: <strong>intereses</strong> de la deuda, <strong>utilidades y dividendos</strong> que las empresas extranjeras giran a sus casas matrices, y salarios de trabajadores en el exterior.</li>
<li>En las estadísticas oficiales se agregan las <strong>transferencias corrientes</strong> (remesas de familiares, donaciones), que no tienen contrapartida.</li>
</ul>
<p><strong>Qué significa que sea negativa.</strong> El país gasta más divisas de las que genera: importa más de lo que exporta o paga más intereses y dividendos de los que cobra. Esa diferencia tiene que cubrirse de algún lado: con la cuenta capital y financiera (deuda nueva o inversión extranjera que entra) o perdiendo reservas. <strong>No es sostenible en el largo plazo</strong>, porque la deuda y la pérdida de reservas tienen un límite.</p>
<p><strong>Medidas de corto plazo:</strong></p>
<div class="tablewrap"><table>
<tr><th>Tipo</th><th>Medida</th><th>Cómo actúa</th></tr>
<tr><td rowspan="3">Financiar el déficit</td><td>Tomar deuda externa (mercado, FMI, organismos)</td><td>La cuenta financiera cubre la diferencia</td></tr>
<tr><td>Atraer inversión extranjera</td><td>Entran divisas por la cuenta capital</td></tr>
<tr><td>Usar reservas del Banco Central</td><td>Se paga con lo acumulado (ΔR &lt; 0)</td></tr>
<tr><td rowspan="4">Achicar el déficit</td><td>Devaluar (subir el tipo de cambio)</td><td>Encarece importaciones y abarata exportaciones</td></tr>
<tr><td>Restringir importaciones (aranceles, cupos, licencias)</td><td>Baja M</td></tr>
<tr><td>Incentivar exportaciones (bajar retenciones, reintegros)</td><td>Sube X</td></tr>
<tr><td>Enfriar la demanda interna (menos gasto público, tasas más altas)</td><td>Se consume e importa menos</td></tr>
</table></div>
<p>En el <strong>largo plazo</strong>, la solución de fondo es exportar más con <strong>valor agregado</strong>: es el argumento de la cátedra a favor de las EBT, que generan dólares genuinos exportando conocimiento.</p>
<span class="tip"><strong>Respuesta corta:</strong> la cuenta corriente se compone de la balanza comercial (exportaciones menos importaciones de bienes y servicios) y de la remuneración neta de factores (intereses, utilidades y dividendos con el exterior). Si es negativa, en el corto plazo el gobierno puede financiarla con deuda, inversión extranjera o reservas, o reducirla devaluando, limitando importaciones, incentivando exportaciones o enfriando la demanda interna.</span>`,
      },
      {
        title: '★ 5 de 6 · Los 4 activos financieros de Maslatón',
        html: `
<p><em>Cómo se pregunta: "EBT I SA decide diversificar sus inversiones y consulta a Carlos Maslatón. ¿Cuáles son los 4 activos financieros en los que hay que enfocarse según su visión?"</em></p>
<p>Según la charla de Carlos Maslatón, los mercados financieros giran alrededor de cuatro grandes activos:</p>
<ol>
<li><strong>Acciones:</strong> participaciones en el capital de las empresas. Son renta variable: su valor depende del desempeño de la empresa y de las expectativas. Se negocian en bolsas, donde se forma el valor de mercado de la empresa (<strong>market cap</strong> = precio × cantidad de acciones). Sobre ellas se operan opciones (call y put), ventas en corto y apalancamiento.</li>
<li><strong>Mercaderías (commodities):</strong> bienes físicos estandarizados que se comercian en mercados globales, como la soja, el petróleo o el oro. Sobre ellos se construyen productos financieros (por ejemplo, contratos a futuro).</li>
<li><strong>Bonos:</strong> instrumentos de deuda de renta fija emitidos por gobiernos y empresas: el inversor presta dinero a cambio de un interés fijo y la devolución del capital.</li>
<li><strong>Monedas:</strong> las divisas y su tipo de cambio. El mercado de monedas moderno empieza en <strong>1971</strong>, cuando EE.UU. abandona la convertibilidad del dólar en oro y se pasa de tipos de cambio fijos a flotantes. Hoy incluye también las criptomonedas, como Bitcoin (emitido por primera vez en 2009).</li>
</ol>
<p><strong>Para justificar la diversificación:</strong> los cuatro activos responden a riesgos distintos. Las acciones dependen de las empresas, los bonos de la capacidad de pago del emisor y de las tasas, las commodities de la oferta y demanda mundial de bienes, y las monedas de la política económica de cada país. Combinarlos reduce el riesgo total de la cartera.</p>`,
      },

      /* ============================ En 4 de 6 ============================ */
      {
        title: '4 de 6 · Elegir entre bancos: comparar TNA, TEM y TEA',
        html: `
<p><em>Cómo se pregunta: "Tres bancos le ofrecen $2.000.000 a pagar en 3 meses: Banco 1 TNA 12% con capitalización mensual; Banco 2 TEM 1,1%; Banco 3 TEA 13%. ¿Qué banco elige? Justifique analíticamente."</em></p>
<p><strong>Teoría.</strong> Las tasas solo se pueden comparar si están expresadas como <strong>tasa efectiva del mismo período</strong>. La <strong>TNA</strong> (tasa nominal anual) es la que se anuncia, pero no incluye la capitalización: para usarla se divide por la cantidad de capitalizaciones del año, y eso da la tasa efectiva del subperíodo. La <strong>TEA</strong> (tasa efectiva anual) ya incluye todas las capitalizaciones. Dos tasas son <strong>equivalentes</strong> si aplicadas al mismo capital durante el mismo tiempo dan el mismo monto.</p>
<span class="formula big">TE<sub>sub</sub> = TNA / m &nbsp;·&nbsp; (1 + TEA) = (1 + TEM)<sup>12</sup> = (1 + TE<sub>x</sub>)<sup>m</sup></span>
<p><strong>Método:</strong></p>
<ol>
<li>Elegir un período común (conviene el del préstamo: mensual).</li>
<li>Pasar la TNA a efectiva dividiendo por la cantidad de capitalizaciones: 12% / 12 = <strong>1% mensual</strong>.</li>
<li>Pasar la TEA a mensual con potencia, nunca dividiendo: (1,13)<sup>1/12</sup> − 1 = <strong>1,024% mensual</strong>.</li>
<li>Comparar: 1% &lt; 1,024% &lt; 1,1%. Se elige la <strong>menor tasa efectiva</strong> si se pide prestado (la mayor si se invierte).</li>
</ol>
<p>Resultado: <strong>Banco 1</strong>. En TEA, el Banco 1 cobra 12,68%, el 2 cobra 14,03% y el 3 cobra 13%.</p>
<span class="warn"><strong>Los dos errores típicos:</strong> comparar 12% contra 13% contra 1,1% sin convertir, y pasar la TEA a mensual dividiendo por 12 (13% / 12 = 1,083%, que está mal: las tasas efectivas se convierten con potencias).</span>`,
      },
      {
        title: '4 de 6 · Bonos vs acciones: cuadro comparativo',
        html: `
<p><em>Cómo se pregunta: "Haga un cuadro comparativo entre Bonos y Acciones para presentarle al Directorio de EBT I SA."</em></p>
<div class="tablewrap"><table>
<tr><th>Característica</th><th>Bonos</th><th>Acciones</th></tr>
<tr><td>Qué son</td><td>Títulos de <strong>deuda</strong>: un préstamo dividido entre muchos inversores</td><td>Partes del <strong>capital</strong> de una empresa</td></tr>
<tr><td>Tipo de renta</td><td><strong>Fija</strong>: la promesa de pago se conoce de antemano</td><td><strong>Variable</strong>: depende del desempeño de la empresa y de cuánto reparta</td></tr>
<tr><td>Quién los emite</td><td>Empresas y Estados (nacional, provincias, municipios)</td><td>Solo sociedades por acciones (SA, SAS)</td></tr>
<tr><td>Qué cobra el inversor</td><td>Cupones periódicos (TC × VN) y el valor nominal al vencimiento</td><td>Dividendos (si la empresa decide pagarlos) y la eventual suba del precio</td></tr>
<tr><td>Vencimiento</td><td>Tienen fecha de vencimiento</td><td>No vencen</td></tr>
<tr><td>Derechos políticos</td><td>No votan</td><td>Votan en la asamblea y participan de las decisiones</td></tr>
<tr><td>Para el emisor</td><td>Pasivo: hay que devolverlo con intereses</td><td>Patrimonio: no se devuelve, pero se comparte la propiedad</td></tr>
<tr><td>Si la empresa quiebra</td><td>Cobran antes que los accionistas</td><td>Cobran al final, si sobra algo</td></tr>
<tr><td>Valuación</td><td><span class="formula">P<sub>0</sub> = C · F + VN / (1+i)<sup>n</sup></span>, con la going rate</td><td>Gordon: <span class="formula">P<sub>0</sub> = D<sub>1</sub> / (r − g)</span> · Comparables: <span class="formula">PPA = PER × UPA</span></td></tr>
<tr><td>Medida de riesgo</td><td>Duration: cuanto más larga, más sensible a las tasas</td><td>Volatilidad del precio</td></tr>
<tr><td>Riesgo</td><td>Menor: impago del emisor y suba de tasas (el precio se mueve al revés que las tasas)</td><td>Mayor: resultados de la empresa y expectativas del mercado</td></tr>
<tr><td>Rendimiento esperado</td><td>Menor y más previsible</td><td>Mayor, pero incierto</td></tr>
</table></div>
<p><strong>Conclusión para el Directorio:</strong> los bonos convienen para la parte de la cartera que necesita previsibilidad (por ejemplo, plata que se va a usar en un plazo conocido); las acciones, para la parte que puede esperar y tolerar variaciones a cambio de un rendimiento potencial mayor. Una cartera equilibrada combina los dos.</p>`,
      },
      {
        title: '4 de 6 · Cadena de valor: qué es y por qué es importante',
        html: `
<p><em>Cómo se pregunta: "¿Qué es la cadena de valor de una organización y por qué es tan importante?" o, en opción múltiple, cuál es una actividad de apoyo.</em></p>
<p><strong>Definición.</strong> La cadena de valor, concepto de <strong>Michael Porter</strong> (<em>Ventaja competitiva</em>, 1985), es el conjunto de actividades que una empresa realiza para <strong>crear, producir y entregar</strong> un producto o servicio a sus clientes. Descompone a la empresa en actividades para analizar en cada una cuánto cuesta y cuánto valor agrega.</p>
<p><strong>Estructura:</strong></p>
<ul>
<li><strong>Actividades primarias</strong>, directamente involucradas en crear y entregar el producto: logística interna (recibir y almacenar insumos), operaciones (transformarlos en producto), logística externa (entregarlo), marketing y ventas, y servicio de posventa.</li>
<li><strong>Actividades de apoyo</strong>, que respaldan a las primarias y hacen eficiente a toda la cadena: infraestructura de la empresa (dirección, finanzas, legales), gestión de <strong>recursos humanos</strong>, desarrollo tecnológico e I+D, y abastecimiento (compras).</li>
</ul>
<p>La diferencia entre lo que el cliente paga y lo que cuestan todas las actividades es el <strong>margen</strong>.</p>
<p><strong>Por qué es importante:</strong></p>
<ol>
<li>Permite entender <strong>dónde se generan los costos y dónde se crea el valor</strong> en cada etapa.</li>
<li>Ayuda a identificar <strong>áreas de mejora</strong>: actividades caras que el cliente no valora, o cuellos de botella que frenan todo el proceso.</li>
<li>Es la base para elegir una <strong>ventaja competitiva</strong>: reducir costos en la cadena (liderazgo en costos), mejorar las actividades que el cliente valora para ofrecer algo único (diferenciación) o especializar la cadena en un nicho (enfoque).</li>
<li>Al extenderse a proveedores, distribuidores y clientes forma el <strong>sistema de valor</strong>: mejorar las relaciones con ellos también crea valor.</li>
</ol>
<span class="tip"><strong>Para una EBT:</strong> el eslabón que más valor crea suele ser el desarrollo tecnológico (una actividad de apoyo según Porter, pero central en su modelo de negocio). Ejemplo de la clase: en Mercado Libre, el valor está en la plataforma, la logística y el sistema de pagos.</span>`,
      },
      {
        title: '4 de 6 · Elasticidad-precio de la demanda: definición, fórmula y los 5 tipos',
        html: `
<p><em>Cómo se pregunta: "Defina la elasticidad-precio de la demanda, dé su fórmula y explique los distintos tipos", o en opción múltiple "mide la sensibilidad de la cantidad demandada a las variaciones del precio".</em></p>
<p><strong>Definición.</strong> La elasticidad mide la <strong>sensibilidad</strong> de una variable ante cambios en otra. La elasticidad-precio de la demanda mide cuánto varía, en porcentaje, la <strong>cantidad demandada</strong> de un bien cuando su <strong>precio</strong> varía un 1%, manteniendo todo lo demás constante (ceteris paribus). Como es un cociente de porcentajes, no tiene unidades y permite comparar bienes distintos.</p>
<span class="formula big">Ep = %ΔQ / %ΔP = (ΔQ / Q) / (ΔP / P)</span>
<p>Por la ley de la demanda (precio y cantidad se mueven al revés) es <strong>negativa</strong>, y por convención se usa su valor absoluto. Para no depender del punto de partida se usa la <strong>fórmula del punto medio</strong> (elasticidad arco): <span class="formula">Ep = [ΔQ / Q promedio] / [ΔP / P promedio]</span>.</p>
<div class="tablewrap"><table>
<tr><th>Tipo</th><th>Valor</th><th>Qué pasa</th><th>Curva</th><th>Ejemplo</th></tr>
<tr><td><strong>Perfectamente inelástica</strong></td><td>|Ep| = 0</td><td>La cantidad no cambia aunque cambie el precio</td><td>Vertical</td><td>Medicamentos esenciales, insulina</td></tr>
<tr><td><strong>Inelástica</strong></td><td>0 &lt; |Ep| &lt; 1</td><td>La cantidad cambia menos que proporcionalmente</td><td>Empinada</td><td>Electricidad, combustible, pan</td></tr>
<tr><td><strong>Unitaria</strong></td><td>|Ep| = 1</td><td>La cantidad cambia en la misma proporción</td><td>Hipérbola</td><td>Caso teórico</td></tr>
<tr><td><strong>Elástica</strong></td><td>|Ep| &gt; 1</td><td>La cantidad cambia más que proporcionalmente</td><td>Más plana</td><td>Pasajes de avión, ropa de moda, marcas de cereal</td></tr>
<tr><td><strong>Perfectamente elástica</strong></td><td>|Ep| = ∞</td><td>A un precio se vende todo; a uno apenas mayor, nada</td><td>Horizontal</td><td>Competencia perfecta (cercano: frutas y verduras)</td></tr>
</table></div>
<p><strong>De qué depende:</strong> la demanda es más elástica si hay <strong>sustitutos</strong> cercanos, si el bien <strong>no es de primera necesidad</strong>, si pesa mucho en el presupuesto, si el comprador tiene <strong>tiempo</strong> para reaccionar y si el mercado se define de forma estrecha (una marca es más elástica que "gaseosas").</p>
<p><strong>Relación con el ingreso total (facturación = P × Q):</strong></p>
<ul>
<li>Demanda <strong>inelástica</strong>: si sube el precio, <strong>sube</strong> la facturación (la cantidad cae proporcionalmente menos).</li>
<li>Demanda <strong>elástica</strong>: si sube el precio, <strong>baja</strong> la facturación; conviene bajar el precio.</li>
<li>Demanda <strong>unitaria</strong>: la facturación no cambia.</li>
</ul>
<p>Otras elasticidades que se pueden mencionar: la <strong>ingreso</strong> (bienes de lujo, normales e inferiores), la <strong>cruzada</strong> (sustitutos y complementarios) y la <strong>de la oferta</strong>.</p>`,
      },

      /* ============================ En 2 o 3 de 6 ============================ */
      {
        title: '3 de 6 · Estados contables: Balance, Cuadro de Resultados, Diario y Mayor',
        html: `
<p><em>Cómo se pregunta: "Defina Balance y Cuadro de Resultados y cómo se relacionan" o preguntas sobre el Libro Diario y el Libro Mayor.</em></p>
<p><strong>La contabilidad</strong> es la disciplina técnica que produce informes sobre el patrimonio de un ente y su evolución, para la toma de decisiones internas y externas. Registra los hechos económicos (los que modifican el patrimonio) pasados, presentes y proyectados.</p>
<p><strong>Balance (Estado de Situación Patrimonial).</strong> Es una <strong>fotografía</strong> del patrimonio del ente en un <strong>momento determinado</strong> (al cierre del ejercicio). Muestra los bienes y derechos (<strong>Activo</strong>), las obligaciones con terceros (<strong>Pasivo</strong>) y lo que corresponde a los dueños (<strong>Patrimonio Neto</strong>). Está formado por las cuentas <strong>patrimoniales</strong> y cumple la ecuación <span class="formula">Activo = Pasivo + Patrimonio Neto</span>. El activo se ordena por liquidez decreciente y el pasivo por exigibilidad, en corriente (menos de un año) y no corriente. Refleja en qué invirtió la empresa (activo) y cómo lo financió (pasivo y PN).</p>
<p><strong>Cuadro de Resultados (Estado de Resultados, P&amp;L).</strong> Es una <strong>película</strong> de un <strong>período</strong>: muestra las ganancias y pérdidas del ejercicio, presentando primero los ingresos y luego los egresos en cascada (utilidad bruta, de explotación, operativa, antes de impuestos y neta). Está formado por las cuentas <strong>transitorias</strong> de resultado (ingresos y egresos).</p>
<p><strong>Cómo se relacionan.</strong> El resultado final del Cuadro de Resultados (la <strong>utilidad neta</strong>) se incorpora al Balance dentro del <strong>Patrimonio Neto</strong>, en la cuenta "Utilidades del ejercicio" (la única cuenta transitoria que aparece en el Balance). Así, si la empresa ganó, su patrimonio neto crece; si perdió, se achica. El Cuadro de Resultados explica <strong>por qué</strong> cambió el patrimonio entre dos balances. El aspecto <strong>económico</strong> se ve en el Cuadro de Resultados y en Utilidades; el <strong>financiero</strong>, en la cuenta Disponibilidades del Balance.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Libro Diario</th><th>Libro Mayor</th></tr>
<tr><td>Contenido</td><td>Los asientos de las transacciones día a día</td><td>Los movimientos de cada cuenta por separado</td></tr>
<tr><td>Orden</td><td><strong>Cronológico</strong></td><td><strong>Por cuenta</strong> contable</td></tr>
<tr><td>Objetivo</td><td>Control del día a día; base para los demás registros</td><td>Ver la evolución y el <strong>saldo</strong> de cada cuenta y detectar errores</td></tr>
<tr><td>¿Obligatorio?</td><td>Sí</td><td>No</td></tr>
</table></div>
<p><strong>El circuito completo:</strong> hecho económico (documentado) → asiento en el <strong>Libro Diario</strong> por partida doble → pase al <strong>Libro Mayor</strong> → saldos de las cuentas → <strong>Balance</strong> (cuentas patrimoniales) y <strong>Cuadro de Resultados</strong> (cuentas de resultado).</p>`,
      },
      {
        title: '2 de 6 · Análisis económico y financiero de una empresa',
        html: `
<p><em>Cómo se pregunta: "Analice los documentos contables (balance inicial, cuadro de resultados y balance final) y explique la situación económica y financiera de la empresa."</em></p>
<p><strong>Marco teórico.</strong> La situación <strong>económica</strong> es la capacidad de la empresa de generar resultados positivos: se analiza con el Cuadro de Resultados y la evolución del Patrimonio Neto. La situación <strong>financiera</strong> es su capacidad de pagar las obligaciones a medida que vencen: se analiza con la liquidez, la composición del activo y el pasivo corriente y el endeudamiento.</p>
<p><strong>Cómo armar la respuesta:</strong></p>
<ol>
<li><strong>Situación económica:</strong> ¿la utilidad neta es positiva? Calcular el margen bruto (utilidad bruta / ventas), el margen neto (utilidad neta / ventas) y la rentabilidad sobre el patrimonio (ROE = utilidad neta / PN). Mirar si la utilidad bruta es positiva: si no, la actividad principal pierde.</li>
<li><strong>Situación financiera:</strong> comparar las disponibilidades al inicio y al final; calcular la liquidez corriente (activo corriente / pasivo corriente, idealmente &gt; 1) y la inmediata (disponibilidades / pasivo corriente). Mirar si crecieron los créditos por ventas (se vende pero no se cobra) y las deudas de corto plazo.</li>
<li><strong>Estructura y endeudamiento:</strong> pasivo / activo y pasivo / PN. ¿Quién financia a la empresa, los socios o los terceros? ¿La deuda es de corto o de largo plazo?</li>
<li><strong>Conclusión:</strong> combinar los dos aspectos. Los casos típicos son "económicamente bien, financieramente mal" (gana, pero no cobra y no puede pagar), "financieramente bien, económicamente mal" (tiene caja, pero pierde plata) o ambos bien o mal.</li>
</ol>
<p><strong>Reglas que dio la cátedra:</strong> la deuda tiene que ser menor que el activo; la cuenta de deudores no tiene que crecer (es plata vendida que no se cobra y no paga intereses); más del 20% del activo en efectivo es plata ociosa; muchos bienes muy amortizados indican que hay que renovar equipos.</p>
<p>El 1° parcial del 25/10/2024 tiene un caso completo resuelto en <a href="/s/parciales#t2">Parciales reales</a>.</p>`,
      },
      {
        title: '2 de 6 · Diferencia entre lo económico y lo financiero',
        html: `
<p><em>Cómo se pregunta: "Explique la diferencia entre lo económico y lo financiero" o en opción múltiple (la respuesta: lo económico tiene que ver con lo patrimonial y lo financiero con la liquidez).</em></p>
<p><strong>Lo económico</strong> se refiere a la <strong>creación de valor y al patrimonio</strong>: si la empresa gana o pierde, si sus ingresos superan sus costos. Se mide con criterio de <strong>devengado</strong>: los hechos se registran cuando ocurren, aunque todavía no se haya cobrado ni pagado. Se refleja en el Cuadro de Resultados y en la cuenta Utilidades del Patrimonio Neto. Su horizonte es más largo.</p>
<p><strong>Lo financiero</strong> se refiere a la <strong>liquidez</strong>: si hay dinero disponible para pagar las obligaciones cuando vencen. Se mide con criterio de <strong>percibido</strong> (caja): solo cuenta cuando el dinero efectivamente entra o sale. Se refleja en la cuenta Disponibilidades (caja y bancos) y en el flujo de fondos. Su horizonte es el corto plazo.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Económico</th><th>Financiero</th></tr>
<tr><td>Pregunta</td><td>¿La empresa gana?</td><td>¿La empresa puede pagar?</td></tr>
<tr><td>Criterio</td><td>Devengado</td><td>Percibido (caja)</td></tr>
<tr><td>Dónde se ve</td><td>Cuadro de Resultados, cuenta Utilidades</td><td>Disponibilidades, flujo de fondos</td></tr>
<tr><td>Se relaciona con</td><td>Lo patrimonial</td><td>La liquidez</td></tr>
</table></div>
<p><strong>Ejemplos:</strong> una venta a 90 días es económica hoy y financiera en 90 días. Según Maslatón, alguien despedido con una buena indemnización está financieramente bien pero económicamente mal; alguien recién contratado por 10 años está económicamente bien pero financieramente mal hasta que cobre. Una empresa puede ganar plata y quebrar por falta de caja: las empresas no quiebran por perder, quiebran cuando no pueden pagar.</p>
<span class="warn">Opción incorrecta frecuente: "lo económico se refleja en el Balance y lo financiero en el Cuadro de Resultados".</span>`,
      },
      {
        title: '2 de 6 · Tasa de interés real con inflación mensual',
        html: `
<p><em>Cómo se pregunta: se da una tasa de un plazo fijo o préstamo y una inflación mensual, y hay que calcular si se gana o se pierde en términos reales.</em></p>
<p><strong>Teoría.</strong> La tasa de interés efectiva es <strong>nominal respecto de la inflación</strong>: dice cuántos pesos más se tienen, no cuántos bienes más se pueden comprar. La <strong>tasa real</strong> descuenta la inflación y mide la ganancia de poder adquisitivo. La relación es multiplicativa (ecuación de Fisher):</p>
<span class="formula big">1 + r = (1 + i) / (1 + π)</span>
<p>Las dos tasas (i y π) tienen que estar en el <strong>mismo período</strong>. Si la inflación es mensual y la tasa es anual, se pasan las dos al mismo período con potencias.</p>
<p><strong>Ejemplo:</strong> plazo fijo con TNA 30% capitalizable mensualmente e inflación de 2% mensual.</p>
<ol>
<li>Tasa efectiva mensual: 30% / 12 = <strong>2,5%</strong>.</li>
<li>Tasa real mensual: 1,025 / 1,02 − 1 = <strong>0,49%</strong> por mes.</li>
<li>En términos anuales: TEA = 1,025<sup>12</sup> − 1 = 34,49%; inflación anual = 1,02<sup>12</sup> − 1 = 26,82%; tasa real anual = 1,3449 / 1,2682 − 1 = <strong>6,04%</strong>.</li>
</ol>
<p>Si la tasa real da <strong>negativa</strong>, el ahorro pierde poder de compra aunque los pesos crezcan.</p>
<span class="warn"><strong>Errores típicos:</strong> restar las tasas (2,5% − 2% = 0,5% da parecido con tasas chicas, pero con tasas altas el error es grande), multiplicar la inflación mensual por 12 (2% × 12 = 24% no es la inflación anual: es 26,82%) y comparar tasas de períodos distintos.</span>`,
      },
      {
        title: '2 de 6 · Qué tipo de bienes comercializar según la elasticidad',
        html: `
<p><em>Cómo se pregunta: "EBT I SA evalúa abrir una unidad de negocios para comercializar bienes de consumo. Según lo visto en microeconomía, ¿qué tipo de bienes recomienda comercializar? Justifique."</em></p>
<p>No hay una única respuesta: lo que se evalúa es la <strong>justificación con elasticidades</strong>. Un desarrollo completo:</p>
<p><strong>1. Según la elasticidad-precio:</strong> conviene comercializar bienes de <strong>demanda inelástica</strong> (bienes necesarios, con pocos sustitutos cercanos o de bajo peso en el presupuesto). Con demanda inelástica, ante un aumento de costos o de precios la cantidad vendida cae proporcionalmente menos y la <strong>facturación aumenta</strong>; además, la empresa tiene más margen para fijar precios y su venta es más estable. Con demanda elástica, cualquier suba de precio hace caer mucho las ventas y la facturación.</p>
<p><strong>2. Según la elasticidad-ingreso:</strong> conviene elegir bienes <strong>normales</strong> (0 &lt; Ey &lt; 1) o <strong>de lujo</strong> (Ey &gt; 1) si se espera que la economía y los ingresos crezcan, porque su demanda crece con el ingreso. Los <strong>inferiores</strong> (Ey &lt; 0) se venden menos cuando la gente gana más, aunque pueden servir para un contexto de crisis. En un contexto de ingresos estables o en caída, los bienes normales de primera necesidad son los más seguros.</p>
<p><strong>3. Según la elasticidad cruzada:</strong> conviene evitar bienes con muchos <strong>sustitutos</strong> cercanos (la demanda se va a la competencia ante cualquier suba) y aprovechar <strong>complementarios</strong> (vender el producto y sus accesorios).</p>
<span class="tip"><strong>Respuesta corta:</strong> recomiendo bienes de demanda inelástica y normales, porque ante cambios de precio la cantidad demandada varía poco (la facturación se sostiene o crece al subir el precio) y su demanda acompaña el crecimiento del ingreso.</span>`,
      },
      {
        title: '2 de 6 · ROI: qué es y cómo se calcula',
        html: `
<p><em>Cómo se pregunta: "Defina qué es el ROI y cómo se calcula."</em></p>
<p><strong>Definición.</strong> El ROI (<em>Return On Investment</em>, retorno sobre la inversión) es un indicador de <strong>rentabilidad</strong> que mide cuánto se gana en relación con lo que se invirtió. Responde a la pregunta "¿cuánto gané por cada peso que puse?". Se expresa en porcentaje.</p>
<span class="formula big">ROI = (Ganancia neta / Inversión total) × 100 &nbsp;·&nbsp; Ganancia neta = Ingresos − Costos totales</span>
<p><strong>Ejemplo de la clase:</strong> se invierten $15.000 y se obtienen $25.000. Ganancia neta = $10.000. ROI = 10.000 / 15.000 × 100 = <strong>66,67%</strong>.</p>
<p><strong>Cómo se interpreta:</strong> un ROI negativo significa que la inversión perdió plata; uno positivo, que se recuperó la inversión y se ganó ese porcentaje adicional. Sirve para <strong>comparar alternativas</strong> de inversión del mismo riesgo y plazo: conviene la de mayor ROI.</p>
<p><strong>Limitaciones:</strong> no considera el <strong>tiempo</strong> (un 50% en un año no es lo mismo que en cinco), ni el <strong>valor tiempo del dinero</strong>, ni el <strong>riesgo</strong>. Para decisiones de inversión de varios períodos, la herramienta completa es el <strong>VAN</strong>, que descuenta los flujos con la TREMA.</p>
<p><strong>No confundir:</strong> la <strong>rentabilidad</strong> compara la ganancia con el costo o la inversión; el <strong>margen</strong> la compara con el precio de venta. Con los mismos números, la rentabilidad siempre da más alta que el margen.</p>`,
      },
      {
        title: '2 de 6 · Qué es una EBT: spin-off y startup',
        html: `
<p><em>Cómo se pregunta: "¿Qué es una EBT? Diferencie spin-off y startup" o en opción múltiple "una empresa es de base tecnológica si…" (tiene alto valor agregado).</em></p>
<p><strong>Definición.</strong> Una Empresa de Base Tecnológica es una organización cuyo modelo de negocio se basa en el <strong>conocimiento científico y tecnológico</strong>: desarrolla y comercializa productos, procesos o servicios de <strong>alto valor agregado</strong>, producto de la investigación y el desarrollo, y vincula la ciencia con el mercado. Lo que la distingue no es usar tecnología, sino que la tecnología sea la fuente de su ventaja competitiva.</p>
<p><strong>Características:</strong> alto valor agregado; desarrollo tecnológico propio; innovación continua; vinculación entre ciencia y mercado; propiedad intelectual (patentes) como activo; personal altamente calificado; escalabilidad. <strong>No</strong> es una característica de una EBT la "optimización de costos".</p>
<div class="tablewrap"><table>
<tr><th></th><th>Spin-off</th><th>Startup</th></tr>
<tr><td>Origen</td><td>La <strong>universidad</strong> o un centro de investigación</td><td>Emprendedores, con o sin vínculo académico</td></tr>
<tr><td>Quién la impulsa</td><td>Académicos o profesionales que comercializan lo que desarrollaron en la universidad</td><td>Fundadores que identifican una oportunidad de mercado</td></tr>
<tr><td>Base</td><td>Conocimiento o resultados de investigación de la institución</td><td>Una idea de negocio escalable</td></tr>
<tr><td>Financiamiento típico</td><td>Fondos públicos, la universidad, programas de transferencia</td><td><strong>Capital de riesgo</strong> (venture capital), inversores ángeles, aceleradoras</td></tr>
<tr><td>Origen histórico</td><td>Posguerra (2ª Guerra Mundial): transferencia de conocimiento de universidades y laboratorios</td><td>Desde 1960, con el venture capital, sobre todo en Silicon Valley</td></tr>
</table></div>
<p>Las dos son EBT cuando su ventaja se basa en conocimiento. El motor de la innovación combina <strong>investigación científica, emprendedores tecnológicos y capital de riesgo</strong>, y se apoya en el <strong>Triángulo de Sábato</strong> (Estado, estructura productiva e infraestructura científico-tecnológica).</p>`,
      },

      /* ============================ En un solo examen ============================ */
      {
        title: '1 de 6 · Costo de oportunidad y FPP',
        html: `
<p><strong>Costo de oportunidad:</strong> la cantidad de otros bienes o servicios a la que se debe renunciar para obtener un bien o servicio determinado. Existe porque los recursos son <strong>escasos</strong>: elegir una alternativa implica resignar la mejor de las otras.</p>
<p><strong>Frontera de Posibilidades de Producción:</strong> curva que muestra las combinaciones máximas de dos bienes que una economía puede producir usando <strong>todos sus recursos</strong> con la tecnología disponible.</p>
<ul>
<li><strong>Relación:</strong> la FPP ilustra el costo de oportunidad. Moverse sobre la curva para producir más de un bien obliga a producir menos del otro: la <strong>pendiente</strong> de la curva es el costo de oportunidad.</li>
<li>La curva es <strong>cóncava</strong> porque el costo de oportunidad es <strong>creciente</strong>: los recursos no son igual de aptos para todo.</li>
<li>Los puntos <strong>sobre</strong> la curva son eficientes (todos igual de eficientes); los de <strong>adentro</strong>, ineficientes (recursos ociosos: ahí no hay costo de oportunidad); los de <strong>afuera</strong>, inalcanzables.</li>
<li>La FPP <strong>se desplaza hacia afuera</strong> con más capital, más trabajo, mejor tecnología o nuevos recursos. Sin escasez no habría frontera.</li>
</ul>`,
      },
      {
        title: '1 de 6 · PBI',
        html: `
<p><strong>Producto Bruto Interno:</strong> el valor monetario de todos los bienes y servicios <strong>finales</strong> producidos <strong>dentro del territorio</strong> de un país en un período determinado (generalmente un año o un trimestre). Es el indicador principal del tamaño de una economía.</p>
<ul>
<li><strong>Finales:</strong> solo bienes nuevos y finales, no los intermedios, para no contar dos veces.</li>
<li><strong>Interno:</strong> lo producido en el país, sea la empresa nacional o extranjera (el producto <strong>nacional</strong>, en cambio, suma la remuneración neta de factores con el exterior).</li>
<li><strong>Bruto:</strong> sin restar la depreciación del capital (el <strong>neto</strong> la resta).</li>
<li>Por el método del gasto: <span class="formula">PBI = C + I + G + (X − M)</span>. Las importaciones se restan porque no son producción interna.</li>
<li><strong>Nominal</strong> (a precios corrientes) vs <strong>real</strong> (a precios de un año base): la diferencia es la inflación. El <strong>deflactor</strong> = PBI nominal / PBI real × 100.</li>
</ul>`,
      },
      {
        title: '1 de 6 · Función de oferta',
        html: `
<p><strong>Oferta:</strong> la cantidad de un bien o servicio que los productores están dispuestos a vender a distintos precios en un período. <strong>Ley de la oferta:</strong> relación <strong>directa</strong> entre precio y cantidad ofrecida.</p>
<p><strong>Función de oferta:</strong> expresión que relaciona la cantidad ofrecida con las variables de las que depende:</p>
<span class="formula big">QO = f(PBS, PF, Z, X)</span>
<ul>
<li><strong>PBS:</strong> precio del bien o servicio (su cambio produce un <strong>movimiento sobre</strong> la curva).</li>
<li><strong>PF:</strong> precio de los factores de producción (si sube, la oferta se desplaza a la izquierda).</li>
<li><strong>Z:</strong> tecnología (si mejora, se desplaza a la derecha).</li>
<li><strong>X:</strong> otras: cantidad de empresas, expectativas, clima.</li>
</ul>
<span class="warn">El ingreso, el precio de los sustitutos y de los complementarios son variables de la función de <strong>demanda</strong>: <span class="formula">QD = f(PBS, Y, PS, PC, X)</span>.</span>`,
      },
      {
        title: '1 de 6 · Costo vs inversión (y gasto)',
        html: `
<p><strong>Costo:</strong> sacrificio económico y necesario para obtener un producto determinado; el valor de los factores <strong>consumidos</strong> en la producción. Se capitaliza en el balance (por ejemplo, en el valor de los productos).</p>
<p><strong>Gasto:</strong> los bienes y servicios adquiridos para la actividad, asociados al momento de la compra. Se reflejan en el estado de resultados.</p>
<p><strong>Inversión:</strong> un gasto que se consume a lo largo de <strong>varios ejercicios</strong> (un edificio, una camioneta, un servidor); se registra como activo y se amortiza.</p>
<p><strong>La principal diferencia entre costo e inversión es el tiempo:</strong> el costo es una inversión de corto plazo y la inversión es un costo de largo plazo. La materia prima se transforma y se vende rápido; una propiedad tarda en devolver la utilidad. Ejemplo: el flete es un costo; comprar un camión para hacer los fletes es una inversión para bajar ese costo.</p>`,
      },
      {
        title: '1 de 6 · Base monetaria y oferta monetaria',
        html: `
<p><strong>Base monetaria (BM):</strong> todo el dinero emitido por el Banco Central: el <strong>circulante</strong> en manos del público (C) más las <strong>reservas</strong> de los bancos (R), es decir, los billetes y monedas que los bancos tienen en sus cajas o depositados en el Banco Central. <span class="formula">BM = C + R</span>. Es un <strong>pasivo del Banco Central</strong>, respaldado por sus activos (oro y divisas).</p>
<p><strong>Oferta monetaria (M):</strong> el dinero que el público puede usar para gastar: el circulante más los <strong>depósitos</strong> en el sistema financiero. <span class="formula">M = C + D</span>.</p>
<p><strong>Relación:</strong> la oferta monetaria suele ser <strong>mayor</strong> que la base, porque los bancos prestan parte de los depósitos, esos préstamos vuelven a depositarse y se vuelven a prestar: los bancos "crean dinero". La relación entre las dos es el <strong>multiplicador monetario</strong>: <span class="formula">M = m · BM</span>, con m &gt; 1.</p>
<p><strong>Agregados:</strong> de más líquido a menos líquido, <span class="formula">M1 = C + cuentas corrientes</span>; M2 suma cajas de ahorro y plazos fijos cortos; M3 suma plazos más largos y otros instrumentos. Los agregados se contienen (M1 ⊂ M2 ⊂ M3), no se suman entre sí.</p>
<span class="warn">En este contexto, las "reservas" son las de los <strong>bancos</strong> (encajes), no las reservas internacionales del BCRA.</span>`,
      },
      {
        title: '1 de 6 · Valor agregado y sus 3 tipos',
        html: `
<p><strong>Valor agregado:</strong> la diferencia entre el valor total de los insumos usados para producir un bien o servicio y el valor del producto final: el valor que se suma en el proceso de producción. Ejemplo: se compra acero a $10, se convierte en piezas y se venden a $50; el valor agregado es $40. No es la ganancia ni el IVA: se relaciona con la <strong>ventaja competitiva</strong>.</p>
<ul>
<li><strong>Funcional:</strong> mejoras técnicas o prácticas que aumentan la funcionalidad (un software con más funciones, una API que mejora una app de delivery).</li>
<li><strong>Emocional:</strong> características que generan una conexión emocional con el consumidor (marcas que promueven causas sociales, una app de salud mental).</li>
<li><strong>Estético:</strong> mejoras en el diseño o la presentación (un empaque exclusivo, una fintech con una UX excepcional).</li>
</ul>
<p>Importa porque mide la <strong>eficiencia</strong>, da <strong>competitividad</strong>, permite cobrar más <strong>precio y margen</strong> y aumenta la <strong>satisfacción del cliente</strong>. En las EBT es la esencia del negocio: viene de la innovación tecnológica continua, de resolver problemas complejos, de la propiedad intelectual y de integrarse a ecosistemas tecnológicos. En el contexto de las EBT, el valor agregado es "la habilidad de la empresa para innovar y ofrecer soluciones únicas en el mercado".</p>`,
      },
      {
        title: '1 de 6 · La inflación y sus tipos',
        html: `
<p><strong>Inflación:</strong> el aumento <strong>sostenido y generalizado</strong> del nivel general de precios en un período, que reduce el poder adquisitivo del dinero. Se mide con el Índice de Precios al Consumidor (IPC). Según su nivel: baja (menos de 10% anual), media (10% a 20% anual), alta (más de 20% anual) e <strong>hiperinflación</strong> (más de 50% mensual durante 3 meses seguidos).</p>
<div class="tablewrap"><table>
<tr><th>Tipo</th><th>Causa</th><th>Ejemplo</th></tr>
<tr><td><strong>De demanda</strong></td><td>La demanda agregada crece por encima de la oferta agregada: más consumo, inversión, gasto público, salario real u oferta monetaria, o menos impuestos</td><td>Más dinero en el bolsillo en diciembre presiona el precio de la carne</td></tr>
<tr><td><strong>De costos</strong></td><td>Suben los costos de producción: salarios nominales, mark-up, insumos, o cae la productividad</td><td>La suba del petróleo en los años 70</td></tr>
<tr><td><strong>Inercial</strong></td><td>Las expectativas de que se repita la inflación pasada: se remarca "porque siempre aumenta"; una profecía autocumplida</td><td>Contratos indexados, remarcaciones preventivas</td></tr>
<tr><td><strong>Estructural</strong></td><td>Atrasos en la estructura productiva y cuellos de botella sectoriales</td><td>Un sector que no puede producir más cuando la demanda crece</td></tr>
<tr><td><strong>Monetaria</strong></td><td>La oferta de dinero crece más rápido que la demanda de dinero ("emitir sin respaldo")</td><td>Financiar el déficit con emisión</td></tr>
</table></div>
<p><strong>Teoría cuantitativa:</strong> <span class="formula">M · V = P · Q</span>. Si la velocidad del dinero y la producción no cambian, más dinero se traduce en más precios.</p>
<p><strong>Cómo se baja:</strong> pacto social de precios y salarios, corrección de precios relativos, metas de inflación creíbles, evitar saltos bruscos del tipo de cambio, subir las tasas de interés y moderar la emisión. En Argentina, como plan integral.</p>`,
      },
      {
        title: '1 de 6 · Valor tiempo del dinero',
        html: `
<p><strong>Definición:</strong> el principio según el cual una misma suma de dinero <strong>vale más hoy que en el futuro</strong>, porque en el presente se la puede poner a generar rendimientos. Por eso, para comparar sumas de distintos momentos hay que llevarlas a una misma fecha con una tasa de interés.</p>
<p><strong>Un peso hoy vale más que un peso mañana porque:</strong></p>
<ol>
<li>Se lo puede <strong>invertir</strong> y tener más mañana.</li>
<li>No lo afectan la <strong>inflación</strong> ni el <strong>riesgo</strong> del futuro.</li>
<li>Permite <strong>satisfacer una necesidad</strong> hoy.</li>
</ol>
<span class="formula big">VF = VP · (1 + i)<sup>n</sup> &nbsp;⟺&nbsp; VP = VF / (1 + i)<sup>n</sup></span>
<p>Considera dos variables: la <strong>tasa de interés</strong> y el <strong>tiempo</strong>. Se diferencia del <strong>valor nominal</strong>, que es el valor del dinero en un momento sin considerar tasa, inflación ni tipo de cambio. Es la base de todo el bloque de finanzas: préstamos, VAN, bonos y acciones.</p>`,
      },
    ],
  },
];
