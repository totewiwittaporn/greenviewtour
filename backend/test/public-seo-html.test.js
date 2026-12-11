import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../src/cloudflare/public-worker.js'
import {publicInfoRoutes} from '../../packages/contracts/public-routes.js'
import {publicPageSeo, publicTourSeo, applyPublicHtml} from '../../packages/contracts/public-seo.js'
const shell='<!doctype html><html><head><!--lcp--><title>Old</title></head><body><div id="root"></div></body></html>'
const env=()=>({APP_ENV:'production',PRODUCTION_ENABLED:'true',PUBLIC_ORIGIN:'https://greenviewtour.com',PUBLIC_ALIAS_ORIGIN:'https://www.greenviewtour.com',BACKOFFICE_ORIGIN:'https://backoffice.greenviewtour.com',ASSETS:{fetch:async req=>new URL(req.url).pathname==='/'?new Response(shell,{headers:{'content-type':'text/html'}}):new Response(null,{status:404})},API:{fetch:async()=>Response.json({rows:[{slug:'surin-2d1n',name:'Surin 2 days',seoTitle:'Saved SEO title | Greenview Tour',metaDescription:'Saved description'}],total:1})}})
const request=path=>new Request('https://greenviewtour.com'+path)
test('every public route has one Thai document and no prices in the description',()=>{
 for(const path of ['/','/tours','/promotions',...Object.keys(publicInfoRoutes)]){
  const seo=publicPageSeo[path]
  assert.ok(seo,path)
  assert.match(seo.title,/\| Greenview Tour$/)
  assert.doesNotMatch(seo.description,/บาท|ส่วนลด|\d+\s*%/)
  assert.equal((seo.description.match(/<meta/g)||[]).length,0)
 }
 assert.equal(Object.keys(publicTourSeo).length,5)
})
test('server HTML has one title, description, canonical and h1',async()=>{
 const response=await worker.fetch(request('/surin-islands/getting-there'),env())
 const html=await response.text()
 assert.equal(response.status,200)
 assert.equal(response.headers.get('x-robots-tag'),null)
 assert.equal([...html.matchAll(/<title>/g)].length,1)
 assert.match(html,/<title>ไปหมู่เกาะสุรินทร์ยังไง จากกรุงเทพ ภูเก็ต ท่าเรือ \| Greenview Tour<\/title>/)
 assert.equal([...html.matchAll(/<meta name="description"/g)].length,1)
 assert.equal([...html.matchAll(/<link rel="canonical"/g)].length,1)
 assert.match(html,/href="https:\/\/greenviewtour.com\/surin-islands\/getting-there"/)
 assert.equal([...html.matchAll(/<h1>/g)].length,1)
 assert.doesNotMatch(html,/<!--lcp-->/)
})
test('tour detail prefers saved SEO fields and keeps a single canonical',async()=>{
 const html=await (await worker.fetch(request('/tours?tour=surin-2d1n'),env())).text()
 assert.match(html,/<title>Saved SEO title \| Greenview Tour<\/title>/)
 assert.match(html,/content="Saved description"/)
 assert.match(html,/href="https:\/\/greenviewtour.com\/tours\?tour=surin-2d1n"/)
 assert.equal([...html.matchAll(/<link rel="canonical"/g)].length,1)
})
test('trailing slashes on owned pages redirect once and keep the query',async()=>{
 for(const [from,to] of [['/contact-us/','/contact-us'],['/faq/','/faq'],['/surin-islands/','/surin-islands'],['/tours/','/tours'],['/about/','/about'],['/tours/?tour=surin-2d1n','/tours?tour=surin-2d1n']]){
  const response=await worker.fetch(request(from),env())
  assert.equal(response.status,301,from)
  assert.equal(response.headers.get('location'),'https://greenviewtour.com'+to)
 }
 assert.equal((await worker.fetch(request('/'),env())).status,200)
 assert.equal((await worker.fetch(request('/assets/app.js/'),env())).status,404)
})
test('unknown Phang Nga articles stay real 404s with a noindex title',async()=>{
 for(const path of ['/khao-nang-hong/','/khanim-waterfall','/foo','/surin-islands/unknown']){
  const response=await worker.fetch(request(path),env())
  const html=await response.text()
  assert.equal(response.status,404,path)
  assert.equal(response.headers.get('x-robots-tag'),'noindex')
  assert.equal(response.headers.get('location'),null)
  assert.match(html,/<title>ไม่พบหน้าที่คุณต้องการ \| Greenview Tour<\/title>/)
  assert.match(html,/<meta name="robots" content="noindex">/)
 }
})
test('HTML helper does not invent tags in a non-document body',()=>{
 assert.equal(applyPublicHtml('<html>shell</html>',publicPageSeo['/']),'<html>shell</html>')
})
