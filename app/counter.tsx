// Cloudflare Web Analytics: counts visits by page, source and country, without cookies.
// The token is public (it ships in every page). Empty = no counter.
const token = '0dadf2917a254fa89bfcdd14f0c13136';

// Next to the redirect in app/page.tsx, which leaves the visitor's real source in sessionStorage:
// without this, everyone sent from / to /br would look as if they came from our own site.
const restoreSource = `try{var r=sessionStorage.getItem('source');if(r!==null){sessionStorage.removeItem('source');Object.defineProperty(document,'referrer',{configurable:true,get:function(){return r}})}}catch(e){}`;

export function Counter() {
  if (!token) return null;
  return <>
    <script dangerouslySetInnerHTML={{ __html: restoreSource }} />
    <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token })} />
  </>;
}
