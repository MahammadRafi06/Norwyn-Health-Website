// The offline build concatenates view.mjs and this script in one scope.
/* global render */
function resolve(model,start,hash){
 const {paths,redirects}=model.map
 const [path,rawAnchor=""]=hash.replace(/^#/,"").split("#")
 const lang=path?(path.startsWith("/ar/")?"ar":"en"):start
 const local=path?(lang==="ar"?path.slice(3):path):"/"
 const normalized=local.endsWith("/")?local:local+"/"
 const id=Object.keys(paths).find(k=>paths[k]===normalized)||redirects[normalized]||"error"
 const anchor=/^[a-zA-Z0-9_-]{0,90}$/.test(rawAnchor)?rawAnchor:""
 return {lang,id,anchor}
}
function search(items,query){
 const norm=s=>s.toLowerCase().normalize("NFKD").replace(/[\p{M}\u0640]/gu,"").replace(/[-_.,/،]/g," ").replace(/norwyn\s+one/g,"norwynone").trim()
 const phrase=norm(query)
 if(!phrase)return items.filter(x=>["products","services","measure","controls","contact"].includes(x.id))
 const tokens=phrase.split(/\s+/)
 return items.map(item=>{
 const [t,w,b]=[item.name,item.words,item.desc].map(norm)
 const score=tokens.every(s=>[t,w,b].some(v=>v.includes(s)))?(t.includes(phrase)?20:0)+tokens.reduce((n,s)=>n+(t.includes(s)?8:w.includes(s)?4:1),0):0
 return {...item,score}
 }).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,12)
}
function allowed(map,key,market,area,mode){
 const product=map.families.find(g=>g.items.includes(key)),group=product||map.disciplines.find(g=>g.items.includes(key))
 if(!group)return false
 if(market!=="all"&&!(product?map.productUse:map.serviceUse)[market]?.includes(key))return false
 if(area!=="all"&&group.id!==area)return false
 return mode==="all"||(mode==="consult")===map.consultations.includes(key)
}
function startReview(model,start){
 const app=document.querySelector("#site"),$=s=>app.querySelector(s),all=s=>[...app.querySelectorAll(s)]
 const state={}
 let current="",view
 function closeNav(){
  all(".menu[open]").forEach(x=>x.open=false)
  $(".hamb").setAttribute("aria-expanded","false")
  $("#primary").classList.remove("shown")
 }
 function change(focus=true){
  const {lang,id,anchor}=resolve(model,start,location.hash)
  let next=lang+"/"+id
  if(next!==current||id==="contact"){
   current=next
   state.rev=true
   state.corrected=false
   view=render(model,lang,id,anchor,state)
   document.documentElement.lang=lang
   document.documentElement.dir=lang==="ar"?"rtl":"ltr"
   document.title=view.title
   document.querySelector('meta[name="description"]').content=view.desc
   app.innerHTML=view.html
   wire(lang)
  }else{
   closeNav()
   if($("dialog").open)$("dialog").close()
   $(".lang").setAttribute("href","#"+(lang==="en"?"/ar":"")+model.map.paths[id]+(anchor?"#"+anchor:""))
   if($(".filters")&&anchor)$(".filters").reset()
  }
  const target=document.getElementById(anchor)
  if(target){
   if(!target.hasAttribute("tabindex"))target.tabIndex=-1
   target.focus({preventScroll:true})
   target.scrollIntoView()
  }else{
   if(focus)$("#main").focus({preventScroll:true})
   scrollTo(0,0)
  }
 }
 function wire(lang){
  const c=model.data[lang],m=model.map,u=c.corp
  const dialog=$("dialog")
  $(".hamb").onclick=e=>{
   const open=e.currentTarget.getAttribute("aria-expanded")==="true"
   closeNav()
   if(!open){e.currentTarget.setAttribute("aria-expanded","true");$("#primary").classList.add("shown")}
  }
  all(".menu").forEach(b=>b.addEventListener("toggle",()=>{if(b.open)all(".menu[open]").forEach(a=>{if(b!==a)a.open=false})}))
  const results=()=>{
   const q=$("#query").value
   const rows=search(view.searchKeys,q)
   const caption=document.createElement("p")
   caption.textContent=rows.length?q?u.results+" · "+rows.length:u.suggestions:u.noMatch
   const el=$("#matches")
   el.replaceChildren(caption)
   el.insertAdjacentHTML("beforeend",view.listing(rows.length?rows.map(i=>i.id):["products","services","contact"],true))
  }
  $(".search").onclick=()=>{closeNav();results();dialog.showModal();$("#query").focus()}
  $(".dismiss").onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog&&e.clientX!==0){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
  dialog.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();dialog.close()}else if(e.key==="Enter"&&e.target===$("#query")&&!e.isComposing){e.preventDefault();$("#matches a")?.click()}}
  $("#query").oninput=results
  if($(".filters")){
   const form=$(".filters")
   function update(){
    let n=0
    all(".directory [data-key]").forEach(el=>{
     el.hidden=!allowed(m,el.dataset.key,$("#audience").value,$("#area").value,$("#mode")?.value||"all")
     if(!el.hidden)n++
    })
    all(".collection").forEach(el=>el.hidden=!el.querySelector("[data-key]:not([hidden])"))
    $(".counter output").textContent=n?String(n):c.study.noresults
   }
   form.onchange=update
   form.onsubmit=e=>e.preventDefault()
   form.onreset=()=>queueMicrotask(update)
  }
  if($("#inquiry")){
   const form=$("#inquiry"),f=c.contact
   let draft=""
   const kind=$("#kind"),product=$("#targetProduct"),service=$("#targetService")
   function help(){
    $("#product-topic").hidden=kind.value!=="product"
    $("#service-topic").hidden=kind.value!=="service"
    const d=c.study
    const prompt=kind.value==="partner"?d.partnershipHint:
      kind.value==="service"?d.service[service.value]?.model||u.serviceAsk:
      kind.value==="product"?d.product[product.value]?.question||u.formIntro:u.contactLead
    const context=kind.value==="service"&&d.service[service.value]?d.service[service.value].deliveryMode:
      kind.value==="product"&&d.product[product.value]?d.product[product.value].prepare:""
    const hint=$("#topic-help")
    hint.textContent=prompt+(context?" "+context:"")
    const choice=kind.value==="product"?"interest-"+product.value:kind.value==="service"?"interest-"+service.value:kind.value==="partner"?"partnership":"contact"
    $(".lang").setAttribute("href","#"+(lang==="en"?"/ar":"")+m.paths.contact+"#"+(choice==="interest-demo"?"request-a-demo":choice))
   }
   kind.onchange=help;product.onchange=help;service.onchange=help;help()
   form.onsubmit=e=>{
    e.preventDefault()
    const fields=[]
    let first=null
    for(const [key,[label,hint]] of Object.entries(f.fields)){
     const input=form.elements.namedItem(key)
     const invalid=!input.checkValidity()||(input.required&&!input.value.trim())
     input.setAttribute("aria-invalid",String(invalid))
     const alert=input.parentElement.querySelector("small")
     alert.id="error-"+key
     alert.textContent=invalid?hint:""
     input.setAttribute("aria-describedby",alert.id)
     if(invalid&&!first)first=input
     if(input.value.trim())fields.push(label+"\n"+input.value.trim())
    }
    if(first){first.focus();return}
    const target=kind.value==="service"?service:kind.value==="product"?product:kind
    draft=["Norwyn Health",target.selectedOptions[0].textContent,...fields].join("\n\n")
    $("#summary pre").textContent=draft
    $("#summary").hidden=false;form.hidden=true
    $("#summary h2").tabIndex=-1;$("#summary h2").focus()
   }
   $("[data-save]").onclick=()=>{
    const file=document.createElement("a")
    file.href=URL.createObjectURL(new Blob([draft],{type:"text/plain;charset=utf-8"}))
    file.download="Norwyn-Health-"+lang+".txt";file.click()
    setTimeout(()=>URL.revokeObjectURL(file.href),2000)
   }
   $("[data-again]").onclick=()=>{form.reset();draft="";$("#summary pre").textContent="";$("#summary").hidden=true;form.hidden=false;help();kind.focus()}
  }
 }
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!$("dialog").open){
   const b=$(".menu[open]")
   if(b){b.open=false;b.querySelector("summary").focus()}
   else if($("#primary").classList.contains("shown")){closeNav();$(".hamb").focus()}
  }
 })
 document.addEventListener("focusin",e=>{if(!e.target.closest(".top"))closeNav()})
 app.addEventListener("click",e=>{
  const btn=e.target.closest("button"),link=e.target.closest("a")
  if(!e.target.closest(".top"))closeNav()
  if(link&&link.getAttribute("href")?.startsWith("#/")&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   if($("dialog").open)$("dialog").close()
   e.preventDefault()
   if(link.hash===location.hash)change()
   else location.hash=link.hash
   return
  }
  if(!btn)return
  if(btn.hasAttribute("data-print"))window.print()
  if(btn.hasAttribute("data-brief")){
   const lang=document.documentElement.lang
   const doc=document.implementation.createHTMLDocument(view.title)
   doc.documentElement.lang=lang
   doc.documentElement.dir=document.documentElement.dir
   for(const selector of ["meta[charset]",'meta[name="viewport"]',"style","#font-notices"]){
    const src=document.querySelector(selector)
    if(src)doc.head.append(src.cloneNode(true))
   }
   const block=$("#brief").cloneNode(true)
   block.querySelectorAll("button,a.link,.links,.actions").forEach(el=>el.remove())
   block.querySelector(".onlyprint").className="brief-name"
   block.querySelector(".brand").removeAttribute("href")
   const content=doc.createElement("main")
   content.append(block)
   doc.body.append(content)
   const license=doc.createElement("style")
   license.textContent=".brief{display:block;padding-block:45px}.brief h2{margin:24px 0}.brief-name h2{font-family:var(--sans)}.brief p{margin-top:20px}@media print{.brief{padding:0}.brief h2{margin:12pt 0}}"
   doc.head.append(license)
   const save=document.createElement("a")
   save.href=URL.createObjectURL(new Blob(["<!doctype html>",doc.documentElement.outerHTML],{type:"text/html;charset=utf-8"}))
   save.download="NorwynOne-"+current.split("/")[1]+"-"+lang+".html"
   save.click()
   setTimeout(()=>URL.revokeObjectURL(save.href),2000)
  }
  if(btn.hasAttribute("data-revise")){
   const v=btn.dataset.revise
   state.rev=v==="1"
   $("#comparison").outerHTML=view.quality(state.rev)
   $('[data-revise="'+v+'"]').focus({preventScroll:true})
  }
  if(btn.hasAttribute("data-correct")){
   const v=btn.dataset.correct
   state.corrected=v==="1"
   $("#settlement").outerHTML=view.contracts()
   $('[data-correct="'+v+'"]').focus({preventScroll:true})
  }
 })
 window.addEventListener("hashchange",()=>change())
 change(false)
}


export { startReview, resolve, search, allowed }
