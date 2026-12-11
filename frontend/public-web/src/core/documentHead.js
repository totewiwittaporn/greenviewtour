function metaByName(name) {
  return document.head.querySelector(`meta[name="${name}"]`)
}
export function upsertName(name, content) {
  let element = metaByName(name)
  if (!content) { element?.remove(); return null }
  if (!element) { element = document.createElement('meta'); element.name = name; document.head.append(element) }
  element.content = content
  return element
}
export function upsertProperty(property, content) {
  let element = document.head.querySelector(`meta[property="${property}"]`)
  if (!content) { element?.remove(); return null }
  if (!element) { element = document.createElement('meta'); element.setAttribute('property', property); document.head.append(element) }
  element.content = content
  return element
}
export function upsertCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]')
  if (!element) { element = document.createElement('link'); element.rel = 'canonical'; document.head.append(element) }
  element.href = href
  return element
}
