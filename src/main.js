import './styles.css'
import { dimensions, roles } from './content.js'
import { featuredMetricId, metrics } from './metrics.js'
import {
  bookmarkControl, catalogResults, catalogView, constructionView, detailPanel,
  detailView, footer, frameworkPanel, frameworkView, header, homeView, metricSections,
  notFoundView, rolesView, savedView, url,
} from './views.js'

const app = document.querySelector('#app')
const notice = document.querySelector('#notice')
const storageKey = 'datasigners:guardados:v1'
const metricById = new Map(metrics.map(metric => [metric.id, metric]))
const catalogMetrics = [metricById.get(featuredMetricId), ...metrics.filter(metric => metric.id !== featuredMetricId)]
const roleById = new Map(roles.map(role => [role.id, role]))
const saved = restoreSaved()
const titles = {
  '/': 'Inicio',
  '/metricas': 'Métricas',
  '/framework': 'Framework HEART',
  '/roles': 'Roles',
  '/guardados': 'Guardados',
  '/usuario': 'Usuario',
}

function restoreSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey))
    return new Set(Array.isArray(ids) ? ids.filter(id => metricById.has(id)) : [])
  } catch {
    return new Set()
  }
}

function routePath() {
  return location.pathname.replace(/\/+$/, '') || '/'
}

function readCatalogValues() {
  const params = new URLSearchParams(location.search)
  const category = params.get('categoria')
  const role = params.get('rol')

  return {
    categoria: Object.hasOwn(dimensions, category) ? category : '',
    rol: roleById.has(role) ? role : '',
    q: (params.get('q') || '').slice(0, 120),
  }
}

function readTab(kind, metric) {
  const params = new URLSearchParams(location.search)
  if (kind === 'heart') {
    const category = params.get('dimension')
    return Object.hasOwn(dimensions, category) ? category : 'exito'
  }

  const section = params.get('seccion')
  if (metricSections(metric).includes(section)) return section
  return metric.id === 'user-retention-rate' ? 'casos' : 'importancia'
}

function normalize(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

function updateCatalog(values = readCatalogValues()) {
  const search = normalize(values.q || '')
  const words = search ? search.split(' ') : []
  const role = roleById.get(values.rol)
  const matches = catalogMetrics.filter(metric => {
    if (values.categoria && !metric.categories.includes(values.categoria)) return false
    if (role && !metric.teams.some(team => role.teams.includes(team))) return false

    const categoryNames = metric.categories.map(key => dimensions[key].name)
    const fields = [metric.title, metric.es, metric.description, ...categoryNames].map(normalize)
    return fields.some(field => words.every(word => field.includes(word)))
  })

  document.querySelector('#catalog-grid').innerHTML = catalogResults(matches, saved, values)
  document.querySelector('#result-count').textContent = matches.length === 1 ? '1 métrica' : matches.length + ' métricas'
  const roleFilter = document.querySelector('#role-filter')
  roleFilter.hidden = !role
  document.querySelector('#role-label').textContent = role ? 'Métricas útiles para un ' + role.name : ''
  document.querySelectorAll('[data-role-filter]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.roleFilter === values.rol)
  })
  document.querySelectorAll('[data-filter]').forEach(button => {
    const current = button.dataset.filter === (values.categoria || 'todas')
    button.setAttribute('aria-pressed', current && (button.dataset.filter !== 'todas' || !role))
  })
}

function relatedMetrics(metric) {
  const needs = metric.id === 'user-retention-rate'
    ? ['bounce-rate', 'customer-lifetime-value', 'click-through-rate', 'churn-rate']
    : metrics.filter(item => item.id !== metric.id && item.categories.some(key => metric.categories.includes(key))).map(item => item.id)

  if (needs.length < 4) {
    needs.push(...metrics.filter(item => item.id !== metric.id && !needs.includes(item.id)).map(item => item.id))
  }
  return needs.slice(0, 4).map(id => metricById.get(id))
}

function currentMetric() {
  const match = /^\/metricas\/([^/]+)$/.exec(routePath())
  return match && metricById.get(match[1])
}

function render({ focus = false } = {}) {
  const path = routePath()
  const metric = currentMetric()
  const values = readCatalogValues()
  const pages = {
    '/': homeView,
    '/metricas': () => catalogView(values),
    '/framework': () => frameworkView(readTab('heart')),
    '/roles': rolesView,
    '/guardados': () => savedView(metrics.filter(item => saved.has(item.id)), saved),
    '/usuario': constructionView,
  }
  const view = metric
    ? detailView(metric, values, readTab('detail', metric), relatedMetrics(metric), saved)
    : (pages[path] || notFoundView)()

  document.title = (metric?.title || titles[path] || 'Página no encontrada') + ' | Data.signers'
  app.innerHTML = `${header(path)}<main id="contenido" tabindex="-1">${view}</main>${footer()}`
  if (path === '/metricas') updateCatalog(values)
  if (focus) document.querySelector('#contenido').focus({ preventScroll: true })
}

function changeCatalog(values, { replace = false } = {}) {
  const next = url('/metricas', values)
  if (next !== location.pathname + location.search) {
    const stateMethod = replace ? 'replaceState' : 'pushState'
    history[stateMethod](null, '', next)
  }
  updateCatalog(values)
}

function selectTab(tab) {
  const list = tab.closest('[data-tabs]')
  const kind = list.dataset.tabs
  const key = tab.dataset.tab

  if (tab.getAttribute('aria-selected') !== 'true') {
    for (const sibling of list.querySelectorAll('[role="tab"]')) {
      sibling.setAttribute('aria-selected', sibling === tab)
      sibling.tabIndex = sibling === tab ? 0 : -1
    }

    const panel = document.getElementById(tab.getAttribute('aria-controls'))
    panel.setAttribute('aria-labelledby', tab.id)
    panel.innerHTML = kind === 'heart' ? frameworkPanel(key, { animate: true }) : detailPanel(currentMetric(), key)
  }

  const locationUrl = new URL(location.href)
  locationUrl.searchParams.set(kind === 'heart' ? 'dimension' : 'seccion', key)
  history.replaceState(null, '', locationUrl)
}

function toggleSaved(button) {
  const metric = metricById.get(button.dataset.bookmark)
  const selected = !saved.has(metric.id)
  if (selected) saved.add(metric.id)
  else saved.delete(metric.id)

  let persistenceMessage = ''
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]))
  } catch {
    persistenceMessage = ' Los cambios se conservarán durante esta visita.'
  }
  const title = metric.title + (selected ? ' se añadió a guardados.' : ' se quitó de guardados.')
  notice.textContent = title + persistenceMessage

  if (routePath() === '/guardados') {
    const buttons = [...document.querySelectorAll('[data-bookmark]')]
    const index = buttons.indexOf(button)
    render()
    const remaining = document.querySelectorAll('[data-bookmark]')
    const focus = remaining[Math.min(index, remaining.length - 1)] || document.querySelector('#contenido')
    focus.focus()
    return
  }

  for (const control of document.querySelectorAll(`[data-bookmark="${metric.id}"]`)) {
    const focused = control === document.activeElement
    control.outerHTML = bookmarkControl(metric, selected)
    if (focused) document.querySelector(`[data-bookmark="${metric.id}"]`).focus({ preventScroll: true })
  }
}

function setMenu(expanded) {
  const toggle = document.querySelector('.menu-toggle')
  toggle.setAttribute('aria-expanded', expanded)
  document.querySelector('#main-nav').classList.toggle('nav-open', expanded)
}

function updateExploreArrows(grid) {
  const previous = grid.parentElement.querySelector('[data-explore-scroll="previous"]')
  const next = grid.parentElement.querySelector('[data-explore-scroll="next"]')
  previous.setAttribute('aria-disabled', grid.scrollLeft <= 1)
  next.setAttribute('aria-disabled', grid.scrollWidth - grid.clientWidth - grid.scrollLeft <= 1)
}

function scrollExploreCards(button) {
  if (button.getAttribute('aria-disabled') === 'true') return

  const grid = document.getElementById(button.getAttribute('aria-controls'))
  const first = grid.firstElementChild
  const max = grid.scrollWidth - grid.clientWidth
  const stops = Array.from(grid.children, card => Math.min(card.offsetLeft - first.offsetLeft, max))
  const destination = button.dataset.exploreScroll === 'previous'
    ? stops.findLast(offset => offset < grid.scrollLeft - 1)
    : stops.find(offset => offset > grid.scrollLeft + 1)
  if (destination === undefined) return

  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  grid.scrollTo({ left: destination, behavior })
}

app.addEventListener('click', event => {
  const control = event.target.closest('button, a[href]')
  if (!control) return

  if (control.matches('.menu-toggle')) {
    setMenu(control.getAttribute('aria-expanded') !== 'true')
    return
  }
  if (control.dataset.exploreScroll) {
    scrollExploreCards(control)
    return
  }
  if (control.hasAttribute('data-explore-example')) {
    control.setAttribute('aria-pressed', control.getAttribute('aria-pressed') !== 'true')
    return
  }
  if (control.dataset.bookmark) {
    toggleSaved(control)
    return
  }
  if (control.dataset.tab) {
    selectTab(control)
    return
  }
  if (control.dataset.roleFilter) {
    changeCatalog({ ...readCatalogValues(), rol: control.dataset.roleFilter })
    return
  }
  if (control.dataset.filter) {
    const values = readCatalogValues()
    const all = control.dataset.filter === 'todas'
    changeCatalog({ ...values, categoria: all ? '' : control.dataset.filter, rol: all ? '' : values.rol })
    return
  }
  if (control.matches('[data-clear-role]')) {
    changeCatalog({ ...readCatalogValues(), rol: '' })
    document.querySelector('#metric-search').focus()
    return
  }
  if (control.matches('[data-reset]')) {
    changeCatalog({})
    const search = document.querySelector('#metric-search')
    search.value = ''
    search.focus()
    return
  }

  if (!control.matches('a[href]') || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const next = new URL(control.href)
  if (next.origin !== location.origin || next.hash || control.target || control.hasAttribute('download')) return

  event.preventDefault()
  if (next.href !== location.href) history.pushState(null, '', next)
  render({ focus: true })
  window.scrollTo({ top: 0, behavior: 'instant' })
})

app.addEventListener('scroll', event => {
  if (event.target.id === 'explore-cards') updateExploreArrows(event.target)
}, true)

window.addEventListener('resize', () => {
  const grid = document.getElementById('explore-cards')
  if (grid) updateExploreArrows(grid)
})

app.addEventListener('input', event => {
  if (event.target.id !== 'metric-search') return
  changeCatalog({ ...readCatalogValues(), q: event.target.value }, { replace: true })
})

app.addEventListener('submit', event => {
  if (event.target.id !== 'search-form') return
  event.preventDefault()
  const search = event.target.querySelector('input')
  changeCatalog({ ...readCatalogValues(), q: search.value.trim() }, { replace: true })
})

app.addEventListener('keydown', event => {
  const toggle = document.querySelector('.menu-toggle')
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    toggle.focus()
    return
  }

  const list = event.target.closest('[role="tablist"]')
  if (!list || !['ArrowLeft', 'ArrowRight', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
  if (list.dataset.tabs === 'heart' && ['ArrowUp', 'ArrowDown'].includes(event.key)) return

  const tabs = [...list.querySelectorAll('[role="tab"]')]
  const current = tabs.indexOf(event.target)
  if (current === -1) return

  event.preventDefault()
  const step = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1
  let index = (current + step + tabs.length) % tabs.length
  if (event.key === 'Home') index = 0
  if (event.key === 'End') index = tabs.length - 1
  tabs[index].focus()
  selectTab(tabs[index])
})

window.addEventListener('popstate', () => render())
window.addEventListener('storage', event => {
  if (event.key !== storageKey && event.key !== null) return
  saved.clear()
  for (const id of restoreSaved()) saved.add(id)
  render()
})
render()
