import { render } from "./view.mjs"
function reviewHTML(model,lang,style,license,script,base=""){
 const root=render(model,lang,"home")
 const escape=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")
 const json=obj=>JSON.stringify(obj).replaceAll("<","\\u003c")
 // Each photograph is embedded once. The static home page already contains its own images.
 const bundle=structuredClone(model)
 for(const [,key] of root.html.matchAll(/data-scene="([a-z]+)"/g)){
  delete bundle.photography.pictures[key].src
 }
 const rtl=lang==="ar"
 const metadata=base?`<link rel="canonical" href="${escape(base+(rtl?"/ar/":"/"))}"><link rel="alternate" hreflang="ar" href="${escape(base+"/ar/")}"><link rel="alternate" hreflang="en" href="${escape(base+"/")}"><meta property="og:site_name" content="Norwyn Health"><meta property="og:title" content="${escape(root.title)}"><meta property="og:description" content="${escape(root.desc)}"><meta property="og:locale" content="${rtl?"ar_AE":"en_US"}"><meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="${escape(base+"/share-"+lang+".png")}"><script type="application/ld+json">${json({"@context":"https://schema.org","@type":"Organization",name:"Norwyn Health",url:base,logo:base+"/mark.svg"})}</script>`:'<meta name="robots" content="noindex,nofollow">'
 return `<!doctype html>
<html lang="${lang}" dir="${rtl?"rtl":"ltr"}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer">
<title>${escape(root.title)}</title><meta name="description" content="${escape(root.desc)}">
${metadata}
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(model.mark)}">
<style>${style}</style>
<script type="text/plain" id="font-notices">${license.replaceAll("</","<\\/")}</script></head>
<body><div id="site">${root.html}</div><noscript>${rtl?"فعّلوا JavaScript لتصفّح جميع الصفحات.":"Enable JavaScript to explore all pages in this file."}</noscript>
<script id="data" type="application/json">${json(bundle)}</script>
<script id="navigation">
"use strict"
${script.replaceAll("</script","<\\/script")}
const siteData=JSON.parse(document.getElementById("data").textContent)
for(const scene of document.querySelectorAll("#site [data-scene]")){
 siteData.photography.pictures[scene.dataset.scene].src=scene.querySelector("img").getAttribute("src")
}
startReview(siteData,"${lang}")
</script></body></html>
`
}
function theme(fonts,field,css) {
 return ["DM Sans","Alexandria","Source Serif 4"].map((face,i)=>'@font-face{font-family:"'+face+'";src:url(data:font/woff2;base64,'+fonts[i].replace(/\s/g,"")+') format("woff2");font-display:swap;font-weight:100 900}').join("\n")+'\n:root{--field:url("data:image/svg+xml,'+encodeURIComponent(field)+'")}\n'+css
}


export { reviewHTML, theme }
