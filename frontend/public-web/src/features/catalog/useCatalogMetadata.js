import {useEffect} from 'react'
import {catalogIndexing} from '../../../../../packages/contracts/public-catalog-url.js'
import {upsertCanonical, upsertName} from '../../core/documentHead.js'
export function useCatalogMetadata(path,search,page){
 useEffect(()=>{
  const policy=catalogIndexing(path,search,page)
  upsertCanonical(new URL(policy.canonical,location.origin).href)
  upsertName('robots',policy.noindex?'noindex, follow':'')
 },[path,search,page])
}
