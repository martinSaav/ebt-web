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
      {
        title: 'Derecho: lo que hay que memorizar',
        html: `
<div class="tablewrap"><table>
<tr><th>Tema</th><th>Dato</th></tr>
<tr><td>Forma de gobierno (art. 1 CN)</td><td>Representativa (el pueblo delega) · republicana (división horizontal de poderes) · federal (división vertical)</td></tr>
<tr><td>Jerarquía</td><td>CN + tratados del art. 75 inc. 22 &gt; leyes nacionales &gt; leyes provinciales &gt; otras normas</td></tr>
<tr><td>Fuentes formales</td><td>Ley, usos y costumbres, fallos plenarios (la doctrina es material)</td></tr>
<tr><td>Hecho / acto jurídico</td><td>Art. 257 / art. 259: acto jurídico = voluntario + lícito + fin jurídico inmediato</td></tr>
<tr><td>Involuntario</td><td>Privado de razón · ilícito de menor de 10 · lícito de menor de 13</td></tr>
<tr><td>Elementos del acto</td><td>Sujeto, objeto, forma, causa</td></tr>
<tr><td>Elementos del contrato</td><td>Consentimiento, causa, objeto, forma, capacidad</td></tr>
<tr><td>Contrato</td><td>Art. 957 · efecto relativo art. 1021 · vinculante art. 959 · jueces art. 960</td></tr>
<tr><td>SRL</td><td>Cuotas · máximo 50 socios · gerentes</td></tr>
<tr><td>SA</td><td>Acciones · capital mínimo $100.000 (LGS) · directorio hasta 3 años · puede cotizar</td></tr>
<tr><td>SAS</td><td>Ley 27.349 · digital, CUIT en 24 h · capital 2 SMVM · no financiera ni concesiones</td></tr>
<tr><td>Remuneraciones</td><td>Socio → dividendo · director → honorario · empleado → sueldo</td></tr>
<tr><td>Ley 27.506</td><td>Personas jurídicas · 70% de facturación promovida · 2 de 3 requisitos</td></tr>
<tr><td>Capacitación / I+D / exportaciones</td><td>Micro 1% / 1% / 4% · PyME 2% / 2% / 10% · Grande 5% / 3% / 13%</td></tr>
<tr><td>Reducción de Ganancias</td><td>Micro 60% · PyME 40% · Grande 20%</td></tr>
<tr><td>Bono de crédito fiscal</td><td>Hasta 70% de las contribuciones patronales (80% con incentivo) · intransferible · 24 + 12 meses</td></tr>
<tr><td>Permanencia</td><td>Revalidación cada 2 años · controles anuales · auditorías · suspensión de 3 meses a 1 año</td></tr>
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
    slug: 'parciales',
    title: 'Parciales reales resueltos',
    short: 'Parciales reales',
    icon: '📄',
    color: '#79c0ff',
    tag: 'Repaso',
    tagline: 'Diez parciales de 2023 a 2026 que circulan entre alumnos, pregunta por pregunta, con la respuesta escondida y por qué.',
    topics: [
      {
        title: '1° recuperatorio · 30/11/2026 · Tema A',
        html: `
<p>Opción múltiple: 20 preguntas, 60 minutos. Todo teórico. Es en buena parte el recuperatorio de 2024 con algunas opciones cambiadas, así que hay que leer con cuidado.</p>
<details><summary>1 · ¿Qué diferencia principalmente a una EBT de una empresa tradicional? (vende al exterior · menos empleados · su fuente de valor es el conocimiento y la tecnología)</summary><p><strong>Que su principal fuente de valor es el conocimiento y la tecnología.</strong></p></details>
<details><summary>2 · La diferencia entre Económico y Financiero es…</summary><p><strong>Lo económico tiene que ver con lo patrimonial y lo financiero con la liquidez</strong> (opción b). La opción "todas incorrectas" no va.</p></details>
<details><summary>3 · Los factores de la producción son…</summary><p><strong>Tierra, trabajo, capital y empresario/Estado.</strong></p></details>
<details><summary>4 · La FPP… (puntos eficientes · óptimo entre 2 bienes · escasez)</summary><p><strong>Todas las anteriores son correctas.</strong> Es la respuesta que corrigió la cátedra en 2023: marcar solo "los puntos eficientes" es incompleto.</p></details>
<details><summary>5 · ¿De qué variables depende la función de demanda?</summary><p><strong>Todas</strong>: precio del bien, ingreso disponible, precio del sustituto y del complementario.</p></details>
<details><summary>6 · ¿Cuál NO es una función del dinero? (medio de pago · rendimiento · unidad de cuenta · depósito de valor)</summary><p><strong>Rendimiento.</strong> El depósito de valor sí es una función (es la primera que se pierde con la inflación); el rendimiento es una característica.</p></details>
<details><summary>7 · ¿Cuál definición es incorrecta? (circulante · reservas internacionales · depósitos)</summary><p><strong>Todas son correctas</strong> (opción d). Cambió respecto de 2024: ahora dice "Reservas <strong>Internacionales</strong> son los dólares y divisas del Banco Central", que es correcto. En 2024 decía solo "Reservas", y en la base monetaria R son las reservas de los bancos.</p></details>
<details><summary>8 · La tasa de interés es…</summary><p><strong>Todas las anteriores son correctas</strong>: costo del dinero, medida del riesgo y forma de medir el costo de oportunidad.</p></details>
<details><summary>9 · La inflación de demanda…</summary><p><strong>Se origina por un aumento de la demanda agregada por encima de la oferta agregada</strong> (c). Las otras opciones describen la de costos, la inercial y la monetaria, así que "todas correctas" no va.</p></details>
<details><summary>10 · ¿Cuál afirmación sobre los cuellos de botella es correcta?</summary><p><strong>Son limitaciones en una parte del proceso, que tiene menos capacidad o velocidad que las etapas anteriores o posteriores.</strong> El rendimiento lo marca la etapa más lenta, y sí generan acumulación.</p></details>
<details><summary>11 · ¿Cuáles son los tres vértices del Triángulo de Sábato? (universidad, empresa y Estado · capital, trabajo y tierra · gobierno, estructura científico-tecnológica y estructura productiva)</summary><p><strong>Gobierno, estructura científico-tecnológica y estructura productiva</strong> (c) es la terminología de Sábato y Botana. "Universidad, empresa y Estado" (a) dice lo mismo en simple, así que la pregunta es ambigua; si la cátedra da la (a) por buena, es porque las dos describen lo mismo. "Todas" no va porque incluye "capital, trabajo y tierra".</p></details>
<details><summary>12 · La contabilidad refleja…</summary><p><strong>Hechos económicos pasados, presentes y proyectados a futuro por el ente.</strong></p></details>
<details><summary>13 · El cuadro de resultados…</summary><p><strong>C y A</strong>: está formado por las cuentas transitorias y refleja las ganancias y las pérdidas.</p></details>
<details><summary>14 · El balance…</summary><p><strong>D y B</strong>: refleja el estado patrimonial en un momento determinado y está formado por las cuentas patrimoniales.</p></details>
<details><summary>15 · En una provisión contable…</summary><p><strong>Conozco la fecha de pago pero no el monto.</strong> Esta vez la opción está (en 2024 no estaba y había que marcar "ninguna").</p></details>
<details><summary>16 · Libro diario: ventas el 1/10, cobradas el 5/10; sueldos devengados el 31/10 y pagados el 5/11.</summary><p><strong>El 1/10 hubo un devengamiento originado por una venta</strong> (b). El 5/10 hubo un cobro, no un pago, así que "todas incorrectas" no va.</p></details>
<details><summary>17 · La tasa de interés nominal… (toda la información · incluye la cantidad de capitalizaciones · informa la inflación · todas correctas · todas incorrectas)</summary><p><strong>Todas las definiciones son incorrectas</strong> (e). "Incluye la cantidad de veces que se capitalizan los intereses" describe a la tasa <strong>efectiva</strong>, según la corrección de la cátedra en 2023; la nominal justamente no lo dice.</p></details>
<details><summary>18 · En interés simple, los intereses al cabo de n períodos se calculan como…</summary><p><strong>La sumatoria de los intereses de cada período.</strong></p></details>
<details><summary>19 · ¿Qué significa que el VAN sea 0?</summary><p><strong>Que el proyecto le es indistinto a la organización.</strong></p></details>
<details><summary>20 · ¿Qué condiciones básicas debe cumplir el flujo de fondos de un proyecto?</summary><p><strong>Todos los valores deben representar dinero en efectivo y ser marginales: ocurrir solo si se lleva adelante el proyecto</strong> (a). "Contable o en efectivo" está mal: el flujo de fondos solo registra efectivo.</p></details>`,
      },
      {
        title: '1° parcial · 06/05/2026 · Tema A (Economía, contabilidad y finanzas)',
        html: `
<p>Examen <strong>de desarrollo</strong>: 10 preguntas, 90 minutos. Pensá cada respuesta antes de abrirla.</p>
<details><summary>1 · (3 pts) Defina Balance y Cuadro de Resultados y cómo se relacionan ambos documentos.</summary>
<p>El <strong>Balance</strong> (estado de situación patrimonial) es una <strong>foto</strong> a una fecha: lo que la empresa tiene (activo), lo que debe (pasivo) y lo que es de los dueños (PN = A − P).</p>
<p>El <strong>Cuadro de Resultados</strong> es una <strong>película</strong> de un período: ingresos menos egresos, en cascada, hasta el resultado del ejercicio.</p>
<p><strong>Relación:</strong> el resultado del ejercicio que da el Cuadro de Resultados entra al Balance como una línea del <strong>Patrimonio Neto</strong> (utilidades del ejercicio). Es el puente entre los dos: una ganancia hace crecer el PN.</p></details>
<details><summary>2 · (2 pts) Defina qué es el ROI y cómo se calcula.</summary>
<p>El <strong>ROI</strong> (retorno sobre la inversión) mide cuánto se gana por cada peso invertido:</p>
<span class="formula">ROI = Ganancia neta / Inversión total × 100</span>
<p>Ejemplo de la clase: (25.000 − 15.000) / 15.000 = <strong>66,67%</strong>.</p></details>
<details><summary>3 · (2 pts) Tres bancos le prestan $2.000.000 a 3 meses: Banco 1 TNA 12% con capitalización mensual, Banco 2 TEM 1,1%, Banco 3 TEA 13%. ¿Cuál elige?</summary>
<p>Hay que llevar todo a la <strong>misma tasa efectiva</strong>. En mensual:</p>
<div class="tablewrap"><table class="num">
<tr><th>Banco</th><th>Cuenta</th><th>TEM</th><th>TEA</th></tr>
<tr><td>1</td><td>12% / 12</td><td>1,000%</td><td>12,68%</td></tr>
<tr><td>2</td><td>dato</td><td>1,100%</td><td>14,03%</td></tr>
<tr><td>3</td><td>(1,13)<sup>1/12</sup> − 1</td><td>1,024%</td><td>13,00%</td></tr>
</table></div>
<p>Elijo el <strong>Banco 1</strong>: es el más barato. La trampa es comparar 12% contra 13% contra 1,1% sin convertir: la TNA se divide (es nominal), pero la TEA se pasa a mensual con potencia.</p></details>
<details><summary>4 · (4 pts) Para el banco elegido, calcule las 3 cuotas, amortizaciones e intereses por sistema francés y por sistema alemán.</summary>
<p><strong>Francés</strong> (i = 1% mensual, n = 3): F = [1 − 1,01<sup>−3</sup>] / 0,01 = 2,9410 → cuota = 2.000.000 / 2,9410 = <strong>$680.044,22</strong>.</p>
<div class="tablewrap"><table class="num">
<tr><th>Mes</th><th>Cuota</th><th>Interés</th><th>Amortización</th><th>Saldo</th></tr>
<tr><td>1</td><td>680.044,22</td><td>20.000,00</td><td>660.044,22</td><td>1.339.955,78</td></tr>
<tr><td>2</td><td>680.044,22</td><td>13.399,56</td><td>666.644,67</td><td>673.311,11</td></tr>
<tr><td>3</td><td>680.044,22</td><td>6.733,11</td><td>673.311,11</td><td>0,00</td></tr>
</table></div>
<p><strong>Alemán</strong>: amortización fija = 2.000.000 / 3 = $666.666,67; el interés se calcula sobre el saldo.</p>
<div class="tablewrap"><table class="num">
<tr><th>Mes</th><th>Cuota</th><th>Interés</th><th>Amortización</th><th>Saldo</th></tr>
<tr><td>1</td><td>686.666,67</td><td>20.000,00</td><td>666.666,67</td><td>1.333.333,33</td></tr>
<tr><td>2</td><td>680.000,00</td><td>13.333,33</td><td>666.666,67</td><td>666.666,67</td></tr>
<tr><td>3</td><td>673.333,33</td><td>6.666,67</td><td>666.666,67</td><td>0,00</td></tr>
</table></div>
<p>Podés comprobarlo en el <a href="/s/prestamos#t2">simulador de préstamos</a> con $2.000.000, 1% y 3 cuotas.</p></details>
<details><summary>5 · (1 pt) Defina conceptualmente a la tasa de interés.</summary>
<p>Es el <strong>costo del dinero</strong> en un período: el precio que se paga por usar dinero ajeno, o lo que se resigna por no ponerlo a rendir (costo de oportunidad). También mide el <strong>riesgo</strong>: a mayor riesgo, mayor tasa.</p></details>
<details><summary>6 · (1 pt) Según Carlos Maslatón, ¿cuáles son los 4 activos financieros en los que hay que enfocarse?</summary>
<p><strong>Acciones, mercaderías (commodities), bonos y monedas.</strong> No está en las slides: sale del cuadro de la charla de Maslatón que armaron alumnos de 1C 2025, y la misma pregunta se tomó en el 1° parcial de ese cuatrimestre. Ver <a href="/s/maslaton">la master class de Maslatón</a>.</p></details>
<details><summary>7 · (2 pts) Cuadro comparativo entre bonos y acciones para el Directorio de EBT I SA.</summary>
<div class="tablewrap"><table>
<tr><th></th><th>Bonos</th><th>Acciones</th></tr>
<tr><td>Renta</td><td><strong>Fija</strong>: la promesa de pagos se conoce de antemano</td><td><strong>Variable</strong>: depende del desempeño de la empresa y de cuánto reparta</td></tr>
<tr><td>Qué es para el emisor</td><td>Deuda</td><td>Participación en el capital</td></tr>
<tr><td>Qué cobra el tenedor</td><td>Cupones y el valor nominal al vencimiento</td><td>Dividendos y la eventual suba del precio</td></tr>
<tr><td>Derechos políticos</td><td>No vota</td><td>Vota en la asamblea de accionistas</td></tr>
<tr><td>Cómo se valúa</td><td>Valor presente de cupones + VN, a la going rate</td><td>Gordon (P<sub>0</sub> = D<sub>1</sub> / (r − g)) o PER comparable × UPA</td></tr>
<tr><td>Riesgo principal</td><td>Suba de tasas (más cuanto más larga la duration) y default</td><td>Resultados de la empresa y expectativas del mercado</td></tr>
</table></div></details>
<details><summary>8 · (1 pt) EBT I SA quiere comercializar bienes de consumo. Según la microeconomía, ¿qué tipo de bienes recomienda? Justifique.</summary>
<p>Es una pregunta abierta: lo que se evalúa es la justificación con <strong>elasticidades</strong>. Un argumento sólido:</p>
<ul>
<li>Bienes de demanda <strong>inelástica</strong> (necesarios, con pocos sustitutos): una suba de precio <strong>aumenta la facturación</strong>, porque la cantidad cae proporcionalmente menos.</li>
<li>Bienes <strong>normales o de lujo</strong> si se espera que el ingreso crezca (Ey &gt; 0); evitar los <strong>inferiores</strong> (Ey &lt; 0), que se venden menos cuando la gente gana más.</li>
</ul></details>
<details><summary>9 · (2 pts) ¿Qué es la cadena de valor de una organización y por qué es tan importante?</summary>
<p>Es el concepto de <strong>Porter</strong> (1985): el conjunto de actividades que la empresa realiza para <strong>crear, producir y entregar</strong> su producto. Se divide en actividades <strong>primarias</strong> (insumos, operaciones, logística, ventas y marketing, servicio) y <strong>de apoyo</strong> (I+D, RR.HH., finanzas, infraestructura).</p>
<p>Es importante porque muestra <strong>dónde se generan los costos y el valor</strong>: permite detectar mejoras y elegir una ventaja competitiva (liderazgo en costos, diferenciación o enfoque).</p></details>
<details><summary>10 · (2 pts) ¿Cómo está compuesta la cuenta corriente de un país? Si es negativa, ¿qué puede hacer un gobierno en el corto plazo?</summary>
<span class="formula">CC = RF + X − M</span>
<p>La balanza comercial (exportaciones menos importaciones) más la remuneración neta de factores con el exterior (intereses, dividendos, utilidades).</p>
<p>Si es <strong>negativa</strong> salen más divisas de las que entran. En el corto plazo se compensa <strong>tomando deuda</strong> o con inversión que entra (cuenta capital y financiera positiva) o <strong>usando reservas</strong> (ΔR &lt; 0). Es insostenible a largo plazo.</p></details>`,
      },
      {
        title: '1° parcial · 1C 2025 (reconstruido por un alumno)',
        html: `
<p>No circula el enunciado: un alumno lo reconstruyó de memoria, así que algunas opciones faltan. Mezcla opción múltiple y desarrollo.</p>
<details><summary>1 · ¿Qué le da valor a una EBT? (innovación · valor agregado · competitividad · todas · ninguna)</summary><p><strong>Todas.</strong></p></details>
<details><summary>2 · La tasa de interés es… (costo del dinero en un tiempo determinado · forma de medir el costo de oportunidad · …)</summary><p><strong>Todas las anteriores</strong>: costo del dinero, medida del riesgo y forma de medir el costo de oportunidad.</p></details>
<details><summary>3 · La elasticidad-precio de la oferta es…</summary><p>Cuánto varía (en %) la <strong>cantidad ofrecida</strong> ante una variación de 1% en el precio: <span class="formula">Eo = %ΔQo / %ΔP</span>.</p></details>
<details><summary>4 · La función de oferta depende de… (precio · ingresos · precio del sustituto · precio del complementario · todas · ninguna)</summary><p>Ojo: ingresos, sustitutos y complementarios son variables de la <strong>demanda</strong>. La oferta depende del <strong>precio del bien</strong>, del precio de los factores y de la tecnología. Si el enunciado era de oferta, la respuesta es solo el <strong>precio</strong>; si era de demanda, "todas".</p></details>
<details><summary>6 · Principal diferencia entre costo e inversión.</summary><p><strong>El tiempo</strong>: un costo es una inversión de corto plazo y una inversión es un costo de largo plazo (se consume a lo largo de varios ejercicios). Ver <a href="/s/costos#t1">Costos</a>.</p></details>
<details><summary>7 · Explicar la diferencia entre lo económico y lo financiero.</summary><p>Lo <strong>económico</strong> es lo patrimonial (si se gana o se pierde, lo devengado); lo <strong>financiero</strong> es la liquidez (si entra o sale la plata). Ejemplo de Maslatón: un despido bien indemnizado es económicamente malo y financieramente bueno.</p></details>
<details><summary>8 · ¿Cuáles son los 4 activos más importantes que mencionó Maslatón?</summary><p><strong>Acciones, mercaderías (commodities), bonos y monedas.</strong></p></details>
<details><summary>9 · ¿Qué es el costo de oportunidad y cómo se relaciona con la FPP?</summary><p>Lo que se resigna de un bien para obtener más del otro. En la FPP es la <strong>pendiente</strong>: moverse por la frontera obliga a renunciar a un bien, y como la curva es cóncava el costo de oportunidad es <strong>creciente</strong>. Ver <a href="/s/economia#t2">el simulador de la FPP</a>.</p></details>
<details><summary>10, 11 y 12 · Bonos vs acciones · francés vs alemán con ecuaciones y gráficos · análisis económico y financiero de balances</summary><p>Son las mismas consignas del 1° parcial de 2024 (abajo) y del de 2026 (arriba).</p></details>`,
      },
      {
        title: '1° parcial · 25/10/2024 · Tema A',
        html: `
<p>Opción múltiple y desarrollo: 15 preguntas, 90 minutos.</p>
<details><summary>1 · Una empresa es de base tecnológica si… (alto valor agregado · sustituye importaciones · surge del ámbito universitario · ninguna)</summary><p><strong>Tiene un alto valor agregado.</strong> No hace falta que nazca en la universidad (eso es un spin-off) ni que sustituya importaciones.</p></details>
<details><summary>2 · La diferencia entre Económico y Financiero es…</summary><p><strong>Lo económico tiene que ver con lo patrimonial y lo financiero con la liquidez.</strong> La opción "lo económico se ve en el balance y lo financiero en el cuadro de resultados" está mal: los dos documentos muestran lo económico.</p></details>
<details><summary>3 · ¿Qué es el costo de oportunidad?</summary><p><strong>La cantidad de otros bienes o servicios a la que debo renunciar para obtener un determinado bien o servicio.</strong></p></details>
<details><summary>4 · El Producto Bruto Interno…</summary><p><strong>Es la suma de los bienes y servicios (finales) producidos en una economía en un período.</strong> No es dinero del Gobierno.</p></details>
<details><summary>5 · ¿De qué variables depende la función de oferta? (precio · precio de los factores · tecnología)</summary><p><strong>Todas las anteriores.</strong></p></details>
<details><summary>6 · La elasticidad-precio de la demanda…</summary><p><strong>Mide la sensibilidad de la cantidad demandada a las variaciones del precio.</strong> No es "un valor positivo": con la ley de la demanda da negativa (se usa su valor absoluto).</p></details>
<details><summary>7 · Complete el cuadro: competencia perfecta vs oligopolio (cantidad de organizaciones, información, influencia en los precios).</summary>
<div class="tablewrap"><table>
<tr><th></th><th>Competencia perfecta</th><th>Oligopolio</th></tr>
<tr><td>Cantidad de organizaciones</td><td>Muchas</td><td>Pocas</td></tr>
<tr><td>Información</td><td>Perfecta: todos conocen todo</td><td>Imperfecta</td></tr>
<tr><td>Influencia en los precios</td><td>Ninguna: son tomadoras de precio</td><td>Alta, y se vigilan entre ellas (interdependencia)</td></tr>
</table></div></details>
<details><summary>8 · La tasa de interés es…</summary><p><strong>Todas las definiciones son correctas</strong>: costo del dinero en un período, medida del riesgo y forma de medir el costo de oportunidad.</p></details>
<details><summary>9 · ¿Cuál es la principal diferencia entre costo y gasto?</summary><p><strong>Los costos se capitalizan en el balance, mientras que los gastos se reflejan en el estado de resultados.</strong></p></details>
<details><summary>10 · ¿Cuál es una actividad de apoyo en la cadena de valor? (producción · gestión de RR.HH. · ventas)</summary><p><strong>La gestión de recursos humanos.</strong> Producción y ventas son primarias.</p></details>
<details><summary>11 · Analice los documentos contables de EBT I (balance inicial, cuadro de resultados y balance final) y su situación económica y financiera.</summary>
<div class="tablewrap"><table class="num">
<tr><th></th><th>31/10 (inicio)</th><th>30/11 (cierre)</th></tr>
<tr><td>Caja y banco</td><td>1.500.000</td><td>1.450.000</td></tr>
<tr><td>Créditos por ventas</td><td>0</td><td>5.000.000</td></tr>
<tr><td>Pasivo corriente</td><td>500.000</td><td>4.262.500</td></tr>
<tr><td>Deuda bancaria de largo plazo</td><td>0</td><td>1.500.000</td></tr>
<tr><td>Patrimonio neto</td><td>1.000.000</td><td>1.487.500</td></tr>
<tr><td>Liquidez corriente (AC / PC)</td><td>3,00</td><td>1,51</td></tr>
<tr><td>Liquidez inmediata (caja y banco / PC)</td><td>3,00</td><td><span class="neg">0,34</span></td></tr>
<tr><td>Endeudamiento (Pasivo / PN)</td><td>0,50</td><td><span class="neg">3,87</span></td></tr>
</table></div>
<p><strong>Económicamente, bien:</strong> vendió $5.000.000 y ganó <strong>$487.500</strong> en un mes (margen bruto 80%, margen neto 9,75%), casi la mitad del capital inicial.</p>
<p><strong>Financieramente, frágil:</strong></p>
<ul>
<li><strong>No cobró ninguna venta:</strong> los $5.000.000 de ventas están enteros en créditos por ventas.</li>
<li><strong>No pagó casi nada:</strong> debe los sueldos ($2.000.000), las cargas sociales ($1.000.000), a los proveedores ($1.000.000, lo mismo que el costo de ventas) y el impuesto ($262.500).</li>
<li>La caja solo bajó por los intereses ($50.000). Tomó $1.000.000 más de deuda bancaria, pasada a largo plazo, y con eso compró bienes de uso por $1.000.000.</li>
<li>Con la caja cubre solo el 34% de lo que debe pagar en el corto plazo: <strong>depende de cobrar a tiempo</strong> para pagar sueldos. Lo que la cátedra remarca: la cuenta de deudores no tiene que crecer así.</li>
</ul>
<span class="warn">El balance final dice "30 de noviembre de 2023": es un error del enunciado, corresponde a 2024.</span></details>
<details><summary>12 · Desarrolle los sistemas de préstamos Francés y Alemán, con ecuaciones y gráficos.</summary><p><strong>Francés:</strong> cuota constante <span class="formula">c = P / [(1 − (1 + i)<sup>−n</sup>) / i]</span>; el interés baja y la amortización sube con el tiempo. <strong>Alemán:</strong> amortización constante <span class="formula">A = P / n</span> con interés sobre saldos, así que la cuota baja. En total el alemán paga menos interés porque devuelve capital más rápido. Ver <a href="/s/prestamos#t2">el simulador de préstamos</a>, que dibuja los dos.</p></details>
<details><summary>13 · Cuadro comparativo de Bonos y Acciones.</summary><p>Es la pregunta 7 del parcial de 2026, más arriba.</p></details>
<details><summary>14 · Según la clase de Fernando Dos Santos, ¿cuál es la definición de objeto de costo?</summary><p><strong>Cualquier elemento del que se quiere conocer el costo</strong>: un producto, un servicio, un proyecto, un cliente o un área. Los apuntes de la charla no la transcriben; es la definición estándar de contabilidad de costos.</p></details>
<details><summary>15 · Según la clase de Carlos Maslatón, ¿cuáles son las 3 características principales para detectar un esquema Ponzi?</summary><p><strong>Captación de fondos, promesa de resultados y falsificación de documentos.</strong> Ver <a href="/s/maslaton#t2">Esquema Ponzi</a>.</p></details>`,
      },
      {
        title: '1° recuperatorio · 27/05/2024 · Tema A',
        html: `
<p>Opción múltiple: 20 preguntas, 60 minutos.</p>
<details><summary>1 · ¿Qué diferencia principalmente a una EBT? (innovación · valor agregado · competitividad · todas)</summary><p><strong>Todas las anteriores.</strong></p></details>
<details><summary>2 · La diferencia entre Económico y Financiero es…</summary><p><strong>Lo económico tiene que ver con lo patrimonial y lo financiero con la liquidez.</strong></p></details>
<details><summary>3 · Los factores de la producción son…</summary><p><strong>Tierra, trabajo, capital y empresario/Estado.</strong> "Renta, salario, interés y beneficio" son sus remuneraciones.</p></details>
<details><summary>4 · La FPP… (muestra los puntos eficientes · el óptimo entre 2 bienes · el concepto de escasez)</summary><p><strong>Todas las anteriores.</strong></p></details>
<details><summary>5 · ¿De qué variables depende la función de demanda?</summary><p><strong>Todas</strong>: precio del bien, ingreso disponible, precio del sustituto y del complementario.</p></details>
<details><summary>6 · ¿Cuál NO es una función del dinero? (medio de pago · rendimiento · unidad de cuenta · depósito de valor)</summary><p><strong>Rendimiento.</strong></p></details>
<details><summary>7 · ¿Cuál definición es errónea? (circulante · reservas · depósitos)</summary><p><strong>"Las Reservas son los dólares y otras divisas que tiene el Banco Central."</strong> En los agregados monetarios, R son las <strong>reservas de los bancos</strong> (los encajes), no las reservas internacionales del BCRA.</p></details>
<details><summary>8 · La tasa de interés es…</summary><p><strong>Todas las definiciones son correctas.</strong></p></details>
<details><summary>9 · La inflación de demanda…</summary><p><strong>Se origina por un aumento de la demanda agregada por encima de la oferta agregada.</strong> Las otras opciones son la de costos, la inercial y la monetaria.</p></details>
<details><summary>10 · ¿Cuál NO es correcta sobre los cuellos de botella?</summary><p><strong>"Los problemas de comunicación con el cliente no suelen ser un caso común de cuello de botella."</strong> Sí lo son: un cuello de botella puede estar en cualquier parte de la cadena.</p></details>
<details><summary>11 · ¿Qué representa el triángulo de Sábato?</summary><p><strong>Todas las anteriores</strong>: el ecosistema de innovación, los pilares para el desarrollo tecnológico y la interdependencia entre los tres vértices.</p></details>
<details><summary>12 · La contabilidad refleja…</summary><p><strong>Hechos económicos pasados, presentes y proyectados a futuro por el ente.</strong> Es la respuesta que corrigió la cátedra en 2023.</p></details>
<details><summary>13 · El cuadro de resultados…</summary><p><strong>C y A</strong>: está formado por las cuentas transitorias y refleja las ganancias y las pérdidas.</p></details>
<details><summary>14 · El balance…</summary><p><strong>D y B</strong>: refleja el estado patrimonial en un momento determinado y está formado por las cuentas patrimoniales.</p></details>
<details><summary>15 · En una provisión contable… (monto y fecha · monto pero no fecha · ni monto ni fecha · ninguna)</summary><p><strong>Ninguna de las anteriores.</strong> En la provisión se conoce la <strong>fecha</strong> pero el monto se <strong>estima</strong>. "Monto y fecha" es una deuda y "ni monto ni fecha" es una previsión.</p></details>
<details><summary>16 · Libro diario: ventas $2.000 el 1/10, cobradas el 5/10; sueldos devengados el 31/10 y pagados el 5/11.</summary><p><strong>El 1/10 hubo un devengamiento originado por una venta.</strong> El cobro fue el 5/10 (no un "pago").</p></details>
<details><summary>17 · La tasa de interés nominal…</summary><p><strong>Todas las definiciones son erróneas.</strong> La que "incluye la cantidad de veces que se capitalizan los intereses" es la efectiva, según la corrección del recuperatorio de 2023.</p></details>
<details><summary>18 · En interés simple, los intereses al cabo de n períodos se calculan como…</summary><p><strong>La sumatoria de los intereses de cada período</strong> (todos iguales, sobre el capital inicial).</p></details>
<details><summary>19 · ¿Qué significa que el VAN sea 0?</summary><p><strong>Que el proyecto le es indistinto a la organización.</strong></p></details>
<details><summary>20 · ¿Qué condiciones básicas debe cumplir el flujo de fondos de un proyecto?</summary><p><strong>Todos los valores deben representar dinero en efectivo y ser exclusivos del proyecto</strong> (marginales).</p></details>`,
      },
      {
        title: 'Recuperatorio 1° parcial · 13/11/2023',
        html: `
<p>Opción múltiple: 20 preguntas, 60 minutos. Las respuestas salen de la corrección de la cátedra sobre un examen resuelto.</p>
<details><summary>1 · ¿Qué característica NO corresponde a una EBT? (alto valor agregado · desarrollo tecnológico · optimización de costos · vinculación ciencia y mercado)</summary><p><strong>Optimización de costos.</strong></p></details>
<details><summary>2 · ¿Cuál es una actividad de apoyo en la cadena de valor? (producción · logística de salida · gestión de RR.HH. · atención al cliente)</summary><p><strong>Gestión de recursos humanos.</strong></p></details>
<details><summary>3 · Identifique un costo fijo: (servidor web · publicidad en línea · software de gestión · ninguno)</summary><p><strong>Software de gestión</strong>: la licencia se paga igual, se venda lo que se venda.</p></details>
<details><summary>4 · Los costos de operación son aquellos que…</summary><p><strong>Incluyen gastos administrativos y de ventas.</strong> Los que se rastrean a un producto son los directos.</p></details>
<details><summary>5 · El triángulo de hierro está formado por…</summary><p><strong>Costos, alcance y tiempo.</strong></p></details>
<details><summary>6 · ¿Qué significa que una EBT tenga un TRL elevado?</summary><p><strong>Que su tecnología está suficientemente madura.</strong></p></details>
<details><summary>7 · El ecosistema de innovación está compuesto por…</summary><p><strong>El Estado, las empresas y el sistema científico.</strong></p></details>
<details><summary>8 · La FPP…</summary><p><strong>Todas las anteriores.</strong></p></details>
<details><summary>9 · ¿De qué variables depende la función de demanda?</summary><p><strong>Todas las anteriores.</strong></p></details>
<details><summary>10 · ¿Cuál es errónea? (la base monetaria siempre es mayor que la oferta monetaria · la oferta monetaria son todos los billetes y monedas · M = M1 + M2 + M3 + …)</summary><p><strong>Todas son erróneas.</strong> Por el multiplicador, la oferta monetaria suele ser mayor que la base; incluye depósitos, no solo billetes; y los agregados se contienen (M1 ⊂ M2 ⊂ M3), no se suman.</p></details>
<details><summary>11 · La tasa de interés es…</summary><p><strong>Todas las definiciones son correctas.</strong></p></details>
<details><summary>12 · La tasa de interés efectiva…</summary><p><strong>Incluye la cantidad de veces que se capitalizan los intereses en un período.</strong></p></details>
<details><summary>13 · ¿Qué significa que el VAN sea 0?</summary><p><strong>Que el proyecto le es indistinto a la organización.</strong></p></details>
<details><summary>14 · El flujo de fondos de un proyecto debe cumplir que…</summary><p><strong>Todos los valores representen dinero en efectivo y sean exclusivos del proyecto.</strong></p></details>
<details><summary>15 · La definición más acertada de hecho económico…</summary><p><strong>Un hecho que modifica el patrimonio del ente.</strong></p></details>
<details><summary>16 · En el libro mayor se expresan…</summary><p><strong>Los asientos contables según el tipo de cuenta.</strong> En orden cronológico es el libro diario.</p></details>
<details><summary>17 · En el estado de resultados…</summary><p><strong>Se muestran los ingresos y luego los egresos.</strong> "El activo por liquidez y el pasivo por exigibilidad" describe el balance.</p></details>
<details><summary>18 · En una deuda contable…</summary><p><strong>Conozco el monto y la fecha en que debo pagar.</strong></p></details>
<details><summary>19 · El patrimonio neto…</summary><p><strong>Son las deudas con los socios</strong>, según la corrección de la cátedra. La opción "es el resultado de restar el activo al pasivo" está invertida: PN = Activo − Pasivo.</p></details>
<details><summary>20 · La contabilidad refleja…</summary><p><strong>Hechos económicos pasados, presentes y proyectados a futuro por el ente.</strong></p></details>`,
      },
      {
        title: '1° parcial · 23/10/2023 · Tema B',
        html: `
<p>Opción múltiple: 20 preguntas, 60 minutos. Las respuestas salen de dos exámenes corregidos por la cátedra y de la lista de respuestas que armaron los alumnos de 2024.</p>
<details><summary>1 · Una empresa es de base tecnológica si…</summary><p><strong>Tiene alto valor agregado.</strong></p></details>
<details><summary>2 · La diferencia entre Económico y Financiero es…</summary><p><strong>Lo económico tiene que ver con lo patrimonial y lo financiero con la liquidez.</strong> La opción del balance y el cuadro de resultados fue corregida como incorrecta.</p></details>
<details><summary>3 · ¿Qué es el costo de oportunidad?</summary><p><strong>La cantidad de otros bienes o servicios a la que debo renunciar para obtener un bien o servicio.</strong></p></details>
<details><summary>4 · La tasa de interés es…</summary><p><strong>Todas las definiciones son correctas.</strong></p></details>
<details><summary>5 · La inflación de costos…</summary><p><strong>Se origina por un aumento de los precios de los bienes y servicios</strong> (los que se usan para producir).</p></details>
<details><summary>6 · ¿Qué describe mejor un cuello de botella? (área de almacenamiento · etapa que siempre funciona a máxima capacidad · recurso de poco impacto · ninguna)</summary><p><strong>Ninguna de las anteriores.</strong> Un cuello de botella es una limitación que frena el flujo de trabajo y marca el ritmo de todo el proceso.</p></details>
<details><summary>7 · ¿Cuál es la principal diferencia entre costo y gasto?</summary><p><strong>Los costos se capitalizan en el balance, mientras que los gastos se reflejan en el estado de resultados.</strong> "Todas" fue corregida como incorrecta.</p></details>
<details><summary>8 · Ejemplos de costo directo y costo indirecto:</summary><p><strong>Directo: pago de salarios de trabajadores. Indirecto: suministros de oficina.</strong></p></details>
<details><summary>9 · El valor agregado en el contexto de las EBT es…</summary><p><strong>La habilidad de la empresa para innovar y ofrecer soluciones únicas en el mercado.</strong></p></details>
<details><summary>10 · ¿Qué representa el triángulo de Sábato?</summary><p><strong>Todas las anteriores.</strong></p></details>
<details><summary>11 · ¿Cuál es la principal diferencia entre incubar y acelerar una empresa?</summary><p><strong>No está clara.</strong> La opción "en la incubación no hay inyección de fondos y en la aceleración sí" coincide con la clase 8 (la incubadora "generalmente no ofrece financiamiento directo"), pero aparece corregida como incorrecta en los dos exámenes, probablemente por ser absoluta. La diferencia que da la clase: la incubación acompaña la etapa temprana y la aceleración el crecimiento rápido, a cambio de acciones.</p></details>
<details><summary>12 · El activo… (se ordena por liquidez decreciente · incluye todos los derechos · incluye todos los bienes)</summary><p><strong>Todas las anteriores son correctas.</strong></p></details>
<details><summary>13 · Los estados contables contienen…</summary><p><strong>El cuadro de resultados y el balance de un ejercicio (B y D).</strong> Los asientos en orden cronológico son el libro diario.</p></details>
<details><summary>14 · ¿De qué forma se ordena el estado de resultados? (activo por liquidez · pasivo por exigibilidad · ninguna · A y B)</summary><p><strong>Ninguna de las anteriores.</strong> Las dos opciones describen el balance.</p></details>
<details><summary>15 · En una deuda contable…</summary><p><strong>Conozco el monto y la fecha en que debo pagar.</strong></p></details>
<details><summary>16 · Libro diario: sueldos registrados el 31/10 y pagados el 5/11.</summary><p><strong>El 31/10 se devengaron los sueldos y el 5/11 se pagaron (B y C).</strong></p></details>
<details><summary>17 · El valor tiempo del dinero considera variables como…</summary><p><strong>Todas</strong>: la tasa de interés y el tiempo.</p></details>
<details><summary>18 · En interés compuesto, los intereses al cabo de n períodos se calculan como…</summary><p><strong>La diferencia entre el valor futuro y el valor presente.</strong></p></details>
<details><summary>19 · El sistema Alemán y el sistema Directo…</summary><p><strong>Todas son correctas</strong>: los dos tienen amortización constante; el directo calcula intereses sobre el capital inicial y el alemán sobre saldos; por eso el alemán tiene cuota decreciente y el directo, constante.</p></details>
<details><summary>20 · Las acciones…</summary><p><strong>Dependen de la performance de la empresa.</strong> Son renta variable.</p></details>`,
      },
      {
        title: '2° parcial · 25/06/2025 · Tema A (Derecho)',
        html: `
<p>Opción múltiple de elección única: 20 preguntas, 60 minutos. Estas mismas preguntas están en el <a href="/s/quiz#t1">quiz del segundo parcial</a>.</p>
<details><summary>1 · La forma republicana de gobierno…</summary><p><strong>Establece la división de poderes horizontal: la soberanía y el ejercicio del poder residen en el pueblo.</strong> "Las autoridades electas representan al pueblo" es la forma representativa; "las provincias ceden poder al Estado nacional" es la federal.</p></details>
<details><summary>2 · ¿Cuál NO es una fuente formal del derecho? (doctrina, ley, usos y costumbres, fallos plenarios)</summary><p><strong>La doctrina</strong>: es una fuente material.</p></details>
<details><summary>3 · ¿Cuál es correcta? (hecho requiere acto · actos jurídicos ilícitos · hecho involuntario = natural · todo acto jurídico es lícito y voluntario)</summary><p><strong>Todo acto jurídico es lícito y voluntario</strong> (art. 259). Las otras invierten la relación o mezclan categorías.</p></details>
<details><summary>4 · La manifestación de la voluntad puede exteriorizarse… (oralmente, por escrito, signos inequívocos, hecho material)</summary><p><strong>Todas son correctas</strong> (art. 262).</p></details>
<details><summary>5 · ¿Qué representa mejor la autonomía de la voluntad en los contratos?</summary><p><strong>Las partes pueden crear sus propias reglas contractuales, siempre que no violen normas imperativas.</strong></p></details>
<details><summary>6 · ¿Qué relación hay entre el efecto relativo de los contratos y los terceros?</summary><p><strong>Los contratos solo obligan a las partes, salvo excepciones legales</strong> (art. 1021).</p></details>
<details><summary>7 · ¿Qué tienen en común SRL, SA y SAS?</summary><p><strong>La limitación de la responsabilidad de los socios.</strong></p></details>
<details><summary>8 · En una SA, ¿quién representa legalmente a la sociedad?</summary><p><strong>El presidente del directorio.</strong></p></details>
<details><summary>9 · ¿Qué función cumple la Asamblea en una SA?</summary><p><strong>Es el órgano de gobierno que toma decisiones estratégicas de manera no continua.</strong> El día a día y la administración permanente son del directorio.</p></details>
<details><summary>10 · ¿Función principal del principio protectorio en el Derecho Laboral?</summary><p><strong>Compensar la desigualdad estructural entre empleador y trabajador.</strong></p></details>
<details><summary>11 · ¿Qué pasa si se dan las tres dependencias (económica, técnica y jurídica)?</summary><p><strong>Hay un vínculo de subordinación y se aplica la normativa laboral.</strong></p></details>
<details><summary>12 · ¿Por qué el empleador tiene derecho a controlar la actividad del trabajador?</summary><p><strong>Porque el poder de dirección implica orientar y supervisar las tareas sin afectar la dignidad del trabajador.</strong></p></details>
<details><summary>13 · ¿En qué se basa el derecho del empleador sobre inventos del trabajador?</summary><p><strong>En el tipo de invención (de servicio, ocasional o personal) y su relación con el objeto del contrato.</strong></p></details>
<details><summary>14 · Si hay dos normas laborales aplicables, ¿cuál se aplica?</summary><p><strong>La más favorable al trabajador.</strong></p></details>
<details><summary>15 · ¿Fundamento del sistema UOCRA (fondo de cese en lugar de indemnización)?</summary><p><strong>La naturaleza temporal y discontinua de las obras no genera expectativa de estabilidad.</strong></p></details>
<details><summary>16 · ¿Puede un monotributista acceder al régimen de Economía del Conocimiento?</summary><p><strong>No</strong>: el art. 4 habla de personas jurídicas.</p></details>
<details><summary>17 · Para la existencia y vigencia de un régimen de promoción con incentivos fiscales…</summary><p><strong>El Congreso aprueba una ley, el Ejecutivo la reglamenta por decreto y la autoridad de aplicación fija las condiciones por resolución.</strong> Un DNU o una resolución de AFIP no alcanzan.</p></details>
<details><summary>18 · ¿Qué hay que acreditar en la revalidación bianual del Registro de Economía del Conocimiento?</summary><p><strong>Todas las anteriores</strong>: estar al día, mantener o aumentar la nómina, seguir cumpliendo las actividades y haber incrementado los requisitos adicionales.</p></details>
<details><summary>19 · Más allá de la revalidación bianual, ¿qué le exige el régimen a las empresas?</summary><p><strong>Controles anuales y auditorías (B y C).</strong> No exige empezar a exportar.</p></details>
<details><summary>20 · ¿Qué relación hay entre el capital social y los derechos de los socios?</summary><p><strong>Los derechos (voto, dividendos) están vinculados a su participación en el capital social.</strong></p></details>`,
      },
      {
        title: 'Recuperatorio · 01/07/2024 · Tema A (Derecho)',
        html: `
<p>Opción múltiple: 20 preguntas, 60 minutos. Acá van las que <strong>no se repiten</strong> en el parcial de 2025.</p>
<details><summary>¿Qué significa que Argentina se organiza de forma republicana? (división territorial · división de poderes · el pueblo gobierna a través de representantes)</summary><p><strong>Que hay división de poderes.</strong> La división territorial es federal; gobernar a través de representantes es la forma representativa.</p></details>
<details><summary>¿Cuál es la jerarquía de normas en Argentina?</summary><p><strong>Constitución y tratados con rango constitucional &gt; leyes nacionales &gt; leyes provinciales &gt; otras normas.</strong></p></details>
<details><summary>¿Cómo se llama el acto jurídico por el que dos o más partes consienten crear, regular, modificar, transferir o extinguir relaciones jurídicas patrimoniales?</summary><p><strong>Contrato</strong> (art. 957).</p></details>
<details><summary>Consentimiento, causa y objeto son… (partes · elementos · sinónimos · ninguna)</summary><p><strong>Elementos de un contrato.</strong></p></details>
<details><summary>En una SA, una misma persona…</summary><p><strong>Puede ser director, socio y empleado.</strong> Son los tres sombreros del founder.</p></details>
<details><summary>La irrenunciabilidad prohíbe…</summary><p>La opción que menciona convenciones que "supriman, reduzcan <strong>o mejoren</strong>" los derechos <strong>está mal</strong>: mejorarlos se puede. Queda la que habla de las <strong>presunciones en contra del trabajador</strong>, que la ley tampoco admite.</p></details>
<details><summary>En un contrato paritario…</summary><p><strong>Las partes se ponen de acuerdo de igual a igual.</strong> Las cláusulas predispuestas son de los contratos de adhesión.</p></details>
<details><summary>Un contrato de consumo, según la clasificación por su relación…</summary><p><strong>Es tal si una de las partes usa el bien o servicio para consumo suyo, de su familia o grupo social</strong> (Ley de Defensa del Consumidor).</p></details>
<details><summary>¿Qué significa que un contrato es ley entre las partes?</summary><p><strong>Que las partes se obligan a cumplirlo.</strong> No está por encima de las leyes, y los jueces sí pueden intervenir en casos que autoriza la ley o que afectan el orden público.</p></details>
<details><summary>¿Cómo se crea un régimen de promoción de un sector productivo? (decreto · ley · resolución)</summary><p><strong>Mediante una ley.</strong></p></details>
<details><summary>¿Cuál NO es un hecho jurídico? (donación de un departamento · incendio de un galpón asegurado · pandemia · viaje en auto a Bahía Blanca)</summary><p><strong>Salir de viaje en auto.</strong> No crea, modifica ni extingue ninguna relación jurídica. Los otros sí, aunque el incendio y la pandemia sean hechos de la naturaleza.</p></details>
<details><summary>Del ejemplo anterior, ¿cuáles son actos jurídicos?</summary><p><strong>Solo la donación aceptada.</strong> El incendio y la pandemia son hechos de la naturaleza, no actos.</p></details>
<details><summary>La EBT manda una carta oferta con aceptación tácita si el cliente no responde en 10 días. ¿Es válido? (V/F)</summary><p><strong>Falso.</strong> El silencio no es manifestación de voluntad salvo que haya un deber de expedirse (art. 263), y el cliente no lo tiene.</p></details>
<details><summary>El art. 14 bis protege contra el despido arbitrario, es decir…</summary><p><strong>Si se despide sin causa, hay que indemnizar al trabajador.</strong> No prohíbe despedir.</p></details>
<details><summary>El dividendo es el derecho principal que persiguen… (socios · síndicos · directores)</summary><p><strong>Los socios.</strong></p></details>
<details><summary>El honorario es la remuneración de… (socios · empleados · directores)</summary><p><strong>Los directores.</strong></p></details>`,
      },
      {
        title: '2° parcial · 1C 2026 (Derecho, completo)',
        html: `
<p>Opción múltiple: 20 preguntas, una sola correcta, se aprueba con 12. Las incorrectas no restan.</p>
<details><summary>1 · Los principales elementos de una relación jurídica son…</summary><p><strong>Sujeto, contenido, causa y objeto.</strong> Sujeto: quiénes; objeto: sobre qué bienes o cosas; causa: de dónde surge; contenido: los derechos y obligaciones.</p></details>
<details><summary>2 · "El federalismo establece la división de poderes en sentido horizontal, con pesos y contrapesos entre los poderes Ejecutivo, Legislativo y Judicial." (V/F)</summary><p><strong>Falso.</strong> Eso describe a la forma <strong>republicana</strong>. El federalismo es la división <strong>vertical</strong>: las provincias ceden competencias al Estado nacional.</p></details>
<details><summary>3 · ¿Cuál NO es una fuente material del derecho? (usos, prácticas y costumbres · fallos inter partes · derecho comparado · principios generales)</summary><p><strong>Los usos, prácticas y costumbres jurídicas</strong>: son fuente formal. Ojo: la pregunta de 2025 era al revés ("¿cuál NO es fuente formal?" → la doctrina).</p></details>
<details><summary>4 · "Un acto jurídico requiere necesariamente la existencia de un simple acto lícito." (V/F)</summary><p><strong>Falso.</strong> El acto lícito simple y el acto jurídico son dos especies distintas de actos voluntarios lícitos: el primero produce efectos sin buscarlos, el segundo los busca como fin inmediato.</p></details>
<details><summary>5 · El Poder Ejecutivo…</summary><p><strong>Administra, reglamenta y aplica las políticas de Estado.</strong> Discutir y aprobar es del Legislativo; garantizar los derechos, del Judicial.</p></details>
<details><summary>6 · Para que se configure un acto voluntario necesitamos… (discernimiento · intención · voluntad · combinaciones)</summary><p><strong>A y B: discernimiento e intención.</strong> Las tres condiciones internas son discernimiento, intención y <strong>libertad</strong>; "voluntad" no es una de ellas, es lo que resulta. La opción "todas" incluiría a la voluntad.</p></details>
<details><summary>7 · Si hablamos de la causa del acto jurídico, nos referimos a…</summary><p><strong>La finalidad perseguida por las partes al llevar a cabo el acto.</strong> El medio por el que se manifiesta la voluntad es la forma; la cosa sobre la que recae, el objeto.</p></details>
<details><summary>8 · La autonomía de la voluntad implica que…</summary><p><strong>Las partes pueden crear sus propias normas para autorregularse.</strong></p></details>
<details><summary>9 · ¿Cuál es un límite a la autonomía de la voluntad?</summary><p><strong>El orden público.</strong></p></details>
<details><summary>10 · Respecto de la forma, la regla general en los contratos es…</summary><p><strong>La libertad de forma.</strong> Las excepciones son la forma escrita y la solemnidad absoluta (escritura pública).</p></details>
<details><summary>11 · Un contrato en el que una sola parte asume obligaciones es…</summary><p><strong>Unilateral</strong> (como la donación).</p></details>
<details><summary>12 · La sociedad unipersonal solo puede constituirse como…</summary><p><strong>Sociedad Anónima</strong> (SAU). Por fuera de la Ley General de Sociedades está la SAS de la Ley 27.349.</p></details>
<details><summary>13 · A diferencia de las personas humanas, la sociedad tiene derechos…</summary><p><strong>Porque la ley le confiere personalidad.</strong> Las personas humanas los tienen por su sola razón de existir.</p></details>
<details><summary>14 · La existencia de la persona jurídica privada comienza, como regla, desde…</summary><p><strong>Su constitución</strong> (art. 142).</p></details>
<details><summary>15 · Para agregar un rubro adicional a los del art. 2 de la Ley de Economía del Conocimiento es necesario…</summary><p><strong>Que la autoridad de aplicación (el Poder Ejecutivo) lo determine.</strong> La ley prevé que el Ejecutivo amplíe los rubros por tecnologías emergentes; no hace falta otra ley.</p></details>
<details><summary>16 · De acuerdo con la LEC, las Sociedades Anónimas…</summary><p><strong>Pueden inscribirse al régimen si cumplen con todos los requisitos.</strong> Limitar la responsabilidad no las excluye: el régimen es para personas jurídicas.</p></details>
<details><summary>17 · "Las actividades de autodesarrollo están incluidas en el régimen de la LEC por fomentar la I+D en las PyMEs." (V/F)</summary><p><strong>Falso.</strong> El autodesarrollo está excluido (art. 5).</p></details>
<details><summary>18 · "La determinación de un tiempo máximo de un régimen de promoción es un requisito fundamental para su existencia." (V/F)</summary><p><strong>Verdadero</strong>, según la cátedra: sin plazo máximo el sector se vuelve rent-seeker.</p></details>
<details><summary>19 · Revalidación bianual del Registro de Economía del Conocimiento: ¿qué exige la ley?</summary><p><strong>Todas las anteriores.</strong></p></details>
<details><summary>20 · Más allá de la revalidación, ¿qué le exige el régimen a las empresas?</summary><p><strong>B y C</strong>: controles anuales y auditorías.</p></details>
<span class="tip">Conclusión: <strong>los parciales de Derecho repiten preguntas</strong> de un año a otro. Las de Economía del Conocimiento (revalidación, controles, monotributista) aparecen en los tres.</span>`,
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
    tagline: 'Preguntas de opción múltiple separadas por parcial y por unidad, con la trampa de cada una explicada.',
    topics: [
      {
        title: 'Primer parcial: economía, contabilidad y finanzas',
        widget: 'quiz',
        html: `
<p>Clases del 20/08 al 01/10: la materia y las EBT, economía, contabilidad, cadena de valor, valor tiempo del dinero y evaluación de proyectos, más las master classes de costos y de Maslatón. Solo teoría: no hay preguntas de cálculo. Muchas preguntas salen de parciales de 2023 a 2026. Elegí una unidad o respondé todas. Las opciones se mezclan en cada intento, y cada respuesta trae la explicación.</p>`,
      },
      {
        title: 'Segundo parcial: derecho',
        widget: 'quiz2',
        html: `
<p>Clases del 26/10 al 12/11: el Derecho y los actos jurídicos, contratos y sociedades, derecho del trabajo y previsión social, y regímenes de promoción. Solo teoría: no hay preguntas de cálculo. Muchas preguntas salen de parciales reales de 2024, 2025 y 2026.</p>`,
      },
    ],
  },
];
