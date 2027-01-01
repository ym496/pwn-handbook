import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import BrandTitle from './BrandTitle.vue'
import './custom.css'

let filterListenerAttached = false

function setupTableFiltering() {
  if (typeof document === 'undefined' || filterListenerAttached) return
  filterListenerAttached = true

  document.addEventListener('input', (event) => {
    const target = event.target as HTMLElement | null
    if (!target || !target.matches('input.filter-input[data-filter-table]')) return

    const input = target as HTMLInputElement
    const selector = input.getAttribute('data-filter-table')
    if (!selector) return

    const query = input.value.trim().toLowerCase()
    const rows = document.querySelectorAll<HTMLTableRowElement>(selector)

    rows.forEach((row) => {
      const text = (row.textContent || '').toLowerCase()
      row.style.display = !query || text.includes(query) ? '' : 'none'
    })
  })
}

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-title-before': () => h(BrandTitle),
    })
  },
  enhanceApp() {
    setupTableFiltering()
  },
} satisfies Theme
