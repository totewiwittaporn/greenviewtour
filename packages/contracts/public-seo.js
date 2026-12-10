// Thai document metadata for the public shell. English stays client-side.
// Accommodation, beach and contact copy uses the owner's 10 Dec 2026 confirmation.
import {catalogIndexing} from './public-catalog-url.js'
import {normalizePublicPath, ownsPublicPath, publicInfoRoutes} from './public-routes.js'

const page = (title, description, h1) => Object.freeze({title, description, h1})
export const publicPageSeo = Object.freeze({
 '/': page('กรีนวิวทัวร์ ทัวร์หมู่เกาะสุรินทร์ ออกเดินทางจากคุระบุรี | Greenview Tour', 'Greenview Tour (กรีนวิวทัวร์) จัดทริปหมู่เกาะสุรินทร์ ออกเดินทางจากคุระบุรี พังงา มีโปรแกรมวันเดียว 2 วัน 1 คืน 3 วัน 2 คืน และตั๋วเรือไป–กลับ ดูรายละเอียดและติดต่อทีมงาน', 'กรีนวิวทัวร์ ทัวร์หมู่เกาะสุรินทร์ จากคุระบุรี พังงา'),
 '/tours': page('โปรแกรมทัวร์หมู่เกาะสุรินทร์ วันเดียว 2 วัน 3 วัน ตั๋วเรือ | Greenview Tour', 'ดูโปรแกรมทัวร์หมู่เกาะสุรินทร์ของ Greenview Tour: One Day Trip, 2 วัน 1 คืน, 3 วัน 2 คืน และตั๋วเรือไป–กลับ เลือกโปรแกรมและส่งคำขอจองกับทีมงาน', 'โปรแกรมทัวร์หมู่เกาะสุรินทร์'),
 '/promotions': page('โปรโมชั่นทัวร์หมู่เกาะสุรินทร์ | Greenview Tour', 'โปรโมชั่นทัวร์หมู่เกาะสุรินทร์จาก Greenview Tour ตรวจโปรแกรมและเงื่อนไขล่าสุด แล้วติดต่อทีมงานเพื่อสอบถามวันเดินทางที่ต้องการ', 'โปรโมชั่นทัวร์หมู่เกาะสุรินทร์'),
 '/information': page('ข้อมูลการท่องเที่ยวหมู่เกาะสุรินทร์ กับ Greenview Tour | Greenview Tour', 'รวมข้อมูลเตรียมเดินทางไปหมู่เกาะสุรินทร์ คำถามที่พบบ่อย และช่องทางติดต่อทีมงาน Greenview Tour ในหน้าเดียว', 'ข้อมูลการท่องเที่ยวหมู่เกาะสุรินทร์'),
 '/about': page('เกี่ยวกับกรีนวิวทัวร์ ทริปหมู่เกาะสุรินทร์ จากคุระบุรี | Greenview Tour', 'รู้จัก Greenview Tour (กรีนวิวทัวร์) ผู้เริ่มทริปหมู่เกาะสุรินทร์จากคุระบุรี จังหวัดพังงา พร้อมข้อมูลสำหรับเลือกโปรแกรมและติดต่อทีมงาน', 'รู้จักกรีนวิว ทัวร์'),
 '/surin-islands': page('เกาะสุรินทร์อยู่ที่ไหน เที่ยวหมู่เกาะสุรินทร์ พังงา | Greenview Tour', 'รู้จักหมู่เกาะสุรินทร์ในจังหวัดพังงา: เกาะสุรินทร์เหนือและเกาะสุรินทร์ใต้ จุดเด่นของทะเลอันดามัน และสิ่งที่ควรตัดสินใจก่อนวางแผนเดินทาง', 'หมู่เกาะสุรินทร์ พังงา: ข้อมูลเที่ยวและวางแผนเดินทาง'),
 '/surin-islands/getting-there': page('ไปหมู่เกาะสุรินทร์ยังไง จากกรุงเทพ ภูเก็ต ท่าเรือ | Greenview Tour', 'วิธีไปหมู่เกาะสุรินทร์จากกรุงเทพฯ ภูเก็ต หรือเขาหลัก ทั้งรถโดยสาร รถส่วนตัว และเครื่องบินลงภูเก็ตต่อรถ ไปคุระบุรีแล้วขึ้นเรือ พร้อมเช็กท่าเรือ เวลาเช็กอิน และแผนขากลับ', 'ไปหมู่เกาะสุรินทร์ยังไง: เดินทางจากกรุงเทพ ภูเก็ต และท่าเรือ'),
 '/surin-islands/piers': page('ท่าเรือไปหมู่เกาะสุรินทร์ จุดนัดพบ ที่จอดรถ เช็กอิน | Greenview Tour', 'เตรียมตัวก่อนขึ้นเรือไปหมู่เกาะสุรินทร์: ตรวจท่าเรือ จุดนัดพบ ที่จอดรถ เวลาเช็กอิน และสัมภาระ ให้ตรงกับที่ผู้ให้บริการยืนยันในเอกสารจอง', 'ท่าเรือไปหมู่เกาะสุรินทร์: จุดนัดพบ ที่จอดรถ และการเช็กอิน'),
 '/surin-islands/best-time': page('เที่ยวเกาะสุรินทร์ช่วงไหนดี เดือนไหน เปิดวันไหน | Greenview Tour', 'เลือกเดือนและวันเที่ยวหมู่เกาะสุรินทร์ โดยดูประกาศเปิด–ปิดพื้นที่ของอุทยานควบคู่กับสภาพทะเล และแยกฤดูท่องเที่ยวออกจากพยากรณ์รายวัน', 'เที่ยวหมู่เกาะสุรินทร์ช่วงไหนดี เดือนไหนเหมาะ'),
 '/surin-islands/weather': page('อากาศและคลื่นลมเกาะสุรินทร์ ตรวจพยากรณ์ก่อนเที่ยว | Greenview Tour', 'อ่านพยากรณ์ทะเลก่อนเที่ยวหมู่เกาะสุรินทร์ ตรวจเวลาที่ออกประกาศ คลื่นลม และเตรียมแผนสำรองเมื่อเรือหรือกิจกรรมต้องเปลี่ยน', 'อากาศและคลื่นลมเกาะสุรินทร์'),
 '/surin-islands/how-many-days': page('เที่ยวสุรินทร์กี่วันดี ไปเช้าเย็นกลับหรือค้างคืน | Greenview Tour', 'เปรียบเทียบเที่ยวหมู่เกาะสุรินทร์แบบไปเช้าเย็นกลับกับค้างคืน จากเวลาเดินทาง ความสบาย และเวลาพักบนเกาะที่ต้องการ เพื่อเลือกโปรแกรมให้เหมาะ', 'เที่ยวสุรินทร์กี่วันดี: วันเดียวหรือค้างคืน'),
 '/surin-islands/costs': page('ค่าใช้จ่ายเที่ยวหมู่เกาะสุรินทร์ ค่าเรือ ค่าเข้าอุทยาน | Greenview Tour', 'วางงบเที่ยวหมู่เกาะสุรินทร์: แยกค่าเดินทาง ค่าเรือ ค่าเข้าพื้นที่อุทยาน ที่พัก อาหาร และอุปกรณ์ ก่อนเปรียบเทียบงบรวมของแต่ละโปรแกรม', 'งบเที่ยวหมู่เกาะสุรินทร์: ค่าเรือ ค่าเข้าอุทยาน ที่พัก อาหาร'),
 '/surin-islands/accommodation': page('ที่พักหมู่เกาะสุรินทร์ เต็นท์ บ้านพักอุทยาน จองยังไง | Greenview Tour', 'ที่พักหมู่เกาะสุรินทร์: บ้านพักอุทยานที่อ่าวช่องขาด และเต็นท์กับบ้านพักที่อ่าวไม้งามช่วงหาดเปิด บ้านพักจองกับอุทยานโดยตรง หรือให้ Greenview Tour ติดต่อให้ล่วงหน้า', 'ที่พักหมู่เกาะสุรินทร์: เต็นท์และบ้านพักอุทยาน จองยังไง'),
 '/surin-islands/facilities': page('ห้องน้ำ ไฟฟ้า สัญญาณมือถือบนเกาะสุรินทร์ | Greenview Tour', 'เตรียมเรื่องห้องน้ำ น้ำดื่ม ชาร์จไฟ สัญญาณโทรศัพท์ และการจ่ายเงินบนเกาะสุรินทร์ โดยตรวจตามจุดพักจริงที่จะไป', 'สิ่งอำนวยความสะดวกบนเกาะสุรินทร์'),
 '/surin-islands/snorkeling': page('ดำน้ำตื้นหมู่เกาะสุรินทร์ เลือกจุดดำน้ำและเตรียมตัว | Greenview Tour', 'เลือกจุดดำน้ำตื้นหมู่เกาะสุรินทร์จากสภาพน้ำ ทางขึ้นลง และระดับความพร้อมของคุณ แทนการยึดรายชื่ออ่าวตายตัว พร้อมข้อควรรู้ก่อนลงน้ำ', 'ดำน้ำตื้นหมู่เกาะสุรินทร์: เลือกจุดและเตรียมตัว'),
 '/surin-islands/beginner-snorkeling': page('ดำน้ำตื้นสุรินทร์สำหรับมือใหม่ เตรียมตัวครั้งแรก | Greenview Tour', 'เตรียมตัวดำน้ำตื้นครั้งแรกที่หมู่เกาะสุรินทร์: แจ้งทักษะการว่ายน้ำ ลองอุปกรณ์ให้พอดี และรู้ว่าเมื่อไรควรพักไม่ลงน้ำ', 'ดำน้ำตื้นสุรินทร์สำหรับมือใหม่'),
 '/surin-islands/marine-life': page('สัตว์ทะเลหมู่เกาะสุรินทร์ ปลาและปะการังที่อาจพบ | Greenview Tour', 'รู้จักกลุ่มปลาตามแนวปะการังรอบหมู่เกาะสุรินทร์ และวิธีสังเกตสัตว์ทะเลโดยไม่รบกวน โดยไม่รับประกันว่าจะพบทุกชนิดในทุกวัน', 'สัตว์ทะเลที่อาจพบรอบหมู่เกาะสุรินทร์'),
 '/surin-islands/coral-reefs': page('ปะการังหมู่เกาะสุรินทร์ ฟอกขาวคืออะไร ดูแลอย่างไร | Greenview Tour', 'ทำความเข้าใจแนวปะการังสุรินทร์: ปะการังคือสัตว์ การฟอกขาวหมายถึงอะไร และเหตุผลที่ความรู้ทั่วไปไม่ใช่สภาพแนวปะการังปัจจุบัน', 'ทำความเข้าใจแนวปะการังหมู่เกาะสุรินทร์'),
 '/surin-islands/beaches': page('อ่าวและชายหาดหมู่เกาะสุรินทร์ ช่องขาด ไม้งาม พื้นที่พัก | Greenview Tour', 'อ่าวช่องขาดมีบ้านพักอุทยาน ส่วนอ่าวไม้งามมีทั้งเต็นท์และบ้านพักช่วงหาดเปิด (ถ้าไม้งามปิด เต็นท์ย้ายไปช่องขาด) พร้อมจุดบริการและจุดลงน้ำของหมู่เกาะสุรินทร์', 'อ่าวและพื้นที่พักริมทะเลหมู่เกาะสุรินทร์'),
 '/surin-islands/moken-community': page('ชุมชนมอแกนเกาะสุรินทร์ เยี่ยมชมอย่างให้เกียรติ | Greenview Tour', 'เรียนรู้ชุมชนมอแกนบนเกาะสุรินทร์ พร้อมหลักการเยี่ยมเยือนที่เคารพเจ้าบ้าน ความเป็นส่วนตัว และการตัดสินใจของชุมชน', 'รู้จักชุมชนมอแกนเกาะสุรินทร์'),
 '/surin-islands/with-children': page('เที่ยวสุรินทร์กับเด็ก ทริปครอบครัวต้องเตรียมอะไร | Greenview Tour', 'ประเมินทริปหมู่เกาะสุรินทร์กับเด็ก จากการเดินทาง อุปกรณ์ขนาดเด็ก การดูแลใกล้น้ำ และทางเลือกที่พัก ก่อนตัดสินใจพาครอบครัวไป', 'เตรียมเที่ยวหมู่เกาะสุรินทร์กับเด็ก'),
 '/surin-islands/travel-guide': page('จัดกระเป๋าเที่ยวหมู่เกาะสุรินทร์ วันเดียวและค้างคืน | Greenview Tour', 'จัดของเที่ยวหมู่เกาะสุรินทร์แบบวันเดียวหรือค้างคืน แยกของใช้ระหว่างทางออกจากของในกระเป๋าหลัก และตรวจอุปกรณ์ที่มีให้ก่อนแพ็ก', 'จัดกระเป๋าเที่ยวหมู่เกาะสุรินทร์'),
 '/surin-islands/park-rules': page('กฎอุทยานหมู่เกาะสุรินทร์ ข้อกำหนดก่อนเข้าพื้นที่ | Greenview Tour', 'เตรียมข้อมูลก่อนเข้าอุทยานแห่งชาติหมู่เกาะสุรินทร์ ตรวจประกาศอุทยาน เขตปิด อุปกรณ์ และกิจกรรมที่ต้องสอบถามก่อน', 'ข้อกำหนดและกฎอุทยานหมู่เกาะสุรินทร์'),
 '/surin-islands/responsible-travel': page('เที่ยวสุรินทร์อย่างรับผิดชอบ ดำน้ำตื้นและพักบนเกาะ | Greenview Tour', 'ลดผลกระทบระหว่างดำน้ำตื้นและพักบนเกาะสุรินทร์ ด้วยการดูแลอุปกรณ์ เว้นระยะจากสัตว์ทะเล และจัดการขยะของตนเอง', 'เที่ยวหมู่เกาะสุรินทร์อย่างรับผิดชอบ'),
 '/surin-islands/surin-vs-similan': page('สุรินทร์หรือสิมิลัน เลือกที่ไหนดี เปรียบเทียบ | Greenview Tour', 'เปรียบเทียบหมู่เกาะสุรินทร์กับสิมิลัน จากสิ่งที่อยากเห็น การเดินทาง และรูปแบบทริป โดยไม่ตัดสินจากภาพทะเลเพียงอย่างเดียว', 'สุรินทร์หรือสิมิลัน: เลือกอย่างไร'),
 '/faq': page('คำถามที่พบบ่อย ทัวร์หมู่เกาะสุรินทร์ จอง วันกลับ อาหาร | Greenview Tour', 'คำถามที่พบบ่อยเรื่องโปรแกรมทัวร์สุรินทร์ สถานะคำขอจอง วันกลับ อาหาร และข้อมูลที่ควรเตรียมก่อนติดต่อ Greenview Tour', 'คำถามที่พบบ่อยเกี่ยวกับทัวร์หมู่เกาะสุรินทร์'),
 '/contact-us': page('ติดต่อกรีนวิวทัวร์ LINE @greenviewtour | Greenview Tour', 'ติดต่อ Greenview Tour ผ่าน LINE @greenviewtour หรือโทร 095-426-6847 พร้อมแผนที่ และข้อมูลที่ควรแจ้งเพื่อวางแผนทริปหมู่เกาะสุรินทร์', 'ติดต่อกรีนวิว ทัวร์'),
})
export const publicTourSeo = Object.freeze({
 'surin-2d1n': page('ทัวร์หมู่เกาะสุรินทร์ 2 วัน 1 คืน พักเต็นท์ในอุทยาน | Greenview Tour', 'ทัวร์หมู่เกาะสุรินทร์ 2 วัน 1 คืน ดำน้ำตื้นและชมหมู่บ้านมอแกน พักเต็นท์ในอุทยาน 1 คืน พร้อมอาหาร 4 มื้อ ส่งคำขอจองกับ Greenview Tour', 'หมู่เกาะสุรินทร์ 2 วัน 1 คืน'),
 'surin-3d2n': page('ทัวร์หมู่เกาะสุรินทร์ 3 วัน 2 คืน พักเต็นท์ในอุทยาน | Greenview Tour', 'ทัวร์หมู่เกาะสุรินทร์ 3 วัน 2 คืน ดำน้ำตื้น ชมหมู่บ้านมอแกน และพักเต็นท์ในอุทยาน 2 คืน พร้อมอาหาร 7 มื้อ ส่งคำขอจองกับ Greenview Tour', 'หมู่เกาะสุรินทร์ 3 วัน 2 คืน'),
 'surin-one-day': page('ทัวร์หมู่เกาะสุรินทร์ One Day Trip ไปเช้าเย็นกลับ | Greenview Tour', 'ทัวร์หมู่เกาะสุรินทร์แบบไปเช้าเย็นกลับ ดำน้ำตื้นชมปะการัง และเยี่ยมชมหมู่บ้านมอแกน ดูรายละเอียดโปรแกรมและส่งคำขอจองกับ Greenview Tour', 'ทัวร์หมู่เกาะสุรินทร์ One Day Trip'),
 'surin-one-day-open': page('One Day Trip Open หมู่เกาะสุรินทร์ เลือกวันกลับได้ | Greenview Tour', 'เที่ยวและดำน้ำตื้นตามโปรแกรมวันแรก แล้วพักบนเกาะต่อและนัดหมายวันกลับ (ไม่รวมค่าที่พัก) โปรแกรม One Day Trip Open จาก Greenview Tour', 'หมู่เกาะสุรินทร์ One Day Trip Open (เลือกวันกลับได้)'),
 'surin-round-trip': page('ตั๋วเรือหมู่เกาะสุรินทร์ ไป–กลับ ค่าเรือไปเกาะสุรินทร์ | Greenview Tour', 'ตั๋วเรือไป–กลับหมู่เกาะสุรินทร์ สำหรับผู้ที่วางแผนพักและเที่ยวบนเกาะเอง แยกจากแพ็กเกจดำน้ำตื้น ส่งคำขอจองกับ Greenview Tour', 'ตั๋วเรือหมู่เกาะสุรินทร์ ไป–กลับ'),
})
export const publicNotFoundSeo = Object.freeze({title: 'ไม่พบหน้าที่คุณต้องการ | Greenview Tour', description: 'หน้านี้ไม่มีอยู่หรือไม่เปิดเผยแพร่ คุณสามารถดูโปรแกรมทัวร์หรือข้อมูลการเดินทางได้', h1: 'ไม่พบหน้าที่คุณต้องการ', robots: 'noindex'})

const brand = value => value.includes('Greenview') ? value : `${value} | Greenview Tour`
export function resolvePublicDocument({pathname, search = '', origin, status = 200, tour = null}) {
 const path = normalizePublicPath(pathname)
 if (status !== 200) return {...publicNotFoundSeo, canonical: ''}
 const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
 const slug = params.get('tour')
 if (['/tours', '/promotions'].includes(path) && slug) {
  const draft = publicTourSeo[slug]
  const indexing = catalogIndexing(path, search)
  const title = brand(tour?.seoTitle || draft?.title || `${tour?.name || slug} | Greenview Tour`)
  const description = tour?.metaDescription || tour?.ogDescription || draft?.description || tour?.summary || ''
  return {title, description, h1: draft?.h1 || tour?.name || title, canonical: origin + indexing.canonical, robots: indexing.noindex ? 'noindex, follow' : ''}
 }
 const seo = publicPageSeo[path]
 if (!seo || !ownsPublicPath(path)) return null
 const indexing = ['/tours', '/promotions'].includes(path) ? catalogIndexing(path, search) : {canonical: path, noindex: false}
 return {...seo, canonical: origin + indexing.canonical, robots: indexing.noindex ? 'noindex, follow' : ''}
}
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]))
export function applyPublicHtml(html, doc) {
 if (!doc || (!html.includes('</head>') && !html.includes('id="root"'))) return html
 let next = html
 if (doc.title && /<title>[\s\S]*?<\/title>/.test(next)) next = next.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(doc.title)}</title>`)
 const tags = [
  doc.description ? `<meta name="description" content="${esc(doc.description)}">` : '',
  doc.canonical ? `<link rel="canonical" href="${esc(doc.canonical)}">` : '',
  doc.title ? `<meta property="og:title" content="${esc(doc.title)}">` : '',
  doc.description ? `<meta property="og:description" content="${esc(doc.description)}">` : '',
  doc.canonical ? `<meta property="og:url" content="${esc(doc.canonical)}">` : '',
  doc.robots ? `<meta name="robots" content="${esc(doc.robots)}">` : '',
 ].filter(Boolean).join('')
 if (tags && next.includes('</head>')) next = next.replace('</head>', `${tags}</head>`)
 if (doc.h1 && next.includes('<div id="root"></div>')) {
  const intro = doc.description ? `<p>${esc(doc.description)}</p>` : ''
  next = next.replace('<div id="root"></div>', `<div id="root"><h1>${esc(doc.h1)}</h1>${intro}</div>`)
 }
 return next
}
export const publicSeoPaths = Object.freeze([...Object.keys(publicInfoRoutes), '/', '/tours', '/promotions'])
