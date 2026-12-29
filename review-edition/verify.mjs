import { render } from "./view.mjs"
import { resolve, search, allowed } from "./navigation.mjs"
function verify(model){
 const {paths,redirects,consultations,productUse,serviceUse,sources}=model.map
 const results={pages:0,links:0,redirects:0,checks:0,documents:0,illustrated:0,placements:0}
 const failures=[]
 const check=(flag,message)=>{results.checks++;if(!flag)failures.push(message)}
 const allowedExternal=Object.values(sources).map(x=>x[1])
 const all={}
 const {topics,pictures}=model.photography
 for(const [key,pic] of Object.entries(pictures)){
  check(pic.en && /[\u0621-\u064a]/.test(pic.ar),key+" image descriptions")
  check(pic.src.startsWith("data:image/webp;base64,UklGR"),key+" embedded photo")
 }
 const skipImages=new Set(["contact","updates","specifications","privacy","terms","accessibility","openSource","security","fallback","error"])
 for(const lang of ["en","ar"]){
  for(const [id,path] of Object.entries(paths)){
   const page=render(model,lang,id)
   all[lang+"/"+id]=page
   results.pages++
   const output=page.html.replace(/src="data:image\/webp;base64,[A-Za-z0-9+/=]+"/g,'src="[embedded WebP]"')
   check(!/undefined|\[object Object\]|NaN|Offline Preview|Product Vision|NorwynOne Admin|Alpha · Admin/.test(output),id+" unresolved")
   check((output.match(/<h1[ >]/g)||[]).length===1,id+" heading")
   check(!!page.title&&!!page.desc,id+" metadata")
   const photos=[...output.matchAll(/data-scene="([a-z]+)"><img ([^>]+)>/g)]
   if(photos.length)results.illustrated++
   results.placements+=photos.length
   check(photos.length===(skipImages.has(id)?0:id==="home"?5:id==="clinical"?4:1),lang+" "+id+" image count")
   if(photos.length)check(photos[0][1]===topics[id],id+" topic image")
   for(const [,key,attributes] of photos){
    check(attributes.includes('src="[embedded WebP]"'),id+" offline image")
    check(attributes.includes('alt="'+pictures[key][lang]+'"')||(id==="home"&&attributes.includes('alt=""')),id+" localized photo description")
   }
   const ids=[...output.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
   check(new Set(ids).size===ids.length,id+" duplicate id")
   check(resolve(model,lang,"#"+(lang==="ar"?"/ar":"")+path).id===id,"bad route "+path)
   check(output.includes('href="#'+(lang==="ar"?"":"/ar")+path+'" lang="'+(lang==="ar"?"en":"ar")+'"'),id+" language")
   const tags=[]
   for(const [tag,name] of output.matchAll(/<\/?([a-z][\w-]*)\b[^>]*>/gi)){
    if(["input","br","hr","meta","img"].includes(name)||tag.endsWith("/>"))continue
    if(tag.startsWith("</")){check(tags.pop()===name,id+" unbalanced "+tag)}else{
     if(name==="a")check(!tags.includes("a"),id+" nested link")
     tags.push(name)
    }
   }
   check(tags.length===0,id+" missing end")
   if(id in model.data[lang].study.service)check(model.data[lang].study.service[id].triggers.length===3,id+" buying situations")
   if(id in model.data[lang].study.product){
    results.documents++
    check(output.includes('id="brief"')&&output.includes("data-print")&&output.includes("data-brief"),id+" technical")
   }
  }
  for(const [path,id] of Object.entries(redirects)){
   results.redirects++
   check(resolve(model,lang,"#"+(lang==="ar"?"/ar":"")+path).id===id,"redirect "+path)
  }
  const state={rev:false,corrected:true},a=render(model,lang,"home", "",state)
  check(a.quality().includes("385")&&a.quality().includes("115")&&a.quality().includes("77"),"original quality rate")
  check(a.quality(true).includes("400")&&a.quality(true).includes("100")&&a.quality(true).includes("80"),"revised rate")
  check(a.contracts().includes("$0")&&a.contracts().includes("79.8"),"revised payment")
  state.corrected=false
  check(a.contracts().includes("$300,000")&&a.contracts().includes("80.2"),"original payment")
  for(const [term,key] of Object.entries({"CMS-0057-F":"cmsBrief","HEDIS":"hedisBrief","JAWDA":"gulfBrief","RCM":"rcm","PHM":"population","NPHIES":"gulf"}))check(search(a.searchKeys,term).some(x=>x.id===key),term+" "+lang)
  const products=Object.keys(model.data[lang].study.product),services=Object.keys(model.data[lang].study.service)
  check(products.length===20&&services.length===16,"counts")
  const c=model.data[lang],d=c.study
  const pageText=id=>all[lang+"/"+id].html.split('<main id="main"')[1].split('</main>')[0]
   .replace(/<[^>]+>/g,"").replaceAll("&amp;","&").replaceAll("&lt;","<").replaceAll("&gt;",">").replaceAll("&quot;",'"')
  const uniqueCopy=(keys,records,fields)=>{
   for(const field of fields){
    const values=keys.map(id=>records[id][field])
    check(values.every(Boolean)&&new Set(values).size===keys.length,lang+" distinct "+field)
    for(const [i,k] of keys.entries())check(pageText(k).includes(values[i]),lang+" "+k+" visible "+field)
   }
  }
  check(Object.keys(paths).length===80,lang+" route count")
  for(const id of Object.keys(paths)){
   const copy=pageText(id)
   check(lang==="ar"?/[\u0621-\u064a]/.test(copy)&&!/[٠-٩%]/.test(copy):
    !/\b(?:organisations?|organisational|programme|specialise[sd]?|utilisation|optimisation|recognise[sd]?|authorisation|behaviour|modelling|health care|analyse[ds]?)\b/i.test(copy),
    lang+" terminology "+id)
  }
  check(pageText("home").includes(c.edition.heroText)&&pageText("home").includes(d.servicesBody),lang+" corporate introduction")
  const groups=model.map.families
  check(groups.length===6&&groups.filter(g=>g.id!=="care").flatMap(g=>g.items).length===18&&
    groups.find(g=>g.id==="care").items.join(",")==="ehr,patient",lang+" core and clinical groups")
  for(const g of groups.filter(g=>["intelligence","data"].includes(g.id))){
   check(pageText(g.page).includes(d.family[g.id].example)&&pageText("products").includes(d.family[g.id].lead),lang+" module workflow "+g.id)
  }
  uniqueCopy(products,d.product,["question","problem","fields","interfaceScope","match","exception","control","prepare","configure"])
  uniqueCopy(products,c.offering,["acceptance"])
  uniqueCopy(services,d.service,["tech","model","deliveryMode","signoff"])
  for(const id of products){
   check(c.offering[id].points.length===4,lang+" four capabilities "+id)
   check(all[lang+"/"+id].html.includes("#interest-"+id+'"'),lang+" product inquiry "+id)
  }
  check(model.map.disciplines.length===7,lang+" service groups")
  for(const id of services){
   check(model.map.disciplines.filter(g=>g.items.includes(id)).length===1,lang+" service group "+id)
   check(all[lang+"/"+id].html.includes("#interest-"+id+'"'),lang+" service inquiry "+id)
  }
  const to=k=>"#"+(lang==="ar"?"/ar":"")+paths[k]
  for(const id of model.map.audiences){
   const focus=model.map.markets[id].focus
   check(focus.length===3&&pageText(id).includes(d.journey[id]),lang+" buyer outcomes "+id)
   for(const [product,service] of focus)check(products.includes(product)&&services.includes(service)&&
    [product,service].every(k=>all[lang+"/"+id].html.includes('href="'+to(k)+'"')),lang+" buyer links "+id)
  }
  check(d.implementation.length===7&&d.implementation.every(([h,b])=>pageText("planning").includes(b)),lang+" seven stages")
  check(c.faq.slice(0,6).every(t=>pageText("planning").includes(t.answer)),lang+" implementation FAQ")
  check(d.pages.technical.parts.length>=6&&d.pages.technical.parts.every(([,b])=>pageText("technical").includes(b)),lang+" integration guide")
  check(d.pages.partner.parts.length===6&&all[lang+"/partner"].html.includes(to("contact")+"#partnership"),lang+" partnership route")
  check(render(model,lang,"contact","partnership").html.includes('value="partner" selected'),lang+" partnership form")
  check(c.edition.workSamples.population.rows.map(r=>r[0]).join(",")==="100,20,80",lang+" reconciled outreach")
  for(const k of Object.keys(productUse)){
   check(products.filter(id=>allowed(model.map,id,k,"all","all")).length===productUse[k].length,"products for "+k)
   check(services.filter(id=>allowed(model.map,id,k,"all","all")).length===serviceUse[k].length,"services for "+k)
  }
  check(products.filter(k=>allowed(model.map,k,"all","all","consult")).length===consultations.length,"consultation")
 }
 for(const [key,page] of Object.entries(all)){
  for(const m of page.html.matchAll(/<a [^>]*href="([^"]+)"/g)){
   results.links++
   const dest=m[1]
   if(allowedExternal.includes(dest))continue
   const {id,lang,anchor}=resolve(model,key.substring(0,2),dest),target=all[lang+"/"+id]
   check(dest.startsWith("#/")&&id!=="error"||dest.includes("/page-not-found/"),"destination "+dest)
   if(anchor&&id!=="contact")check(target.html.includes('id="'+anchor+'"'),key+" missing anchor "+dest)
   if(anchor&&id==="contact"&&anchor.startsWith("interest-"))check(target.html.includes('value="'+anchor.slice(9)+'"'),key+" inquiry "+dest)
  }
 }
 if(failures.length)throw Error(failures.length+" failures "+JSON.stringify(failures.slice(0,20)))
 return results
}


export { verify }
