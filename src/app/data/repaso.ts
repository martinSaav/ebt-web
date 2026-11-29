import { Section } from './types';

export const REPASO: Section[] = [
  /* ================================================================ */
  {
    slug: 'machete',
    title: 'Machete de fórmulas',
    short: 'Machete de fórmulas',
    icon: '🧮',
    color: '#ffd54f',
    tag: 'Repaso',
    tagline: 'Todas las fórmulas del primer parcial en una sola página.',
    topics: [
      {
        title: 'Economía',
        html: `
<div class="tablewrap"><table>
<tr><th>Concepto</th><th>Fórmula</th></tr>
<tr><td>PBI corriente</td><td><span class="formula">Σ p<sub>t</sub> · q<sub>t</sub></span></td></tr>
<tr><td>PBI constante</td><td><span class="formula">Σ p<sub>0</sub> · q<sub>t</sub></span></td></tr>
<tr><td>Deflactor del PBI</td><td><span class="formula">PBI corriente / PBI constante × 100</span></td></tr>
<tr><td>Relación nominal-real</td><td><span class="formula">(1 + g nominal) = (1 + g real) × (1 + inflación)</span></td></tr>
<tr><td>PBI pm</td><td><span class="formula">PBIcf + Ti − Ts</span></td></tr>
<tr><td>PBN</td><td><span class="formula">PBI + RF</span></td></tr>
<tr><td>PNI</td><td><span class="formula">PBI − D</span></td></tr>
<tr><td>PNN</td><td><span class="formula">PBI + RF − D</span></td></tr>
<tr><td>Demanda agregada</td><td><span class="formula">DA = C + G + I + (X − M) = Q = Y</span></td></tr>
<tr><td>Cuenta corriente</td><td><span class="formula">CC = RF + X − M</span></td></tr>
<tr><td>Reservas</td><td><span class="formula">ΔR = CC + CKF</span></td></tr>
<tr><td>Ingreso nacional</td><td><span class="formula">YN = Y + RF</span></td></tr>
<tr><td>Función de demanda</td><td><span class="formula">QD = f(PBS, Y, PS, PC, X)</span></td></tr>
<tr><td>Función de oferta</td><td><span class="formula">QO = f(PBS, PF, Z, X)</span></td></tr>
<tr><td>Elasticidad-precio</td><td><span class="formula">Ep = %ΔQ / %ΔP</span></td></tr>
<tr><td>Elasticidad punto medio</td><td><span class="formula">[ΔQ / promedio(Q)] / [ΔP / promedio(P)]</span></td></tr>
<tr><td>Elasticidad-ingreso</td><td><span class="formula">Ey = %ΔQ / %ΔY</span></td></tr>
<tr><td>Elasticidad cruzada</td><td><span class="formula">Exy = %ΔQx / %ΔPy</span></td></tr>
<tr><td>Ingreso total</td><td><span class="formula">IT = P × Q</span> · variación: <span class="formula">(1 + %ΔP)(1 + %ΔQ) − 1</span></td></tr>
<tr><td>Base monetaria</td><td><span class="formula">BM = C + R</span></td></tr>
<tr><td>Oferta monetaria</td><td><span class="formula">M = C + D</span></td></tr>
<tr><td>M1 / M2 / M3</td><td><span class="formula">C + CC</span> / <span class="formula">M1 + CA + PF&lt;1 año</span> / <span class="formula">M2 + PF&gt;1 año + otros</span></td></tr>
<tr><td>Depósitos</td><td><span class="formula">D = P + R</span></td></tr>
<tr><td>Teoría cuantitativa</td><td><span class="formula">M · V = P · Q</span></td></tr>
<tr><td>IPC</td><td><span class="formula">costo de la canasta hoy / costo de la canasta en el año base</span></td></tr>
</table></div>`,
      },
      {
        title: 'Contabilidad',
        html: `
<div class="tablewrap"><table>
<tr><th>Concepto</th><th>Fórmula</th></tr>
<tr><td>Patrimonio Neto</td><td><span class="formula">(Bienes + Derechos) − Obligaciones</span></td></tr>
<tr><td>Ecuación patrimonial</td><td><span class="formula">Activo = Pasivo + PN</span></td></tr>
<tr><td>Utilidad neta</td><td><span class="formula">Ingresos − Egresos</span></td></tr>
<tr><td>Amortización lineal</td><td><span class="formula">Valor del bien / vida útil</span></td></tr>
<tr><td>Posición de IVA</td><td><span class="formula">Débito fiscal − Crédito fiscal</span></td></tr>
<tr><td>Ciclo de conversión de efectivo</td><td><span class="formula">Días de cobranza + días de stock − días de pago</span></td></tr>
<tr><td>Días de cobranza</td><td><span class="formula">Créditos / Ventas × días del período</span></td></tr>
<tr><td>Liquidez corriente</td><td><span class="formula">AC / PC</span></td></tr>
<tr><td>Liquidez inmediata</td><td><span class="formula">(Disponibilidades + inversiones) / PC</span></td></tr>
<tr><td>Capital de trabajo</td><td><span class="formula">AC − PC</span></td></tr>
<tr><td>Endeudamiento</td><td><span class="formula">Pasivo / Activo</span></td></tr>
<tr><td>Deuda / capital propio</td><td><span class="formula">Pasivo / PN</span></td></tr>
<tr><td>Solvencia</td><td><span class="formula">Activo / Pasivo</span></td></tr>
<tr><td>Margen bruto</td><td><span class="formula">Utilidad bruta / Ventas</span></td></tr>
<tr><td>Margen neto</td><td><span class="formula">Utilidad neta / Ventas</span></td></tr>
<tr><td>ROA</td><td><span class="formula">Utilidad neta / Activo</span></td></tr>
<tr><td>ROE</td><td><span class="formula">Utilidad neta / PN</span></td></tr>
</table></div>
<p><strong>La tabla del debe y el haber:</strong> Activo y Egresos aumentan por el <strong>debe</strong>; Pasivo, PN e Ingresos aumentan por el <strong>haber</strong>.</p>`,
      },
      {
        title: 'Finanzas y evaluación de proyectos',
        html: `
<div class="tablewrap"><table>
<tr><th>Concepto</th><th>Fórmula</th></tr>
<tr><td>Interés simple</td><td><span class="formula">I = P · i · n</span></td></tr>
<tr><td>Valor futuro simple</td><td><span class="formula">VF = P · (1 + i · n)</span></td></tr>
<tr><td>Valor futuro compuesto</td><td><span class="formula">VF = P · (1 + i)<sup>n</sup></span></td></tr>
<tr><td>Valor presente</td><td><span class="formula">VP = VF / (1 + i)<sup>n</sup></span></td></tr>
<tr><td>Tasa efectiva desde TNA</td><td><span class="formula">TEA = (1 + TNA/m)<sup>m</sup> − 1</span></td></tr>
<tr><td>Tasa equivalente</td><td><span class="formula">i<sub>2</sub> = (1 + i<sub>1</sub>)<sup>plazo2 / plazo1</sup> − 1</span></td></tr>
<tr><td>Factor de anualidad</td><td><span class="formula">F = [1 − (1 + i)<sup>−n</sup>] / i</span></td></tr>
<tr><td>Valor presente de anualidad</td><td><span class="formula">VP = C · F</span></td></tr>
<tr><td>Valor futuro de anualidad</td><td><span class="formula">VF = C · [(1 + i)<sup>n</sup> − 1] / i</span></td></tr>
<tr><td>Perpetuidad</td><td><span class="formula">VP = C / i</span></td></tr>
<tr><td>Cuota del sistema francés</td><td><span class="formula">C = P / F</span></td></tr>
<tr><td>Amortización del sistema alemán</td><td><span class="formula">A = P / n</span></td></tr>
<tr><td>Cuota del sistema directo</td><td><span class="formula">C = P / n + P · i</span></td></tr>
<tr><td>Tasa real</td><td><span class="formula">i<sub>real</sub> = (1 + i<sub>nominal</sub>) / (1 + inflación) − 1</span></td></tr>
<tr><td>KTOP</td><td><span class="formula">Activo corriente operativo − Pasivo corriente operativo</span></td></tr>
<tr><td>Punto de equilibrio</td><td><span class="formula">Costos fijos / (Precio unitario − Costo variable unitario)</span></td></tr>
<tr><td>Rentabilidad sobre costos</td><td><span class="formula">Ganancia neta / Costos totales × 100</span></td></tr>
<tr><td>Margen</td><td><span class="formula">Ganancia / Precio de venta × 100</span></td></tr>
<tr><td>ROI</td><td><span class="formula">Ganancia neta / Inversión total × 100</span></td></tr>
<tr><td>VAN</td><td><span class="formula">Σ F<sub>t</sub> / (1 + TREMA)<sup>t</sup> − Inversión inicial</span></td></tr>
<tr><td>TIR</td><td>La tasa <em>r</em> que hace <span class="formula">VAN = 0</span></td></tr>
<tr><td>Precio de un bono</td><td><span class="formula">P<sub>0</sub> = C · F + VN / (1 + i)<sup>n</sup></span></td></tr>
<tr><td>Duration</td><td><span class="formula">d = Σ t · F<sub>t</sub> / Σ F<sub>t</sub></span> (flujos descontados)</td></tr>
<tr><td>PER</td><td><span class="formula">PPA / UPA</span></td></tr>
<tr><td>Valor de una acción (Gordon)</td><td><span class="formula">P<sub>0</sub> = D<sub>1</sub> / (r − g)</span></td></tr>
</table></div>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'practica',
    title: 'Ejercicios resueltos y errores típicos',
    short: 'Ejercicios y errores',
    icon: '📝',
    color: '#f0883e',
    tag: 'Repaso',
    tagline: 'Las consignas de "Para practicar" de cada clase, con la respuesta escondida, y las confusiones clásicas.',
    topics: [
      {
        title: 'Economía (clases 01 a 04)',
        html: `
<p>Pensá la respuesta antes de abrir cada una.</p>
<details><summary>C01 · ¿En cuántos de los 14 años cayó el PBI a precios constantes, y en cuáles?</summary>
<p><strong>En 5:</strong> 2009 (−5,9%), 2012 (−1,0%), 2014 (−2,5%), 2016 (−3,5%) y 2018 (−4,6%, dato al tercer trimestre).</p></details>
<details><summary>C01 · Si el PBI nominal crece 100% y el real 5%, ¿cuánto subieron los precios?</summary>
<p><span class="formula">(1 + 1,00) = (1 + 0,05) × (1 + π)</span> → π = 2 / 1,05 − 1 ≈ <strong>90,5%</strong>. No es 95%: la relación es multiplicativa.</p></details>
<details><summary>C01 · Dibujar una FPP con un punto eficiente, uno ineficiente y uno inalcanzable.</summary>
<p>Curva cóncava. Un punto <strong>sobre</strong> la curva es eficiente; uno <strong>debajo</strong> es ineficiente (recursos ociosos); uno <strong>por encima</strong> es inalcanzable.</p></details>
<details><summary>C02 · Sube el precio del café. ¿Qué le pasa a la demanda de azúcar?</summary>
<p>Café y azúcar son <strong>complementarios</strong>: baja la cantidad de café y <strong>la demanda de azúcar se desplaza a la izquierda</strong>. Caen el precio y la cantidad de equilibrio del azúcar.</p></details>
<details><summary>C02 · Sube el sueldo de los programadores. ¿Qué curva se mueve en el mercado de software?</summary>
<p>Sube el precio de un factor (PF), así que <strong>la oferta se desplaza a la izquierda</strong>: <strong>sube el precio</strong> de equilibrio y <strong>baja la cantidad</strong>.</p></details>
<details><summary>C02 · Se fija un precio máximo por encima del equilibrio. ¿Cambia algo?</summary>
<p><strong>No.</strong> Un precio máximo solo tiene efecto si está <strong>por debajo</strong> del equilibrio. El mercado sigue en su equilibrio: el máximo "no es operativo".</p></details>
<details><summary>C03 · Un bien pasa de $80 a $100 y la cantidad cae de 50 a 40. Elasticidad con punto medio.</summary>
<p>%ΔQ = −10 / 45 = −0,222; %ΔP = 20 / 90 = 0,222 → <strong>Ep = 1 (unitaria)</strong>.</p></details>
<details><summary>C03 · Si Ep = 0,4 y subís el precio 15%, ¿qué pasa con la facturación?</summary>
<p>La cantidad cae 0,4 × 15% = 6% → 1,15 × 0,94 = 1,081 → <strong>la facturación sube cerca de 8,1%</strong> (demanda inelástica).</p></details>
<details><summary>C03 · Clasificar: nubes públicas, panaderías de barrio, distribución de agua corriente.</summary>
<p>Nubes públicas (AWS, Azure, GCP): <strong>oligopolio</strong>. Panaderías de barrio: <strong>competencia monopólica</strong>. Agua corriente: <strong>monopolio natural</strong>.</p></details>
<details><summary>C04 · Ordenar de más a menos líquido: plazo fijo a 90 días, efectivo, caja de ahorro, un departamento.</summary>
<p><strong>Efectivo &gt; caja de ahorro &gt; plazo fijo a 90 días &gt; departamento.</strong></p></details>
<details><summary>C04 · Si M crece 40%, V no se mueve y Q crece 2%, ¿cuánto sube P?</summary>
<p><span class="formula">1,40 × 1 = (1 + π) × 1,02</span> → π = 1,40 / 1,02 − 1 ≈ <strong>37,3%</strong>. La aproximación aditiva da 40% − 2% = 38%.</p></details>
<details><summary>C04 · Un sindicato pide 30% porque espera 30% de inflación. ¿Qué tipo de inflación es?</summary>
<p><strong>Inercial o por expectativas</strong> (espiral inflacionaria).</p></details>`,
      },
      {
        title: 'Contabilidad (clases 05 y 06)',
        html: `
<details><summary>C05 · Comprás un servidor de $1.000.000 con un préstamo bancario a 3 años.</summary>
<p>Debe <strong>Bienes de uso</strong> $1.000.000 (activo no corriente) / Haber <strong>Deudas bancarias</strong> $1.000.000 (pasivo no corriente; la porción que vence en 12 meses va a corriente). Activo y pasivo crecen juntos; <strong>el PN no se mueve</strong>.</p></details>
<details><summary>C05 · Vendés $500.000 y cobrás en 60 días. ¿Cambió el aspecto económico? ¿Y el financiero?</summary>
<p><strong>Económico sí:</strong> hay venta y resultado hoy (cuenta Ventas → Utilidades). <strong>Financiero no</strong> hasta cobrar: se ve en Créditos por ventas, no en Disponibilidades.</p></details>
<details><summary>C05 · Juicio laboral que se resolverá en 2 años y podría costar entre $2 y $8 millones.</summary>
<p><strong>Previsión:</strong> no se conoce con certeza ni el monto ni la fecha.</p></details>
<details><summary>C06 · Servidor por $200.000 + IVA, a pagar en 30 días.</summary>
<p>Debe Bienes de uso 200.000 + IVA C.F. 42.000 / Haber Deudas comerciales 242.000.</p></details>
<details><summary>C06 · Servicio por $100.000 + IVA cobrado por transferencia en el acto.</summary>
<p>Debe Cuenta corriente 121.000 / Haber Ventas 100.000 + IVA D.F. 21.000.</p></details>
<details><summary>C06 · Devengás sueldos por $300.000 a pagar el mes que viene.</summary>
<p>Debe Sueldos 300.000 / Haber Sueldos a pagar 300.000. El pago es otro asiento.</p></details>
<details><summary>C06 · El banco te acredita un préstamo de $500.000.</summary>
<p>Debe Cuenta corriente 500.000 / Haber Deudas bancarias 500.000. <strong>Ninguna cuenta de resultado:</strong> pedir prestado no es ganancia.</p></details>`,
      },
      {
        title: 'Finanzas',
        html: `
<p><em>Estas consignas no vienen de las slides: están armadas con los ejemplos y las fórmulas de las clases para practicar el cálculo.</em></p>
<details><summary>Un servicio cobra $10.000 y cuesta $7.000. ¿Rentabilidad y margen?</summary>
<p>Ganancia = $3.000. Rentabilidad = 3.000 / 7.000 = <strong>42,86%</strong> (sobre el costo). Margen = 3.000 / 10.000 = <strong>30%</strong> (sobre el precio).</p></details>
<details><summary>App SaaS: costo fijo de USD 10.000, se cobra USD 10 por usuario y cada usuario cuesta USD 2. ¿Punto de equilibrio?</summary>
<p>10.000 / (10 − 2) = <strong>1.250 usuarios</strong>.</p></details>
<details><summary>Plazo fijo con TNA 16% y capitalización trimestral. ¿TEA?</summary>
<p>Tasa trimestral = 16% / 4 = 4%. TEA = (1,04)<sup>4</sup> − 1 = <strong>16,99%</strong>.</p></details>
<details><summary>¿Qué tasa mensual equivale a una TEA del 60%?</summary>
<p>(1,60)<sup>1/12</sup> − 1 = <strong>3,99%</strong> mensual. No es 60% / 12 = 5%.</p></details>
<details><summary>Una inversión rinde 50% nominal anual con 40% de inflación. ¿Tasa real?</summary>
<p>1,50 / 1,40 − 1 = <strong>7,14%</strong>. La resta daría 10%, que está mal.</p></details>
<details><summary>Préstamo de $1.000 al 10% por período en 4 cuotas, sistema francés. ¿Cuota? ¿Cuánto se amortiza en la primera?</summary>
<p>F = [1 − 1,1<sup>−4</sup>] / 0,1 = 3,1699. Cuota = 1.000 / 3,1699 = <strong>$315,47</strong>. Interés de la primera = 1.000 × 10% = $100, así que se amortizan <strong>$215,47</strong>.</p></details>
<details><summary>El mismo préstamo por sistema alemán. ¿Cuotas?</summary>
<p>A = 1.000 / 4 = $250 fijos. Intereses sobre saldos: 100, 75, 50 y 25. Cuotas: <strong>$350, $325, $300 y $275</strong>.</p></details>
<details><summary>Proyecto: inversión de $1.335 y flujos de $668, $668 y $990,55. TREMA 10%. ¿VAN?</summary>
<p>−1.335 + 668 / 1,1 + 668 / 1,21 + 990,55 / 1,331 = <strong>$568,55</strong>. Es positivo: se acepta.</p></details>
<details><summary>Bono de VN $1.000, cupón 8% anual, 4 años. La going rate es 10%. ¿Precio?</summary>
<p>Cupón = $80. F = 3,1699. P<sub>0</sub> = 80 × 3,1699 + 1.000 / 1,1<sup>4</sup> = 253,59 + 683,01 = <strong>$936,60</strong>. Cotiza bajo la par porque paga menos cupón que la tasa de mercado.</p></details>
<details><summary>Una acción pagará un dividendo de $50 el año que viene, que crece 4% anual. El inversor exige 14%. ¿Precio por Gordon?</summary>
<p>P<sub>0</sub> = 50 / (0,14 − 0,04) = <strong>$500</strong>.</p></details>`,
      },
      {
        title: 'Preguntas "Para pensar"',
        html: `
<p><em>Respuestas sugeridas: no están en las slides.</em></p>
<details><summary>C01 · Si el PBI real creció 12,7% en 10 años, ¿por qué la respuesta cambia según a quién se le pregunte?</summary>
<p>El agregado no dice cómo se repartió (distribución) ni cuánto creció la población (PBI per cápita). Además depende de los años que elijas como inicio y fin del ciclo.</p></details>
<details><summary>C02 · Si una copia más de software cuesta cero, ¿qué determina su precio?</summary>
<p>La <strong>disposición a pagar</strong> del cliente (la demanda), los sustitutos y la estructura de mercado; no el costo marginal.</p></details>
<details><summary>C03 · Si tu producto no tiene sustituto, ¿por qué medir la elasticidad igual?</summary>
<p>La elasticidad también depende del peso en el presupuesto, de si es una necesidad y del tiempo; en el largo plazo aparecen sustitutos. Hasta un monopolista enfrenta una demanda con pendiente negativa.</p></details>
<details><summary>C04 · Si todos supieran que la inflación será 20%, ¿seguiría siendo un problema?</summary>
<p>Menos, porque se indexa. Pero el dinero igual pierde su función de depósito de valor, tener caja cuesta, hay que remarcar precios y la contabilidad y los impuestos se distorsionan.</p></details>
<details><summary>C05 · Si el mayor activo es el equipo, ¿dónde aparece en el Balance?</summary>
<p><strong>No aparece:</strong> los intangibles generados internamente no se registran.</p></details>
<details><summary>C06 · Si el IVA no es ingreso ni egreso, ¿por qué se quejan las empresas?</summary>
<p>Por el impacto <strong>financiero</strong>: se paga el débito por lo devengado aunque no se haya cobrado, los saldos a favor quedan inmovilizados (exportadores) y encarece el precio final.</p></details>
<details><summary>C07 · Si el activo más valioso de una EBT no figura en el Balance, ¿qué mira un inversor?</summary>
<p>El equipo, la tracción, el crecimiento, el margen bruto, la retención, el tamaño del mercado y los flujos futuros.</p></details>`,
      },
      {
        title: 'Errores típicos y cosas que se confunden',
        html: `
<p><strong>Economía</strong></p>
<ol>
<li><strong>Demanda vs cantidad demandada:</strong> el precio <strong>mueve sobre</strong> la curva; todo lo demás la <strong>desplaza</strong>.</li>
<li><strong>"Excedente"</strong> en bienestar (EC y EP) <strong>no es</strong> el excedente de mercado (sobrante de mercadería).</li>
<li><strong>Precio máximo</strong>: funciona <strong>por debajo</strong> del equilibrio y genera escasez. <strong>Precio mínimo</strong>: funciona <strong>por encima</strong> y genera excedente.</li>
<li><strong>Elasticidad:</strong> usar la <strong>fórmula del punto medio</strong> y trabajar en <strong>valor absoluto</strong>. Si es elástica, subir el precio <strong>baja</strong> la facturación.</li>
<li><strong>Nominal vs real:</strong> se relacionan <strong>multiplicando</strong>, <span class="formula">(1 + n) = (1 + r)(1 + π)</span>, no restando. La resta solo aproxima con tasas chicas.</li>
</ol>
<p><strong>Contabilidad</strong></p>
<ol start="6">
<li><strong>Económico ≠ financiero, devengado ≠ percibido:</strong> una empresa puede ganar y quedarse sin caja.</li>
<li><strong>El IVA no es resultado:</strong> C.F. = activo, D.F. = pasivo. Los bienes se activan <strong>por el neto</strong>.</li>
<li><strong>Debe y haber son lados</strong> (izquierda y derecha), no "lo que debo" y "lo que tengo".</li>
<li><strong>Cuota de un préstamo:</strong> el capital <strong>cancela pasivo</strong>; solo el <strong>interés es egreso</strong>.</li>
<li><strong>Plazo fijo:</strong> es activo contra activo, no un gasto. El interés capitalizado <strong>sí es ingreso</strong>.</li>
<li><strong>Amortizar no mueve caja.</strong> Las amortizaciones acumuladas <strong>restan</strong> dentro del activo.</li>
<li><strong>El PN no es plata</strong>, es un derecho residual. Las <strong>reservas</strong> tampoco son plata guardada.</li>
<li><strong>Deuda, provisión, previsión:</strong> deuda (monto y fecha conocidos), provisión (fecha sí, monto no), previsión (ni monto ni fecha).</li>
<li><strong>Pasivo = terceros;</strong> lo que se debe a los <strong>socios es PN</strong>.</li>
<li><strong>El Diario es obligatorio y el Mayor no</strong>, pero sin Mayor no hay Balance.</li>
<li><strong>La partida doble no detecta</strong> un asiento cuadrado con la cuenta equivocada.</li>
<li><strong>Auditoría favorable ≠ empresa sana.</strong> La abstención es la peor opinión.</li>
<li><strong>Ajuste por inflación:</strong> las partidas <strong>monetarias no se reexpresan</strong> (pero generan RECPAM); las <strong>no monetarias sí</strong>.</li>
<li><strong>Los ratios de un mes no se anualizan ×12.</strong> Un ROE alto con PN chico es apalancamiento, no mérito.</li>
<li><strong>Ganancias</strong> grava el resultado (si perdés, no pagás); <strong>Ingresos Brutos</strong> grava la facturación (se paga igual).</li>
</ol>
<p><strong>Finanzas</strong></p>
<ol start="21">
<li><strong>Rentabilidad ≠ margen:</strong> la rentabilidad compara la ganancia con el costo o la inversión; el margen, con el precio o las ventas.</li>
<li><strong>VAN positivo</strong> no es "la mayor ganancia contable": es que agrega valor después de considerar el costo de oportunidad (TREMA).</li>
<li><strong>KTOP ≠ capital de trabajo total:</strong> el KTOP excluye caja, inversiones y deuda financiera.</li>
<li><strong>Flujo de fondos ≠ resultado contable:</strong> el flujo usa efectivo y fechas de cobro y pago; y los flujos de un proyecto deben ser marginales.</li>
<li><strong>TNA ≠ TEA:</strong> la TNA necesita la frecuencia de capitalización. Para comparar, llevar todo al mismo período efectivo.</li>
<li><strong>Interés simple ≠ compuesto:</strong> en el compuesto los intereses se incorporan al capital y también generan intereses.</li>
<li><strong>No dividir tasas efectivas de distintos plazos:</strong> se convierten con potencias, no con regla de tres.</li>
<li><strong>Cuota ≠ amortización:</strong> la cuota incluye amortización e interés; solo la amortización cancela el capital.</li>
<li><strong>Sistemas de préstamos:</strong> Francés = cuota constante; Alemán = amortización constante; Bullet = capital al final; Directo = interés sobre la deuda original.</li>
<li><strong>Tasa real ≠ tasa nominal − inflación</strong> en general: la relación correcta es multiplicativa.</li>
<li><strong>Ganancia en pesos ≠ ganancia en dólares:</strong> siempre hay que mirar la variación del tipo de cambio.</li>
</ol>`,
      },
    ],
  },

  /* ================================================================ */
  {
    slug: 'quiz',
    title: 'Quiz',
    short: 'Quiz',
    icon: '🎯',
    color: '#58a6ff',
    tag: 'Autoevaluación',
    tagline: 'Preguntas de opción múltiple por unidad, con la trampa de cada una explicada.',
    topics: [
      {
        title: 'Modo quiz',
        widget: 'quiz',
        html: `
<p>Elegí una unidad o respondé todas. Las opciones se mezclan en cada intento, y cada respuesta trae la explicación.</p>`,
      },
    ],
  },
];
