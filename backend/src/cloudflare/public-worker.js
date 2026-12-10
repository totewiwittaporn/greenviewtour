import {publicLegacyDestination} from '../../../packages/contracts/public-legacy-redirects.js'
import {applyPublicHtml, resolvePublicDocument} from '../../../packages/contracts/public-seo.js'
import {publicLcp} from '../../../packages/contracts/public-images.js'
import {publicSitemap} from './public-sitemap.js'
import {catalogIndexing} from '../../../packages/contracts/public-catalog-url.js'
import {publicTourResult} from '../../../packages/contracts/public-tour-result.js'
import {ownsPublicPath, normalizePublicPath} from '../../../packages/contracts/public-routes.js'

const json=(code,status)=>new Response(JSON.stringify({code}),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})
const validOrigin=value=>{
 try{const url=new URL(value);return url.origin===value&&url.protocol==='https:'&&!url.username&&!url.password&&!['localhost','127.0.0.1','[::1]'].includes(url.hostname)}catch{return false}
}
function secure(response){
 const headers=new Headers(response.headers)
 headers.delete('set-cookie')
 headers.set('x-content-type-options','nosniff')
 headers.set('referrer-policy','strict-origin-when-cross-origin')
 headers.set('x-frame-options','DENY')
 headers.set('strict-transport-security','max-age=31536000')
 return new Response(response.body,{status:response.status,headers})
}
function staticCache(response,pathname){
 if(response.status!==200)return response
 const value=pathname.startsWith('/assets/')||pathname.startsWith('/fonts/')
  ?'public, max-age=31536000, immutable'
  :pathname.startsWith('/images/')
   ?'public, max-age=2592000'
   :''
 if(!value)return response
 const headers=new Headers(response.headers)
 headers.set('cache-control',value)
 return new Response(response.body,{status:response.status,headers})
}
// Public catalog data only. Quote availability and every other path stay uncached.
function publicCacheTtl(pathname){
 if(pathname==='/api/public/company')return 300
 if(pathname==='/api/public/popups')return 120
 if(pathname==='/api/public/tours')return 60
 if(/^\/api\/public\/images\/[0-9a-f-]{36}$/.test(pathname))return 300
 return 0
}
function edgeCache(env){
 if(env?.EDGE_CACHE)return env.EDGE_CACHE
 try{return globalThis.caches?.default||null}catch{return null}
}
function preloadTag(spec){
 const photo=spec?.photo
 if(!photo?.src?.startsWith('/images/home/')||!photo.srcSet||!spec.sizes)return ''
 return `<link rel="preload" as="image" href="${photo.src}" imagesrcset="${photo.srcSet}" imagesizes="${spec.sizes}" fetchpriority="high">`
}
async function shell(request,env,status=200,preload=null,doc=null){
 const response=await env.ASSETS.fetch(new Request(new URL('/',request.url),{method:request.method}))
 if(!response.ok)return secure(response)
 const headers=new Headers(response.headers)
 if(status!==200){headers.set('cache-control','no-store');headers.set('x-robots-tag','noindex')}
 let body=null
 if(request.method!=='HEAD'){
  if((preload&&status===200)||doc){
   let html=await response.text()
   if(preload&&status===200)html=html.replace('<!--lcp-->',preloadTag(preload))
   if(doc)html=applyPublicHtml(html,doc)
   body=html
  }else body=response.body
 }
 return secure(new Response(body,{status,headers}))
}
async function publicGet(env,ctx,url,signal){
 const ttl=publicCacheTtl(url.pathname)
 const cache=ttl?edgeCache(env):null
 const key=new Request(env.PUBLIC_ORIGIN+url.pathname+url.search,{method:'GET'})
 if(cache){
  try{const hit=await cache.match(key);if(hit)return secure(hit)}catch{/* A cache miss must still reach the API. */}
 }
 if(!env.API)return json('SERVICE_UNAVAILABLE',503)
 const target=new URL(url.pathname+url.search,env.BACKOFFICE_ORIGIN)
 const init={method:'GET',headers:{accept:'application/json',origin:env.PUBLIC_ORIGIN},redirect:'manual'}
 if(signal)init.signal=signal
 let response
 try{response=await env.API.fetch(new Request(target,init))}catch{return json('SERVICE_UNAVAILABLE',503)}
 if(!cache||response.status!==200)return secure(response)
 const headers=new Headers(response.headers)
 headers.set('cache-control',`public, max-age=${ttl}`)
 headers.delete('set-cookie')
 const stored=new Response(response.body,{status:200,headers})
 try{
  const saving=cache.put(key,stored.clone())
  if(ctx?.waitUntil)ctx.waitUntil(saving.catch(()=>{}))
  else await saving
 }catch{/* Serve the fresh response when the edge cache rejects it. */}
 return secure(stored)
}
async function tourStatus(slug,env,ctx){
 const url=new URL('/api/public/tours',env.PUBLIC_ORIGIN)
 url.search=new URLSearchParams({slug,view:'detail'}).toString()
 try{
  const response=await publicGet(env,ctx,url,AbortSignal.timeout(10000))
  if(!response.ok)return {status:503}
  return publicTourResult(await response.json(),slug)
 }catch{return {status:503}}
}
function canonicalRedirect(url){
 const legacy=publicLegacyDestination(url.pathname,url.search)
 if(legacy)return {location:legacy,status:301}
 const path=normalizePublicPath(url.pathname)
 if(url.pathname.length>1&&url.pathname.endsWith('/')&&ownsPublicPath(path))return {location:path+url.search,status:301}
 return null
}
function crawlerFile(request,env){
 const path=new URL(request.url).pathname
 if(path==='/robots.txt')return secure(new Response(request.method==='HEAD'?null:`User-agent: *\nAllow: /\nSitemap: ${env.PUBLIC_ORIGIN}/sitemap.xml\n`,{headers:{'content-type':'text/plain; charset=utf-8'}}))
}
export default {
 async fetch(request,env,ctx){
  if(env.APP_ENV!=='production'||env.PRODUCTION_ENABLED!=='true')return json('PRODUCTION_NOT_ENABLED',503)
  if(!validOrigin(env.PUBLIC_ORIGIN)||!validOrigin(env.BACKOFFICE_ORIGIN)||env.PUBLIC_ORIGIN===env.BACKOFFICE_ORIGIN)return json('PRODUCTION_CONFIGURATION_REQUIRED',503)
  const url=new URL(request.url)
  if(env.PUBLIC_ALIAS_ORIGIN){
   if(!validOrigin(env.PUBLIC_ALIAS_ORIGIN)||env.PUBLIC_ALIAS_ORIGIN===env.PUBLIC_ORIGIN||env.PUBLIC_ALIAS_ORIGIN===env.BACKOFFICE_ORIGIN)return json('PRODUCTION_CONFIGURATION_REQUIRED',503)
   if(url.origin===env.PUBLIC_ALIAS_ORIGIN){
    if(!['GET','HEAD'].includes(request.method))return json('METHOD_NOT_ALLOWED',405)
    const canonical=canonicalRedirect(url)
    if(canonical)return secure(Response.redirect(env.PUBLIC_ORIGIN+canonical.location,canonical.status))
    return secure(Response.redirect(env.PUBLIC_ORIGIN+url.pathname+url.search,308))
   }
  }
  if(url.origin!==env.PUBLIC_ORIGIN)return json('HOST_DENIED',403)
  const origin=request.headers.get('origin')
  if(origin&&origin!==env.PUBLIC_ORIGIN)return json('ORIGIN_DENIED',403)
  // Never let private API requests reach the SPA or the staff service.
  if(url.pathname==='/api'||url.pathname.startsWith('/api/')){
   if(!url.pathname.startsWith('/api/public/'))return json('NOT_FOUND',404)
   if(request.method!=='GET')return json('METHOD_NOT_ALLOWED',405)
   return publicGet(env,ctx,url)
  }
  if(!['GET','HEAD'].includes(request.method))return json('METHOD_NOT_ALLOWED',405)
  const canonical=canonicalRedirect(url)
  if(canonical)return secure(Response.redirect(env.PUBLIC_ORIGIN+canonical.location,canonical.status))
  if(!env.ASSETS)return json('SERVICE_UNAVAILABLE',503)
  if(url.pathname==='/sitemap.xml')return secure(await publicSitemap(request,env))
  const crawler=crawlerFile(request,env)
  if(crawler)return crawler
  const path=normalizePublicPath(url.pathname)
  if(ownsPublicPath(path)){
   const slug=url.searchParams.get('tour')
   const looked=['/tours','/promotions'].includes(path)&&slug?await tourStatus(slug,env,ctx):null
   const status=looked?.status??200
   const doc=resolvePublicDocument({pathname:path,search:url.search,origin:env.PUBLIC_ORIGIN,status,tour:looked?.tour})
   const response=await shell(request,env,status,status===200?publicLcp(path):null,doc)
   if(['/tours','/promotions'].includes(path)&&catalogIndexing(path,url.search).noindex)response.headers.set('x-robots-tag','noindex, follow')
   return response
  }
  const asset=await env.ASSETS.fetch(request)
  if(asset.status!==404)return secure(staticCache(asset,path))
  // Missing files retain the asset 404; missing page paths get the bilingual app UI.
  if(/\.(?:js|css|json|xml|txt|png|jpe?g|webp|svg|ico|woff2?)$/i.test(path)||path.startsWith('/assets/')||path.startsWith('/images/')||path.startsWith('/fonts/'))return secure(asset)
  return shell(request,env,404,null,resolvePublicDocument({pathname:path,origin:env.PUBLIC_ORIGIN,status:404}))
 },
}
