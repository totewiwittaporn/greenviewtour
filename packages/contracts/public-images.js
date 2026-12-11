// Display-sized public photos. The original files stay in the srcset so large
// screens can still load the current photograph. Replace a derivative by
// adding a new filename; /images/* is cached for 30 days.
import {normalizePublicPath, publicInfoRoutes} from './public-routes.js'

export const publicPhotos = Object.freeze({
  'surin-hero.webp': Object.freeze({
    src: '/images/home/surin-hero-1280w.webp',
    srcSet: '/images/home/surin-hero-640w.webp 640w, /images/home/surin-hero-960w.webp 960w, /images/home/surin-hero-1280w.webp 1280w, /images/home/surin-hero.webp 1448w',
    width: 1448,
    height: 1086,
  }),
  'surin-coral.webp': Object.freeze({
    src: '/images/home/surin-coral-1100w.webp',
    srcSet: '/images/home/surin-coral-700w.webp 700w, /images/home/surin-coral-1100w.webp 1100w, /images/home/surin-coral.webp 1400w',
    width: 1400,
    height: 788,
  }),
})
export const publicHeroSizes = '100vw'
export const publicEditorialSizes = '(max-width: 700px) 100vw, 560px'
// Shared by the footer and the closing banners. Those surfaces cover the
// photograph with a dark gradient, so this file is much smaller than the hero.
export const publicBackgroundImage = '/images/home/surin-hero-bg.webp'

const coralPages = new Set([
  '/faq',
  '/surin-islands/beginner-snorkeling',
  '/surin-islands/coral-reefs',
  '/surin-islands/marine-life',
  '/surin-islands/responsible-travel',
  '/surin-islands/snorkeling',
])

export function publicLcp(pathname) {
  const path = normalizePublicPath(pathname)
  if (path === '/' || path === '/tours') return {photo: publicPhotos['surin-hero.webp'], sizes: publicHeroSizes}
  if (coralPages.has(path)) return {photo: publicPhotos['surin-coral.webp'], sizes: publicEditorialSizes}
  if (path !== '/information' && publicInfoRoutes[path]) return {photo: publicPhotos['surin-hero.webp'], sizes: publicEditorialSizes}
  return null
}
