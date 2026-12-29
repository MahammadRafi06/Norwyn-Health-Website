function render(model,lang,id,anchor="",state={}) {
const {data,map,mark}=model,{families,practices,paths,consultations,sources,audiences,reading,markets,related}=map
const c=data[lang],x=c.offering,v=c.edition,d=c.study,u=c.corp,ar=lang==="ar",other=ar?"en":"ar",pick=(a,b)=>ar?b:a
const enc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")
const txt=s=>{if(s===undefined||s===null)throw Error("Missing copy "+id)
 const out=enc(s).replaceAll("\n","<br>")
 return ar?out.replace(/&(?:amp|quot|gt|lt);|NorwynOne(?: (?:Healthcare Intelligence|Risk Adjustment|Prior Authorization|Value-Based Contracts|Data Intake|FHIR Validator|Data Exchange|Care Management|Population Health|Chart Retrieval|Price Transparency|Revenue Cycle|Payment Integrity|Cost of Care|[a-zA-Z]+))?|Norwyn Health|[A-Za-z][A-Za-z0-9®.-]*(?: [A-Z][A-Za-z0-9®.-]*)*|\$?\d+(?:[,.]\d+)*(?:٪)?/g,a=>a.startsWith("&")?a:'<bdi dir="ltr">'+a+'</bdi>'):out}
const names={home:u.home,audiences:u.audiences,products:u.products,services:u.services,resources:u.resources,company:u.company,contact:u.contact,us:v.us,gulf:v.gulf,platform:v.platform,controls:u.security,specifications:c.specs.title,planning:u.planning,updates:c.history,clinical:u.clinical,qualityExample:u.qualityExample,error:c.errTitle,fallback:c.contact.offline}
const descriptions={audiences:u.audienceIntro,products:u.productIntro,services:u.serviceIntro,resources:u.resourceIntro,company:v.aboutLead,contact:v.contactIntro,us:v.usDesc,gulf:v.gulfDesc,platform:v.platformDesc,controls:u.controlDesc,specifications:c.specs.summary,planning:u.planningDesc,updates:c.historyLead,clinical:u.clinicalDesc,qualityExample:u.qualityExampleDesc,error:c.errBody,fallback:c.contact.fallback}
for(const f of families){names[f.page]=u[f.id];descriptions[f.page]=d.family[f.id].lead}
const title=k=>x[k]?.label||d.pages[k]?.title||names[k]||c.legal[k]?.title
const desc=k=>x[k]?.desc||d.pages[k]?.lead||descriptions[k]||c.legal[k]?.summary||""
const name=k=>x[k]?.product?ar?title(k)+" · "+x[k].product:x[k].product:title(k)
const url=(k,hash="",l=lang)=>{if(!paths[k])throw Error("Missing url "+k);return "#"+(l==="ar"?"/ar":"")+paths[k]+(hash?"#"+hash:"")}
const arrow='<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const svg=(p,cls="symbol")=>'<svg class="'+cls+'" aria-hidden="true" viewBox="0 0 24 24"><path d="'+p+'"/></svg>'
const pic=i=>svg(["M4 20V4h10l5 5v4M14 4v5h5M8 12h5M8 16h2M13 18l3 3 6-7","M9 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8ZM2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4a4 4 0 0 1 0 8m2 3q4 1 4 6","M3 3v18h18M7 17v-4m6 4V9m6 8V4","M4 6h16v14H4zM7 6V3h10v3M8 15l3-3 3 2 3-4","M4 6c0-5 16-5 16 0S4 11 4 6v12c0 5 16 5 16 0V6M4 12c0 5 16 5 16 0","M2 12h5l3-8 4 16 3-8h5"][i%6])
const a=(k,label=title(k),cls="",hash="")=>`<a class="${cls}" href="${url(k,hash)}">${txt(label)}${cls.includes("link")||cls.includes("btn")?arrow:""}</a>`
const link=(k,l)=>a(k,l,"link")
const el=(tag,s,cls="")=>`<${tag} class="${cls}">${txt(s)}</${tag}>`
const p=s=>s?el("p",s):"",sub=s=>el("div",s,"eyebrow"),h2=s=>el("h2",s),h3=s=>el("h3",s)
const logo=`<a class="brand" dir="ltr" lang="en" href="${url("home")}">${mark}<span>Norwyn Health<sup>™</sup></span></a>`
const groups=(ar?[0,1,4,3,2,5]:[0,1,2,3,4,5]).map(i=>({...families[i],i,items:i===0&&ar?["measure","retrieval","riskAdjustment","stars"]:families[i].items}))
const products=groups.flatMap(g=>g.items),services=practices.flatMap(g=>g.items)
const articles=ar?["gulfBrief","hedisBrief","cmsBrief"]:map.sourceKeys
const regions=ar?["gulf","us"]:["us","gulf"]
const articleGroups=[{id:"regulatory",items:articles},...reading]
const regionLinks=()=>`<div class="regions">${regions.map(k=>a(k)).join("")}</div>`
const links=keys=>`<div class="links">${keys.map(k=>link(k)).join("")}</div>`
const groupOf=k=>groups.find(g=>g.items.includes(k))
const practice=k=>practices.find(g=>g.items.includes(k))
const pathTitle=k=>consultations.includes(k)?d.consult:d.demo
const ask=k=>a("contact",k==="services"||services.includes(k)?u.serviceAction:consultations.includes(k)?u.salesAction:k==="contact"?u.contact:c.demo,"btn",k==="contact"?"contact":k==="demo"?"request-a-demo":"interest-"+k)
const breadcrumb=parent=>`<nav class="crumb" aria-label="${enc(u.navPath)}">${a("home")}${parent?[parent].flat().map(k=>arrow+a(k)).join(""):""}</nav>`
const {topics,pictures}=model.photography
const photo=(key,style="feature",priority=false)=>{
 const image=pictures[key]
 if(!image)throw Error("Missing photo for "+id)
 const alt=style==="teaser"?"":image[lang]
 return `<span class="scene ${style}" data-scene="${key}"><img width="${image.width}" height="${image.height}" alt="${enc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async" src="${image.src}"></span>`
}
const mast=(parent,head=title(id),lead=desc(id),extra="")=>{
 const text=breadcrumb(parent)+el("h1",head)+p(lead)+extra
 const scene=topics[id]
 if(!scene)return `<header class="mast"><div class="wrap">${text}</div></header>`
 return `<header class="mast illustrated"><div class="wrap"><div class="mast-copy">${text}</div>${photo(scene,"feature",true)}</div></header>`
}
const columns=(heading,items,lead="",more="")=>`<section class="wrap split"><div>${h2(heading)}${p(lead)}${more}</div><div class="notes">${items.map(([h,b],i)=>`<section><span class="num" aria-hidden="true">${String(i+1).padStart(2,"0")}</span>${h3(h)}${p(b)}</section>`).join("")}</div></section>`
const info=rows=>`<dl>${rows.map(([term,body])=>`<div>${el("dt",term)}${el("dd",body)}</div>`).join("")}</dl>`
const listing=(keys,compact=false)=>`<div class="list">${keys.map(k=>`<a href="${url(k)}" data-key="${k}"><div>${h3(x[k]?.product&&!ar?name(k):title(k))}${x[k]?.product&&ar?el("small",x[k].product):""}${x[k]?.product?el("small",pathTitle(k)):sources[k]?el("small",d.date):""}</div>${compact?"":p(desc(k))}${arrow}</a>`).join("")}</div>`
const see=(keys,heading=d.learn)=>`<section class="more"><div class="wrap"><div class="sectionHead">${h2(heading)}${heading===u.insightHeading?link("resources",u.allResources):""}</div><div class="cards${id==="home"&&heading===u.insightHeading?" stories":""}">${[...new Set(keys.map(k=>map.retired[k]||k))].filter(k=>paths[k]&&k!==id).slice(0,3).map(k=>`<a href="${url(k)}">${id==="home"&&heading===u.insightHeading?photo(topics[k],"teaser"):""}${sources[k]?sub(d.date):""}${h3(name(k))}${p(desc(k))}${arrow}</a>`).join("")}</div></div></section>`
const close=()=>`<section class="closing"><div class="wrap"><div>${h2(v.cta)}${p(v.ctaText)}</div><div class="actions">${ask("contact")}${link("pilot",d.seePlan)}</div></div></section>`
const familiesList=(full=false)=>`<section class="wrap pad families"><div class="sectionHead">${h2(u.productHeading)}${link("products",u.exploreAll)}</div><div class="cards">${groups.map(g=>`<div><a href="${url(g.page)}">${pic(g.i)}${h3(u[g.id])}${p(v.familyNotes[g.i])}${arrow}</a>${full?g.items.map(k=>a(k)).join(""):""}</div>`).join("")}</div>${link("platform",v.viewPlatform)}</section>`
const quality=(rev=state.rev!==false)=>{
 const q=u.measureDemo,n=500,count=rev?400:385,rate=count/n*100
 return `<section class="proof" id="comparison" aria-label="${d.screen}">${sub(d.screen)}${h2(d.labs)}<div class="tabs" role="group" aria-label="${q.version}">${q.versions.map((s,i)=>`<button type="button" data-revise="${i}" aria-pressed="${i===+rev}">${txt(s)}</button>`).join("")}</div><div aria-live="polite" aria-atomic="true"><div class="meter"><div class="ring"><svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="49"/><circle cx="55" cy="55" r="49" transform="rotate(-90 55 55)" pathLength="100" stroke-dasharray="${rate} 100"/></svg><strong dir="ltr">${rate}${ar?"٪":"%"}</strong></div>${info(q.labels.map((label,i)=>[label,[n,count,n-count][i]]))}</div>${p(rev?d.changed:d.qualityCopy)}</div>${link(id==="qualityExample"?"rateGuide":"qualityExample",d.proofLink)}</section>`
}
const contracts=()=>{
 const revised=!!state.corrected,rate=revised?79.8:80.2,budget=12000000,spent=11400000,savings=budget-spent,payment=rate>=80?savings*.5:0,money=n=>"$"+n.toLocaleString("en-US")
 return `<section class="contract" id="settlement"><div class="wrap split"><div>${sub(v.illustration)}${h2(v.proofTitle)}${p(v.proofText)}${p(v.termsLead)}${link(id==="contracts"?"settlementGuide":"contracts")}</div><div class="settle"><div class="tabs" role="group" aria-label="${v.versions}">${[v.first,v.second].map((s,i)=>`<button type="button" data-correct="${i}" aria-pressed="${i===+revised}">${txt(s)}</button>`).join("")}</div><div aria-live="polite" aria-atomic="true">${info([[v.budget,money(budget)],[v.actual,money(spent)],[v.savings,money(savings)],[v.rate,String(rate)+(ar?"٪":"%")],[v.payout,money(payment)]])}${p(revised?v.explainB:v.explainA)}</div></div></div></section>`
}
const standards=()=>`<section class="standards"><div class="wrap split"><div>${h2(d.standards)}${p(d.standardsBody)}${link("controls")}</div>${info([[d.clinicalStandard,"FHIR R4 · HL7 v2"],[d.transactions,"X12 · 834, 837, 835"],[d.measures,"CQL · MeasureReport"],[d.terminology,"LOINC · SNOMED CT"]])}</div></section>`
const home=()=>`<section class="hero welcome"><div class="wrap"><div class="intro">${regionLinks()}<h1>${txt(v.heroA)} <span>${txt(v.heroB)}</span></h1>${p(v.heroText)}<div class="actions">${a("products",v.products,"btn")}${a("services",v.services,"btn outline")}</div></div>${photo(topics.home,"feature",true)}</div></section>
<section class="wrap divisions" aria-label="${d.both}">${["platform","services"].map((k,i)=>`<a href="${url(k)}">${pic(i?4:2)}<div>${h2(d[k])}${p(d[k+"Body"])}</div>${arrow}</a>`).join("")}</section>
<section class="band"><div class="wrap">${h2(u.audiences)}${audiences.map(k=>link(k)).join("")}</div></section>
<section class="wrap split intro-example"><div>${sub(u.measureDemo.eyebrow)}${h2(u.measureDemo.heading)}${p(u.measureDemo.body)}${link("measure")}</div>${quality()}</section>
${familiesList()}${contracts()}
<section class="wrap split"><div>${sub(v.engage)}${h2(v.servicesTitle)}${p(u.serviceIntro)}${link("services",u.seeAll)}${photo(topics.services,"editorial")}</div><div class="stack">${practices.map(g=>`<a href="${url("services",g.id)}">${h3(u[g.label])}${p(u[g.intro])}${arrow}</a>`).join("")}</div></section>
${columns(d.expect,d.principles,"",links(["company","partner"]))}${standards()}${see(regions,v.allRegions)}${see(articles,u.insightHeading)}${close()}`
const diagram=entries=>`<ol class="flow">${entries.map(([h,b,k],i)=>`<li>${sub("0"+(i+1))}${h3(h)}${p(b)}${k?link(k):""}${i<entries.length-1?arrow:""}</li>`).join("")}</ol>`
const block=(title,content,key="")=>`<section class="wrap pad"${key?' id="'+key+'"':""}>${h2(title)}${content}</section>`
const platform=()=>mast("products",v.platformTitle,v.platformLead,link("products",v.products))+block(d.overviewArch,p(v.flowLead)+diagram(d.architecture.slice(0,4).map((a,i)=>[...a,["integration","validation","measure","population"][i]]))+'<div class="note">'+h3(d.controls)+p(d.architecture[4][1])+link("controls")+'</div>')+familiesList(true)+see(["technical","pilot","evaluation"])
const family=g=>{const r=d.family[g.id];return mast("products",u[g.id],r.lead,link("platform"))+block(d.flow,diagram([[d.inputs,r.source],[d.process,r.action],[d.outputs,r.result]]))+block(["intelligence","data"].includes(g.id)?d.modules:d.apps,listing(g.items)+`<div class="note">${h3(d.explore)}${p(r.example)}${links(r.related)}</div>`)+see(["technical","evaluation","pilot"])}
const article=(parts,rail=u.index,extra="",after="")=>`<article class="wrap split reading"><aside>${h2(rail)}${parts.map(([h],i)=>a(id,h,"","part-"+i)).join("")}${extra}</aside><div class="body">${parts.map(([h,b,k],i)=>`<section id="part-${i}">${h2(h)}${p(b)}${k||""}</section>`).join("")}${after}</div></article>`
const fieldRows=(k)=>{const z=x[k],q=d.product[k];return [[d.owner,z.users],[d.inputs,z.source],[d.fields,q.fields],[d.interfaces,q.interfaceScope],[d.trace,q.match],[d.exchange,q.exception],[d.outputs,z.result],[d.check,z.acceptance],[d.deployment,q.control]]}
const brief=(k)=>`<section id="brief" class="wrap split brief"><div><div class="onlyprint">${logo}${h2(name(k))}</div>${sub(d.support)}${h2(d.integration)}<div class="actions"><button type="button" class="btn" data-brief>${txt(d.document)}${arrow}</button><button type="button" class="reset" data-print>${txt(d.pdf)}</button>${link("technical")}</div></div><div>${info(fieldRows(k))}${p(d.scope)}${links(localContext(k))}</div></section>`
const localContext=k=> {
 if(k==="stars"||k==="riskAdjustment")return ["us","controls"]
 if(k==="authorization"||k==="exchange")return ar?["gulf","cmsBrief","controls"]:["cmsBrief","us","controls"]
 if(k==="measure")return ar?["gulfBrief","hedisBrief","controls"]:["hedisBrief","gulfBrief","controls"]
 return ["controls",regions[0]]
}
const product=k=>{
const z=x[k],q=d.product[k],g=groupOf(k),example=v.workSamples[k]
return `<header class="hero product"><div class="wrap"><div>${breadcrumb(["products",g.page])}${ar?sub(z.product):""}${el("h1",ar?title(k):z.product)}${p(z.lead)}<div class="actions">${ask(k)}${a(k,d.support,"link","brief")}</div><small class="availability">${txt(d.available)}</small></div><div class="proof">${photo(topics[k],"context",true)}${sub(d.focus)}${h2(q.question)}${info([[d.owner,z.users],[v.inputs,z.source],[v.outputs,z.result]])}</div></div></header>
<nav class="anchors" aria-label="${v.productNav}"><div class="wrap">${[["benefits",u.functions],["example",v.example],["brief",d.support],["adoption",v.implementation]].map(([key,l])=>a(k,l,"",key)).join("")}</div></nav>
<div id="benefits">${columns(z.priority,z.points,[q.problem,k==="population"?c.intended:q.evaluationNote].filter(Boolean).join(" "),g.id==="intelligence"||g.id==="data"?link(g.page):"")}</div>
<div id="example">${k==="contracts"?contracts():`<section class="example"><div class="wrap split"><div>${sub(d.scenario)}${h2(z.caseTitle)}</div><div>${p(z.take)}${example?info(example.rows.map(([val,lab])=>[lab,val]))+p(example.body):""}${ask(k)}</div></div></section>`}</div>
${k==="measure"?'<div class="wrap split"><div>'+h2(u.measureDemo.heading)+p(u.measureDemo.body)+'</div>'+quality()+"</div>":""}
${brief(k)}${k==="ehr"?columns(d.clinicalUse,c.faq.slice(6).map(t=>[t.q,t.answer])):""}
<section class="wrap split" id="adoption"><div>${sub(v.implementation)}${h2(v.project)}${k==="measure"?link("pilot",d.seePlan):link("planning")}</div><div>${info([[v.preparation,q.prepare],[v.configure,q.configure],[v.fit,z.acceptance]])}${links(k==="measure"?["planning","evaluation"]:["evaluation","technical"])}</div></section>
${see([g.page,...(related[k]||[]),"platform","services"],u.further)}`
}


const select=(key,label,options,selected="all")=>`<label for="${key}">${txt(label)}<select id="${key}" name="${key}">${options.map(([k,s])=>`<option value="${enc(k)}"${k===selected?" selected":""}>${enc(s)}</option>`).join("")}</select></label>`
const directory=software=>{
const groupsHere=software?groups:map.disciplines
const filters=select("audience",u.filter,[["all",u.all],...audiences.map(k=>[k,title(k)])])+select("area",software?u.familyFilter:u.serviceNav,[["all",software?u.allAreas:d.serviceAll],...groupsHere.map(g=>[g.id,software?u[g.id]:d.discipline[g.id]])])+(software?select("mode",d.engagement,[["all",d.any],["demo",d.demo],["consult",d.consult]]):"")
return mast(null,software?u.suiteTitle:u.serviceHeading,software?u.productIntro:u.serviceLead,software?links(["platform","evaluation"]):"")+`<div class="wrap pad directory">${software?p(d.eligibility):""}<form class="filters">${filters}<button class="reset" type="reset">${txt(u.clearFilter)}</button></form><div class="counter" aria-live="polite">${txt(u.countLabel)} · <output>${software?products.length:services.length}</output></div>${groupsHere.map(g=>`<section class="collection" id="${software?"area-"+g.id:g.id}" data-group="${g.id}">${software?(g.id==="care"?sub(d.separate):"")+'<h2>'+link(g.page)+'</h2>'+(["intelligence","data"].includes(g.id)?p(d.family[g.id].lead):""):h2(d.discipline[g.id])}${listing(g.items)}</section>`).join("")}</div>`+(software?see(["pilot","technical","planning"]):block(u.fieldExamples,u.sampleCase.map((s,i)=>`<details class="faq"><summary>${txt(s.title)}</summary>${p(s.question)}<ol>${s.steps.map(t=>el("li",t)).join("")}</ol>${link(i?"coordination":"claims")}</details>`).join("")))+close()
}
const service=k=>{
const z=x[k],s=d.service[k],g=map.disciplines.find(row=>row.items.includes(k))
return mast("services",z.label,z.lead,ask(k))+article([[d.start,"","<ul>"+s.triggers.map(t=>el("li",t)).join("")+"</ul>"],...z.points,[v.delivery,z.delivery],[d.systems,s.tech],[s.model,s.deliveryMode],[d.accept,s.signoff],[v.illustration,z.take ]],d.discipline[g.id],a("services",u.seeAll,"link",g.id),ask(k))+see([map.serviceProducts[k],...(related[k]||[]),...g.items,"planning","evaluation"],u.moreProducts)
}
const buyer=k=>{
 const z=x[k],m=markets[k],key=m.example,priority=k==="agencies"?"gulf":regions[0]
 const notes=z.points.map(([h,b],i)=>[h,b,links(m.focus[i])])
 notes.push([d.programs,d.journey[k],links(k==="agencies"?["gulf","gulfBrief"]:k==="payers"?(ar?["gulf","gulfBrief","us"]:["us","hedisBrief","cmsBrief"]):[priority,"gulfBrief"])])
 return mast("audiences",z.label,z.lead,'<div class="actions">'+ask("demo")+ask("services")+'</div>')+article([...notes,[u.questions,z.take]],u.needs,links(["evaluation","pilot"]))+columns(u.projectExample,[[u[key+"ExampleTitle"],u[key+"ExampleBody"]]],v.illustration,links(m.links))+see(k==="payers"?["value","analytics","integration"]:k==="providers"?["clinicalSystems","integration","support"]:["governance","strategy","rollout"],v.relatedServices)+close()
}
const destinations={hedisBrief:["measure","programme","us"],cmsBrief:["authorization","integration","us"],gulfBrief:["gulf","programme","validation"],careers:["company","platform","services"],pilot:["technical","partner","controls"],partner:["pilot","evaluation","company"],evaluation:["products","pilot","technical"],technical:["platform","specifications","controls"]}
const page=k=>{
 const r=d.pages[k],source=sources[k]
 return mast(source?"resources":["partner","careers"].includes(k)?"company":"products",r.title,r.lead,source?sub("Norwyn Health · "+d.date):k==="partner"?a("contact",d.getStarted,"btn","partnership"):ask("contact"))+article(r.parts,u.index,"",source?`<section class="note">${h3(d.source)}<a class="link" href="${source[1]}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">${enc(source[0])}</bdi>${arrow}</a></section>`:"")+see(destinations[k])
}
const contact=()=>{
const topic=anchor.startsWith("interest-")?anchor.slice(9):anchor==="request-a-demo"?"demo":"general"
const selected=map.retired[topic]||topic
const mode=anchor==="partnership"?"partner":selected==="services"||services.includes(selected)?"service":selected==="demo"||products.includes(selected)?"product":"general"
const f=c.contact
return mast(null,v.contactTitle,v.contactIntro)+`<div class="wrap split"><div>${h2(u.selectTopic)}${p(f.preview)}${p(f.hint)}${link("privacy")}</div>
<div><form id="inquiry" class="inquiry" autocomplete="off" novalidate><div class="wide">${select("kind",u.serviceMode,[["general",u.contactTab],["product",u.productChoice],["service",u.serviceChoice],["partner",d.partnership]],mode)}</div>
<div class="wide" id="product-topic" ${mode==="product"?"":"hidden"}>${select("targetProduct",u.product,[["demo",u.general],...products.map(k=>[k,name(k)])],selected)}</div>
<div class="wide" id="service-topic" ${mode==="service"?"":"hidden"}>${select("targetService",u.service,[["services",u.serviceGeneral],...services.map(k=>[k,title(k)])],selected)}</div>
<p class="wide" id="topic-help" aria-live="polite"></p>
${Object.entries(f.fields).map(([key,[label]])=>`<label class="${key==="message"?"wide":""}">${txt(label)}${key==="message"?'<textarea rows="4" name="message" maxlength="1000"></textarea>':'<input maxlength="150" type="'+(key==="email"?"email":"text")+'" name="'+key+'" '+(key==="country"?"":"required")+'>'}<small role="alert"></small></label>`).join("")}<button class="btn wide" type="submit">${txt(u.contactButton)}${arrow}</button></form>
<section id="summary" hidden>${el("h2",f.confirmation)}${p(f.receiptText)}<pre></pre><div class="actions"><button class="btn" type="button" data-save>${txt(d.save)}</button><button type="button" class="reset" data-again>${txt(f.again)}</button></div></section></div></div>`
}
function main(){
 if(id==="home")return home()
 if(id==="platform")return platform()
 if(id==="products"||id==="services")return directory(id==="products")
 if(groupOf(id))return product(id)
 if(practice(id))return service(id)
 const f=groups.find(g=>g.page===id)
 if(f)return family(f)
 if(id in d.pages)return page(id)
 if(audiences.includes(id))return buyer(id)
 if(id==="audiences")return mast(null)+block(v.role,listing(audiences))+columns(d.route,audiences.map(k=>[title(k),x[k].take]),"",links(["products","services"]))+see(regions,v.allRegions)+close()
 if(id==="company")return mast(null,v.companyTitle,v.aboutLead,ask("contact"))+columns(v.howWork,x.company.points,x.company.take,links(["platform","services"]))+columns(d.teamTitle,d.team,"",links(["partner","careers"]))+see(regions,v.allRegions)+see(["controls","pilot","planning"])+close()
 if(id==="contact")return contact()
 if(id==="us"||id==="gulf"){
 const us=id==="us",keys=us?["measure","riskAdjustment","integration"]:["automation","programme","exchange"]
 return mast("audiences",us?v.usTitle:v.gulfTitle,desc(id),ask("contact"))+article(v.regionData[id].map(([h,b],i)=>[h,b,link(keys[i])]),v.regionScope,p(v.regionalDisclaimer))+see(us?["hedisBrief","cmsBrief"]:["gulfBrief","qualityExample"],d.programs)+see(audiences,v.role)
 }
 if(id==="resources")return mast(null)+articleGroups.map(g=>block(g.id==="regulatory"?d.regulatory:u[g.id],listing(g.items),"area-"+g.id)).join("")
 if(id==="updates")return mast("products")+familiesList(true)+see(["planning","technical","controls"])
 if(id==="planning")return mast("products")+article(d.implementation.map(([h,b],i)=>[h,b,link(d.implementationLinks[i])]),d.steps,link("pilot",d.seePlan))+block(c.questions,c.faq.slice(0,6).map(({q,answer})=>`<details class="faq"><summary>${txt(q)}</summary>${p(answer)}</details>`).join(""))+see(["pilot","technical","ehr"])
 if(id==="controls")return mast("company")+columns(d.advisory,d.trust,d.trustIntro,link("security"))+article(c.essays.map(e=>[e.heading,e.body]),c.built,p(c.techLead))+see(["technical","specifications","privacy"])
 if(id==="specifications")return mast("products",c.specs.title,c.specs.summary,link("technical"))+c.specs.sections.map(s=>block(s.title,info(s.rows))).join("")+see(["technical","controls","planning"])
 if(id==="clinical")return mast("resources",title(id),desc(id),ask("ehr"))+article(c.chapters.slice(0,4).map((s,i)=>[map.times[["reception","visit","dispense","patient"][i]]+" · "+s.heading,s.body,sub(s.place)+(i?photo(["","chart","dispensing",topics.patient][i],"chapter"):"")]),d.scenario)+see(["ehr","patient","clinicalSystems"])
 if(id==="qualityExample")return mast("resources")+'<div class="wrap split"><div>'+h2(u.measureDemo.heading)+p(u.measureDemo.body)+'</div>'+quality()+'</div>'+columns(d.review,c.qualityRows)+see(["measure","population","rateGuide"])
 if(id in c.legal)return mast(null)+article(c.legal[id].sections.map(s=>[s.heading,s.body]),u.privacy,links(Object.keys(c.legal).filter(k=>k!==id)))
 if(id in x){
 const z=x[id]
 return mast("resources",z.label,z.lead)+article([...z.points,...(z.worked?[[u.worked,z.worked]]:[]),[u.check,z.take]])+(id==="settlementGuide"?contracts():"")+see(related[id]||articles)
 }
 return mast(null,title(id),desc(id),link(id==="fallback"?"contact":"home"))
}
const menu=(key,content)=>`<details class="menu"><summary>${txt(title(key))}${svg("M5 9l7 7 7-7","chev")}</summary><div class="drop"><div class="wrap"><div>${h2(title(key))}${link(key)}${key==="products"?link("platform"):""}</div><div class="entries">${content}</div></div></div></details>`
const menuList=keys=>keys.map(k=>a(k)).join("")
const menuBlock=(k,label,explain,hash="")=>`<a href="${url(k,hash)}">${el("strong",label)}${p(explain)}</a>`
const header=`<a class="skip" href="${url(id,"main")}">${txt(c.skip)}</a><header id="top" class="top"><div class="wrap">${logo}
<button type="button" class="hamb" aria-expanded="false" aria-controls="primary" aria-label="${enc(u.main)}">${svg("M3 6h18M3 12h18M3 18h18")}</button>
<nav id="primary" aria-label="${enc(u.main)}">${menu("audiences",menuList([...audiences,...regions]))}${menu("products",groups.map(g=>menuBlock(g.page,u[g.id],g.items.map(k=>title(k)).join(" · "))).join(""))}${menu("services",practices.map(g=>menuBlock("services",u[g.label],u[g.intro],g.id)).join(""))}${menu("resources",articleGroups.map(g=>menuBlock("resources",g.id==="regulatory"?d.regulatory:u[g.id],g.items.map(k=>title(k)).join(" · "),"area-"+g.id)).join(""))}${menu("company",menuList(["company","controls","partner","careers","evaluation","planning","pilot","technical","contact"]))}${a("contact",u.contact,"btn mobile-contact")}</nav>
<div class="tools"><button class="search" type="button" aria-haspopup="dialog" aria-label="${enc(u.searchLabel)}">${svg("M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0ZM15 15l6 6")}</button><a class="lang" href="${url(id,anchor,other)}" lang="${other}">${ar?"EN":"العربية"}</a>${a("contact",u.contact,"btn")}</div>
</div></header>
<dialog aria-labelledby="searchTitle"><div class="sectionHead"><h2 id="searchTitle">${txt(u.searchLabel)}</h2><button type="button" aria-label="${enc(u.close)}" class="dismiss">×</button></div><input type="search" dir="auto" id="query" maxlength="140" placeholder="${enc(u.searchInput)}" aria-label="${enc(u.searchLabel)}"><div id="matches" aria-live="polite"></div></dialog>`
const foot=`<footer><div class="wrap"><div class="sectionHead">${logo}${a(id,c.footer.back,"","top")}</div><nav aria-label="${enc(u.footer)}">${[["audiences",[...audiences,...regions]],["products",["platform",...groups.map(f=>f.page),"updates"]],["services",[]],["resources",articles],["company",["company","controls","careers","partner","contact"]]].map(([key,items])=>`<div>${a(key)}${key==="services"?practices.map(g=>a("services",u[g.label],"",g.id)).join(""):menuList(items)}</div>`).join("")}</nav><p>${txt(c.footer.availability)}</p><div class="fine"><bdi dir="ltr">© 2026 Norwyn Health</bdi>${menuList(Object.keys(c.legal))}</div></div></footer>`
return {html:header+'<main id="main" tabindex="-1">'+main()+'</main>'+foot,title:id==="home"?c.title:name(id)+" | Norwyn Health",desc:id==="home"?c.description:desc(id),quality,contracts,listing,searchKeys:Object.keys(paths).filter(k=>!["home","error","fallback"].includes(k)).map(k=>({id:k,name:name(k),desc:desc(k),words:[map.synonyms[k],data[other].offering[k]?.label,x[k]?.lead,d.pages[k]?.parts.flat().join(" "),data[other].study.pages[k]?.parts.flat().join(" "),data[other].offering[k]?.desc, ...(d.service[k]?.triggers||[]),d.service[k]?.tech,d.product[k]?.interfaceScope,d.product[k]?.match,d.product[k]?.prepare,d.service[k]?.model,k==="planning"?d.implementation.flat().join(" "):"",k==="specifications"?c.specs.sections.flatMap(a=>a.rows.flat()).join(" "):""].filter(Boolean).join(" ")}))}
}


export { render }
