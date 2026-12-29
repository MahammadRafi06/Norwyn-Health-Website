import { render } from "./view.mjs"
import { resolve, search, allowed } from "./navigation.mjs"
function verify(model){
 const {paths,redirects,consultations,productUse,serviceUse,sources}=model.map
 const results={pages:0,links:0,redirects:0,checks:0,documents:0}
 const failures=[]
 const check=(flag,message)=>{results.checks++;if(!flag)failures.push(message)}
 const allowedExternal=Object.values(sources).map(x=>x[1])
 const all={}
 for(const lang of ["en","ar"]){
  for(const [id,path] of Object.entries(paths)){
   const page=render(model,lang,id)
   all[lang+"/"+id]=page
   results.pages++
   const output=page.html
   check(!/undefined|\[object Object\]|NaN|Offline Preview|Product Vision|NorwynOne Admin|Alpha · Admin/.test(output),id+" unresolved")
   check((output.match(/<h1[ >]/g)||[]).length===1,id+" heading")
   check(!!page.title&&!!page.desc,id+" metadata")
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
