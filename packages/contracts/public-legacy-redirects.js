// Only archived-content-verified mappings, plus four low-confidence URLs Tee
// approved to send to the homepage. The 571 unmatched Phang Nga articles stay 404.
import {normalizePublicPath} from './public-routes.js'
export const publicLegacyRedirects = Object.freeze({
 '/how-to-get-to-surin-island': '/surin-islands/getting-there',
 '/koh-surin-accommodation': '/surin-islands/accommodation',
 '/sustainable-travel-to-surin-island': '/surin-islands/responsible-travel',
 '/seasons-and-weather-conditions-in-surin-island': '/surin-islands/best-time',
 '/koh-surin-vs-koh-similan': '/surin-islands/surin-vs-similan',
 '/category/%E0%B9%81%E0%B8%9E%E0%B8%84%E0%B9%80%E0%B8%81%E0%B8%88%E0%B8%97%E0%B8%B1%E0%B8%A7%E0%B8%A3%E0%B9%8C': '/tours',
 '/%E0%B9%80%E0%B8%94%E0%B8%A2%E0%B9%8C%E0%B8%97%E0%B8%A3%E0%B8%B4%E0%B8%9B%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C': '/tours?tour=surin-one-day',
 '/%E0%B9%82%E0%B8%9B%E0%B8%A3%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C-3-%E0%B8%A7%E0%B8%B1%E0%B8%99-2-%E0%B8%84%E0%B8%B7%E0%B8%99': '/tours?tour=surin-3d2n',
 '/koh-surin-snorkeling-spots': '/surin-islands/snorkeling',
 '/%E0%B9%82%E0%B8%9B%E0%B8%A3%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C-2-%E0%B8%A7%E0%B8%B1%E0%B8%99-1-%E0%B8%84%E0%B8%B7%E0%B8%99': '/tours?tour=surin-2d1n',
 '/category/%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C/%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4': '/surin-islands/park-rules',
 '/surin-islands-national-park': '/surin-islands',
 '/category/%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C': '/surin-islands',
 '/%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%A1%E0%B8%AD%E0%B9%81%E0%B8%81%E0%B8%99': '/surin-islands/moken-community',
 '/category/%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C/%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C': '/surin-islands',
 '/how-to-get-surin-island': '/surin-islands/getting-there',
 '/koh-surin-food': '/',
 '/category/%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%B1%E0%B8%87%E0%B8%87%E0%B8%B2/kuraburi': '/',
 '/category/%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%B1%E0%B8%87%E0%B8%87%E0%B8%B2/kuraburi/%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%9E%E0%B8%B1%E0%B8%81%E0%B8%84%E0%B8%B8%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5': '/',
 '/category/%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B9%8C/%E0%B8%AA%E0%B8%B1%E0%B8%95%E0%B8%A7%E0%B9%8C%E0%B8%9B%E0%B9%88%E0%B8%B2%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B8%9E%E0%B8%B1%E0%B8%99%E0%B8%98%E0%B8%B8%E0%B9%8C%E0%B8%9E%E0%B8%B7%E0%B8%8A': '/',
})
export const publicLegacyTarget = pathname => publicLegacyRedirects[normalizePublicPath(pathname)] ?? null
// Targets may already contain a query. Incoming parameters are added only when the target does not set that name.
export function publicLegacyDestination(pathname, search = '') {
 const target = publicLegacyTarget(pathname)
 if (!target) return null
 const dest = new URL(target, 'https://greenviewtour.com')
 const incoming = new URLSearchParams(String(search).replace(/^\?/, ''))
 for (const [key, value] of incoming) if (!dest.searchParams.has(key)) dest.searchParams.append(key, value)
 return dest.pathname + dest.search
}
