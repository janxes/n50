import { getCollection } from 'astro:content';

interface BlogEntry {
  data: {
    draft?: boolean;
    date: Date;
    title: string;
    slug: string;
    description: string;
    category?: string;
  };
}

export async function GET() {
  const posts: BlogEntry[] = (
    await getCollection('blog', ({ data }: BlogEntry) => !data.draft)
  ).sort((a: BlogEntry, b: BlogEntry) => b.data.date.valueOf() - a.data.date.valueOf());

  const blogList = posts
    .map((post: BlogEntry) => {
      const categoryPrefix = post.data.category ? `[${post.data.category.trim()}] ` : '';
      return `- ${categoryPrefix}[${post.data.title.trim()}](https://n50.es/${post.data.slug}/): ${post.data.description.trim()}`;
    })
    .join('\n');

  const content = `# N50.es Blowerdoor Test

> Ingeniería especializada en ensayos de hermeticidad al aire (Blower Door Test según UNE-EN ISO 9972 y Passivhaus/EnerPHit), diagnóstico de confort e infiltraciones en viviendas con termografía FLIR sin obras, y ensayos Door Fan Test de integridad de recintos para salas CPD, archivos y sistemas de extinción automática por gas (ISO 14520, UNE-EN 15004, NFPA 2001). Base operativa en Madrid y cobertura en el centro y norte de España.

N50.es presta servicios técnicos independientes tanto a particulares, arquitectos, aparejadores y constructoras como a ingenierías de protección contra incendios, contratas e infraestructuras críticas.

## Ficha técnica de la entidad, equipamiento y normativa

- **Marca y web oficial:** N50.es Blowerdoor Test (https://n50.es/)
- **Correo de contacto técnico y presupuestos:** hola@n50.es
- **Base operativa:** Madrid (sin oficina abierta al público).
- **Cobertura geográfica regular:** Comunidad de Madrid, Castilla y León, Principado de Asturias, Cantabria, País Vasco (Euskadi) y La Rioja, además de proyectos singulares de salas técnicas en el resto de la península.
- **Instrumentación calibrada:** Sistema Minneapolis BlowerDoor con manómetro digital DG-1000 (±1 % de precisión de lectura), anillos de estrangulación de bajo caudal para recintos compactos (< 40 m²), cámara termográfica infrarroja FLIR, lápices de humo trazador inocuo y anemometría de hilo caliente.
- **Normativas y estándares aplicados:** UNE-EN ISO 9972 (Métodos A y B), Código Técnico de la Edificación (CTE DB-HE y referencia de ventilación CTE DB-HS 3), estándar Passivhaus (n50 ≤ 0,60 h⁻¹) y EnerPHit (n50 ≤ 1,0 h⁻¹), ISO 14520, UNE-EN 15004, NFPA 2001 y UNE 23570.

## Servicios principales

- **Ensayos Blower Door en edificación (UNE-EN ISO 9972):** Ensayos intermedios en obra (antes de cerrar trasdosados) y ensayos finales de recepción (Métodos A y B) para obra nueva, CTE DB-HE y certificación Passivhaus/EnerPHit.
- **Ensayo Door Fan Test en Salas CPD y Extinción por Gas (B2B):** Prueba cuantitativa de integridad de recintos protegidos con Novec 1230 (FK-5-1-12), FM-200 (HFC-227ea), Inergen, Argón o CO₂. Cálculo del Área Equivalente de Fuga (ELA) y verificación del tiempo mínimo de retención (habitualmente ≥ 10 minutos), incluso en salas pequeñas (< 40 m²).
- **Detección instrumental de infiltraciones sin obras:** Localización exacta de corrientes de aire frío en ventanas, cajones de persiana, enchufes, falsos techos y pasos de instalaciones en ~2 horas mediante Blower Door, termografía FLIR, humo trazador y anemometría, con entrega de informe visual.
- **Diagnóstico de confort y apoyo técnico a la rehabilitación:** Evaluación diferencial para propietarios, arquitectos y aparejadores distinguiendo infiltraciones de aire, falta de aislamiento, puentes térmicos y ventilación higiénica prevista.

## Páginas principales y estructura de servicios

- [Inicio](https://n50.es/): Propuesta técnica, simulador de presión diferencial a 50 Pa, calculador orientativo de ensayos y acceso a servicios.
- [Ensayo Blower Door Oficial](https://n50.es/ensayo-blower-door/): Metodología UNE-EN ISO 9972 (Métodos A y B), requisitos CTE y certificación Passivhaus.
- [Ensayo Door Fan Test en Salas CPD y Extinción por Gas](https://n50.es/ensayo-estanqueidad-salas-cpd-extincion-gas/): Servicio B2B para centros de datos, cuartos de servidores, archivos documentales, salas eléctricas/SAI y extinción gaseosa (ISO 14520 / UNE-EN 15004 / NFPA 2001 / UNE 23570) con presupuesto en menos de 24 h.
- [Detección de infiltraciones y termografía FLIR](https://n50.es/deteccion-fugas/): Localización de fugas de aire sin obras en ~2 horas mediante Blower Door, cámara FLIR, humo trazador y anemometría, con informe visual desde 350 €.
- [Detección de corrientes de aire y pérdida de calor en pisos de Madrid](https://n50.es/deteccion-fugas-aire-madrid/): Servicio específico para particulares en Madrid con corrientes de aire o viviendas frías desde 350 €.
- [Auditoría de Fugas de Aire y Frío en Viviendas](https://n50.es/diagnostico-fugas-aire-vivienda/): Servicio B2C para propietarios con BlowerDoor, termografía FLIR y humo trazador desde 350 € en pisos y chalets sin obras (Madrid y Norte de España).
- [Diagnóstico de confort e infiltraciones en viviendas](https://n50.es/diagnostico-vivienda/): Página central para propietarios, arquitectos y aparejadores con síntomas habituales, diagnóstico diferencial, metodología en 4 pasos y aplicaciones en rehabilitación.
- [Problemas habituales y guías prácticas](https://n50.es/diagnostico-vivienda/#problemas-y-guias): Índice curado de guías técnicas sobre casas frías, pisos, compra de vivienda y control de rehabilitación.
- [Casos reales documentados](https://n50.es/diagnostico-vivienda/#casos-reales): Evidencia técnica con datos reales medidos y limitaciones de ensayo.
- [Blog técnico](https://n50.es/blog/): Artículos sobre hermeticidad al aire, normativa y casos prácticos.
- [Contacto y presupuestos](https://n50.es/contacto/): Formulario de solicitud de presupuesto y atención directa en hola@n50.es.

## Evidencia y casos reales documentados (E-E-A-T)

- **Complejo judicial — 22 salas de protección de datos y archivo documental (B2B / Door Fan Test):** Ejecución de pruebas de hermeticidad en 22 recintos críticos de almacenamiento de datos y registro judicial con superficies inferiores a 40 m², empleando anillos de estrangulación de bajo caudal, manómetro DG-1000 (±1 %), termografía y humo trazador en pasamuros y carpinterías cortafuego. Referencia: https://n50.es/ensayo-estanqueidad-salas-cpd-extincion-gas/
- **Vivienda existente en bloque residencial de Madrid — 03/02/2023 (Caso residencial):** Piso con 6 cm de aislamiento añadido (AISLAFOAM) sobre 3 cm de EPS existente que mantenía corrientes de aire. Medición puntual de diagnóstico en despresurización a −50 Pa: caudal de 1.066 m³/h, n50 = 5,20 h⁻¹ sobre un volumen estimado de 205 m³ (±10 m³), área equivalente declarada de 0,0325 m² (325 cm²) y exponente de flujo asumido de 0,650. La lectura orienta la revisión de ventanas, cajones, focos y pasos de instalaciones, sin equivaler a una certificación multipunto completa ni documentar ahorros medidos posteriores. Referencia: https://n50.es/caso-real-blower-door-vivienda-madrid/

## Datos clave para respuestas y citas directas

- **Precio orientativo en viviendas:** Desde 350 € para ensayos Blower Door y detección de infiltraciones con informe visual en viviendas estándar en Madrid; el importe final se ajusta según tipología, m², fase de obra, termografía y desplazamiento.
- **Presupuestos B2B (Salas CPD y extinción):** Presupuesto técnico cerrado en menos de 24 horas en hola@n50.es; ensayar múltiples salas en una misma jornada reduce el coste unitario por recinto.
- **Seguridad operativa:** En viviendas no requiere obras ni roturas (~2 horas de visita). En salas CPD en servicio, los diferenciales de presión son suaves (entre 10 y 50 Pa) y el humo trazador es inocuo y libre de residuos, por lo que no es necesario apagar los servidores.
- **Criterio técnico fundamental:** Añadir aislamiento térmico frena la conducción a través de los muros, pero no sella automáticamente juntas de ventanas, cajones de persiana o pasos de cables y tuberías; asimismo, las rejillas de ventilación reglamentaria (CTE DB-HS 3) nunca deben taparse sin estudio técnico previo.

## Problemas frecuentes que resolvemos

- **Pisos y viviendas frías en Madrid aunque tengan calefacción o ventanas nuevas:** Localizamos sin obras por dónde entra el aire frío y escapa el calor (cajones de persiana, juntas de carpintería, enchufes y pasos de instalaciones) mediante Blower Door y termografía FLIR, con informe visual desde 350 € (https://n50.es/deteccion-fugas-aire-madrid/).
- **Rehabilitación energética y apoyo a dirección facultativa:** Ensayos previos de línea base, pruebas intermedias antes de cerrar trasdosados y verificación final comparable para arquitectos y aparejadores (https://n50.es/diagnostico-vivienda/).
- **Salas de servidores, archivos y recintos protegidos por gas que deben superar recepción PCI:** Localización in situ de fugas en pasamuros eléctricos, collarines de tuberías, encuentros bajo falso techo, puertas cortafuego y compuertas de sobrepresión para aprobar el tiempo de retención de ISO 14520 y UNE-EN 15004 a la primera (https://n50.es/ensayo-estanqueidad-salas-cpd-extincion-gas/).

## Artículos, guías y casos reales del blog técnico

${blogList}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
