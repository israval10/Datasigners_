// El orden de los filtros sigue el campo Number de la base CATEGORÍAS de Notion.
export const dimensions = {
  felicidad: {
    name: 'Felicidad',
    color: 'var(--happy)',
    icon: 'heart-icon-happy.svg',
    filter: 'filter-happy.svg',
    summary: 'Lo que la gente siente al usar tu producto, como confianza, agrado y percepción de calidad.',
    what: 'Mide la experiencia subjetiva. Considera cómo se siente una persona durante el uso y qué impresión se lleva después, desde la satisfacción hasta la confianza y la facilidad percibida.',
    where: 'Se observa al completar una acción, encontrar un problema, pedir ayuda o recomendar el producto. Puedes recoger estas señales en encuestas, calificaciones y comentarios.',
    why: 'Permite saber si la experiencia genera confianza y ganas de volver. Complementa las métricas de uso con lo que las personas cuentan sobre su experiencia.',
    signals: ['Se declara satisfecha después de una interacción.', 'Percibe que la interfaz es fácil de usar.', 'Recomendaría el producto a otras personas.'],
  },
  engagement: {
    name: 'Engagement',
    color: 'var(--engagement)',
    icon: 'icon-engagement.svg',
    largeIcon: 'heart-icon-engagement.svg',
    filter: 'filter-engagement.svg',
    summary: 'Con qué frecuencia y profundidad usan las personas tu producto.',
    what: 'Mide la intensidad y frecuencia del uso. Puedes observar acciones significativas, la variedad de funciones que se usan y la regularidad de la interacción.',
    where: 'Se reconoce en sesiones recurrentes, funciones que se usan con regularidad y contenido que las personas exploran o consumen de forma sostenida.',
    why: 'Ayuda a entender si el producto empieza a formar parte de la rutina de las personas después del primer uso.',
    signals: ['Realiza acciones de valor en cada sesión.', 'Usa una función con regularidad.', 'Aprovecha funciones avanzadas con el tiempo.'],
  },
  adopcion: {
    name: 'Adopción',
    color: 'var(--adoption)',
    icon: 'hero-icon-adoption.svg',
    filter: 'filter-adoption.svg',
    summary: 'Cómo empiezan las personas a usar un producto o una función por primera vez.',
    what: 'Evalúa el primer contacto efectivo con un producto o una función. Observa cuándo la persona pasa de descubrirla a utilizarla en una acción concreta.',
    where: 'Se observa en la bienvenida, la activación de una función o la primera acción en la que la persona obtiene valor.',
    why: 'Ayuda a distinguir si una novedad se descubre con facilidad y si las personas entienden qué pueden hacer con ella desde el primer intento.',
    signals: ['Encuentra la función sin pedir ayuda.', 'Completa la primera acción clave.', 'Activa una función nueva en los primeros días.'],
  },
  retencion: {
    name: 'Retención',
    color: 'var(--retention)',
    icon: 'icon-retention.svg',
    largeIcon: 'filter-retention.svg',
    filter: 'filter-retention.svg',
    summary: 'Cuántas personas regresan y siguen encontrando valor con el paso del tiempo.',
    what: 'Mide cuántas personas vuelven al producto o mantienen su uso después de un periodo. Puedes seguir grupos que comenzaron en fechas similares para comparar sus recorridos.',
    where: 'Se observa al medir el regreso después del primer uso, la continuidad de una suscripción o la repetición de una acción en semanas o meses sucesivos.',
    why: 'Muestra si el valor inicial se sostiene y ayuda a identificar en qué momento empiezan a perderse usuarios.',
    signals: ['Vuelve después de su primera sesión.', 'Repite una acción importante con el tiempo.', 'Mantiene activa su suscripción.'],
  },
  exito: {
    name: 'Éxito',
    color: 'var(--success)',
    icon: 'heart-icon-success.svg',
    filter: 'filter-success.svg',
    summary: 'Qué tan fácil y efectivo es lograr lo que el usuario vino a hacer.',
    what: 'Mide la eficacia y la eficiencia con la que las personas completan tareas clave, como encontrar un producto, enviar un formulario o hacer una reserva.',
    where: 'Se observa en el recorrido real. Registra si la persona completa la tarea, dónde comete errores, cuánto tarda y en qué pasos abandona.',
    why: 'Permite detectar la fricción que impide alcanzar un objetivo. Una experiencia puede ser agradable y aun así dificultar una compra o una reserva.',
    signals: ['Completa tareas clave de principio a fin.', 'Comete pocos errores y se recupera rápido.', 'Termina en el tiempo esperado.', 'No abandona en pasos críticos.'],
  },
}

export const roles = [
  {
    id: 'ux',
    name: 'UX Designer',
    image: 'role-ux.webp',
    description: 'Diseña experiencias centradas en el usuario. Valida necesidades y optimiza flujos para que el producto sea útil, usable y coherente.',
    metrics: ['task-success-rate', 'time-on-task', 'error-rate', 'system-usability-scale', 'customer-satisfaction', 'abandonment-rate', 'user-retention-rate'],
  },
  {
    id: 'ui',
    name: 'UI Designer',
    image: 'role-ui.webp',
    description: 'Diseña los componentes, estilos y pantallas para que la interfaz sea clara, consistente y atractiva.',
    metrics: ['click-through-rate', 'task-success-rate', 'error-rate', 'conversion-rate', 'system-usability-scale'],
  },
  {
    id: 'growth',
    name: 'Growth Marketer',
    image: 'role-growth.webp',
    description: 'Impulsa la adquisición, activación y retención mediante experimentos y optimiza el embudo con datos.',
    metrics: ['user-retention-rate', 'click-through-rate', 'conversion-rate', 'bounce-rate', 'churn-rate', 'customer-lifetime-value', 'net-promoter-score'],
  },
  {
    id: 'data',
    name: 'Data Analyst',
    image: 'role-data.webp',
    description: 'Analiza datos y prepara métricas e informes para apoyar las decisiones del negocio y del equipo de producto.',
    metrics: ['user-retention-rate', 'churn-rate', 'customer-lifetime-value', 'conversion-rate', 'bounce-rate'],
  },
  {
    id: 'product',
    name: 'Product Manager',
    image: 'role-product.webp',
    description: 'Define la visión, la estrategia y el plan del producto. Alinea al equipo y prioriza el trabajo para generar valor.',
    metrics: ['user-retention-rate', 'conversion-rate', 'churn-rate', 'customer-lifetime-value', 'net-promoter-score', 'abandonment-rate'],
  },
  {
    id: 'project',
    name: 'Project Manager',
    image: 'role-project.webp',
    description: 'Planifica y coordina proyectos. Gestiona el alcance, los plazos, los recursos y los riesgos para cumplir los entregables.',
    metrics: ['task-success-rate', 'error-rate', 'abandonment-rate'],
  },
]

export const retentionContent = {
  definition: [
    'La retención de clientes (CRR) mide la capacidad de una empresa para conservar a sus clientes durante un periodo. La tasa de retención de usuarios observa cuántas personas vuelven al producto después de cierto tiempo.',
    'Mientras los clics, las conversiones y las descargas reflejan acciones puntuales, la retención ayuda a entender si el producto sigue siendo útil y se integra en los hábitos de las personas.',
    '¿Cuántos de los usuarios que conseguimos siguen encontrando valor en lo que ofrecemos?',
  ],
  importance: [
    'La retención aporta evidencia para decidir si conviene mantener, ajustar o ampliar un cambio de diseño, comunicación o incentivos.',
    'Seguir a grupos de usuarios con características similares permite observar si los cambios ayudan a que vuelvan. En el negocio, conservar clientes también puede favorecer las compras repetidas y sostener los ingresos.',
  ],
  application: [
    ['Modelo de negocio', 'Se puede aplicar a tiendas en línea y a servicios de software por suscripción. Define qué comportamiento indica que el cliente sigue activo en cada caso.'],
    ['Periodo de medición', 'Usa días, semanas o meses según la frecuencia de uso o compra esperada. Una tienda de electrodomésticos y una de alimentos necesitan ventanas distintas.'],
    ['Análisis de cohortes', 'Agrupa a los usuarios por un criterio común, como la fecha de ingreso o el canal de adquisición, y observa cuándo regresan.'],
    ['Comparación', 'Compara periodos anteriores o referentes del sector que usen definiciones y ventanas de medición equivalentes.'],
  ],
  roles: 'Product Design y UX Research investigan qué fricciones dificultan el regreso y prueban ajustes al recorrido. Product Management usa la evolución de la retención para decidir qué cambios iterar o ampliar.',
  tip: [
    'Personaliza con un propósito concreto. Usa señales de uso para sugerir productos o contenidos relevantes y observa si las personas vuelven después de recibir esas sugerencias.',
    'Revisa si las sugerencias se vuelven repetitivas o intrusivas. Deja que las personas ajusten sus preferencias y compara el retorno con grupos equivalentes.',
  ],
}

export const retentionCases = [
  {
    title: 'Análisis de cohortes para campañas (GA4)',
    image: 'home-metrics.webp',
    text: 'Compara durante varias semanas la retención del tráfico pagado y el directo en Google Analytics 4 (GA4). Si el grupo de tráfico directo retorna menos al principio pero con mayor constancia después, ese patrón orienta la inversión y los ajustes a la experiencia de bienvenida.',
  },
  {
    title: 'Atención al cliente y seguimiento de comentarios',
    image: 'case-service.webp',
    text: 'Analiza los comentarios para detectar motivos de abandono. Integra la atención por chat y redes sociales para que las personas puedan resolver un problema sin repetirlo en cada canal.',
  },
  {
    title: 'Personalización dinámica y recomendaciones',
    image: 'case-recommendations.webp',
    text: 'En comercio electrónico, el correo posterior a la compra puede sugerir productos complementarios según las preferencias de la persona. Compara el retorno de quienes reciben recomendaciones distintas durante el mismo periodo.',
  },
]

export const retentionBooks = [
  {
    title: 'Lean Analytics',
    author: 'Alistair Croll y Benjamin Yoskovitz',
    image: 'book-lean.webp',
    url: 'https://www.amazon.com/dp/1098168186',
  },
  {
    title: 'Inspired',
    author: 'Marty Cagan',
    image: 'book-inspired.webp',
    url: 'https://www.amazon.com/dp/8412432967',
  },
  {
    title: 'Mide lo que importa',
    author: 'John Doerr',
    image: 'book-measure.webp',
    url: 'https://www.amazon.com/dp/0525536221',
  },
]

export const retentionExamples = [
  {
    title: 'Netflix y Amazon',
    logos: ['logo-netflix.webp', 'logo-amazon.svg'],
    text: 'Personalizan las recomendaciones a partir de la actividad de cada persona. La retención permite evaluar si esas recomendaciones aportan valor con el tiempo.',
  },
  {
    title: 'YouTube y Spotify',
    logos: ['logo-youtube.svg', 'logo-spotify.svg'],
    text: 'Personalizan el contenido según la actividad de cada persona. La ficha de Notion menciona las listas On Repeat y Repeat Rewind de Spotify.',
  },
  {
    title: 'Starbucks',
    logos: ['logo-starbucks.svg'],
    text: 'Combina incentivos, como la conexión Wi-Fi gratuita, con un programa de recompensas orientado a fomentar compras repetidas.',
  },
]
