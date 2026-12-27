import { getCollection } from 'astro:content';

interface BlogEntry {
  data: {
    draft?: boolean;
    date: Date;
    title: string;
    slug: string;
    description: string;
  };
}

export async function GET() {
  const posts: BlogEntry[] = (
    await getCollection('blog', ({ data }: BlogEntry) => !data.draft)
  ).sort((a: BlogEntry, b: BlogEntry) => b.data.date.valueOf() - a.data.date.valueOf());

  const blogList = posts
    .map(
      (post: BlogEntry) =>
        `- [${post.data.title.trim()}](https://n50.es/${post.data.slug}): ${post.data.description.trim()}`
    )
    .join('\n');

  const content = `# N50.es Blowerdoor Test

> Especialistas en ensayos oficiales de hermeticidad al aire (Blower Door Test) con equipo Minneapolis BlowerDoor según la norma UNE-EN ISO 9972 y el estándar Passivhaus, con base operativa en Madrid y cobertura en el centro y norte de España.

N50.es ofrece servicios técnicos de medición de estanqueidad al aire y detección de infiltraciones para viviendas unifamiliares, pisos, edificios plurifamiliares, obra nueva, rehabilitaciones energéticas y proyectos de certificación Passivhaus/EnerPHit.

## Servicios principales

- Ensayos intermedios en obra (antes de cerrar trasdosados) para localizar y corregir puntos de fuga en la barrera hermética durante la ejecución.
- Ensayos finales de recepción conforme a UNE-EN ISO 9972 (Métodos A y B) y requisitos del CTE DB-HE.
- Certificación de hermeticidad para proyectos Passivhaus y EnerPHit (objetivo n50 ≤ 0,60 h⁻¹ en obra nueva Passivhaus).
- Ensayos Door Fan Test de integridad de recintos (ISO 14520, UNE-EN 15004, NFPA 2001) para salas CPD, servidores, archivos y extinción automática por gas.
- Auditoría y detección de infiltraciones en edificios existentes mediante termografía infrarroja, humo trazador y anemometría de hilo caliente.

## Tarifas orientativas

- Ensayos Blower Door desde 350 €. El presupuesto final se ajusta según tipología del inmueble, superficie útil, fase de obra y desplazamiento.

## Cobertura geográfica

- Base operativa en Madrid (sin oficina abierta al público).
- Desplazamiento regular a Comunidad de Madrid, Castilla y León, Principado de Asturias, Cantabria y País Vasco (Euskadi).

## Contacto

- Correo electrónico: hola@n50.es
- Solicitud de presupuesto: [Contacto y presupuesto](https://n50.es/contacto)

## Páginas principales

- [Inicio](https://n50.es/): Propuesta de valor, simulador de presión a 50 Pa, calculadora orientativa del ensayo y acceso a servicios y blog.
- [Ensayo Blower Door](https://n50.es/ensayo-blower-door): Explicación técnica detallada, normativa UNE-EN ISO 9972, estándar Passivhaus, proceso de medición y cuándo realizar el ensayo.
- [Ensayo Door Fan Test en Salas CPD y Extinción por Gas](https://n50.es/ensayo-estanqueidad-salas-cpd-extincion-gas): Servicio B2B de integridad de recintos (ISO 14520 / UNE-EN 15004 / NFPA 2001) con cálculo de ELA y tiempo de retención para centros de datos, archivos judiciales, cuartos de servidores y extinción por Novec 1230, FM-200, Inergen, Argón o CO₂.
- [Detección de infiltraciones](https://n50.es/deteccion-fugas): Localización de fugas de aire sin obras en ~2 horas en carpinterías, cajones de persiana, enchufes y pasos de instalaciones mediante Blower Door, termografía FLIR, humo trazador y anemometría, con informe visual desde 350 €.
- [Detección de corrientes de aire y pérdida de calor en Madrid](https://n50.es/deteccion-fugas-aire-madrid): Servicio específico para particulares con pisos o viviendas frías en Madrid: localización sin obras en ~2 horas mediante Blower Door y termografía FLIR con informe visual desde 350 €.
- [Diagnóstico de confort e infiltraciones en viviendas](https://n50.es/diagnostico-vivienda): Sección central orientada a propietarios y a arquitectos/aparejadores sobre síntomas habituales, diagnóstico diferencial (infiltraciones, aislamiento, puentes térmicos y ventilación), metodología N50, aplicaciones en rehabilitación y casos reales.
- [Blog técnico](https://n50.es/blog): Guías, criterios de normativa y casos prácticos sobre hermeticidad al aire en viviendas y edificios.
- [Contacto](https://n50.es/contacto): Formulario de solicitud de presupuesto y datos de contacto directo.

## Problemas frecuentes que resolvemos

- **Pisos y viviendas frías en Madrid con corrientes de aire o facturas altas de calefacción:** Diagnosticamos por dónde entra el aire exterior y se escapa el calor (cajones de persiana, ventanas, enchufes y pasos de instalaciones) mediante ensayo Blower Door y cámara termográfica FLIR sin hacer obras, entregando un informe visual para sellar exactamente lo necesario ([ver servicio en Madrid](https://n50.es/deteccion-fugas-aire-madrid)).
- **Facturas de calefacción elevadas tras cambiar ventanas:** Comprobamos si la instalación de las carpinterías es hermética o si existen fugas perimetrales ocultas.


## Artículos del blog técnico

${blogList}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
