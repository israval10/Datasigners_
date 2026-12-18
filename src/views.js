import { dimensions, roles, retentionContent, retentionCases, retentionBooks, retentionExamples } from './content.js'
import { featuredMetricId, GOOGLE_HEART } from './metrics.js'

const ASSETS = import.meta.env.BASE_URL + 'assets/'
const navigation = [
  ['/', 'Inicio', 'Inicio'],
  ['/metricas', '¿Qué usaré?', 'Métricas'],
  ['/framework', '¿Cómo usarlas?', 'Framework'],
  ['/roles', '¿Quiénes las usan?', 'Roles'],
]
const contactLinks = [
  { name: 'LinkedIn', file: 'linkedin.svg', href: 'https://www.linkedin.com/in/israel-valencia/', label: 'Perfil de Israel Valencia en LinkedIn' },
  { name: 'WhatsApp', file: 'whatsapp.svg', href: 'https://wa.me/51987729841', label: 'Abrir chat con Israel Valencia en WhatsApp' },
]

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => htmlEntities[char])

export function url(path, values = {}) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(values)) {
    if (value) query.set(key, value)
  }
  return path + (query.size ? '?' + query : '')
}

function img(file, { className = '', alt = '', eager = false } = {}) {
  return `<img src="${ASSETS}${file}" class="${className}" alt="${escapeHtml(alt)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`
}

function mark(variant) {
  return `<span class="mark mark--${variant}" aria-hidden="true">
    ${img('mark-' + variant + '-segments.svg', { className: 'mark__segments', eager: true })}
    ${img('mark-' + variant + '-eye.svg', { className: 'mark__eye', eager: true })}
  </span>`
}

function brand(variant) {
  return `<a href="/" class="brand brand--${variant}" aria-label="Data.signers, inicio">
    ${mark(variant)}<span aria-hidden="true">DATA<br>SIGNERS</span>
  </a>`
}

function utility(path, label, icon, active) {
  const current = path === active
  return `<a class="nav-icon ${current ? 'is-current' : ''}" href="${path}" aria-label="${label}" ${current ? 'aria-current="page"' : ''}>
    ${img(icon, { eager: true })}
  </a>`
}

export function header(active) {
  return `<header class="site-header">
    <div class="nav-shell">
      ${brand('nav')}
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Menú">
        <span class="menu-lines" aria-hidden="true"></span><span class="menu-label">Menú</span>
      </button>
      <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
        ${navigation.map(([path, label, currentLabel]) =>
          `<a href="${path}" ${path === active ? 'aria-current="page"' : ''}>${path === active ? currentLabel : label}</a>`
        ).join('')}
      </nav>
      <div class="nav-actions">
        ${utility('/guardados', 'Guardados', active === '/guardados' ? 'bookmark-active.svg' : 'bookmark.svg', active)}
        ${utility('/usuario', 'Usuario', active === '/usuario' ? 'profile-active.svg' : 'profile.svg', active)}
      </div>
    </div>
  </header>`
}

export function footer() {
  return `<footer class="site-footer">
    <div class="footer-inner wrap">
      <div class="footer-row">
        <nav class="footer-links" aria-label="Pie de página">
          <ul>
            ${navigation.map(([path, , label]) => `<li><a href="${path}">${label}</a></li>`).join('')}
            <li><a href="/#quienes-somos">Quiénes somos</a></li>
          </ul>
          <ul>
            <li><a href="/usuario">Usuario</a></li>
            <li><a href="/guardados">Guardados</a></li>
          </ul>
          <ul class="footer-social">
            ${contactLinks.map(({ name, file, href }) =>
              `<li><a href="${href}" target="_blank" rel="noopener noreferrer">${img(file)} ${name}</a></li>`
            ).join('')}
          </ul>
        </nav>
        ${brand('footer')}
      </div>
      <p class="copyright">© 2024 Data.signers. Todos los derechos reservados.</p>
    </div>
  </footer>`
}

function more(href, className = '', label = 'Descubre más') {
  return `<a class="more-link ${className}" href="${escapeHtml(href)}">${label} ${img('arrow.svg')}</a>`
}

function artwork(type, file, eager = false) {
  const glows = type === 'home-metrics'
    ? ['home-blue', 'home-green', 'home-red']
    : ['yellow', 'green', 'blue', 'red', 'purple']
  return `<div class="artwork artwork--${type}" aria-hidden="true">
    ${glows.map(glow => img('glow-' + glow + '.svg', { className: 'art-glow art-glow--' + glow, eager })).join('')}
    ${img(file, { className: 'artwork__image', eager })}
  </div>`
}

function heartArtwork() {
  return `<div class="artwork heart-artwork" aria-hidden="true">
    ${[
      ['exito', 'home-icon-trophy.svg'],
      ['felicidad', 'home-icon-heart.svg'],
      ['engagement', 'home-icon-engagement.svg'],
      ['retencion', 'home-icon-retention-base.svg', 'home-icon-retention-top.svg'],
      ['adopcion', 'home-icon-adoption.svg'],
    ].map(([key, file, layer]) => `<span class="heart-artwork__badge heart-artwork__badge--${key}">
      ${img(file)}${layer ? img(layer, { className: 'icon-layer' }) : ''}
    </span>`).join('')}
  </div>`
}

export function homeView() {
  const cards = [
    {
      id: 'metricas',
      title: 'Métricas',
      description: 'Aprende sobre el mundo de los datos y traduce tus ideas a resultados.',
      example: 'Si 30 de 100 personas vuelven a usar una app siete días después de su primera visita, la retención al día 7 es del 30 %.',
      href: url('/metricas/user-retention-rate', { seccion: 'formula' }) + '#detail-panel',
      action: 'Ver cómo se calcula la retención',
      art: artwork('home-metrics', 'home-hero.webp'),
    },
    {
      id: 'framework',
      title: 'Framework',
      description: 'Descubre cómo referentes como Google usan los datos para tomar decisiones de diseño.',
      example: 'En HEART, la dimensión Éxito te ayuda a medir si las personas logran completar una tarea, como hacer una reserva.',
      href: url('/framework', { dimension: 'exito' }) + '#dimension-title',
      action: 'Explorar Éxito en HEART',
      art: heartArtwork(),
    },
    {
      id: 'roles',
      title: 'Roles',
      description: 'Encuentra métricas relevantes para las tareas que realizas en el día a día y aprende a sustentar mejor tus decisiones.',
      example: 'En una prueba de usabilidad, un UX Designer registra cuánto tarda la gente en completar una reserva y en qué pasos comete errores.',
      href: '/roles#role-ux',
      action: 'Ver qué mide un UX Designer',
      art: artwork('roles', 'roles-hero.webp'),
    },
  ]

  return `<div class="wrap home">
    <section class="home-hero" aria-labelledby="home-title">
      <div class="home-hero__copy">
        ${mark('hero')}
        <div>
          <h1 id="home-title">Visualiza<br><span>la data</span> detrás<br>de tus<br><span>decisiones</span></h1>
          <p class="home-hero__subtitle">Conceptos complejos simplificados en patrones visuales que podrás aplicar en tu próximo proyecto.</p>
          ${more('#explore-title', 'home-hero__explore-link', 'Explorar métricas, HEART y roles')}
        </div>
      </div>
      <div class="home-hero__art" aria-hidden="true">
        ${img('home-hero-background.svg', { className: 'home-hero__background', eager: true })}
        ${img('home-metrics.webp', { className: 'home-hero__characters', eager: true })}
      </div>
    </section>
    <section class="explore" aria-labelledby="explore-title">
      <h2 id="explore-title" tabindex="-1">Escoge cómo empezar a explorar:</h2>
      <div class="explore-arrows" role="group" aria-label="Desplazar tarjetas">
        <button type="button" class="explore-arrow" data-explore-scroll="previous" aria-controls="explore-cards" aria-label="Tarjeta anterior" aria-disabled="true">${img('arrow.svg')}</button>
        <button type="button" class="explore-arrow" data-explore-scroll="next" aria-controls="explore-cards" aria-label="Tarjeta siguiente" aria-disabled="false">${img('arrow.svg')}</button>
      </div>
      <div class="explore-grid" id="explore-cards">
        ${cards.map(({ id, title, description, example, href, action, art }) => `<article class="explore-card">
          <div class="explore-copy">
            <h3>${title}</h3>
            <div class="explore-text" id="explore-text-${id}">
              <p class="explore-description">${description}</p>
              <p class="explore-example"><em>${example}</em></p>
            </div>
            <button type="button" class="text-button explore-example-toggle" data-explore-example aria-controls="explore-text-${id}" aria-pressed="false">Ver ejemplo<span class="sr-only"> de ${title}</span></button>
            ${more(href, '', action)}
          </div>
          ${art}
        </article>`).join('')}
      </div>
    </section>
    <section class="about-project" id="quienes-somos" aria-labelledby="about-project-title" tabindex="-1">
      <div class="about-project__copy">
        <h2 id="about-project-title">Quiénes somos</h2>
        <p>Data.signers es una plataforma educativa y de consulta sobre métricas de experiencia de usuario (UX). Nació como un proyecto académico en la Universidad de Lima para reunir información que suele estar dispersa y facilitar su aplicación al diseño de productos digitales.</p>
        <p>Con recursos visuales y ejemplos prácticos, busca capacitar a estudiantes, profesionales del diseño y equipos de producto para que puedan elegir qué medir, interpretar los resultados y fundamentar sus decisiones con datos.</p>
      </div>
      <div class="about-project__author">
        ${img('about-israel-valencia.webp', { className: 'about-project__portrait' })}
        <h3>Israel Valencia</h3>
        <p>Bachiller en Comunicación y creador de Data.signers.</p>
        <section class="about-project__contact" aria-labelledby="about-contact-title">
          <h4 id="about-contact-title">Conectemos</h4>
          <div class="about-project__contact-links">
            ${contactLinks.map(({ name, file, href, label }) =>
              `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${name}">${img(file)}</a>`
            ).join('')}
          </div>
        </section>
      </div>
    </section>
  </div>`
}

export function bookmarkControl(metric, selected) {
  const action = selected ? 'Quitar de guardados' : 'Guardar'
  return `<button type="button" class="bookmark" data-bookmark="${metric.id}" aria-pressed="${selected}"
    aria-label="${action} ${escapeHtml(metric.title)}" title="${action}">
    ${img(selected ? 'card-bookmark-active.svg' : 'card-bookmark.svg', { eager: true })}
  </button>`
}

function badge(key) {
  const { name, color, icon } = dimensions[key]
  return `<span class="heart-badge" title="${name}" style="--dimension:${color}">
    ${img(icon, { alt: name })}
  </span>`
}

function cover(metric, mode = 'card') {
  const crop = mode === 'card' ? metric.crop : null
  const image = mode === 'related' && metric.id === 'user-retention-rate'
    ? 'metric-retention-related.webp'
    : metric.image
  const picture = img(image, { eager: mode === 'detail' })
  let artwork = picture
  if (crop) {
    const [frameWidth, frameHeight, offset, frameTop] = metric.frame
    const left = (160 + offset - frameWidth / 2) / 320 * 100
    const frameStyles = `left:${left}%;top:${frameTop / 185 * 100}%;width:${frameWidth / 320 * 100}%;height:${frameHeight / 185 * 100}%`
    const imageStyles = `--image-width:${crop[0]}%;--image-left:${crop[1]}%;--image-height:${crop[2]}%;--image-top:${crop[3]}%`
    artwork = `<div class="metric-cover__frame" style="${frameStyles};${imageStyles}">${picture}</div>`
  }
  const retention = metric.id === 'user-retention-rate'
  const coverClass = retention ? 'retention-cover' : 'cover--' + metric.categories.join('-')
  return `<div class="metric-cover metric-cover--${mode} ${coverClass}">${artwork}</div>`
}

export function metricCard(metric, saved, values = {}, mode = 'card') {
  const featured = metric.id === featuredMetricId
  const href = featured ? escapeHtml(url('/metricas/' + metric.id, values)) : ''
  const featuredClass = featured ? ' metric-card--featured' : ''
  const actionLabel = `Más info<span class="sr-only"> sobre ${escapeHtml(metric.title)}</span>`
  return `<article class="metric-card${featuredClass}">
    ${cover(metric, mode)}
    <div class="metric-card__body">
      <div class="metric-card__header">
        <div>
          <h2 lang="en">${escapeHtml(metric.title)}</h2>
          <p class="metric-card__translation">${escapeHtml(metric.es)}</p>
        </div>
        ${bookmarkControl(metric, saved.has(metric.id))}
      </div>
      <p class="metric-card__description">${escapeHtml(metric.description)}</p>
      <div class="metric-card__actions">
        <div class="badges">${metric.categories.map(badge).join('')}</div>
        ${featured
          ? `<a class="metric-action" href="${href}">${actionLabel}</a>`
          : `<button type="button" class="metric-action" disabled>${actionLabel}</button>`}
      </div>
    </div>
  </article>`
}

export function catalogView(values) {
  const role = roles.find(item => item.id === values.rol)
  return `<div class="wrap catalog">
    <section class="catalog-intro" aria-labelledby="catalog-title">
      <h1 id="catalog-title">Elige cómo contar tu historia</h1>
      <p>Conceptos complejos simplificados en patrones visuales que podrás aplicar en tu próximo proyecto.</p>
      <form id="search-form" class="search" role="search">
        <label class="sr-only" for="metric-search">Buscar métricas en español o inglés</label>
        <input type="search" id="metric-search" name="q" placeholder="Busca una métrica" maxlength="120" value="${escapeHtml(values.q)}">
        <button type="submit" aria-label="Buscar">${img('search.svg', { eager: true })}</button>
      </form>
    </section>
    <div class="catalog-layout">
      <div class="role-selector" role="group" aria-labelledby="role-selector-title">
        <p id="role-selector-title">Filtrar por rol</p>
        ${roles.map(item => `<button type="button" class="role-tag" data-role-filter="${item.id}" aria-pressed="${item.id === values.rol}">${item.name}</button>`).join('')}
      </div>
      <aside class="filters" aria-label="Filtrar por dimensión HEART">
        ${Object.entries({ todas: { name: 'Explora todas' }, ...dimensions }).map(([key, dimension]) =>
          `<button type="button" class="filter ${key === 'todas' ? 'filter--all' : ''}" data-filter="${key}"
            ${dimension.color ? `style="--dimension:${dimension.color}"` : ''}
            aria-pressed="${(values.categoria || 'todas') === key && (key !== 'todas' || !role)}">
            ${dimension.filter ? img(dimension.filter, { eager: true }) : ''} ${dimension.name}
          </button>`
        ).join('')}
      </aside>
      <section aria-label="Resultados">
        <div id="role-filter" class="role-filter" ${role ? '' : 'hidden'}>
          <span id="role-label">${role ? 'Métricas útiles para un ' + role.name : ''}</span>
          <button type="button" class="text-button" data-clear-role>Quitar filtro de rol</button>
        </div>
        <p class="sr-only" role="status" id="result-count"></p>
        <div id="catalog-grid" class="metric-grid"></div>
      </section>
    </div>
  </div>`
}

export function catalogResults(metrics, saved, values) {
  if (metrics.length) return metrics.map(metric => metricCard(metric, saved, values)).join('')
  return `<div class="empty-results">
    <h2>No encontramos métricas</h2>
    <p>Prueba otro término en español o inglés, o vuelve al catálogo completo.</p>
    <button type="button" class="button" data-reset>Ver todas las métricas</button>
  </div>`
}

export function frameworkView(active) {
  const keys = ['adopcion', 'retencion', 'exito', 'felicidad', 'engagement']
  return `<div class="wrap framework">
    <section class="split-intro">
      <div>
        <h1>HEART Framework</h1>
        <p class="intro-lead">Un marco de Google para convertir experiencias en señales medibles de lo que la gente siente, hace y logra.</p>
        <p>Define qué quieres mejorar en la experiencia de usuario y elige señales que te ayuden a medirlo.</p>
        <p>HEART facilita la elección de métricas y te ayuda a relacionarlas con decisiones de diseño y producto.</p>
      </div>
      ${artwork('heart', 'heart-hero.webp', true)}
    </section>
    <section class="dimension-section" aria-labelledby="dimension-title">
      <h2 id="dimension-title" tabindex="-1">¡Conoce más sobre las dimensiones de HEART!</h2>
      <div class="heart-tabs" role="tablist" aria-labelledby="dimension-title" data-tabs="heart">
        ${keys.map(key => {
          const { name, color, icon, largeIcon = icon } = dimensions[key]
          return `<button type="button" role="tab" id="heart-${key}" aria-controls="heart-panel" aria-selected="${key === active}"
            aria-label="${name}" title="${name}" tabindex="${key === active ? 0 : -1}" data-tab="${key}" style="--dimension:${color}">
            ${img(largeIcon, { eager: true })}
          </button>`
        }).join('')}
      </div>
      <div class="heart-panel" id="heart-panel" role="tabpanel" tabindex="0" aria-labelledby="heart-${active}">
        ${frameworkPanel(active)}
      </div>
      <p class="framework-source"><a href="${GOOGLE_HEART}">Consulta el estudio original de Google sobre HEART</a></p>
    </section>
  </div>`
}

export function frameworkPanel(key, { animate = false } = {}) {
  const dimension = dimensions[key]
  const destination = url('/metricas', { categoria: key })
  const rows = [
    ['¿Qué estás midiendo?', dimension.what],
    ['¿Dónde lo encontramos?', dimension.where],
    ['¿Por qué es importante?', dimension.why],
    ['Señales típicas', dimension.signals],
  ]
  return `<div class="heart-content${animate ? ' heart-content--enter' : ''}" style="--dimension:${dimension.color}">
    <h3 class="dimension-name">${dimension.name}</h3>
    <p class="dimension-summary">${dimension.summary}</p>
    ${more(destination, 'button', `Descubre más<span class="sr-only"> sobre métricas de ${dimension.name}</span>`)}
    <div class="heart-rows">
      ${rows.map(([title, content]) => `<div class="heart-row">
        <article>
          <h4>${title}</h4>
          ${Array.isArray(content) ? `<ul>${content.map(item => `<li>${item}</li>`).join('')}</ul>` : `<p>${content}</p>`}
        </article>
        <div class="heart-color-block" aria-hidden="true"></div>
      </div>`).join('')}
    </div>
    ${more(destination, 'button', `Descubre más<span class="sr-only"> sobre métricas de ${dimension.name}</span>`)}
  </div>`
}

export function rolesView() {
  return `<div class="wrap roles">
    <section class="split-intro">
      <div>
        <h1>¿Qué mide cada rol?</h1>
        <p class="intro-lead">Comprende cómo cada disciplina mide éxito, riesgo y avance dentro del ciclo de producto.</p>
        <p class="intro-lead">Elige tu rol para ver qué métricas puedes aplicar.</p>
      </div>
      ${artwork('roles', 'roles-hero.webp', true)}
    </section>
    <section class="role-grid" aria-label="Roles profesionales">
      ${roles.map(role => `<a class="role-card" id="role-${role.id}" href="${url('/metricas', { rol: role.id })}">
        <div class="role-card__image">${img(role.image)}</div>
        <div class="role-card__body">
          <h2 lang="en">${role.name}</h2>
          <p>${role.description}</p>
        </div>
      </a>`).join('')}
    </section>
  </div>`
}

const sectionNames = {
  importancia: 'Importancia',
  formula: 'Fórmula',
  aplicacion: 'Aplicación',
  casos: 'Casos de uso',
  empresas: 'Empresas usándolo',
  tip: 'Tip UX',
  recursos: 'Recursos',
}

export function metricSections(metric) {
  const keys = Object.keys(sectionNames)
  return metric.id === 'user-retention-rate' ? keys : keys.filter(key => key !== 'empresas' && key !== 'tip')
}

function paragraphs(items) {
  return items.map(item => `<p>${escapeHtml(item)}</p>`).join('')
}

export function detailView(metric, values, active, related, saved) {
  const retention = metric.id === 'user-retention-rate'
  const back = escapeHtml(url('/metricas', values))
  const teamIcons = ['detail-product.svg', 'detail-growth.svg', 'detail-ux.svg']
  return `<div class="wrap detail">
    <a class="back-link" href="${back}">${img('back.svg', { eager: true })} Todas las métricas</a>
    <section class="detail-intro" aria-labelledby="detail-title">
      <div>
        <h1 id="detail-title" lang="en">${escapeHtml(metric.title)}</h1>
        <p class="metric-translation">${escapeHtml(metric.es)}</p>
        ${paragraphs(retention ? retentionContent.definition : [metric.description])}
        <h2 class="teams-label">Equipos y roles que la usan</h2>
        <div class="badges detail-badges">${metric.categories.map(badge).join('')}</div>
        <ul class="team-list">${metric.teams.map((team, index) => `<li>
          ${retention && teamIcons[index] ? `<span>${img(teamIcons[index])}</span>` : ''} ${escapeHtml(team)}
        </li>`).join('')}</ul>
      </div>
      ${cover(metric, 'detail')}
    </section>
    <div class="detail-layout">
      <div class="detail-tabs" role="tablist" aria-label="Secciones de la ficha" data-tabs="detail">
        ${metricSections(metric).map(key => `<button type="button" role="tab" id="detail-${key}" aria-controls="detail-panel"
          aria-selected="${key === active}" tabindex="${key === active ? 0 : -1}" data-tab="${key}">${sectionNames[key]}</button>`).join('')}
      </div>
      <section class="detail-panel" id="detail-panel" aria-labelledby="detail-${active}" role="tabpanel" tabindex="0">
        ${detailPanel(metric, active)}
      </section>
    </div>
    <section class="related" aria-labelledby="related-title">
      <div class="related-header">
        <div>
          <h2 id="related-title">Métricas relacionadas</h2>
          <p>Continúa explorando indicadores que complementan esta métrica.</p>
        </div>
        <a class="button button--outline" href="${back}">Ver todas</a>
      </div>
      <div class="related-grid">${related.map(item => metricCard(item, saved, values, 'related')).join('')}</div>
    </section>
  </div>`
}

export function detailPanel(metric, key) {
  const retention = metric.id === 'user-retention-rate'
  const sections = {
    importancia: () => paragraphs(retention ? retentionContent.importance : [metric.goal]),
    formula: () => `${retention ? '<p>Para la retención de clientes, descuenta los clientes nuevos de la base al final del periodo.</p>' : ''}
      <p class="formula">${metric.formula}</p>
      ${retention ? img('formula-retention.webp', { className: 'formula-image' }) : ''}
      <h3>Ejemplo de cálculo</h3>
      <p>${metric.calculation}</p>
      ${retention ? '<p>Para seguir una cohorte de usuarios, divide los usuarios originales que regresaron entre el total de esa cohorte y multiplica por 100.</p>' : ''}`,
    aplicacion: () => retention
      ? `<p>${escapeHtml(metric.stage)}</p>
        <dl class="application-list">
          ${retentionContent.application.map(([label, text]) =>
            `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(text)}</dd></div>`).join('')}
        </dl>
        <h3>Roles de diseño y producto</h3>
        <p>${escapeHtml(retentionContent.roles)}</p>`
      : `<h3>Etapa del proyecto</h3><p>${escapeHtml(metric.stage)}</p>
        <h3>Objetivo</h3><p>${escapeHtml(metric.goal)}</p>`,
    casos: () => retention
      ? `<p>Observa cómo el retorno de las personas puede informar decisiones de diseño de producto y de experiencia del cliente.</p>
        <div class="case-list">${retentionCases.map(item => `<article>
          ${img(item.image)}
          <div><h3>${item.title}</h3><p>${item.text}</p></div>
        </article>`).join('')}</div>`
      : `<h3>Ejemplo ilustrativo</h3><p>${metric.example}</p>`,
    empresas: () => `<div class="company-list">${retentionExamples.map(item => `<article>
      <div class="company-logos">${item.logos.map(file => img(file)).join('')}</div>
      <div><h3>${item.title}</h3><p>${item.text}</p></div>
    </article>`).join('')}</div>`,
    tip: () => paragraphs(retentionContent.tip),
    recursos: () => `<ul class="resource-links">
      <li><a href="${escapeHtml(metric.source)}">Ficha de Data.signers en Notion</a></li>
      <li><a href="${metric.resource}">Lectura sobre ${metric.es.toLowerCase()}</a></li>
      <li><a href="${GOOGLE_HEART}">Artículo original sobre el marco HEART</a></li>
    </ul>
    ${retention ? `<div class="book-grid">${retentionBooks.map(book => `<figure>
      ${img(book.image)}<figcaption><a href="${book.url}"><cite>${book.title}</cite></a><br>${book.author}</figcaption>
    </figure>`).join('')}</div>` : ''}`,
  }

  return `<h2>${sectionNames[key]}</h2>${sections[key]()}`
}

export function constructionView() {
  return `<section class="wrap construction">
    ${img('construction.webp', { eager: true })}
    <h1>En construcción</h1>
    <p>¡Agradecemos tu paciencia! Este proyecto sigue creciendo junto con nosotros.</p>
    <p>¡Regresa pronto para encontrar más novedades!</p>
  </section>`
}

export function savedView(metrics, saved) {
  if (!metrics.length) return constructionView()
  return `<section class="wrap saved-collection">
    <h1>Guardados</h1>
    <div class="metric-grid">${metrics.map(metric => metricCard(metric, saved)).join('')}</div>
  </section>`
}

export function notFoundView() {
  return `<section class="wrap construction">
    <h1>Página no encontrada</h1>
    <p>Vuelve al catálogo para encontrar una métrica.</p>
    <a class="button" href="/metricas">Ver métricas</a>
  </section>`
}
