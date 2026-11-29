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

  /* ---------- Derecho: Constitución, fuentes, actos jurídicos (2° parcial) ---------- */
  {
    sec: 'Derecho',
    q: 'La forma republicana de gobierno…',
    options: [
      'Establece la división de poderes horizontal: la soberanía y el ejercicio del poder residen en el pueblo.',
      'Estipula que las autoridades electas representan al pueblo, que les delega el poder.',
      'Es la división de poderes vertical, donde las provincias ceden poder al Estado nacional.',
      'Todas son correctas.',
    ],
    explain: 'Pregunta del 2° parcial 2025. La segunda opción es la forma representativa y la tercera la federal: las tres están en el art. 1, pero cada una significa otra cosa.',
  },
  {
    sec: 'Derecho',
    q: '¿Cuál NO es una fuente formal del derecho?',
    options: ['La doctrina.', 'La ley.', 'Los usos y costumbres.', 'Los fallos plenarios.'],
    explain: 'La doctrina (lo que escriben los juristas) es una fuente material, como los principios generales, el derecho comparado y la jurisprudencia.',
  },
  {
    sec: 'Derecho',
    q: '¿Cuál es la jerarquía de normas en Argentina?',
    options: [
      'Constitución y tratados con rango constitucional > leyes nacionales > leyes provinciales > otras normas.',
      'Constitución > tratados internacionales > leyes nacionales > leyes provinciales.',
      'Tratados internacionales > Constitución > leyes nacionales > leyes provinciales.',
      'Leyes nacionales > Constitución > leyes provinciales > decretos.',
    ],
    explain: 'Los tratados del art. 75 inc. 22 tienen la misma jerarquía que la Constitución, "en las condiciones de su vigencia".',
  },
  {
    sec: 'Derecho',
    q: '¿Cuál de estas afirmaciones es correcta?',
    options: [
      'Todo acto jurídico es lícito y voluntario.',
      'Para que exista un hecho jurídico es necesario que exista un acto jurídico.',
      'Los actos jurídicos pueden ser ilícitos.',
      'Un hecho humano involuntario es un hecho de la naturaleza.',
    ],
    explain: 'Art. 259: el acto jurídico es el acto voluntario lícito con fin jurídico inmediato. Es una especie de hecho jurídico, no al revés.',
  },
  {
    sec: 'Derecho',
    q: 'Salís de viaje en auto hacia Bahía Blanca. ¿Qué es, jurídicamente?',
    options: [
      'No es un hecho jurídico: no crea, modifica ni extingue ninguna relación jurídica.',
      'Un acto jurídico.',
      'Un hecho de la naturaleza.',
      'Un acto lícito simple.',
    ],
    explain: 'Caso del recuperatorio 2024. En cambio, el incendio de un galpón asegurado o una pandemia sí son hechos jurídicos (de la naturaleza), y una donación aceptada es un acto jurídico.',
  },
  {
    sec: 'Derecho',
    q: '¿Qué tres condiciones internas hacen voluntario a un acto?',
    options: ['Discernimiento, intención y libertad.', 'Capacidad, forma y causa.', 'Sujeto, objeto y causa.', 'Consentimiento, causa y objeto.'],
    explain: 'Y además una condición externa: que se manifieste por un hecho exterior. Sujeto, objeto, forma y causa son los elementos del acto jurídico.',
  },
  {
    sec: 'Derecho',
    q: '¿Cuándo el silencio vale como manifestación de voluntad?',
    options: [
      'Solo cuando hay un deber de expedirse (por ley, por acuerdo, por los usos o por declaraciones anteriores).',
      'Siempre: quien calla otorga.',
      'Nunca, en ningún caso.',
      'Cuando el oferente lo pone como condición en su carta oferta.',
    ],
    explain: 'Art. 263. Por eso una carta oferta con "aceptación tácita si no contestás en 10 días" no obliga al cliente: él no tiene deber de expedirse.',
  },
  {
    sec: 'Derecho',
    q: 'Si hablamos de la causa del acto jurídico, nos referimos a…',
    options: [
      'La finalidad perseguida por las partes al llevar a cabo el acto.',
      'El medio por el cual la persona manifiesta exteriormente su voluntad.',
      'La cosa sobre la cual recae el acto jurídico.',
      'Ninguna es correcta.',
    ],
    explain: 'Pregunta del 2° parcial 2026. El medio de manifestación es la forma; la cosa sobre la que recae es el objeto.',
  },
  {
    sec: 'Derecho',
    q: 'Contratás a un desarrollador para que te entregue un MVP funcionando. ¿Qué tipo de obligación es?',
    options: ['De resultado.', 'De medios.', 'De no hacer.', 'De dar cosa cierta.'],
    explain: 'Si lo contratás por horas de trabajo es de medios (diligencia); si te tiene que entregar el MVP, es de resultado: hay incumplimiento si no lo logra.',
  },
  {
    sec: 'Derecho',
    q: '¿Qué vicio hay cuando una parte aprovecha la necesidad o inexperiencia de la otra para obtener una ventaja desproporcionada?',
    options: ['Lesión.', 'Simulación.', 'Fraude.', 'Nulidad.'],
    explain: 'Art. 332. La simulación es un acuerdo para engañar a terceros, y el fraude es el deudor que se desprende de bienes para perjudicar a sus acreedores.',
  },

  /* ---------- Contratos ---------- */
  {
    sec: 'Contratos',
    q: '¿Cómo se llama el acto jurídico por el que dos o más partes consienten crear, regular, modificar, transferir o extinguir relaciones jurídicas patrimoniales?',
    options: ['Contrato.', 'Sociedad.', 'Obligación.', 'Ninguna.'],
    explain: 'Es la definición del art. 957 del CCyCN.',
  },
  {
    sec: 'Contratos',
    q: 'Consentimiento, causa y objeto son…',
    options: ['Elementos de un contrato.', 'Partes de un contrato.', 'Sinónimos de partes y elementos.', 'Ninguna es correcta.'],
    explain: 'Las partes son las personas que lo otorgan (art. 1023). Los elementos son consentimiento, causa, objeto, forma y capacidad.',
  },
  {
    sec: 'Contratos',
    q: '¿Qué representa mejor el principio de autonomía de la voluntad?',
    options: [
      'Las partes pueden crear sus propias reglas contractuales, siempre que no violen normas imperativas.',
      'Las partes pueden celebrar cualquier contrato, aunque contradiga normas de orden público.',
      'Los jueces deben intervenir en todo contrato para garantizar su justicia.',
      'La moral y las buenas costumbres siempre prevalecen sobre la voluntad de las partes.',
    ],
    explain: 'El límite es el orden público (art. 958). Los jueces solo pueden modificar un contrato en los casos del art. 960.',
  },
  {
    sec: 'Contratos',
    q: '¿Qué significa que un contrato es ley entre las partes?',
    options: [
      'Que las partes se obligan a su cumplimiento.',
      'Que tiene jerarquía superior a las leyes, pero no a la Constitución.',
      'Que por la autonomía de la voluntad los jueces no pueden modificarlo en ningún caso.',
      'Que también obliga a los terceros que lo conocen.',
    ],
    explain: 'Pacta sunt servanda. El contrato no está por encima de la ley, y por el efecto relativo solo obliga a las partes.',
  },
  {
    sec: 'Contratos',
    q: '¿Qué relación hay entre el efecto relativo de los contratos y los terceros?',
    options: [
      'Los contratos solo obligan a las partes, salvo excepciones legales.',
      'Los contratos afectan a todas las personas que conozcan su existencia.',
      'Solo los terceros pueden exigir judicialmente su cumplimiento.',
      'Los terceros siempre son beneficiarios automáticos.',
    ],
    explain: 'Art. 1021: el contrato solo tiene efecto entre las partes contratantes.',
  },
  {
    sec: 'Contratos',
    q: 'En un contrato paritario…',
    options: [
      'Las partes se ponen de acuerdo de igual a igual.',
      'Existen cláusulas predispuestas por una de las partes.',
      'Las partes tienen obligaciones recíprocas.',
      'Hay compensación en dinero.',
    ],
    explain: 'Las cláusulas predispuestas son del contrato de adhesión. Obligaciones recíprocas es bilateral; compensación en dinero es oneroso.',
  },
  {
    sec: 'Contratos',
    q: 'Un contrato es de consumo cuando…',
    options: [
      'Una de las partes usa el bien o servicio para consumo suyo, de su familia o grupo social.',
      'Se rige solamente por el Código Civil y Comercial.',
      'Se rige por la Ley de Contrato de Trabajo.',
      'Las dos partes son empresas.',
    ],
    explain: 'Se aplica la Ley de Defensa del Consumidor, además del régimen general.',
  },
  {
    sec: 'Contratos',
    q: '¿Cuál es un límite a la autonomía de la voluntad?',
    options: ['El orden público.', 'La conveniencia de una de las partes.', 'La rentabilidad del negocio.', 'La opinión de un tercero.'],
    explain: 'Pregunta del 2° parcial 2026. Art. 958: las partes son libres dentro de los límites de la ley y el orden público.',
  },

  /* ---------- Sociedades ---------- */
  {
    sec: 'Sociedades',
    q: '¿Qué tienen en común las SRL, las SA y las SAS?',
    options: [
      'La limitación de la responsabilidad de los socios.',
      'La obligación de cotizar en bolsa.',
      'La posibilidad de emitir deuda pública.',
      'Que se constituyen con un mínimo de dos socios.',
    ],
    explain: 'En los tres tipos los socios responden solo hasta su aporte. Ojo: la SA y la SAS pueden ser unipersonales.',
  },
  {
    sec: 'Sociedades',
    q: 'A diferencia de las personas humanas, la sociedad tiene derechos…',
    options: [
      'Porque la ley le confiere personalidad.',
      'Por su sola razón de existir.',
      'Solo si cotiza en bolsa.',
      'Solo si tiene más de 50 socios.',
    ],
    explain: 'La sociedad es una ficción legal: tiene personalidad jurídica porque la ley se la da. Las personas humanas tienen derechos por existir.',
  },
  {
    sec: 'Sociedades',
    q: 'La existencia de la persona jurídica privada comienza, como regla, desde…',
    options: ['Su constitución.', 'Su primera asamblea.', 'La designación del síndico.', 'Su cotización en bolsa.'],
    explain: 'Art. 142. No necesita autorización para funcionar, salvo que una ley la exija.',
  },
  {
    sec: 'Sociedades',
    q: 'En una Sociedad Anónima, ¿quién representa legalmente a la sociedad?',
    options: ['El presidente del directorio.', 'El síndico.', 'El contador público.', 'Cualquier accionista mayoritario.'],
    explain: 'El presidente tiene la firma y rinde cuentas al directorio y a los accionistas.',
  },
  {
    sec: 'Sociedades',
    q: '¿Qué función cumple la Asamblea en una Sociedad Anónima?',
    options: [
      'Es el órgano de gobierno que toma decisiones estratégicas de manera no continua.',
      'Ejecuta las operaciones comerciales del día a día.',
      'Administra el patrimonio social en forma permanente.',
      'Representa a la sociedad frente a terceros.',
    ],
    explain: 'La asamblea se reúne por convocatoria. El directorio es el órgano permanente que administra, y el presidente representa.',
  },
  {
    sec: 'Sociedades',
    q: 'En una SA, una misma persona…',
    options: [
      'Puede ser director, socio y empleado.',
      'Puede ser director y socio, pero no empleado.',
      'Puede ser socio y empleado, pero no director.',
      'Solo puede tener uno de los tres roles.',
    ],
    explain: 'Son los tres sombreros del founder: como socio cobra dividendos, como director honorarios y como empleado sueldo.',
  },
  {
    sec: 'Sociedades',
    q: 'El honorario es la remuneración de…',
    options: ['Los directores.', 'Los socios.', 'Los empleados de buen desempeño.', 'Los síndicos únicamente.'],
    explain: 'Los socios cobran dividendos y los empleados sueldos. Los honorarios del directorio los fija el estatuto o la asamblea.',
  },
  {
    sec: 'Sociedades',
    q: '¿Qué relación hay entre el capital social y los derechos de los socios?',
    options: [
      'Los derechos, como el voto y los dividendos, están vinculados a su participación en el capital.',
      'El capital social solo cumple una función simbólica.',
      'Todos los socios tienen los mismos derechos, sin importar su aporte.',
      'El capital social no afecta la distribución de utilidades.',
    ],
    explain: 'Pregunta del 2° parcial 2025. A más participación, más votos y más dividendos.',
  },
  {
    sec: 'Sociedades',
    q: 'Tres socios quieren constituir su EBT online y tener el CUIT en 24 horas. ¿Qué tipo societario?',
    options: ['SAS.', 'SRL.', 'SA.', 'Sociedad de hecho.'],
    explain: 'La SAS de la Ley 27.349 se constituye por medios digitales con firma digital. No puede ser entidad financiera ni explotar concesiones.',
  },
  {
    sec: 'Sociedades',
    q: '¿Cuál es el máximo de socios de una SRL?',
    options: ['50.', '20.', '100.', 'No tiene máximo.'],
    explain: 'El capital de la SRL se divide en cuotas y cada cuota da un voto.',
  },

  /* ---------- Trabajo ---------- */
  {
    sec: 'Trabajo',
    q: '¿Cuál es la función principal del principio protectorio en el Derecho Laboral?',
    options: [
      'Compensar la desigualdad estructural entre empleador y trabajador.',
      'Favorecer al empleador en situaciones de conflicto.',
      'Mantener la neutralidad entre las partes del contrato.',
      'Promover el trabajo informal como mecanismo de inclusión.',
    ],
    explain: 'De él derivan la norma más favorable al trabajador y la irrenunciabilidad.',
  },
  {
    sec: 'Trabajo',
    q: '¿Qué entiende el Derecho cuando se dan las tres dependencias (económica, técnica y jurídica)?',
    options: [
      'Que hay un vínculo de subordinación y se aplica la normativa laboral.',
      'Que el trabajador puede ser considerado autónomo.',
      'Que el trabajador debe registrarse como monotributista.',
      'Que es una relación de colaboración entre iguales.',
    ],
    explain: 'Aunque el trabajador facture como monotributista, si hay dependencia es una relación laboral.',
  },
  {
    sec: 'Trabajo',
    q: 'Si hay dos normas laborales que podrían aplicarse, ¿cuál se aplica?',
    options: ['La más favorable al trabajador.', 'La más favorable al empleador.', 'La más antigua.', 'La que se pactó por escrito.'],
    explain: 'Es una de las reglas que derivan del principio protectorio.',
  },
  {
    sec: 'Trabajo',
    q: '¿Qué prohíbe la irrenunciabilidad?',
    options: [
      'Los acuerdos que supriman o reduzcan los derechos del trabajador previstos en la ley, los convenios o el contrato.',
      'Los acuerdos que supriman, reduzcan o mejoren los derechos del trabajador.',
      'Que el trabajador renuncie a su empleo, por el deber de lealtad.',
      'Que el empleador despida sin causa.',
    ],
    explain: 'Trampa de parcial: mejorar los derechos sí se puede. Tampoco se admiten presunciones en contra del trabajador que lleven a sostener que renunció a un derecho.',
  },
  {
    sec: 'Trabajo',
    q: 'El art. 14 bis protege contra el despido arbitrario. Eso significa que…',
    options: [
      'Si se despide sin causa, hay que indemnizar al trabajador.',
      'Los trabajadores no pueden ser despedidos sin justa causa.',
      'Nada: la Ley Bases dejó sin efecto esa protección.',
      'El trabajador puede elegir no ser despedido.',
    ],
    explain: 'No prohíbe el despido sin causa: lo encarece con una indemnización.',
  },
  {
    sec: 'Trabajo',
    q: '¿En qué se basa el derecho del empleador sobre los inventos de un trabajador?',
    options: [
      'En el tipo de invención (de servicio, ocasional o personal) y su relación con el objeto del contrato.',
      'En que todo invento hecho durante la relación laboral es de la empresa.',
      'En la presunción de que el empleador financió toda invención.',
      'En que el trabajador lo haya hecho en su tiempo libre.',
    ],
    explain: 'Lo que el trabajador inventa haciendo aquello para lo que lo contrataron es del empleador; lo personal es del trabajador.',
  },
  {
    sec: 'Trabajo',
    q: '¿Cuál es el fundamento del sistema UOCRA, que reemplaza la indemnización por un fondo de cese laboral?',
    options: [
      'La naturaleza temporal y discontinua de las obras no genera expectativa de estabilidad.',
      'Los trabajadores de la construcción están registrados como autónomos.',
      'En la construcción no existen relaciones laborales formales.',
      'Los trabajadores tienen estabilidad absoluta en sus puestos.',
    ],
    explain: 'Como cada obra termina, el sistema acumula un fondo que el trabajador cobra al irse.',
  },

  /* ---------- Regímenes de promoción y Economía del Conocimiento ---------- */
  {
    sec: 'Promoción',
    q: '¿Cómo se crea un régimen de promoción de un sector productivo?',
    options: ['Mediante una ley.', 'Mediante un decreto.', 'Mediante una resolución.', 'Mediante un fallo plenario.'],
    explain: 'Los incentivos fiscales y tributarios son materia de ley: los tiene que aprobar el Congreso.',
  },
  {
    sec: 'Promoción',
    q: 'Para que exista y esté vigente un régimen de promoción con incentivos fiscales hace falta que…',
    options: [
      'El Congreso apruebe una ley, el Ejecutivo la reglamente por decreto y la autoridad de aplicación fije las condiciones por resolución.',
      'El Ejecutivo apruebe un decreto de necesidad y urgencia.',
      'AFIP (ARCA) apruebe una resolución general que lo cree.',
      'Ninguna de las anteriores.',
    ],
    explain: 'Es la cadena de la Ley 27.506: ley (2019), Decreto reglamentario 1034/2020 y resoluciones de la autoridad de aplicación.',
  },
  {
    sec: 'Promoción',
    q: '¿Puede un monotributista inscribirse en el régimen de Economía del Conocimiento?',
    options: ['No: el régimen es para personas jurídicas.', 'Sí, si exporta.', 'Sí, si factura software.', 'Sí, si tiene empleados.'],
    explain: 'Art. 4: personas jurídicas constituidas en el país o habilitadas para actuar en él. Aparece en los tres parciales de Derecho.',
  },
  {
    sec: 'Promoción',
    q: '¿Qué porcentaje de la facturación tiene que venir de actividades promovidas para entrar a la Ley 27.506?',
    options: ['70%.', '50%.', '30%.', '100%.'],
    explain: 'Y si todavía no factura, puede entrar acreditando que desarrolla las actividades. Además tiene que cumplir 2 de 3 requisitos adicionales.',
  },
  {
    sec: 'Promoción',
    q: 'Además del 70% de facturación, ¿cuántos de los requisitos adicionales (calidad, capacitación o I+D, exportaciones) hay que cumplir?',
    options: ['Al menos 2 de los 3.', 'Los 3.', 'Al menos 1.', 'Ninguno: alcanza con el 70%.'],
    explain: 'Por eso exportar no es obligatorio: alcanza con tener calidad e invertir en capacitación o I+D.',
  },
  {
    sec: 'Promoción',
    q: '¿Cuánto tiene que exportar una PyME para cumplir el requisito de exportaciones?',
    options: ['Al menos el 10% de su facturación.', 'Al menos el 4%.', 'Al menos el 13%.', 'Al menos el 70%.'],
    explain: 'Micro 4%, PyME 10%, grande 13%. Las de servicios profesionales usan siempre el porcentaje de gran empresa.',
  },
  {
    sec: 'Promoción',
    q: 'En la revalidación bianual del Registro de Economía del Conocimiento hay que acreditar que…',
    options: [
      'Todas las anteriores: está al día, mantuvo o aumentó la nómina, sigue en las actividades promovidas e incrementó los requisitos adicionales.',
      'Solo que está al día con sus obligaciones fiscales.',
      'Solo que mantuvo su nómina de personal.',
      'Que empezó a exportar.',
    ],
    explain: 'Art. 4, punto III. Es pregunta fija de los parciales de 2024, 2025 y 2026.',
  },
  {
    sec: 'Promoción',
    q: 'Más allá de la revalidación bianual, ¿qué le exige el régimen a las empresas?',
    options: [
      'Controles anuales de cumplimiento de obligaciones y auditorías anuales de nómina y facturación.',
      'Que a partir de los dos años empiecen a exportar.',
      'Todas las anteriores.',
      'Ninguna es correcta.',
    ],
    explain: 'En el parcial es la opción "B y C son correctas". La ley no obliga a empezar a exportar.',
  },
  {
    sec: 'Promoción',
    q: 'Una EBT desarrolla software para otra empresa de su mismo grupo y se lo factura. ¿Cuenta para el régimen?',
    options: [
      'No: es autodesarrollo y queda excluido (art. 5).',
      'Sí, porque lo factura.',
      'Sí, si el grupo es extranjero.',
      'Sí, si supera el 70% de la facturación.',
    ],
    explain: 'El autodesarrollo es lo hecho para uso propio o para empresas vinculadas, como usuario final.',
  },
  {
    sec: 'Promoción',
    q: '¿Cuánto se reduce el impuesto a las ganancias para una PyME inscripta en el régimen?',
    options: ['40%.', '60%.', '20%.', '70%.'],
    explain: 'Micro 60%, PyME 40%, grande 20%. El 70% es el tope del bono de crédito fiscal sobre las contribuciones patronales.',
  },
  {
    sec: 'Promoción',
    q: 'El derecho de exportación del 0% para la Economía del Conocimiento…',
    options: [
      'Lo fijó el Ejecutivo por decreto, así que lo puede modificar.',
      'Está garantizado por la ley y no se puede cambiar.',
      'Lo fija cada provincia.',
      'Solo rige para las grandes empresas.',
    ],
    explain: 'Está en el Decreto 1034/2020, no en la Ley 27.506.',
  },
  {
    sec: 'Promoción',
    q: '¿Por qué un régimen de promoción debería tener un plazo máximo?',
    options: [
      'Porque si no, el sector se vuelve rent-seeker y vive del beneficio.',
      'Porque lo exige la Constitución.',
      'Porque los bonos de crédito fiscal vencen.',
      'Porque así lo pide la OMC.',
    ],
    explain: 'Es el argumento de Ha-Joon Chang (Retirar la escalera) que cita la cátedra.',
  },

  /* ---------- EBT: incubación y aceleración (clase 8) ---------- */
  {
    sec: 'EBT',
    q: '¿Qué distingue a una aceleradora de una incubadora?',
    options: [
      'La aceleradora trabaja con startups en crecimiento, en programas intensivos de 3 a 6 meses, e invierte a cambio de acciones.',
      'La aceleradora da oficinas y acompaña durante años la validación de la idea.',
      'La incubadora siempre invierte capital a cambio de acciones.',
      'No hay diferencia: son sinónimos.',
    ],
    explain: 'La incubadora acompaña la etapa temprana (validar la idea, armar el MVP), puede durar años, da espacio físico y generalmente no financia.',
  },
  {
    sec: 'EBT',
    q: '¿Qué mide la escala TRL?',
    options: [
      'La madurez de una tecnología, del 1 (idea) al 9 (producto desplegado en el mercado).',
      'La rentabilidad de una EBT.',
      'El riesgo crediticio de una startup.',
      'La cantidad de patentes de una empresa.',
    ],
    explain: 'Technology Readiness Level: la creó la NASA en los 70 y hoy la usan agencias, aceleradoras e inversores.',
  },

  /* ---------- Preguntas de parciales 2023 a 2025 (1° parcial) ---------- */
  {
    sec: 'EBT',
    q: '¿Cuál de estas características NO corresponde a una Empresa de Base Tecnológica?',
    options: ['Optimización de costos.', 'Alto valor agregado.', 'Desarrollo tecnológico.', 'Vinculación entre ciencia y mercado.'],
    explain: 'Recuperatorio de 2023. Una EBT se define por el valor agregado y el desarrollo tecnológico, no por ser la más barata.',
  },
  {
    sec: 'EBT',
    q: '¿Qué significa que una EBT tenga un TRL elevado?',
    options: ['Que su tecnología está suficientemente madura.', 'Que tiene más acceso a recursos financieros.', 'Que está en instancia de aceleración.', 'Ninguna de las anteriores.'],
    explain: 'El TRL mide la madurez de la tecnología, de 1 a 9. Recuperatorio de 2023.',
  },
  {
    sec: 'EBT',
    q: 'En el contexto de las EBT, el valor agregado representa mejor…',
    options: [
      'La habilidad de la empresa para innovar y ofrecer soluciones únicas en el mercado.',
      'La cantidad total invertida en tecnología.',
      'Todas las anteriores.',
      'La diferencia entre la inversión inicial y el capital social.',
    ],
    explain: 'Respuesta corregida en el 1° parcial de 2023: "todas" fue marcada como incorrecta.',
  },
  {
    sec: 'Economía',
    q: 'La diferencia entre lo Económico y lo Financiero es que…',
    options: [
      'Lo económico tiene que ver con lo patrimonial y lo financiero con la liquidez.',
      'Lo económico se refleja en el Balance y lo financiero en el Cuadro de Resultados.',
      'Lo económico no se refleja en ningún documento contable.',
      'Todas las anteriores.',
    ],
    explain: 'Aparece en los parciales de 2023 y 2024. La opción del Balance y el Cuadro de Resultados fue corregida como incorrecta: los dos muestran lo económico.',
  },
  {
    sec: 'Economía',
    q: '¿Cuáles son los factores de la producción?',
    options: ['Tierra, trabajo, capital y empresario/Estado.', 'Renta, salario, interés y beneficio.', 'Tierra, trabajo, capital e interés.', 'Oferta, demanda, precio y cantidad.'],
    explain: 'Renta, salario, interés y beneficio son sus remuneraciones, no los factores.',
  },
  {
    sec: 'Dinero',
    q: '¿Cuál de estas NO es una función del dinero?',
    options: ['Rendimiento.', 'Medio de pago.', 'Unidad de cuenta.', 'Depósito de valor.'],
    explain: 'Recuperatorio de 2024. El dinero sirve para pagar, medir y guardar valor; el rendimiento es de las inversiones.',
  },
  {
    sec: 'Dinero',
    q: '¿Qué origina la inflación de demanda?',
    options: [
      'Un aumento de la demanda agregada por encima de la oferta agregada.',
      'Un aumento de los precios de los bienes y servicios para producir.',
      'Las expectativas de que se repita la inflación anterior.',
      'Que la oferta de dinero crezca más que la demanda de dinero.',
    ],
    explain: 'Las otras son la inflación de costos, la inercial y la monetaria.',
  },
  {
    sec: 'Mercado',
    q: 'En competencia perfecta, ¿qué influencia tiene cada empresa sobre el precio?',
    options: ['Ninguna: es tomadora de precio.', 'Alta, porque hay pocas empresas.', 'Total: fija el precio.', 'Depende de la publicidad.'],
    explain: 'Parcial de 2024: muchas empresas, información perfecta, ninguna influencia en el precio. En el oligopolio son pocas, con información imperfecta y mucha influencia.',
  },
  {
    sec: 'Contabilidad',
    q: 'El patrimonio neto, según la corrección de la cátedra, son…',
    options: ['Las deudas con los socios.', 'Las deudas con terceros.', 'El resultado de restar el activo al pasivo.', 'Todas son correctas.'],
    explain: 'Recuperatorio de 2023. Ojo: "activo menos pasivo" estaría bien, pero la opción dice "restar el activo al pasivo", que es pasivo menos activo.',
  },
  {
    sec: 'Contabilidad',
    q: 'La contabilidad refleja…',
    options: [
      'Hechos económicos pasados, presentes y proyectados a futuro por el ente.',
      'Solo hechos económicos del ente que ya sucedieron.',
      'Hechos financieros del ejercicio en curso y proyectados.',
      'Ninguna de las anteriores.',
    ],
    explain: 'Respuesta corregida por la cátedra en el recuperatorio de 2023, y repetida en 2024.',
  },
  {
    sec: 'Contabilidad',
    q: '¿Cómo se ordena el estado de resultados?',
    options: [
      'Se muestran los ingresos y luego los egresos.',
      'El activo por liquidez decreciente.',
      'El pasivo por exigibilidad creciente.',
      'Activo y pasivo por liquidez.',
    ],
    explain: 'Ordenar por liquidez y exigibilidad es del balance, no del estado de resultados.',
  },
  {
    sec: 'Contabilidad',
    q: 'Los estados contables contienen…',
    options: [
      'El cuadro de resultados y el balance de un ejercicio.',
      'Los asientos por partida doble en orden cronológico.',
      'Los asientos ordenados según el tipo de cuenta.',
      'El plan de cuentas.',
    ],
    explain: 'Los asientos en orden cronológico son el libro diario, y por tipo de cuenta, el libro mayor.',
  },
  {
    sec: 'Partida doble',
    q: 'Un hecho económico es…',
    options: ['Un hecho que modifica el patrimonio del ente.', 'Un hecho que genera una variación del efectivo.', 'Un devengamiento de obligaciones.', 'Un hecho que modifica el patrimonio neto.'],
    explain: 'Recuperatorio de 2023. Un hecho económico puede no mover el efectivo (una venta a crédito) ni el patrimonio neto (una compra al contado).',
  },
  {
    sec: 'Partida doble',
    q: 'En el libro mayor se expresan…',
    options: ['Los asientos contables según el tipo de cuenta.', 'Los asientos por partida doble en orden cronológico.', 'El cuadro de resultados.', 'El balance de cierre.'],
    explain: 'El diario es cronológico y obligatorio; el mayor agrupa los movimientos por cuenta para ver su saldo.',
  },
  {
    sec: 'Tasas',
    q: 'En interés simple, los intereses al cabo de n períodos se calculan como…',
    options: ['La sumatoria de los intereses de cada período.', 'El valor presente menos el valor futuro.', 'La productoria de los intereses de cada período.', 'Ninguna de las anteriores.'],
    explain: 'En interés simple cada período paga lo mismo sobre el capital inicial, así que se suman. En compuesto se calculan como VF − VP.',
  },
  {
    sec: 'Tasas',
    q: 'La tasa de interés efectiva…',
    options: [
      'Incluye la cantidad de veces que se capitalizan los intereses en un período.',
      'Nos brinda toda la información que necesitamos.',
      'Nos informa el efecto de la inflación.',
      'Es siempre igual a la nominal.',
    ],
    explain: 'Respuesta corregida en el recuperatorio de 2023. Por eso para comparar se pasa todo a tasa efectiva.',
  },
  {
    sec: 'Préstamos',
    q: 'Sobre el sistema Alemán y el sistema Directo, es correcto que…',
    options: [
      'Todas: los dos amortizan constante, el directo cobra interés sobre el capital inicial y el alemán sobre saldos, y por eso el alemán tiene cuota decreciente y el directo constante.',
      'Solo que los dos son de cuota constante.',
      'Solo que el directo calcula intereses sobre saldos.',
      'Ninguna de las anteriores.',
    ],
    explain: '1° parcial de 2023: la respuesta es "todas las definiciones son correctas".',
  },

  /* ---------- Costos (master class de Fernando Dos Santos) ---------- */
  {
    sec: 'Costos',
    q: '¿Cuál es la principal diferencia entre costo y gasto?',
    options: [
      'Los costos se capitalizan en el balance; los gastos se reflejan en el estado de resultados.',
      'Los costos afectan al producto y los gastos a la contabilidad.',
      'Los gastos son inversiones de corto plazo y los costos de largo plazo.',
      'Todas las anteriores.',
    ],
    explain: 'Aparece en los parciales de 2023 y 2024. "Todas" fue corregida como incorrecta.',
  },
  {
    sec: 'Costos',
    q: '¿Qué diferencia a un costo de una inversión?',
    options: [
      'El tiempo: el costo es una inversión de corto plazo y la inversión, un costo de largo plazo.',
      'Que la inversión no se puede expresar en dinero.',
      'Que el costo siempre es fijo.',
      'Ninguna: son sinónimos.',
    ],
    explain: 'Pregunta de desarrollo del 1° parcial de 2025. La inversión se consume a lo largo de varios ejercicios.',
  },
  {
    sec: 'Costos',
    q: '¿Qué ejemplo muestra un costo directo y uno indirecto?',
    options: [
      'Directo: salarios de los trabajadores. Indirecto: suministros de oficina.',
      'Directo: seguro de la empresa. Indirecto: materiales del proyecto.',
      'Directo: compra de equipos. Indirecto: alquiler de vehículos.',
      'Directo: servicios públicos. Indirecto: salarios de los profesionales.',
    ],
    explain: 'Directo es lo que se puede rastrear al producto. Es la respuesta corregida del 1° parcial de 2023.',
  },
  {
    sec: 'Costos',
    q: 'Los costos de operación son aquellos que…',
    options: ['Incluyen gastos administrativos y de ventas.', 'Se pueden rastrear directamente a un producto.', 'Se relacionan con la producción.', 'Ninguna de las anteriores.'],
    explain: 'Por función, los costos son de producción (se consideran costo) o de operación (administración y ventas: se consideran gasto).',
  },
  {
    sec: 'Costos',
    q: '¿Cuál es un costo fijo para una EBT de software?',
    options: ['La licencia del software de gestión.', 'La publicidad en línea por campaña.', 'Los servidores que escalan con el tráfico.', 'La comisión por cada venta.'],
    explain: 'Recuperatorio de 2023: el software de gestión se paga igual, se venda lo que se venda.',
  },
  {
    sec: 'Costos',
    q: '¿Qué vértices forman el triángulo de hierro?',
    options: ['Costos, alcance y tiempo.', 'Tiempo, precio y alcance.', 'Alcance, ventas y costos.', 'Estado, empresas y universidad.'],
    explain: 'Con la calidad en el medio. El de Estado, empresas y universidad es el Triángulo de Sábato.',
  },
  {
    sec: 'Costos',
    q: 'Los costos acumulados por órdenes de trabajo corresponden a…',
    options: [
      'Productos hechos a pedido: la demanda antecede a la oferta.',
      'Producción en serie que se acumula en inventario.',
      'Producción continua, como la electricidad.',
      'Costos del período anterior.',
    ],
    explain: 'Por proceso es al revés: la oferta antecede a la demanda (fábrica de autos, de quesos, o una empresa de gas).',
  },

  /* ---------- Master class de Carlos Maslatón ---------- */
  {
    sec: 'Maslatón',
    q: '¿Cuáles son los 4 activos financieros que destacó Maslatón?',
    options: ['Acciones, mercaderías (commodities), bonos y monedas.', 'Acciones, bonos, inmuebles y oro.', 'Bonos, plazos fijos, dólares y cripto.', 'Acciones, opciones, futuros y bonos.'],
    explain: 'Pregunta del 1° parcial de 2025 y de 2026.',
  },
  {
    sec: 'Maslatón',
    q: '¿Cuáles son las 3 características para detectar un esquema Ponzi?',
    options: [
      'Captación de fondos, promesa de resultados y falsificación de documentos.',
      'Apalancamiento, short selling y riesgo.',
      'Alta rentabilidad, liquidez y transparencia.',
      'Emisión de acciones, dividendos y cotización.',
    ],
    explain: 'Pregunta del 1° parcial de 2024. El Ponzi es un fraude: engaño y desplazamiento de fondos.',
  },
  {
    sec: 'Maslatón',
    q: '¿Qué diferencia al apalancamiento de un esquema Ponzi?',
    options: [
      'En el apalancamiento se toma un riesgo con información verídica y por decisión propia; el Ponzi es una estafa.',
      'Ninguna: los dos son ilegales.',
      'El apalancamiento siempre gana y el Ponzi siempre pierde.',
      'El Ponzi requiere endeudarse con un banco.',
    ],
    explain: 'Según Maslatón, es raro hasta compararlos: uno es una decisión financiera riesgosa y legal; el otro, un engaño sin consentimiento.',
  },
  {
    sec: 'Maslatón',
    q: '¿Qué es el short selling?',
    options: [
      'Vender un activo que no se tiene, tomado prestado, apostando a que baje.',
      'Vender acciones a corto plazo con ganancia segura.',
      'Comprar acciones con deuda.',
      'Vender bonos antes del vencimiento.',
    ],
    explain: 'Si baja se recompra más barato y se devuelve; si sube se pierde. Comprar con deuda es apalancamiento.',
  },
  {
    sec: 'Maslatón',
    q: '¿Qué relación hay entre el mercado primario y el secundario?',
    options: [
      'En el primario se emiten los activos y en el secundario se negocian: el secundario valida al primario.',
      'Son mercados independientes.',
      'En el secundario se emiten los activos nuevos.',
      'El primario es para acciones y el secundario para bonos.',
    ],
    explain: 'Nadie compraría en la emisión algo que después no pudiera vender.',
  },
];
