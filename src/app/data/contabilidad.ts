import { Section } from './types';

export const CONTABILIDAD: Section[] = [
  /* ================================================================ */
  {
    slug: 'contabilidad',
    title: 'Contabilidad',
    short: 'Contabilidad',
    icon: '📒',
    color: '#a78bfa',
    tag: 'Clase 05 · Contabilidad',
    tagline: 'Patrimonio, Balance y Cuadro de Resultados: qué tiene la empresa, qué debe y cómo le fue.',
    topics: [
      {
        title: 'Qué es la contabilidad',
        html: `
<p>La contabilidad es el sistema que convierte todo lo que pasa en una empresa (compras, ventas, sueldos, préstamos) en <strong>información ordenada</strong> para tomar decisiones. Su origen moderno se atribuye a Luca Pacioli, un fraile italiano que en 1494 describió el método de la partida doble que se sigue usando hoy.</p>
<p>Su objeto es el <strong>patrimonio</strong> del ente: todo lo que tiene (bienes y derechos) y todo lo que debe (obligaciones), lo bueno y lo malo. Y no mira solo el pasado: sirve para comparar ejercicios anteriores, para saber cómo está la empresa hoy y para proyectar cómo va a estar.</p>
<p><em>Gancho de la clase: <strong>Luca Pacioli, Venecia 1494</strong>, "Summa de Arithmetica": la primera descripción escrita de la <strong>partida doble</strong>. No la inventó, la usaban los mercaderes venecianos. Es el mismo método que usa hoy cualquier ERP.</em></p>
<p><strong>Contabilidad:</strong> disciplina <strong>técnica</strong> (un conjunto de reglas acordadas) que produce <strong>informes sobre el patrimonio de un ente y su evolución</strong>, para <strong>tomar decisiones</strong>.</p>
<ul>
<li><strong>Ente:</strong> cualquier organización (SA, ONG, municipio, emprendimiento).</li>
<li>Sirve para decisiones <strong>internas</strong> (dueños, directorio, equipo) y <strong>externas</strong> (banco, inversor, ARCA, comprador).</li>
<li>Mira <strong>tres tiempos</strong>: el <strong>pasado</strong> (comparar ejercicios), el <strong>presente</strong> (situación económica, financiera y patrimonial de hoy) y el <strong>futuro</strong> (proyectar estados contables: el modelo financiero de una startup).</li>
</ul>
<p><strong>Vocabulario:</strong></p>
<ul>
<li><strong>Hecho económico:</strong> todo hecho que <strong>modifica el patrimonio</strong> del ente. Firmar un contrato <strong>no</strong> lo es; pagar el sueldo <strong>sí</strong>. Emitir una factura <strong>sí</strong>, aunque se cobre en 30 días.</li>
<li><strong>Patrimonio:</strong> la totalidad de <strong>bienes, derechos y obligaciones</strong> (incluye lo que se debe).</li>
<li><strong>Estructura patrimonial:</strong> cómo se ordenan. Eso es el Balance.</li>
<li><strong>Variaciones patrimoniales:</strong> los movimientos que originan los hechos económicos. Cada hecho deja al menos dos marcas.</li>
</ul>
<span class="formula big">Patrimonio Neto = (Bienes + Derechos) − Obligaciones</span>
<ul>
<li><strong>Bienes:</strong> lo que tiene (equipos, servidores, software, marcas, stock).</li>
<li><strong>Derechos:</strong> lo que le deben (facturas por cobrar).</li>
<li><strong>Obligaciones:</strong> lo que debe (préstamos, sueldos devengados, impuestos).</li>
</ul>
<p><strong>Usuarios:</strong> internos (socios, dirección, equipo de producto, directorio) y externos: el banco (¿cobra el préstamo?), el inversor (¿crece el valor?), ARCA (¿se pagó lo que corresponde?) y el comprador (¿cuánto vale?). Toda <strong>due diligence</strong> empieza por los estados contables de los 3 últimos ejercicios.</p>
<p>Un <strong>hecho económico</strong> es cualquier hecho que modifica el patrimonio del ente: una venta, una compra, un pago de sueldos. Para registrarlo tiene que estar <strong>documentado</strong> (una factura, una nota de crédito o de débito): una promesa de palabra no modifica el patrimonio, es apenas la expectativa de un hecho futuro.</p>
<span class="tip">En los parciales: "la contabilidad refleja <strong>hechos económicos pasados, presentes y proyectados a futuro</strong> por el ente" (respuesta corregida por la cátedra). Y un hecho económico es "un hecho que <strong>modifica el patrimonio del ente</strong>".</span>`,
      },
      {
        title: 'Los estados contables y la ecuación patrimonial',
        html: `
<p>Los estados contables son los informes que resumen el patrimonio y su evolución. Los dos principales son el <strong>Balance</strong> y el <strong>Cuadro de Resultados</strong>, y se entienden mejor con una metáfora: el Balance es una <strong>foto</strong> de la empresa en un día (qué tiene y qué debe al 31 de diciembre), y el Cuadro de Resultados es una <strong>película</strong> de un período (cuánto ganó o perdió durante el año).</p>
<div class="tablewrap"><table>
<tr><th>Balance (Estado de situación patrimonial)</th><th>Cuadro de Resultados (P&amp;L)</th></tr>
<tr><td>¿Qué tengo y qué debo <strong>hoy</strong>?</td><td>¿Cómo me fue <strong>en el período</strong>?</td></tr>
<tr><td><strong>Foto:</strong> mide un <strong>stock</strong> en un instante</td><td><strong>Película:</strong> mide un <strong>flujo</strong> entre dos fechas</td></tr>
<tr><td>"Al 30/09/2026"</td><td>"Del 01/09 al 30/09/2026"</td></tr>
<tr><td>Cuentas <strong>patrimoniales</strong></td><td>Cuentas <strong>transitorias</strong> (de resultado)</td></tr>
</table></div>
<p>Están conectados: <strong>el resultado del período entra como una línea del Patrimonio Neto</strong> (la cuenta "Utilidades").</p>
<span class="formula big">ACTIVO = PASIVO + PATRIMONIO NETO</span>
<ul>
<li>Se cumple siempre, por construcción.</li>
<li><strong>Izquierda (Activo):</strong> ¿en qué se invirtió?</li>
<li><strong>Derecha:</strong> ¿quién lo financió? El <strong>Pasivo</strong> son terceros (bancos, proveedores, Estado, empleados); el <strong>PN</strong> son los socios (capital aportado más ganancias retenidas).</li>
<li>Una ronda de inversión no cambia el activo por sí sola: cambia <strong>quién lo financia</strong>.</li>
</ul>
<span class="warn"><strong>Deferred revenues</strong> (ingresos diferidos): plata cobrada por un servicio todavía no prestado. Es <strong>pasivo</strong> (una deuda), no un ingreso.</span>
<p>El Balance responde dos preguntas a la vez: del lado del <strong>activo</strong>, en qué invirtió la empresa (caja, créditos, stock, máquinas); del lado del <strong>pasivo y el patrimonio neto</strong>, cómo financió esas inversiones (con deuda de terceros o con plata de los dueños). Por eso los dos lados siempre suman lo mismo.</p>
<p>El pasivo son obligaciones con <strong>terceros</strong> (proveedores, bancos, el fisco, los empleados), que quieren cobrar. El patrimonio neto es lo que la empresa "le debe" a sus <strong>dueños</strong>, que no quieren que se les pague sino que la empresa crezca. Por eso en un parcial la cátedra tomó como correcta la definición "el patrimonio neto son las deudas con los socios".</p>`,
      },
      {
        title: 'El resultado en cascada',
        html: `
<p>El Cuadro de Resultados (también llamado <em>P&amp;L</em>, <em>profit and loss</em>) no muestra solo si se ganó o se perdió: muestra <strong>dónde</strong>. Por eso se arma en cascada, restando de a un tipo de egreso por vez, y cada escalón tiene un nombre y una lectura propia.</p>
<div class="tablewrap"><table>
<tr><th>Subtotal</th><th>Cálculo</th><th>Pregunta que responde</th></tr>
<tr><td>Ventas</td><td>Todo lo facturado</td><td></td></tr>
<tr><td>Utilidad bruta</td><td>Ventas − costo de ventas</td><td>¿El producto deja margen?</td></tr>
<tr><td>Utilidad de explotación</td><td>− sueldos, cargas, alquiler</td><td>¿El margen paga la estructura?</td></tr>
<tr><td>Utilidad operativa</td><td>± ingresos y gastos secundarios</td><td>¿Y lo que no es del negocio?</td></tr>
<tr><td>Utilidad neta operativa</td><td>± intereses (resultado financiero)</td><td>¿Cómo está financiada?</td></tr>
<tr><td>Utilidad neta</td><td>− impuesto a las ganancias</td><td>Lo que queda para los socios</td></tr>
</table></div>
<span class="tip">Si el margen bruto es malo, recortar gastos no lo arregla. En SaaS, un margen bruto menor al 70% indica que algo está roto.</span>
<ul>
<li>La <strong>cuenta más importante es Ventas</strong>: sin ventas no hay negocio.</li>
<li>Si la <strong>utilidad bruta</strong> (ventas menos costo de ventas) da negativa, la actividad principal pierde plata: vender más solo agranda la pérdida.</li>
<li>La <strong>utilidad de explotación</strong> dice si el negocio en sí es redituable, antes de mirar cómo se financia.</li>
<li>Los <strong>ingresos y gastos secundarios</strong> son lo que no hace al negocio principal, como vender la camioneta de la empresa.</li>
<li>El <strong>ajuste de ejercicios anteriores</strong> corrige errores de años previos.</li>
<li>El <strong>impuesto a las ganancias</strong> se paga sobre la ganancia: si el resultado antes de impuestos es cero o negativo, no hay impuesto.</li>
</ul>
<p>El sueldo del vendedor suele ir al costo de ventas, mientras que el del líder de ventas va a gastos de administración y ventas. El flete para entregar el producto también es costo de venta.</p>`,
      },
      {
        title: 'Aspecto económico vs financiero',
        html: `
<p>Esta es la distinción que más se repite en la materia, porque explica por qué una empresa que gana plata puede quebrar. Lo <strong>económico</strong> mira si la empresa genera valor: si sus ingresos superan sus costos y su patrimonio crece. Lo <strong>financiero</strong> mira si tiene plata disponible para pagar lo que vence.</p>
<p>Las dos cosas no van juntas porque los hechos económicos y los movimientos de dinero ocurren en momentos distintos. Si una empresa vende todo a 90 días, económicamente ya ganó (la venta está devengada) pero financieramente no cobró nada, y mientras tanto tiene que pagar sueldos.</p>
<p>Es lo más importante de la clase.</p>
<div class="tablewrap"><table>
<tr><th>Económico</th><th>Financiero</th></tr>
<tr><td>¿La empresa <strong>gana</strong>?</td><td>¿La empresa <strong>puede pagar</strong>?</td></tr>
<tr><td>Cuadro de Resultados → cuenta <strong>Utilidades</strong> (PN)</td><td>Cuenta <strong>Disponibilidades</strong> (caja y bancos)</td></tr>
<tr><td>Se puede ganar plata y no tenerla</td><td>Se puede tener plata y estar perdiendo</td></tr>
</table></div>
<span class="warn">Las empresas no quiebran por perder plata: quiebran cuando no pueden pagar. El <strong>runway</strong> es una métrica financiera: cuenta caja, no utilidad.</span>
<span class="tip">La respuesta que toman los parciales desde 2023: <strong>"lo económico tiene que ver con lo patrimonial y lo financiero con la liquidez"</strong>. La opción "lo económico se ve en el Balance y lo financiero en el Cuadro de Resultados" está mal.</span>`,
      },
      {
        title: 'Cuentas patrimoniales: Activo',
        widget: 'clasificar',
        html: `
<p>El activo es todo lo que la empresa <strong>tiene</strong> (bienes) y todo lo que le <strong>deben</strong> o tiene derecho a recibir (derechos). Se ordena de lo más líquido a lo menos líquido: primero la plata, después lo que se va a convertir en plata pronto, y al final los bienes que la empresa usa durante años.</p>
<p>La división principal es por plazo. El <strong>activo corriente</strong> es lo que se convierte en efectivo en menos de un año (caja, bancos, inversiones de corto plazo, créditos por ventas, stock). El <strong>no corriente</strong> es lo que tarda más o no se piensa vender (bienes de uso como computadoras y servidores, cargos diferidos).</p>
<div class="tablewrap"><table>
<tr><th>Familia</th><th>Tipo</th><th>Comportamiento</th></tr>
<tr><td>Patrimoniales (permanentes: arrastran saldo de un ejercicio a otro)</td><td>Activo, Pasivo, Patrimonio Neto</td><td>Arman el <strong>Balance</strong></td></tr>
<tr><td>Transitorias (nacen y mueren en el ejercicio; al cierre vuelven a cero)</td><td>De resultados (ingresos y egresos), de producción</td><td>Arman el <strong>Cuadro de Resultados</strong></td></tr>
</table></div>
<span class="tip">El único puente entre las dos familias es la cuenta <strong>Utilidades</strong>.</span>
<p><strong>Activo:</strong> bienes y derechos, ordenados por <strong>liquidez</strong> descendente.</p>
<ul>
<li><strong>Activo corriente</strong> (se convierte en efectivo en menos de 1 año): <strong>Disponibilidades</strong> (caja y bancos), <strong>Inversiones</strong> (plazos fijos, títulos), <strong>Créditos</strong> (lo que deben los clientes), <strong>Bienes de cambio</strong> (stock para vender).</li>
<li><strong>Activo no corriente</strong> (más de 1 año): <strong>Bienes de uso</strong> (lo que se usa, no se vende), <strong>(Amortizaciones acumuladas)</strong>, que restan, y <strong>Cargos diferidos</strong> (gastos pagados por adelantado).</li>
<li>Una notebook es <strong>bien de cambio</strong> en una tienda de electrónica y <strong>bien de uso</strong> en una consultora.</li>
<li>El <strong>software propio puede activarse</strong>: deja de ser gasto y pasa a ser activo.</li>
</ul>
<p><strong>Amortizaciones:</strong> un bien de uso <strong>se gasta a lo largo de su vida útil</strong>, no el día que se compra.</p>
<ul>
<li>Asiento mensual: <strong>Debe</strong> "Amortización de bienes de uso" (egreso) / <strong>Haber</strong> "Amortizaciones acumuladas" (regularizadora del activo: resta).</li>
<li>Ejemplo: computadoras de $500.000 a 3 años → <strong>$13.889 por mes</strong>.</li>
<li><strong>Amortizar no saca plata de la caja.</strong> La vida útil es una <strong>estimación</strong>: estimarla mal cambia el resultado de los ejercicios siguientes.</li>
</ul>
<p>Las <strong>amortizaciones acumuladas</strong> son la única cuenta del activo que resta: reflejan cuánto valor contable perdieron los bienes de uso por el uso y el paso del tiempo. La amortización contable es lineal y la fija la ley (ARCA, ex AFIP): por ejemplo, los rodados se amortizan en 5 años y las propiedades en 20, y los terrenos no se amortizan. Un bien totalmente amortizado sigue en el balance mientras la empresa lo tenga, aunque valga cero.</p>
<p>Un bien se registra por lo que <strong>costó</strong>, no por lo que vale hoy, e incluye todo lo necesario para ponerlo en funcionamiento (una máquina de USD 5.000 con USD 1.000 de instalación se registra por USD 6.000). Los intereses del préstamo que se tomó para comprarla no van al bien: son un costo financiero aparte.</p>`,
      },
      {
        title: 'Pasivo: deuda, provisión y previsión',
        html: `
<p>El pasivo son las <strong>obligaciones con terceros</strong>: proveedores, bancos, empleados, el Estado. Se divide igual que el activo: <strong>corriente</strong> si vence en menos de un año y <strong>no corriente</strong> si vence después.</p>
<p>La clave del tema es que no todas las obligaciones se conocen con la misma precisión. A veces se sabe exactamente cuánto y cuándo hay que pagar, y a veces solo se sabe que probablemente haya que pagar algo. La contabilidad igual tiene que reflejarlo, para no mostrar una empresa más sana de lo que está.</p>
<p><strong>Pasivo:</strong> obligaciones con <strong>terceros</strong>, ordenadas por <strong>exigibilidad</strong>. "Terceros" <strong>excluye a los socios</strong>: lo que se les debe a ellos es PN.</p>
<ul>
<li><strong>Corriente</strong> (menos de 1 año) y <strong>no corriente</strong> (más de 1 año). La cuota que vence el año que viene <strong>es corriente hoy</strong>.</li>
<li>Cuentas: deudas <strong>bancarias</strong> (préstamos, descubierto), <strong>comerciales</strong> (proveedores), <strong>fiscales</strong> (IVA, ganancias, IIBB), <strong>previsionales</strong> (cargas sociales), <strong>provisiones y previsiones</strong>.</li>
</ul>
<div class="tablewrap"><table>
<tr><th></th><th>Deuda</th><th>Provisión</th><th>Previsión</th></tr>
<tr><td>¿Conozco el <strong>monto</strong>?</td><td class="ok-c">Sí</td><td class="no-c">No (se estima)</td><td class="no-c">No</td></tr>
<tr><td>¿Conozco la <strong>fecha</strong>?</td><td class="ok-c">Sí</td><td class="ok-c">Sí</td><td class="no-c">No</td></tr>
<tr><td>Ejemplo</td><td>Cuota del préstamo</td><td>Factura de luz del mes, aguinaldo, vacaciones no gozadas</td><td>Juicio laboral en curso, garantías</td></tr>
</table></div>
<span class="tip">Si se puede estimar razonablemente, se contabiliza; si no, va como nota a los estados contables.</span>
<p>Ejemplos para fijarlo: la factura de luz que ya llegó es una <strong>deuda</strong> (se sabe el monto y la fecha). Si la factura se perdió pero se sabe que vence el 10, es una <strong>provisión</strong>: se registra un monto estimado. Un juicio laboral que tal vez se pierda, sin saber cuándo ni por cuánto, es una <strong>previsión</strong>. La previsión no mueve plata: se registra para planificar mejor.</p>`,
      },
      {
        title: 'Patrimonio Neto y cuentas transitorias',
        html: `
<p>El patrimonio neto es lo que queda para los dueños si se restan las deudas a todo lo que la empresa tiene. Se forma con lo que los socios aportaron (el <strong>capital</strong>), con las ganancias que se decidió no repartir (las <strong>reservas</strong>) y con el resultado del período.</p>
<p><strong>Patrimonio Neto:</strong> las obligaciones con los <strong>socios</strong>.</p>
<ul>
<li><strong>Capital:</strong> lo que aportaron los socios.</li>
<li><strong>Reservas:</strong> ganancias que se decidió <strong>no distribuir</strong>.
  <ul>
  <li><strong>Legal:</strong> impuesta por la Ley General de Sociedades (un % de la ganancia hasta un tope sobre el capital). No se distribuye.</li>
  <li><strong>Estatutaria:</strong> fijada por el estatuto.</li>
  <li><strong>Especial:</strong> para un destino puntual.</li>
  <li><strong>Facultativa:</strong> la decide la asamblea sin obligación previa.</li>
  </ul>
</li>
<li><strong>Resultados:</strong> lo ganado y no distribuido (incluye la utilidad del ejercicio).</li>
</ul>
<span class="warn"><strong>El PN no es plata: es un derecho residual.</strong> Se puede tener un PN enorme y cero en caja. Una reserva tampoco es plata guardada.</span>
<p><strong>Cuentas transitorias:</strong></p>
<ul>
<li><strong>Ingresos:</strong> aumentan el patrimonio (ventas, intereses ganados, ingresos secundarios).</li>
<li><strong>Egresos:</strong> lo disminuyen (costo de ventas, sueldos, alquiler, impuestos).</li>
<li><strong>De producción:</strong> acumulan costos de un proceso en curso (materia prima en proceso, mano de obra directa).</li>
<li>Al <strong>cierre del ejercicio</strong> se saldan contra <strong>Utilidades</strong> y vuelven a cero: <span class="formula">Ingresos − Egresos = Utilidad neta del ejercicio → PN</span>.</li>
</ul>
<p>Las <strong>cuentas transitorias</strong> (ingresos y egresos) solo viven durante el ejercicio: al cierre se cancelan contra el resultado, que pasa al patrimonio neto como "Utilidades del ejercicio". Por eso se dice que la cuenta Utilidades es el <strong>puente</strong> entre el Cuadro de Resultados y el Balance, y que es la única cuenta transitoria que aparece en el Balance.</p>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'partida-doble',
    title: 'Partida doble y registración',
    short: 'Partida doble',
    icon: '✍️',
    color: '#79c0ff',
    tag: 'Clase 06 · Contabilidad',
    tagline: 'Debe y haber, devengado contra percibido, los libros y cómo se registran los impuestos.',
    topics: [
      {
        title: 'La partida doble',
        html: `
<p>La partida doble parte de una idea simple: <strong>nada aparece ni desaparece de la nada</strong>. Si la empresa tiene más plata, es porque vendió algo, se endeudó o los socios aportaron. Si compró una computadora, algo tuvo que salir a cambio: plata, o una deuda con el proveedor. Por eso todo hecho económico se registra en al menos dos cuentas, por el mismo importe y en sentidos opuestos.</p>
<p>Cada registro (asiento) tiene dos columnas. El <strong>Debe</strong> muestra el destino de los recursos (en qué se usó o qué se recibió) y el <strong>Haber</strong> su origen (de dónde salió). La suma del Debe siempre tiene que ser igual a la del Haber: si no, hay un error.</p>
<p><strong>Principio:</strong> todo hecho económico se origina en otro <strong>de igual valor y naturaleza contraria</strong>.</p>
<ul>
<li>Intervienen <strong>al menos dos cuentas</strong> (pueden ser 3 o 4, nunca una).</li>
<li><strong>Igual valor:</strong> Σ Debe = Σ Haber.</li>
<li><strong>Naturaleza contraria:</strong> una se debita y otra se acredita.</li>
</ul>
<span class="warn"><strong>Debe y haber son lados, no juicios de valor.</strong> Debitar es anotar a la izquierda; acreditar, a la derecha. No significan "lo que debo" y "lo que tengo".</span>
<p><strong>Los cinco principios:</strong></p>
<ol>
<li>El ente que recibe es <strong>deudor</strong> y el que entrega, <strong>acreedor</strong>.</li>
<li>No hay deudor sin acreedor ni acreedor sin deudor.</li>
<li>Todo valor que entra es igual al valor que sale (<strong>control aritmético</strong>).</li>
<li>El deudor existe porque hay un acreedor, y viceversa.</li>
<li><strong>Las pérdidas se debitan y las ganancias se acreditan.</strong></li>
</ol>
<p><strong>Anatomía de un asiento:</strong></p>
<div class="tablewrap"><table class="num">
<tr><th>Fecha · Tipo · Cuenta</th><th>Debe</th><th>Haber</th></tr>
<tr><td>15/09 · EGRESO · Sueldos de adm. y ventas</td><td>500.000</td><td></td></tr>
<tr><td>&nbsp;&nbsp;&nbsp;&nbsp;PASIVO · Sueldos a pagar</td><td></td><td>500.000</td></tr>
</table></div>
<span class="tip">Regla para no perderse: <strong>las pérdidas se debitan y las ganancias se acreditan</strong>. Un egreso (sueldos, alquiler) siempre va al Debe; un ingreso (ventas, intereses ganados) siempre va al Haber. Con eso y saber que el activo crece por el Debe, sale casi cualquier asiento.</span>`,
      },
      {
        title: 'La tabla: qué aumenta por el debe y qué por el haber',
        widget: 'debehaber',
        html: `
<p>La tabla resume todos los casos posibles, pero conviene entender la lógica en lugar de memorizarla. El activo es lo que la empresa tiene, así que cuando aumenta se anota en el Debe (destino). El pasivo y el patrimonio neto son fuentes de financiamiento, así que cuando aumentan se anotan en el Haber (origen). Las cuentas de resultado siguen la misma lógica: los egresos consumen recursos (Debe) y los ingresos los generan (Haber).</p>
<p>Es la tabla para memorizar:</p>
<div class="tablewrap"><table>
<tr><th>Tipo de cuenta</th><th>Aumenta por</th><th>Disminuye por</th><th>Saldo</th></tr>
<tr><td>Activo</td><td><strong>DEBE</strong></td><td>Haber</td><td>Deudor</td></tr>
<tr><td>Pasivo</td><td><strong>HABER</strong></td><td>Debe</td><td>Acreedor</td></tr>
<tr><td>Patrimonio Neto</td><td><strong>HABER</strong></td><td>Debe</td><td>Acreedor</td></tr>
<tr><td>Ingresos</td><td><strong>HABER</strong></td><td>Debe</td><td>Acreedor</td></tr>
<tr><td>Egresos</td><td><strong>DEBE</strong></td><td>Haber</td><td>Deudor</td></tr>
</table></div>
<span class="tip">Activo y egresos son <strong>aplicación de fondos</strong> (izquierda). Pasivo, PN e ingresos son <strong>origen de fondos</strong> (derecha).</span>
<p><strong>Invariante:</strong> <span class="formula">Σ Debe = Σ Haber en cada asiento ⟹ Activo = Pasivo + PN, siempre</span>. El sistema se autocontrola: si el balance no cierra, el error está en algún asiento.</p>
<span class="warn">La partida doble <strong>no detecta todo</strong>: un asiento cuadrado con la cuenta equivocada cuadra igual. Es un control aritmético, no conceptual.</span>`,
      },
      {
        title: 'Devengamiento',
        html: `
<p>El <strong>devengamiento</strong> es el momento en que ocurre el hecho económico: cuando se presta el servicio, se entrega la mercadería o se trabaja el mes. El <strong>cobro</strong> o el <strong>pago</strong> es el momento en que se mueve el dinero. La contabilidad registra los resultados cuando se devengan, no cuando se cobran o se pagan.</p>
<p>Por eso una venta a 30 días es ingreso hoy, aunque la plata llegue el mes que viene, y el sueldo de noviembre es egreso de noviembre aunque se pague el 5 de diciembre. Es la misma diferencia que entre lo económico (devengado) y lo financiero (percibido).</p>
<div class="tablewrap"><table>
<tr><th>Devengamiento</th><th>Cobro / pago (percibido)</th></tr>
<tr><td>Cuando se realiza la transacción (se presta el servicio o se entrega el bien)</td><td>Cuando la plata entra o sale</td></tr>
<tr><td>Manda en el <strong>Cuadro de Resultados</strong></td><td>Manda en <strong>Disponibilidades</strong></td></tr>
</table></div>
<span class="tip">La contabilidad registra por lo <strong>devengado</strong>, no por lo percibido.</span>
<p><strong>Ejemplo:</strong> venta del 22/09 que se cobra el 07/10.</p>
<div class="tablewrap"><table class="num">
<tr><th>22/09 — se devenga</th><th>Debe</th><th>Haber</th></tr>
<tr><td>Créditos por ventas</td><td>605.000</td><td></td></tr>
<tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Ventas</td><td></td><td>500.000</td></tr>
<tr><td>&nbsp;&nbsp;&nbsp;&nbsp;IVA D.F.</td><td></td><td>105.000</td></tr>
</table></div>
<div class="tablewrap"><table class="num">
<tr><th>07/10 — se cobra</th><th>Debe</th><th>Haber</th></tr>
<tr><td>Cuenta corriente</td><td>605.000</td><td></td></tr>
<tr><td>&nbsp;&nbsp;&nbsp;&nbsp;Créditos por ventas</td><td></td><td>605.000</td></tr>
</table></div>
<p>El resultado quedó definido el 22. El 7/10 solo cambia la <strong>forma del activo</strong> (activo contra activo).</p>
<ul>
<li><strong>Una empresa rentable se puede quedar sin caja:</strong> si paga los costos antes de cobrar, financia al cliente con capital propio. <strong>Cuanto más rápido crece, más plata necesita.</strong></li>
<li><strong>Ciclo de conversión de efectivo</strong> = <span class="formula">días de cobranza + días de stock − días de pago</span>. En SaaS con pago anual adelantado es <strong>negativo</strong>: el cliente financia a la empresa.</li>
</ul>
<span class="tip">Caso típico de parcial: en el libro diario, el 31/10 se registra "Gastos de administración" en el Debe contra "Sueldos a pagar" en el Haber: <strong>se devengaron los sueldos</strong>. El 5/11, "Sueldos a pagar" en el Debe contra "Cuenta corriente" en el Haber: <strong>se pagaron</strong>.</span>`,
      },
      {
        title: 'Los libros y el circuito contable',
        html: `
<p>Para que todo esto no sea un caos, la contabilidad sigue un orden. Primero se define el <strong>plan de cuentas</strong>: la lista ordenada y numerada de todas las cuentas que va a usar la empresa. El <strong>manual de cuentas</strong> va un paso más allá y explica cada cuenta en detalle: qué se registra, cuándo y con qué variantes.</p>
<ul>
<li><strong>Plan de cuentas:</strong> listado ordenado y numerado de todas las cuentas. Es el "esquema de la base de datos".</li>
<li><strong>Manual de cuentas:</strong> el plan más el detalle de qué se imputa en cada cuenta y con qué criterio. Es la "documentación del esquema".</li>
</ul>
<p><strong>Plan de cuentas de EBT I SA:</strong></p>
<div class="tablewrap"><table>
<tr><th>1 ACTIVO</th><th>2 PASIVO</th><th>3 PN</th><th>4 INGRESOS</th><th>5 EGRESOS</th></tr>
<tr><td>1.1 Disponibilidades</td><td>2.1 Sueldos a pagar</td><td>3.1 Capital social</td><td>4.1 Ventas</td><td>5.1 Costo de ventas</td></tr>
<tr><td>1.2 Cuenta corriente</td><td>2.2 Deudas previsionales</td><td></td><td>4.2 Intereses ganados</td><td>5.2 Gastos de adm. y ventas</td></tr>
<tr><td>1.3 Plazo fijo</td><td>2.3 Deudas bancarias</td><td></td><td></td><td>5.3 Cargas sociales adm. y ventas</td></tr>
<tr><td>1.4 Créditos por ventas</td><td>2.4 IVA D.F.</td><td></td><td></td><td>5.4 Alquileres pagados</td></tr>
<tr><td>1.5 Bienes de uso</td><td></td><td></td><td></td><td>5.5 Intereses pagados</td></tr>
<tr><td>1.6 IVA C.F.</td><td></td><td></td><td></td><td>5.6 Impuesto a las ganancias</td></tr>
<tr><td></td><td></td><td></td><td></td><td>5.7 Otros gastos</td></tr>
</table></div>
<p>Los grupos 1, 2 y 3 arman el <strong>Balance</strong>. Los grupos 4 y 5, el <strong>Cuadro de Resultados</strong>.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Libro Diario</th><th>Libro Mayor</th></tr>
<tr><td>Contenido</td><td>Todas las transacciones (asientos)</td><td>Los movimientos de cada cuenta con su saldo</td></tr>
<tr><td>Objetivo</td><td>Control cotidiano</td><td>Evolución y saldo de las cuentas</td></tr>
<tr><td>Orden</td><td><strong>Cronológico</strong></td><td><strong>Por cuenta</strong></td></tr>
<tr><td>¿Obligatorio?</td><td><strong>Sí</strong> (y rubricado)</td><td><strong>No</strong> (pero sin él no hay Balance)</td></tr>
</table></div>
<p><strong>Mayorizar:</strong> copiar cada línea del Diario a la cuenta que corresponde, en forma de "T" (debe a la izquierda, haber a la derecha). Un saldo imposible, como una caja negativa, delata un error.</p>
<div class="flow"><span>Hecho económico</span><span>Asiento en el Diario</span><span>Mayorización</span><span>Saldo por cuenta</span><span>Estados contables</span><span>Análisis</span></div>
<p>El Balance de cierre es el de apertura del período siguiente.</p>
<p>El <strong>libro diario</strong> registra los asientos en orden cronológico, día por día: sirve para controlar el día a día y es obligatorio. El <strong>libro mayor</strong> toma esos mismos asientos y los agrupa por cuenta, para ver cómo evoluciona el saldo de cada una (cuánta plata hay en el banco, cuánto se le debe a los proveedores) y detectar errores. A partir del mayor se arman el Balance y el Cuadro de Resultados.</p>`,
      },
      {
        title: 'IVA: la empresa lo recauda, no lo paga',
        widget: 'iva',
        html: `
<p>El IVA es un impuesto que paga el <strong>consumidor final</strong>, pero que recaudan las empresas en cada etapa de la cadena. Cuando una empresa vende, cobra el IVA y se lo debe al Estado (débito fiscal). Cuando compra, paga IVA que después puede descontar (crédito fiscal). Lo que deposita es la diferencia: el IVA sobre el valor que ella agregó.</p>
<div class="tablewrap"><table>
<tr><th>Concepto (alícuota 21%)</th><th>Qué es</th><th>Dónde va</th></tr>
<tr><td>IVA crédito fiscal (compras)</td><td>Derecho contra el Estado</td><td><strong>ACTIVO</strong></td></tr>
<tr><td>IVA débito fiscal (ventas)</td><td>Deuda con el Estado</td><td><strong>PASIVO</strong></td></tr>
</table></div>
<ul>
<li><strong>El IVA nunca es resultado</strong>: no es ingreso ni egreso. El gasto o el bien se registra <strong>por el neto</strong>: un equipo de $500.000 + IVA se activa por <strong>$500.000</strong>, no por $605.000.</li>
<li>Excepción: el <strong>monotributista o consumidor final</strong> no computa crédito fiscal, así que para él el IVA <strong>sí es costo</strong>.</li>
<li>Sueldos y cargas sociales <strong>no llevan IVA</strong>.</li>
</ul>
<span class="formula big">Posición de IVA = Débito fiscal − Crédito fiscal</span>
<ul>
<li>Si D.F. &gt; C.F., se deposita la diferencia. Es el caso normal.</li>
<li>Si C.F. &gt; D.F., hay <strong>saldo a favor</strong> (un activo que se usa en los meses siguientes).</li>
<li>EBT I SA: D.F. $315.000 − C.F. ($31.500 + $105.000 + $42.000 + $21.000 = $199.500) = <strong>$115.500 a pagar</strong>.</li>
</ul>
<span class="ebt">Una EBT que <strong>exporta servicios</strong> acumula saldo a favor, porque la exportación no genera débito. Es plata inmovilizada en ARCA.</span>
<p>Por eso el IVA nunca es un ingreso ni un egreso de la empresa: el débito fiscal es un pasivo (plata del Estado que la empresa tiene en su poder) y el crédito fiscal es un activo (un derecho a descontar). Una consecuencia importante para las EBT que exportan: las exportaciones no pagan IVA, así que acumulan crédito fiscal que no pueden descontar contra ventas y tienen que recuperar con un trámite de devolución ante ARCA, que lleva tiempo.</p>`,
      },
      {
        title: 'Ganancias, Ingresos Brutos y Ley de Economía del Conocimiento',
        html: `
<p>Además del IVA, una empresa enfrenta otros impuestos con lógicas distintas. El <strong>impuesto a las ganancias</strong> se paga sobre el resultado: si la empresa pierde, no paga. <strong>Ingresos Brutos</strong> es provincial y se paga sobre la facturación, gane o pierda la empresa, por eso pesa tanto en negocios de margen bajo.</p>
<div class="tablewrap"><table>
<tr><th>Impuesto a las Ganancias (nacional)</th><th>Ingresos Brutos (provincial)</th></tr>
<tr><td>Grava el <strong>resultado</strong></td><td>Grava la <strong>facturación</strong></td></tr>
<tr><td>Si la empresa pierde, <strong>no paga</strong></td><td>Se paga <strong>aunque la empresa pierda</strong></td></tr>
<tr><td>Escala 2026 para personas jurídicas: <strong>25%</strong> hasta $133.514.185,74; <strong>30%</strong> hasta $1.335.141.857,38; <strong>35%</strong> en adelante</td><td>Cada provincia fija la alícuota; duele más con margen bajo</td></tr>
</table></div>
<p>El ejercicio integrador usa 35% plano para simplificar.</p>
<p><strong>Régimen de Economía del Conocimiento (Ley 27.506):</strong></p>
<ul>
<li><strong>Ganancias:</strong> reducción de <strong>hasta el 60%</strong> del impuesto, según el tamaño.</li>
<li><strong>Contribuciones patronales:</strong> bono de crédito fiscal del <strong>70%</strong> (80% para ciertos grupos: mujeres, personas con discapacidad, doctorados STEM, entre otros).</li>
<li><strong>Exportación de servicios:</strong> exención de derechos de exportación.</li>
<li><strong>Requisitos:</strong> al menos <strong>70% de la facturación</strong> en actividades promovidas, más <strong>2 de 3</strong>: certificación de calidad, inversión en I+D o capacitación, exportaciones.</li>
<li><strong>10 años</strong> de beneficios, con revalidación <strong>cada 2 años</strong>.</li>
</ul>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'analisis',
    title: 'Del asiento al análisis',
    short: 'Asientos y ratios',
    icon: '🔎',
    color: '#f778ba',
    tag: 'Clase 07 · Contabilidad',
    tagline: 'El ejercicio integrador EBT I SA de punta a punta, los ratios y lo que el balance no cuenta.',
    topics: [
      {
        title: 'El ejercicio integrador: EBT I SA',
        html: `
<p>Este ejercicio junta todo lo visto en contabilidad: una empresa ficticia, EBT I SA, que durante un mes se constituye, compra equipos, contrata gente, vende, cobra, paga y se endeuda. Cada operación hay que registrarla con su asiento, pasarla al mayor y, al final, armar el Balance y el Cuadro de Resultados.</p>
<p>La mejor forma de estudiarlo es hacerlo uno mismo antes de mirar la solución, y verificar en cada paso que el Balance siga cerrando (activo = pasivo + patrimonio neto). Si en algún paso no cierra, el error está en ese asiento.</p>
<p><strong>Empresa de criptografía y seguridad informática, 4 socios.</strong></p>
<ul>
<li>01/09/2023: capital de <strong>$1.000.000</strong>. Préstamo bancario de <strong>$200.000 al 1% mensual en 10 cuotas</strong>: la cuota de capital es de $20.000 más el interés, y se paga el último día hábil. <strong>Solo el interés es resultado.</strong></li>
<li>Todo lleva <strong>21% de IVA</strong>, salvo lo aclarado. Ganancias: <strong>35%</strong>.</li>
</ul>
<div class="tablewrap"><table class="num">
<tr><th>Balance inicial al 01/09/2023</th><th>$</th></tr>
<tr><td>Disponibilidades</td><td>200.000</td></tr>
<tr><td>Cuenta corriente</td><td>1.000.000</td></tr>
<tr class="tot"><td>Total activo</td><td>1.200.000</td></tr>
<tr><td>Deudas bancarias</td><td>200.000</td></tr>
<tr><td>Capital</td><td>1.000.000</td></tr>
<tr class="tot"><td>Total pasivo + PN</td><td>1.200.000</td></tr>
</table></div>
<div class="tablewrap"><table>
<tr><th>Fecha</th><th>Hecho de septiembre</th></tr>
<tr><td>01/09</td><td>Alquiler de la oficina: $150.000 + IVA (se paga el 1° de cada mes)</td></tr>
<tr><td>01/09</td><td>Compra de computadoras: $500.000 + IVA</td></tr>
<tr><td>01/09</td><td>Plazo fijo de $200.000 al 10% mensual hasta el último día hábil</td></tr>
<tr><td>08/09</td><td>Venta de $1.000.000 + IVA cobrada por transferencia; costo de $200.000 + IVA pagado</td></tr>
<tr><td>15/09</td><td>Se devengan sueldos por $500.000 (se pagan el último día hábil); cargas sociales del 30% (se pagan el 5 del mes siguiente)</td></tr>
<tr><td>22/09</td><td>Venta de $500.000 + IVA a cobrar en 15 días; costo de $100.000 + IVA pagado en el momento</td></tr>
<tr><td>28/09</td><td>Fiesta: $50.000 en <strong>efectivo</strong>, sin IVA</td></tr>
<tr><td>29/09</td><td>Vence el plazo fijo y se reconstituye <strong>capitalizando</strong> el interés</td></tr>
<tr><td>29/09</td><td>Se devenga y paga Ganancias del mes</td></tr>
<tr><td>29/09</td><td>Se pagan los sueldos y la cuota del préstamo con su interés</td></tr>
</table></div>`,
      },
      {
        title: 'Solución paso a paso: Diario, Mayor y estados',
        widget: 'ledger',
        html: `
<p>El simulador recorre los asientos uno por uno. En cada paso se ve qué cuentas se mueven, cómo cambian sus saldos en el mayor y cómo queda el Balance. Fijate en tres cosas: que cada asiento tenga el mismo total en el Debe y en el Haber, que las ventas y compras separen el IVA, y que los resultados se registren cuando se devengan, no cuando se cobran.</p>
<p>El simulador de abajo registra los 14 asientos de a uno. Con cada asiento vas viendo cómo se mueven las cuentas del <strong>Mayor</strong>, el <strong>Cuadro de Resultados</strong> y el <strong>Balance</strong>, y que la ecuación patrimonial cierra en todos los pasos.</p>
<p><strong>Las cuatro trampas del ejercicio:</strong></p>
<ul>
<li><strong>El IVA no es resultado.</strong> Las computadoras se activan por $500.000, no por $605.000. El IVA no aparece en ninguna línea del Cuadro de Resultados.</li>
<li><strong>El plazo fijo es activo contra activo.</strong> Constituirlo no es un gasto. El interés capitalizado <strong>sí</strong> es un ingreso.</li>
<li><strong>La cuota del préstamo</strong> tiene dos partes: el capital <strong>cancela pasivo</strong>; solo el interés es egreso.</li>
<li><strong>Los sueldos</strong> se devengan el 15 (egreso contra pasivo) y se pagan el 29 (pasivo contra activo). Son dos asientos distintos.</li>
</ul>`,
      },
      {
        title: 'Los estados finales y cómo leerlos',
        html: `
<p>Con los estados armados, el trabajo no termina: hay que <strong>leerlos</strong>. La pregunta de parcial suele ser "analice la situación económica y financiera de la empresa", y se responde en dos partes: qué dice el Cuadro de Resultados (si gana y cuánto) y qué dice el Balance (si puede pagar lo que debe y cómo se financia).</p>
<div class="tablewrap"><table class="num">
<tr><th>Cuadro de Resultados — septiembre 2023</th><th>$</th></tr>
<tr><td>Ventas</td><td>1.500.000</td></tr>
<tr><td>Costo de ventas</td><td class="neg">(300.000)</td></tr>
<tr class="tot"><td>Utilidad bruta (80%)</td><td>1.200.000</td></tr>
<tr><td>Sueldos de adm. y ventas</td><td class="neg">(500.000)</td></tr>
<tr><td>Cargas sociales</td><td class="neg">(150.000)</td></tr>
<tr><td>Alquiler</td><td class="neg">(150.000)</td></tr>
<tr class="tot"><td>Utilidad de explotación</td><td>400.000</td></tr>
<tr><td>Gastos secundarios (festejos)</td><td class="neg">(50.000)</td></tr>
<tr class="tot"><td>Utilidad operativa</td><td>350.000</td></tr>
<tr><td>Intereses ganados</td><td>20.000</td></tr>
<tr><td>Intereses pagados</td><td class="neg">(2.000)</td></tr>
<tr class="tot"><td>Utilidad antes de I.G.</td><td>368.000</td></tr>
<tr><td>Impuesto a las ganancias (35%)</td><td class="neg">(128.800)</td></tr>
<tr class="tot"><td>UTILIDAD NETA</td><td>239.200</td></tr>
</table></div>
<p>De cada $100 vendidos quedan unos $16 después de impuestos.</p>
<div class="tablewrap"><table class="num">
<tr><th>ACTIVO</th><th>$</th><th>PASIVO + PN</th><th>$</th></tr>
<tr><td>Disponibilidades</td><td>150.000</td><td>Deudas bancarias</td><td>180.000</td></tr>
<tr><td>Cuenta corriente</td><td>209.700</td><td>Deudas previsionales</td><td>150.000</td></tr>
<tr><td>Plazo fijo</td><td>220.000</td><td>IVA a pagar</td><td>115.500</td></tr>
<tr><td>Créditos por ventas</td><td>605.000</td><td><strong>Total pasivo</strong></td><td><strong>445.500</strong></td></tr>
<tr><td><strong>Total activo corriente</strong></td><td><strong>1.184.700</strong></td><td>Capital</td><td>1.000.000</td></tr>
<tr><td>Bienes de uso</td><td>500.000</td><td>Utilidades del ejercicio</td><td>239.200</td></tr>
<tr><td><strong>Total activo no corriente</strong></td><td><strong>500.000</strong></td><td><strong>Total PN</strong></td><td><strong>1.239.200</strong></td></tr>
<tr class="tot"><td>TOTAL ACTIVO</td><td>1.684.700</td><td>TOTAL PASIVO + PN</td><td>1.684.700</td></tr>
</table></div>
<span class="tip">El PN pasó de $1.000.000 a <strong>$1.239.200</strong>: creció exactamente la utilidad. El activo cambió de forma (ahora hay equipos y un crédito). <strong>La caja bajó de $1.200.000 a $359.700 aunque la empresa ganó plata.</strong> Económico ≠ financiero.</span>
<p>Algunas reglas que dio la cátedra para leer un balance: si más del <strong>20% del activo está en efectivo</strong>, esa plata no está generando nada; si hay muchos bienes <strong>muy amortizados</strong>, habría que renovar equipos; la <strong>deuda tiene que ser menor que el activo</strong>; y la cuenta de <strong>deudores (créditos por ventas) no tiene que crecer</strong> sin control, porque es plata vendida que no se cobra y que no paga intereses.</p>`,
      },
      {
        title: 'Análisis de estados contables: los ratios',
        widget: 'ratios',
        html: `
<p>Los números sueltos de un balance dicen poco: tener $1.000.000 de deuda es mucho para un kiosco y nada para una multinacional. Los <strong>ratios</strong> resuelven eso comparando una cuenta con otra, y así permiten medir la salud de la empresa y compararla con otras o con ella misma en el tiempo.</p>
<p>Se agrupan según la pregunta que responden: <strong>liquidez</strong> (¿puede pagar sus deudas de corto plazo?), <strong>endeudamiento</strong> (¿cuánto depende de plata de terceros?) y <strong>rentabilidad</strong> (¿cuánto gana en relación con lo que tiene o con lo que pusieron los dueños?).</p>
<p>Un número solo no dice nada: hay que compararlo contra el sector o contra el propio pasado.</p>
<p><strong>Liquidez — ¿puedo pagar lo que vence?</strong> (aspecto financiero)</p>
<div class="tablewrap"><table>
<tr><th>Indicador</th><th>Fórmula</th><th>Referencia</th></tr>
<tr><td>Liquidez corriente</td><td>Activo corriente / Pasivo corriente</td><td>&gt; 1</td></tr>
<tr><td>Liquidez inmediata (prueba ácida)</td><td>(Disponibilidades + inversiones) / Pasivo corriente</td><td>≈ 1</td></tr>
<tr><td>Capital de trabajo</td><td>Activo corriente − Pasivo corriente</td><td>Positivo</td></tr>
</table></div>
<p>Las referencias cambian por sector: un supermercado opera bien con liquidez menor a 1 porque cobra al contado y paga a 60 días.</p>
<p><strong>Endeudamiento — ¿de quién es la empresa?</strong></p>
<div class="tablewrap"><table>
<tr><th>Indicador</th><th>Fórmula</th><th>Qué dice</th></tr>
<tr><td>Endeudamiento</td><td>Pasivo / Activo</td><td>Qué parte financiaron terceros</td></tr>
<tr><td>Deuda sobre capital propio</td><td>Pasivo / PN</td><td>Pesos de terceros por cada peso de los socios</td></tr>
<tr><td>Solvencia</td><td>Activo / Pasivo</td><td>Cuántas veces el activo cubre la deuda</td></tr>
</table></div>
<p><strong>Apalancamiento:</strong> endeudarse no es malo. Si el negocio rinde más que lo que cuesta la deuda, mejora el rendimiento de los socios. Pero <strong>amplifica en los dos sentidos</strong>: la ganancia y la pérdida. Una EBT temprana casi no toma deuda: sin activos tangibles no hay garantías.</p>
<p><strong>Rentabilidad — ¿vale la pena?</strong> (aspecto económico)</p>
<div class="tablewrap"><table>
<tr><th>Indicador</th><th>Fórmula</th><th>Qué dice</th></tr>
<tr><td>Margen bruto</td><td>Utilidad bruta / Ventas</td><td>Cuánto deja el producto</td></tr>
<tr><td>Margen neto</td><td>Utilidad neta / Ventas</td><td>Cuánto queda de cada peso vendido</td></tr>
<tr><td>ROA</td><td>Utilidad neta / Activo total</td><td>Rendimiento del activo, sin importar el financiamiento</td></tr>
<tr><td>ROE</td><td>Utilidad neta / PN</td><td>Rendimiento de la plata de los socios (lo que mira el inversor)</td></tr>
</table></div>
<span class="warn">Un <strong>ROE alto con PN muy chico</strong> no es mérito: es apalancamiento disfrazado. Y los ratios de un mes <strong>no se anualizan multiplicando por 12</strong>.</span>
<p><strong>Lectura de EBT I SA:</strong> la empresa está <strong>sana</strong>: cubre lo que vence más de 2 veces, es mayormente de los socios y tiene un margen bruto típico de software. <strong>El punto de atención no es la solvencia, es la caja</strong>: hay $605.000 sin cobrar y $115.500 de IVA a depositar.</p>`,
      },
      {
        title: 'Señales de alerta ("yellow flags")',
        html: `
<p>Dos infografías que circulan en la carpeta compartida de la materia (de Brian Feroldi, en inglés) resumen qué mirar para detectar problemas. Ninguna es una prueba de que algo ande mal: son señales para <strong>preguntar más</strong>.</p>
<div class="tablewrap"><table>
<tr><th>En el Cuadro de Resultados</th><th>Por qué preocupa</th></tr>
<tr><td>El crecimiento de las ventas <strong>se desploma</strong> de golpe</td><td>El negocio puede estar perdiendo mercado</td></tr>
<tr><td>El <strong>margen bruto cae</strong> período a período</td><td>Pierde poder de precio o le suben los costos</td></tr>
<tr><td>El gasto en <strong>marketing crece más rápido que las ventas</strong></td><td>Cada venta nueva cuesta cada vez más</td></tr>
<tr><td>Hay una <strong>desvalorización del goodwill</strong></td><td>Pagó de más por una empresa que compró</td></tr>
<tr><td>La <strong>dilución</strong> es excesiva (cada vez más acciones)</td><td>La ganancia por acción se reparte entre más acciones</td></tr>
<tr><td>Paga una <strong>tasa de impuestos</strong> siempre menor que la del país</td><td>Las ganancias pueden no ser sostenibles</td></tr>
</table></div>
<div class="tablewrap"><table>
<tr><th>En el Balance</th><th>Por qué preocupa</th></tr>
<tr><td>La <strong>caja es menor que la deuda total</strong></td><td>Depende de refinanciarse</td></tr>
<tr><td>La <strong>deuda de corto plazo supera a la caja</strong></td><td>Puede tener problemas para pagar este año</td></tr>
<tr><td>Los <strong>créditos por ventas crecen más rápido que las ventas</strong></td><td>Vende pero no cobra, o vende con plazos cada vez más largos</td></tr>
<tr><td>Los <strong>bienes de cambio crecen más rápido que las ganancias</strong></td><td>Stock que no rota</td></tr>
<tr><td>El <strong>goodwill</strong> pasa del 50% del activo</td><td>Gran parte del activo es la prima pagada por adquisiciones</td></tr>
<tr><td>Los <strong>intangibles</strong> pasan del 50% del activo</td><td>Activos difíciles de valuar y de vender</td></tr>
<tr><td>Hay <strong>acciones preferidas</strong></td><td>Tienen prioridad sobre los accionistas comunes</td></tr>
<tr><td>Los <strong>resultados acumulados son negativos</strong></td><td>La empresa perdió plata en su historia</td></tr>
</table></div>
<span class="tip">Varias se leen con los <strong>ratios</strong> del tema anterior: la caja contra la deuda es la liquidez, y la deuda contra el patrimonio es el endeudamiento.</span>`,
      },
      {
        title: 'Lo que los estados contables no dicen',
        html: `
<p>Los estados contables son la mejor fuente de información sobre una empresa, pero tienen límites. Registran lo que se puede medir en dinero y documentar, y lo valúan al costo histórico. Todo lo que no entra en esa definición queda afuera, aunque sea lo más valioso.</p>
<ol>
<li><strong>Es una foto de un día:</strong> se puede "acomodar" (<em>window dressing</em>: pagar el 2/1 en vez del 28/12).</li>
<li><strong>Valores históricos:</strong> un inmueble de hace 20 años figura por lo que costó.</li>
<li><strong>Faltan los intangibles propios:</strong> equipo, código, base de usuarios, marca. Es el activo principal de una EBT.</li>
<li><strong>Hay criterio adentro:</strong> vida útil, previsiones, momento de reconocer los ingresos.</li>
</ol>
<span class="tip">La contabilidad es un <strong>punto de partida, no un veredicto</strong>.</span>
<p>En una EBT esto pesa mucho: el talento del equipo, la base de usuarios, la reputación o el conocimiento acumulado no aparecen en el balance, salvo que se compre otra empresa y se pague por ellos (eso es el <strong>fondo de comercio</strong> o <em>goodwill</em>: el valor de los beneficios extra que genera una empresa por su clientela, su organización o su prestigio). Por eso las empresas tecnológicas suelen cotizar muy por encima de su valor contable.</p>`,
      },
      {
        title: 'Normas, auditoría y ajuste por inflación',
        html: `
<p>Para que los estados contables de distintas empresas se puedan comparar y sean confiables, se arman siguiendo <strong>normas</strong> comunes y los revisa un <strong>auditor</strong> independiente. El régimen impositivo cambia de un país a otro, pero el modelo de estados contables está estandarizado.</p>
<ul>
<li><strong>FACPCE</strong> (Federación Argentina de Consejos Profesionales de Ciencias Económicas): dicta las <strong>Resoluciones Técnicas (RT)</strong>. Los <strong>consejos provinciales</strong> adoptan cada RT en su jurisdicción.</li>
<li><strong>RT 54:</strong> Norma Unificada Argentina de Contabilidad.</li>
<li><strong>NIIF:</strong> normas internacionales. Las aplican las empresas que <strong>cotizan</strong>, bajo el control de la <strong>CNV</strong>.</li>
<li>La razón de fondo de todas las normas es la <strong>comparabilidad</strong>.</li>
</ul>
<div class="tablewrap"><table>
<tr><th>Opinión del auditor</th><th>Significado</th></tr>
<tr><td>Favorable (limpia)</td><td>Los estados reflejan razonablemente la situación, sin reparos</td></tr>
<tr><td>Con salvedades</td><td>La reflejan razonablemente, salvo puntos concretos</td></tr>
<tr><td>Adversa</td><td>No reflejan razonablemente la situación</td></tr>
<tr><td>Abstención de opinión</td><td>El auditor no pudo formarse una opinión (suele ser por falta de información). Es la peor</td></tr>
</table></div>
<span class="warn">La auditoría <strong>no certifica que la empresa esté bien</strong>: opina sobre los estados, no sobre el negocio. Una empresa quebrada puede tener un dictamen limpio.</span>
<p><strong>Inflación y contabilidad.</strong> La contabilidad suma pesos, y con inflación <strong>un peso de enero no es la misma unidad que uno de diciembre</strong>. Datos del INDEC a julio de 2026: <strong>2,1% mensual</strong>, <strong>19,3% acumulado</strong> en el año, <strong>33,8% interanual</strong>.</p>
<ul>
<li>El activo queda subvaluado y los ejercicios no se pueden comparar.</li>
<li><strong>La utilidad aparece inflada</strong>: ventas en pesos de hoy contra costos en pesos de ayer.</li>
<li>Se paga impuesto y se reparten dividendos sobre ganancias ficticias.</li>
</ul>
<p><strong>Ajuste por inflación:</strong> <strong>reexpresar</strong> es llevar todas las partidas a moneda de la fecha de cierre usando un índice.</p>
<div class="tablewrap"><table>
<tr><th>Partidas</th><th>Ejemplos</th><th>¿Se reexpresan?</th></tr>
<tr><td>Monetarias</td><td>Caja, bancos, créditos y deudas en pesos</td><td class="no-c"><strong>No</strong> (ya están en moneda de cierre)</td></tr>
<tr><td>No monetarias</td><td>Bienes de uso, bienes de cambio, capital</td><td class="ok-c"><strong>Sí</strong>, por el índice</td></tr>
</table></div>
<ul>
<li><strong>RECPAM</strong> (Resultado por Exposición a Cambios en el Poder Adquisitivo de la Moneda): <strong>tener plata durante la inflación hace perder; deber plata hace ganar</strong>. Es una línea propia del Cuadro de Resultados.</li>
<li>Norma: <strong>RT 6</strong>, hoy integrada en la RT 54. Es <strong>obligatorio cuando la inflación acumulada de 3 años supera el 100%</strong>. En Argentina rige para ejercicios cerrados <strong>desde el 01/07/2018</strong> y sigue vigente. La FACPCE publica el índice todos los meses.</li>
</ul>`,
      },
    ],
  },
];
