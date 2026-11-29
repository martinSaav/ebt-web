export interface Question {
  sec: string;
  q: string;
  /** la correcta va SIEMPRE primera: el componente mezcla las opciones al mostrarlas */
  options: string[];
  explain: string;
}

export const QUESTIONS: Question[] = [
  /* ---------- La materia y las EBT ---------- */
  {
    sec: 'EBT',
    q: '¿Qué es un spin-off, según la definición que usa la cátedra?',
    options: [
      'Una iniciativa empresarial promovida por académicos o profesionales que comercializa tecnología desarrollada en la universidad.',
      'Cualquier startup que recibió venture capital.',
      'Una empresa estatal que se privatiza.',
      'Una sucursal de una empresa extranjera en el país.',
    ],
    explain: 'El spin-off nace de la universidad: transfiere conocimiento al sector productivo. La startup, en cambio, se asocia al venture capital, que aparece desde 1960.',
  },
  {
    sec: 'EBT',
    q: '¿Cuáles son los tres vértices del Triángulo de Sábato?',
    options: [
      'Gobierno, estructura productiva e infraestructura científico-tecnológica.',
      'Empresas, bancos e inversores.',
      'Universidad, alumnos y docentes.',
      'Estado, sindicatos y empresas.',
    ],
    explain: 'Sábato y Botana (1970): la innovación surge de la interacción entre el Estado, las empresas y las universidades y laboratorios.',
  },
  {
    sec: 'EBT',
    q: '¿Qué ley argentina es el Régimen de Promoción de la Economía del Conocimiento?',
    options: ['La Ley 27.506.', 'La Ley 23.877.', 'La Ley General de Sociedades.', 'La RT 54.'],
    explain: 'La 27.506 es Economía del Conocimiento. La 23.877 es Promoción de la Innovación Tecnológica. La RT 54 es una norma contable.',
  },
  {
    sec: 'EBT',
    q: '¿Qué tres elementos forman el motor de la innovación?',
    options: [
      'Investigación científica, emprendedores tecnológicos y capital de riesgo.',
      'Tierra, trabajo y capital.',
      'Oferta, demanda y precio.',
      'Ventas, costos e impuestos.',
    ],
    explain: 'Es la combinación que explica Silicon Valley: ciencia, gente que la convierte en empresa y financiamiento dispuesto a asumir riesgo.',
  },
  {
    sec: 'EBT',
    q: 'Para promocionar la materia hay que…',
    options: [
      'Aprobar los dos parciales antes del segundo recuperatorio.',
      'Aprobar un solo parcial con más de 8.',
      'Entregar un trabajo práctico integrador.',
      'Tener 100% de asistencia a las clases virtuales.',
    ],
    explain: 'Son 2 parciales teórico-prácticos con 2 recuperatorios, más 6 Master Classes obligatorias con 75% de asistencia mínima.',
  },

  /* ---------- Economía (clase 01) ---------- */
  {
    sec: 'Economía',
    q: '¿Qué mide la pendiente de la Frontera de Posibilidades de Producción?',
    options: [
      'El costo de oportunidad: cuánto de un bien hay que resignar para producir más del otro.',
      'La inflación entre dos períodos.',
      'La eficiencia de la economía.',
      'El precio relativo de mercado de los dos bienes.',
    ],
    explain: 'La pendiente (negativa) es el costo de oportunidad. Como es creciente, la curva es cóncava.',
  },
  {
    sec: 'Economía',
    q: 'Un punto por debajo de la FPP es…',
    options: [
      'Ineficiente: hay recursos ociosos.',
      'Inalcanzable con los recursos actuales.',
      'Eficiente, pero con menor producción.',
      'Imposible de alcanzar sin tecnología nueva.',
    ],
    explain: 'Debajo = ineficiente. Sobre la curva = eficiente (todos igual de eficientes). Por encima = inalcanzable.',
  },
  {
    sec: 'Economía',
    q: 'El PBI nominal crece 100% y el real 5%. ¿Cuánto subieron los precios?',
    options: ['Alrededor de 90,5%.', '95%.', '105%.', '20%.'],
    explain: 'La relación es multiplicativa: (1 + 1,00) = (1 + 0,05)(1 + π) → π = 2 / 1,05 − 1 ≈ 90,5%. Restar da 95%, que está mal.',
  },
  {
    sec: 'Economía',
    q: '¿Qué diferencia al PBI a precios constantes del PBI a precios corrientes?',
    options: [
      'El constante valúa las cantidades de cada año con los precios de un año base, y así elimina el efecto de la inflación.',
      'El constante incluye las exportaciones y el corriente no.',
      'El corriente resta las amortizaciones.',
      'El constante se mide en dólares.',
    ],
    explain: 'Corrientes: Σ pₜ·qₜ. Constantes: Σ p₀·qₜ. La diferencia entre las dos series es la inflación (el deflactor del PBI).',
  },
  {
    sec: 'Economía',
    q: '¿Cómo se pasa del PBI al PBN?',
    options: [
      'Sumando la remuneración neta de factores del exterior (RF).',
      'Restando las amortizaciones.',
      'Sumando impuestos indirectos y restando subsidios.',
      'Restando las importaciones.',
    ],
    explain: 'Interno → Nacional: suma RF. Bruto → Neto: resta las amortizaciones (D). Costo de factores → precios de mercado: suma Ti y resta Ts.',
  },
  {
    sec: 'Economía',
    q: 'Vendés un servicio hoy y lo cobrás en 90 días. ¿Qué es cierto?',
    options: [
      'Es un hecho económico hoy y financiero recién dentro de 90 días.',
      'Es un hecho financiero hoy y económico en 90 días.',
      'No es ni económico ni financiero hasta cobrar.',
      'Es económico y financiero el mismo día.',
    ],
    explain: 'Económico = devengado (cuando el hecho ocurre). Financiero = percibido (cuando el dinero se mueve).',
  },
  {
    sec: 'Economía',
    q: 'Si la cuenta corriente de la balanza de pagos es negativa, ¿cómo se compensa?',
    options: [
      'Tomando deuda (CKF > 0) o perdiendo reservas (ΔR < 0).',
      'Acumulando reservas.',
      'Bajando los impuestos.',
      'No hace falta compensarla.',
    ],
    explain: 'CKF + CC = ΔR. Con CC < 0, o entra capital o caen las reservas. Por eso es insostenible a largo plazo.',
  },
  {
    sec: 'Economía',
    q: '¿Qué aportaron Solow y Romer, "la razón por la que esta materia existe"?',
    options: [
      'Que el crecimiento de largo plazo viene del progreso técnico, y que ese progreso sale de invertir en conocimiento.',
      'Que la riqueza es el metal acumulado por el Estado.',
      'Que solo la tierra crea valor.',
      'Que el Estado debe sostener la demanda agregada.',
    ],
    explain: 'Solow (1956): el progreso técnico explica el crecimiento. Romer (1990): el conocimiento no se gasta al usarse → crecimiento endógeno. Lo demás es mercantilismo, fisiocracia y Keynes.',
  },

  /* ---------- Mercado (clase 02) ---------- */
  {
    sec: 'Mercado',
    q: 'Sube el precio de un bien. ¿Qué pasa con su demanda?',
    options: [
      'Nada: la curva no se mueve. Baja la cantidad demandada (movimiento sobre la curva).',
      'La demanda se desplaza a la izquierda.',
      'La demanda se desplaza a la derecha.',
      'La demanda se vuelve más elástica.',
    ],
    explain: 'El precio mueve SOBRE la curva; todo lo demás (ingreso, sustitutos, complementos, gustos) la DESPLAZA.',
  },
  {
    sec: 'Mercado',
    q: 'Sube el precio del café. ¿Qué le pasa al mercado del azúcar?',
    options: [
      'La demanda de azúcar se desplaza a la izquierda: bajan su precio y su cantidad.',
      'La demanda de azúcar se desplaza a la derecha.',
      'La oferta de azúcar se desplaza a la izquierda.',
      'No le pasa nada: son bienes independientes.',
    ],
    explain: 'Son complementarios: si el café se encarece, se consume menos café y menos azúcar.',
  },
  {
    sec: 'Mercado',
    q: 'Suben los sueldos de los programadores. En el mercado de software…',
    options: [
      'La oferta se desplaza a la izquierda: sube el precio y baja la cantidad.',
      'La demanda se desplaza a la izquierda: bajan el precio y la cantidad.',
      'La oferta se desplaza a la derecha: baja el precio y sube la cantidad.',
      'La demanda se desplaza a la derecha: suben el precio y la cantidad.',
    ],
    explain: 'Sube el precio de un factor (PF) → se contrae la oferta.',
  },
  {
    sec: 'Mercado',
    q: 'Un precio máximo fijado POR ENCIMA del equilibrio…',
    options: [
      'No tiene efecto: no es operativo.',
      'Genera escasez.',
      'Genera excedente de mercadería.',
      'Baja el precio de equilibrio.',
    ],
    explain: 'El precio máximo solo muerde por debajo del equilibrio (y genera escasez). El mínimo, por encima (y genera excedente).',
  },
  {
    sec: 'Mercado',
    q: 'Con QD = 19 − 6P y QO = 6P − 5, ¿cuál es el equilibrio?',
    options: ['P = $2 y Q = 7.', 'P = $1 y Q = 13.', 'P = $3 y Q = 1.', 'P = $2 y Q = 12.'],
    explain: '19 − 6P = 6P − 5 → 24 = 12P → P = 2. Q = 19 − 12 = 7.',
  },
  {
    sec: 'Mercado',
    q: 'El excedente del consumidor es…',
    options: [
      'La diferencia entre lo que estaba dispuesto a pagar y lo que pagó.',
      'La mercadería que sobra cuando el precio está por encima del equilibrio.',
      'Lo que cobra el vendedor menos su costo.',
      'El ahorro de las familias.',
    ],
    explain: 'Ojo con la palabra: en bienestar, "excedente" (EC y EP) no es el sobrante de mercadería.',
  },
  {
    sec: 'Mercado',
    q: 'Aumentan la demanda y la oferta al mismo tiempo. ¿Qué se puede afirmar?',
    options: [
      'La cantidad sube; el precio queda indeterminado.',
      'El precio sube; la cantidad queda indeterminada.',
      'Suben el precio y la cantidad.',
      'Bajan el precio y la cantidad.',
    ],
    explain: 'Los dos desplazamientos empujan la cantidad hacia arriba, pero tiran del precio en sentidos opuestos: depende de cuál se movió más.',
  },

  /* ---------- Elasticidad (clase 03) ---------- */
  {
    sec: 'Elasticidad',
    q: 'Un bien pasa de $80 a $100 y la cantidad cae de 50 a 40. ¿Elasticidad con punto medio?',
    options: ['1 (unitaria).', '0,8 (inelástica).', '1,25 (elástica).', '2 (elástica).'],
    explain: '%ΔQ = 10 / 45 = 22,2%; %ΔP = 20 / 90 = 22,2% → Ep = 1.',
  },
  {
    sec: 'Elasticidad',
    q: 'Tu demanda es elástica (Ep = 2) y subís el precio 10%. ¿Qué pasa con la facturación?',
    options: ['Cae cerca de 12%.', 'Sube 10%.', 'Sube cerca de 4,5%.', 'No cambia.'],
    explain: 'La cantidad cae 20%: 1,10 × 0,80 = 0,88. Con demanda elástica, subir el precio baja la facturación.',
  },
  {
    sec: 'Elasticidad',
    q: 'Si Ep = 0,4 y subís el precio 15%, la facturación…',
    options: ['Sube cerca de 8,1%.', 'Cae cerca de 8,1%.', 'Sube 15%.', 'Cae 6%.'],
    explain: 'La cantidad cae 0,4 × 15% = 6% → 1,15 × 0,94 = 1,081. Con demanda inelástica, subir el precio sube la facturación.',
  },
  {
    sec: 'Elasticidad',
    q: 'La elasticidad cruzada entre dos bienes es negativa. Son…',
    options: ['Complementarios.', 'Sustitutos.', 'Independientes.', 'Bienes inferiores.'],
    explain: 'Exy < 0: si sube el precio de uno, baja la cantidad del otro (impresora y cartucho). Exy > 0: sustitutos.',
  },
  {
    sec: 'Elasticidad',
    q: 'Un bien con elasticidad-ingreso negativa es un bien…',
    options: ['Inferior.', 'De lujo.', 'Normal.', 'Complementario.'],
    explain: 'Ey < 0: cuando sube el ingreso, se consume menos. Ey > 1 es de lujo; entre 0 y 1, normal.',
  },
  {
    sec: 'Elasticidad',
    q: 'Las nubes públicas (AWS, Azure, GCP) son un ejemplo de…',
    options: ['Oligopolio.', 'Competencia monopólica.', 'Monopolio natural.', 'Competencia perfecta.'],
    explain: 'Pocas empresas con mucha influencia en el precio y barreras de inversión altas. Las panaderías de barrio son competencia monopólica; el agua corriente, monopolio natural.',
  },
  {
    sec: 'Elasticidad',
    q: '¿Dónde produce un monopolista?',
    options: [
      'Donde el ingreso marginal iguala al costo marginal: produce menos y cobra más que en competencia.',
      'Donde el precio iguala al costo marginal.',
      'En la mayor cantidad que puede vender.',
      'Donde la demanda corta a la oferta.',
    ],
    explain: 'El ingreso marginal cae más rápido que la demanda, porque para vender una unidad más hay que bajar el precio de todas.',
  },
  {
    sec: 'Elasticidad',
    q: 'Un solo comprador frente a muchos vendedores es un…',
    options: ['Monopsonio.', 'Monopolio.', 'Oligopolio.', 'Oligopsonio.'],
    explain: '-polio = vender; -psonio = comprar. El monopsonista usa su poder para pagar menos y comprar menos.',
  },

  /* ---------- Dinero e inflación (clase 04) ---------- */
  {
    sec: 'Dinero',
    q: '¿Cuál es la primera función del dinero que se pierde con la inflación?',
    options: ['Depósito de valor.', 'Medio de pago.', 'Unidad de cuenta.', 'Ninguna: la inflación no afecta sus funciones.'],
    explain: 'La inflación ataca las tres, pero la primera en caer es la de depósito de valor: la caja quieta pierde poder de compra.',
  },
  {
    sec: 'Dinero',
    q: '¿Cómo se compone la base monetaria?',
    options: ['Circulante en manos del público más reservas bancarias (C + R).', 'Circulante más depósitos (C + D).', 'Depósitos más préstamos.', 'M1 más plazos fijos.'],
    explain: 'BM = C + R. La oferta monetaria es M = C + D. Es fácil confundirlas.',
  },
  {
    sec: 'Dinero',
    q: 'Si M crece 40%, V no cambia y Q crece 2%, ¿cuánto suben los precios según la teoría cuantitativa?',
    options: ['Alrededor de 37,3%.', '42%.', '38%.', '40%.'],
    explain: '1,40 × 1 = (1 + π) × 1,02 → π ≈ 37,3%. La resta (38%) es solo una aproximación.',
  },
  {
    sec: 'Dinero',
    q: 'Un sindicato pide 30% de aumento porque espera 30% de inflación. ¿Qué tipo de inflación alimenta?',
    options: ['Inercial o por expectativas.', 'De demanda.', 'Estructural.', 'Monetaria.'],
    explain: 'Los precios suben porque todos esperan que suban: es la espiral inflacionaria, una profecía autocumplida.',
  },
  {
    sec: 'Dinero',
    q: '¿Qué es la estanflación y qué tipo de inflación la produce?',
    options: [
      'Suben los precios y cae el producto; la produce la inflación de costos.',
      'Suben los precios y sube el producto; la produce la inflación de demanda.',
      'Caen los precios y el producto; la produce la deflación.',
      'Los precios quedan fijos; la producen los controles.',
    ],
    explain: 'En la inflación de costos la oferta de corto plazo se contrae: sube P y cae Q. En la de demanda sube P y, en el corto plazo, también Q.',
  },
  {
    sec: 'Dinero',
    q: '¿Desde cuándo se habla de hiperinflación?',
    options: ['Más de 50% mensual durante 3 meses seguidos.', 'Más de 20% anual.', 'Más de 100% anual.', 'Más de 10% mensual.'],
    explain: 'Baja: menos de 10% anual. Media: 10% a 20%. Alta: más de 20%. Híper: más de 50% mensual por 3 meses.',
  },
  {
    sec: 'Dinero',
    q: 'Ordená de más a menos líquido.',
    options: [
      'Efectivo, caja de ahorro, plazo fijo a 90 días, departamento.',
      'Caja de ahorro, efectivo, departamento, plazo fijo.',
      'Plazo fijo, caja de ahorro, efectivo, departamento.',
      'Departamento, plazo fijo, caja de ahorro, efectivo.',
    ],
    explain: 'Liquidez es la rapidez para convertirse en dinero sin perder valor. Y se compensa con el rendimiento: más liquidez, menos rendimiento.',
  },

  /* ---------- Contabilidad (clase 05) ---------- */
  {
    sec: 'Contabilidad',
    q: '¿Cuál de estos es un hecho económico?',
    options: [
      'Emitir una factura que se cobra en 30 días.',
      'Firmar un contrato con un cliente.',
      'Tener una reunión con un inversor.',
      'Recibir un presupuesto de un proveedor.',
    ],
    explain: 'Un hecho económico modifica el patrimonio. La factura genera un crédito y un ingreso aunque no se haya cobrado. Firmar el contrato todavía no cambia nada.',
  },
  {
    sec: 'Contabilidad',
    q: 'El Balance es una "foto" y el Cuadro de Resultados una "película" porque…',
    options: [
      'El Balance mide un stock en un instante y el Cuadro de Resultados un flujo entre dos fechas.',
      'El Balance se hace una vez y el Cuadro de Resultados todos los días.',
      'El Balance muestra ingresos y el Cuadro de Resultados deudas.',
      'El Balance es obligatorio y el Cuadro de Resultados no.',
    ],
    explain: '"Al 30/09" contra "del 01/09 al 30/09". Se conectan por la cuenta Utilidades: el resultado del período entra al PN.',
  },
  {
    sec: 'Contabilidad',
    q: 'Cobraste por adelantado un servicio que todavía no prestaste (deferred revenue). ¿Qué es?',
    options: ['Un pasivo.', 'Un ingreso.', 'Un activo.', 'Patrimonio neto.'],
    explain: 'Debés el servicio: es una deuda. Recién es ingreso cuando se presta (devengamiento).',
  },
  {
    sec: 'Contabilidad',
    q: 'Una empresa tiene utilidad positiva pero no puede pagar los sueldos. ¿Es posible?',
    options: [
      'Sí: ganar es económico y poder pagar es financiero.',
      'No: si hay utilidad, hay caja.',
      'Solo si la contabilidad está mal hecha.',
      'Solo si no paga impuestos.',
    ],
    explain: 'Las empresas no quiebran por perder plata: quiebran cuando no pueden pagar. El runway cuenta caja, no utilidad.',
  },
  {
    sec: 'Contabilidad',
    q: 'Un juicio laboral que se resolverá en 2 años y podría costar entre $2 y $8 millones es una…',
    options: ['Previsión.', 'Provisión.', 'Deuda.', 'Reserva.'],
    explain: 'Deuda: monto y fecha conocidos. Provisión: fecha sí, monto no. Previsión: ni monto ni fecha. La reserva es otra cosa: va en el PN.',
  },
  {
    sec: 'Contabilidad',
    q: '¿Qué pasa con la caja cuando se registra la amortización de las computadoras?',
    options: ['Nada: amortizar no mueve plata.', 'Baja por el monto amortizado.', 'Sube por el monto amortizado.', 'Baja solo si el bien se vende.'],
    explain: 'La plata salió cuando se compró el bien. La amortización reparte ese gasto en la vida útil: Debe "Amortización" (egreso), Haber "Amortizaciones acumuladas".',
  },
  {
    sec: 'Contabilidad',
    q: 'La empresa tiene un PN de $50 millones. ¿Qué significa?',
    options: [
      'Que el activo supera al pasivo en $50 millones; no dice cuánta plata hay en caja.',
      'Que tiene $50 millones en el banco.',
      'Que ganó $50 millones este año.',
      'Que los socios pueden retirar $50 millones hoy.',
    ],
    explain: 'El PN no es plata: es un derecho residual. Se puede tener un PN enorme y cero en caja. Las reservas tampoco son plata guardada.',
  },
  {
    sec: 'Contabilidad',
    q: 'Lo que la empresa les debe a sus socios se registra en…',
    options: ['El Patrimonio Neto.', 'El pasivo corriente.', 'El pasivo no corriente.', 'El activo.'],
    explain: 'El pasivo son obligaciones con TERCEROS. Los socios no son terceros: su parte es el PN.',
  },

  /* ---------- Partida doble (clase 06) ---------- */
  {
    sec: 'Partida doble',
    q: 'Un pasivo aumenta por el…',
    options: ['Haber.', 'Debe.', 'Depende de si es corriente o no.', 'Los pasivos no se registran en el Diario.'],
    explain: 'Activo y egresos aumentan por el Debe. Pasivo, PN e ingresos aumentan por el Haber.',
  },
  {
    sec: 'Partida doble',
    q: 'Comprás un equipo de $500.000 + IVA. ¿Por cuánto se activa?',
    options: ['$500.000.', '$605.000.', '$395.000.', '$105.000.'],
    explain: 'Los bienes se activan por el neto. Los $105.000 de IVA son crédito fiscal: un activo aparte, no parte del costo.',
  },
  {
    sec: 'Partida doble',
    q: 'El IVA débito fiscal es…',
    options: ['Un pasivo: una deuda con el Estado.', 'Un egreso.', 'Un ingreso.', 'Un activo.'],
    explain: 'El IVA nunca es resultado. D.F. (ventas) = pasivo. C.F. (compras) = activo. La empresa lo recauda, no lo paga.',
  },
  {
    sec: 'Partida doble',
    q: 'El banco te acredita un préstamo de $500.000. ¿Cuál es el asiento?',
    options: [
      'Debe Cuenta corriente / Haber Deudas bancarias.',
      'Debe Cuenta corriente / Haber Ingresos.',
      'Debe Deudas bancarias / Haber Cuenta corriente.',
      'Debe Egresos / Haber Deudas bancarias.',
    ],
    explain: 'Sube un activo (Debe) y sube un pasivo (Haber). No hay ninguna cuenta de resultado: pedir prestado no es ganancia.',
  },
  {
    sec: 'Partida doble',
    q: 'Pagás una cuota de préstamo: $20.000 de capital y $2.000 de interés. ¿Qué es resultado?',
    options: ['Solo los $2.000 de interés.', 'Los $22.000.', 'Solo los $20.000 de capital.', 'Nada.'],
    explain: 'El capital cancela pasivo (Debe Deudas bancarias). Solo el interés es egreso.',
  },
  {
    sec: 'Partida doble',
    q: '¿Qué libro es obligatorio?',
    options: [
      'El Diario; el Mayor no lo es, pero sin él no hay Balance.',
      'El Mayor; el Diario es opcional.',
      'Los dos son obligatorios.',
      'Ninguno de los dos.',
    ],
    explain: 'El Diario es cronológico, obligatorio y rubricado. El Mayor ordena por cuenta y da los saldos.',
  },
  {
    sec: 'Partida doble',
    q: 'Registrás un gasto en la cuenta equivocada, pero el asiento cuadra. ¿La partida doble lo detecta?',
    options: [
      'No: el control es aritmético, no conceptual.',
      'Sí: el Balance no va a cerrar.',
      'Sí: el Mayor va a mostrar un saldo negativo.',
      'Sí, pero recién en la auditoría.',
    ],
    explain: 'Σ Debe = Σ Haber garantiza que Activo = Pasivo + PN, pero un asiento cuadrado con la cuenta equivocada cuadra igual.',
  },
  {
    sec: 'Partida doble',
    q: 'Una EBT exporta todos sus servicios. ¿Qué le pasa con el IVA?',
    options: [
      'Acumula saldo a favor: compra con IVA y vende sin débito.',
      'Paga el doble de IVA.',
      'No tiene ninguna relación con el IVA.',
      'El IVA de sus compras pasa a ser un egreso.',
    ],
    explain: 'La exportación no genera débito fiscal, así que el crédito se acumula: es plata inmovilizada en ARCA.',
  },
  {
    sec: 'Partida doble',
    q: '¿Cuál es la diferencia entre Ganancias e Ingresos Brutos?',
    options: [
      'Ganancias grava el resultado (si perdés, no pagás); Ingresos Brutos grava la facturación (se paga igual).',
      'Ganancias es provincial e Ingresos Brutos nacional.',
      'Los dos gravan la facturación.',
      'Ingresos Brutos solo lo pagan las personas físicas.',
    ],
    explain: 'Ganancias es nacional y sobre el resultado. IIBB es provincial y sobre lo facturado: duele más con margen bajo.',
  },

  /* ---------- Análisis (clase 07) ---------- */
  {
    sec: 'Análisis',
    q: 'En EBT I SA, la empresa ganó $239.200 en el mes pero la caja bajó de $1.200.000 a $359.700. ¿Por qué?',
    options: [
      'Porque compró equipos, constituyó un plazo fijo y vendió a crédito: el resultado es económico y la caja es financiera.',
      'Porque el resultado está mal calculado.',
      'Porque pagó $840.000 de impuestos.',
      'Porque los socios retiraron dividendos.',
    ],
    explain: 'El activo cambió de forma: $500.000 en equipos, $220.000 en plazo fijo y $605.000 por cobrar.',
  },
  {
    sec: 'Análisis',
    q: 'Activo corriente de $1.184.700 y pasivo corriente de $445.500. ¿Liquidez corriente?',
    options: ['2,66.', '0,38.', '1,30.', '$739.200.'],
    explain: 'AC / PC = 2,66. El 1,30 es la liquidez inmediata y los $739.200 son el capital de trabajo (AC − PC).',
  },
  {
    sec: 'Análisis',
    q: 'Una empresa muestra un ROE del 170% con un PN muy chico. ¿Cómo se lee?',
    options: [
      'Es apalancamiento disfrazado: hay que mirar también el ROA y el endeudamiento.',
      'Es la mejor empresa del sector.',
      'El ROE está mal calculado: no puede superar el 100%.',
      'Significa que no tiene deuda.',
    ],
    explain: 'ROE = utilidad neta / PN. Si el PN es mínimo porque casi todo lo financian terceros, el ROE se infla sin que el negocio sea mejor.',
  },
  {
    sec: 'Análisis',
    q: '¿Cuál es la peor opinión que puede dar un auditor?',
    options: ['La abstención de opinión.', 'Con salvedades.', 'Favorable.', 'Adversa.'],
    explain: 'En la abstención el auditor ni siquiera pudo formarse una opinión, generalmente por falta de información. Y recordá: un dictamen favorable no certifica que la empresa esté sana.',
  },
  {
    sec: 'Análisis',
    q: 'En el ajuste por inflación, ¿qué partidas se reexpresan?',
    options: [
      'Las no monetarias: bienes de uso, bienes de cambio, capital.',
      'Las monetarias: caja, bancos, créditos y deudas en pesos.',
      'Todas.',
      'Ninguna: solo se informa en una nota.',
    ],
    explain: 'Las monetarias ya están en moneda de cierre, pero generan RECPAM: tener plata con inflación hace perder; deber plata hace ganar.',
  },
  {
    sec: 'Análisis',
    q: '¿Cuándo es obligatorio el ajuste por inflación?',
    options: [
      'Cuando la inflación acumulada de 3 años supera el 100%.',
      'Cuando la inflación anual supera el 10%.',
      'Siempre.',
      'Solo para las empresas que cotizan.',
    ],
    explain: 'En Argentina rige para ejercicios cerrados desde el 01/07/2018. La norma es la RT 6, hoy integrada en la RT 54.',
  },
  {
    sec: 'Análisis',
    q: 'El activo más valioso de una EBT es su equipo y su código. ¿Dónde figura en el Balance?',
    options: [
      'No figura: los intangibles generados internamente no se registran.',
      'En bienes de uso.',
      'En el patrimonio neto.',
      'En inversiones.',
    ],
    explain: 'Es una de las cuatro cosas que los estados contables no dicen, junto con que son una foto, usan valores históricos y tienen criterio adentro.',
  },

  /* ---------- Cadena de valor y rentabilidad ---------- */
  {
    sec: 'Valor',
    q: '¿Quién desarrolló el concepto de cadena de valor?',
    options: ['Michael Porter, en "Ventaja competitiva" (1985).', 'Joseph Schumpeter.', 'Luca Pacioli.', 'Paul Romer.'],
    explain: 'Porter: el conjunto de actividades para crear, producir y entregar un producto, divididas en primarias y de apoyo.',
  },
  {
    sec: 'Valor',
    q: 'Un servicio cobra $10.000 y cuesta $7.000. ¿Cuál es su rentabilidad?',
    options: ['42,86%.', '30%.', '70%.', '142,86%.'],
    explain: 'Rentabilidad = ganancia / costos = 3.000 / 7.000. El 30% es el margen (ganancia / precio): no son lo mismo.',
  },
  {
    sec: 'Valor',
    q: 'App SaaS: USD 10.000 de costo fijo, precio de USD 10 y costo variable de USD 2 por usuario. ¿Punto de equilibrio?',
    options: ['1.250 usuarios.', '1.000 usuarios.', '5.000 usuarios.', '833 usuarios.'],
    explain: 'CF / (precio − costo variable) = 10.000 / 8 = 1.250.',
  },
  {
    sec: 'Valor',
    q: 'AWS, con infraestructura barata a escala, es un ejemplo de estrategia de…',
    options: ['Liderazgo en costos.', 'Diferenciación.', 'Enfoque.', 'Integración vertical.'],
    explain: 'Liderazgo en costos: AWS. Diferenciación: Apple (diseño + ecosistema). Enfoque: un SaaS de nicho.',
  },
  {
    sec: 'Valor',
    q: 'En un proceso con un cuello de botella, ¿qué determina el rendimiento total?',
    options: [
      'El ritmo del cuello de botella, aunque las otras etapas sean más rápidas.',
      'El promedio de las velocidades de todas las etapas.',
      'La etapa más rápida.',
      'La primera etapa del proceso.',
    ],
    explain: 'La eficiencia del proceso completo la fija la etapa restringida, y el trabajo se acumula antes de ella.',
  },
  {
    sec: 'Valor',
    q: 'Invertís USD 15.000 y generás ingresos por USD 25.000. ¿ROI?',
    options: ['66,67%.', '40%.', '166,67%.', '60%.'],
    explain: 'ROI = ganancia neta / inversión = (25.000 − 15.000) / 15.000.',
  },

  /* ---------- Valor tiempo y tasas ---------- */
  {
    sec: 'Tasas',
    q: '¿Por qué el objetivo de la empresa es maximizar su valor y no su utilidad?',
    options: [
      'Porque la utilidad es ambigua en el período, ignora el riesgo y deja afuera los negocios futuros.',
      'Porque la utilidad no se puede medir.',
      'Porque el valor siempre es mayor que la utilidad.',
      'Porque lo exige la ley.',
    ],
    explain: 'El valor sale de descontar los flujos de efectivo futuros al costo del dinero, que es un costo de oportunidad.',
  },
  {
    sec: 'Tasas',
    q: '$10.000 al 10% anual durante 30 años. ¿Cuánto hay al final con interés simple y con compuesto?',
    options: ['$40.000 y unos $174.500.', '$40.000 y $40.000.', '$30.000 y $174.500.', '$13.000 y $40.000.'],
    explain: 'Simple: 10.000 × (1 + 0,10 × 30) = 40.000. Compuesto: 10.000 × 1,1³⁰ ≈ 174.494.',
  },
  {
    sec: 'Tasas',
    q: 'Un plazo fijo tiene TNA 16% con capitalización trimestral. ¿Cuál es la TEA?',
    options: ['16,99%.', '16%.', '4%.', '64%.'],
    explain: 'Tasa trimestral = 16% / 4 = 4%. TEA = 1,04⁴ − 1 = 16,99%.',
  },
  {
    sec: 'Tasas',
    q: '¿Cuál es el problema de la TNA?',
    options: [
      'Que no dice cuántas veces se capitalizan los intereses en el año.',
      'Que siempre es mayor que la TEA.',
      'Que no incluye la inflación.',
      'Que solo se usa para préstamos.',
    ],
    explain: 'La TNA es información incompleta. La TEA incluye las capitalizaciones y es la que realmente se paga o se cobra.',
  },
  {
    sec: 'Tasas',
    q: '¿Qué tasa mensual equivale a una TEA del 60%?',
    options: ['3,99%.', '5%.', '4,5%.', '6%.'],
    explain: '(1,60)^(1/12) − 1 = 3,99%. Dividir por 12 (5%) está mal: las tasas efectivas se convierten con potencias.',
  },
  {
    sec: 'Tasas',
    q: 'Una inversión rinde 50% nominal en un año con 40% de inflación. ¿Tasa real?',
    options: ['7,14%.', '10%.', '90%.', '12,5%.'],
    explain: '1,50 / 1,40 − 1 = 7,14%. La resta (10%) solo aproxima cuando la inflación ronda el 1% o 2%.',
  },
  {
    sec: 'Tasas',
    q: 'Ganás 40% en pesos mientras el dólar sube 60%. Medido en dólares…',
    options: ['Perdiste 12,5%.', 'Ganaste 40%.', 'Perdiste 20%.', 'Quedaste igual.'],
    explain: '1,40 / 1,60 − 1 = −12,5%. Ganancia en pesos no es ganancia en dólares.',
  },

  /* ---------- Anualidades y préstamos ---------- */
  {
    sec: 'Préstamos',
    q: '¿Cuál de estas NO es una condición de una anualidad?',
    options: [
      'Que las cuotas sean crecientes.',
      'Que todas las cuotas sean iguales.',
      'Que estén separadas por la misma distancia de tiempo.',
      'Que todas tengan el mismo signo y la misma tasa.',
    ],
    explain: 'Anualidad: cuotas iguales, equidistantes, del mismo signo y con la misma tasa. Su valor presente es C × Factor.',
  },
  {
    sec: 'Préstamos',
    q: '¿Cuánto vale hoy una perpetuidad de $100 por año con una tasa del 10%?',
    options: ['$1.000.', '$110.', '$10.000.', 'Infinito.'],
    explain: 'VP = C / i = 100 / 0,10. Aunque los pagos no terminan nunca, su valor presente es finito.',
  },
  {
    sec: 'Préstamos',
    q: 'En el sistema francés…',
    options: [
      'La cuota es constante y la amortización crece período a período.',
      'La amortización es constante y la cuota decrece.',
      'Solo se pagan intereses y el capital va al final.',
      'El interés se calcula sobre la deuda original.',
    ],
    explain: 'Francés: cuota constante. Alemán: amortización constante. Bullet: capital al final. Directo: interés sobre la deuda original.',
  },
  {
    sec: 'Préstamos',
    q: 'Préstamo de $1.000 al 10% en 4 cuotas por sistema alemán. ¿Cuánto es la primera cuota?',
    options: ['$350.', '$315,47.', '$250.', '$100.'],
    explain: 'Amortización = 1.000 / 4 = 250. Interés = 1.000 × 10% = 100. Cuota = 350. Los $315,47 son la cuota del francés.',
  },
  {
    sec: 'Préstamos',
    q: '¿Por qué el sistema directo es "engañoso"?',
    options: [
      'Porque calcula el interés sobre la deuda original y no sobre el saldo: la tasa publicada es menor que la que realmente se paga.',
      'Porque la cuota cambia todos los meses.',
      'Porque no tiene intereses.',
      'Porque el capital se paga todo al final.',
    ],
    explain: 'Aunque ya devolviste parte del capital, seguís pagando intereses como si debieras todo. Es el préstamo de "efectivo rápido".',
  },
  {
    sec: 'Préstamos',
    q: 'Dejás de pagar a mitad de un préstamo. ¿En cuál sistema debés más capital?',
    options: ['Bullet.', 'Alemán.', 'Francés.', 'Directo.'],
    explain: 'En el bullet nunca se amortiza hasta la última cuota: se debe todo. Cuanto menos capital amortizaste, más cara es la refinanciación.',
  },
  {
    sec: 'Préstamos',
    q: 'Una cuota de préstamo se compone de…',
    options: [
      'Amortización (devuelve capital) más interés (costo del dinero).',
      'Solo amortización.',
      'Capital más IVA.',
      'Interés más inflación.',
    ],
    explain: 'Cuota ≠ amortización: solo la amortización cancela el capital adeudado.',
  },

  /* ---------- Proyectos, bonos y acciones ---------- */
  {
    sec: 'Proyectos',
    q: 'Un proyecto tiene VAN positivo. ¿Qué significa?',
    options: [
      'Que agrega valor a la empresa después de considerar el costo de oportunidad (la TREMA).',
      'Que tiene ganancia contable todos los años.',
      'Que recupera la inversión en un año.',
      'Que no tiene riesgo.',
    ],
    explain: 'El VAN es una magnitud en pesos de hoy. VAN > 0 se acepta; VAN < 0 destruye valor; VAN = 0 es indiferente.',
  },
  {
    sec: 'Proyectos',
    q: '¿Qué es la TIR?',
    options: [
      'La tasa de descuento que hace que el VAN sea cero.',
      'La tasa mínima que exige la empresa.',
      'La tasa de inflación del proyecto.',
      'La tasa nominal anual del préstamo.',
    ],
    explain: 'La tasa mínima exigida es la TREMA. Si la TIR supera a la TREMA, el VAN es positivo.',
  },
  {
    sec: 'Proyectos',
    q: '¿Qué incluye el KTOP?',
    options: [
      'Activo corriente operativo menos pasivo corriente operativo, sin caja, inversiones ni deuda bancaria.',
      'Todo el activo corriente menos todo el pasivo corriente.',
      'Caja y bancos.',
      'Los bienes de uso menos las amortizaciones.',
    ],
    explain: 'El KTOP mide solo la necesidad operativa. No es el capital de trabajo total.',
  },
  {
    sec: 'Proyectos',
    q: '¿Qué condición deben cumplir los valores de un flujo de fondos de un proyecto?',
    options: [
      'Ser dinero en efectivo, estar en la fecha en que se cobra o paga, y ser marginales.',
      'Ser iguales al resultado contable de cada año.',
      'Incluir las amortizaciones como egreso.',
      'Estar siempre expresados en dólares.',
    ],
    explain: 'Marginal = existe solo si se hace el proyecto. La amortización no es salida de caja: baja el impuesto, pero no va en el flujo.',
  },
  {
    sec: 'Proyectos',
    q: 'En el ejemplo de la clase, ¿por qué el flujo del año 3 incluye $230 y no $110 por el bien de uso?',
    options: [
      'Porque al flujo entra la plata de la venta ($230); los $110 son la utilidad contable, que solo sirve para calcular el impuesto.',
      'Porque $230 es el valor contable del bien.',
      'Porque se suman las amortizaciones.',
      'Porque los $110 ya se cobraron en el año 0.',
    ],
    explain: 'Rezago técnico $230 (lo que se cobra) − rezago contable $120 = utilidad de $110, que paga 30% de ganancias.',
  },
  {
    sec: 'Proyectos',
    q: 'Un bono paga un cupón del 8% y la going rate es del 10%. ¿Cómo cotiza?',
    options: ['Bajo la par.', 'Sobre la par.', 'A la par.', 'No se puede saber sin el plazo.'],
    explain: 'Paga menos que el mercado, así que su precio es menor al valor nominal. Con VN $1.000 a 4 años vale $936,60.',
  },
  {
    sec: 'Proyectos',
    q: 'Sube la tasa de interés de mercado. ¿Qué le pasa al precio de un bono ya emitido?',
    options: ['Baja.', 'Sube.', 'No cambia: es renta fija.', 'Depende de si es convertible.'],
    explain: 'Los pagos están fijos; lo que cambia es la tasa a la que se descuentan. Y cuanto mayor la duration, más cae.',
  },
  {
    sec: 'Proyectos',
    q: 'Una acción pagará $50 de dividendo, que crece 4% anual, y el inversor exige 14%. ¿Precio por Gordon?',
    options: ['$500.', '$357.', '$1.250.', '$278.'],
    explain: 'P₀ = D₁ / (r − g) = 50 / (0,14 − 0,04) = 500.',
  },
  {
    sec: 'Proyectos',
    q: '¿Qué es el índice PER?',
    options: [
      'El precio por acción dividido por la utilidad por acción.',
      'La utilidad neta dividida por el patrimonio neto.',
      'El dividendo dividido por el precio.',
      'El valor contable de la acción.',
    ],
    explain: 'PER = PPA / UPA. Con el PER de una empresa similar se estima el precio: PPA = PER × UPA.',
  },
  {
    sec: 'Proyectos',
    q: '¿Qué diferencia a un bono de una acción?',
    options: [
      'El bono es renta fija (pagos conocidos de antemano); la acción es renta variable y da derecho a voto.',
      'El bono da derecho a voto y la acción no.',
      'Los dos prometen pagos fijos.',
      'La acción siempre vale su valor contable.',
    ],
    explain: 'Los pagos de la acción dependen de la performance de la empresa y de cómo reparte sus beneficios.',
  },
];
