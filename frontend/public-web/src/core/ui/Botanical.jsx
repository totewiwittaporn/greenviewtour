// One shared decorative asset for Home and Tour Programs; never exposed as content.
export default function Botanical({className=''}) {
  return <img className={`home-botanical ${className}`} src="/images/decoration/palm-frond-320.webp" alt="" aria-hidden="true" width="320" height="320" loading="lazy"/>
}
