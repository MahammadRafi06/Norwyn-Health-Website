import { mkdir, readFile, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import * as site from "../src/content/site.ts"
import { buildModel } from "./model.mjs"
import { reviewHTML, theme } from "./document.mjs"
import { loadPhotography } from "./photography.mjs"
import { verify } from "./verify.mjs"

const here = new URL(".",import.meta.url)
const read = (path,encoding="utf8") => readFile(new URL(path,here),encoding)
const copy = async lang => JSON.parse(await read("../src/content/"+lang+".json"))
const names = ["paths","families","practices","audiences","reading","markets","productUse",
  "serviceUse","serviceProducts","related","synonyms","times"]
const map = structuredClone(Object.fromEntries(names.map(k=>[k,site[k]])))
// This filter belongs to the historic review files only.
map.consultations = ["stars","riskAdjustment","retrieval","careManagement","authorization","enterprise",
  "medicalCost","network","pharmacy","pricing","integrity","rcm","exchange"]
const model = buildModel(await copy("en"),await copy("ar"),map)
model.mark = await read("../public/mark.svg")
model.photography = await loadPhotography(path=>readFile(new URL(path,here)))
const faces = ["dmsans","alexandria","sourceserif"]
const fonts = await Promise.all(faces.map(f=>read("../public/fonts/"+f+".woff2","base64")))
const licenses = await Promise.all(faces.map(f=>read("../public/fonts/"+f+"-OFL.txt")))
const style = theme(fonts,await read("../public/photos/field.svg"),await read("screen.css")+"\n"+await read("photography.css"))
const source = async path=>(await read(path)).split("\nexport {")[0]
const script = await source("view.mjs")+await source("navigation.mjs")
const target = process.argv.includes("--artifacts") ? new URL("../artifacts/",here) : here
await mkdir(target,{recursive:true})
const result = verify(model)
console.log("Bilingual review checks",result)
for(const lang of ["en","ar"]){
  const file = new URL("Norwyn-Health-Nextjs-"+lang.toUpperCase()+".html",target)
  const html = reviewHTML(model,lang,style,licenses.join("\n"),script)
  for(const [name,image] of Object.entries(model.photography.pictures)){
    const offset=html.indexOf(image.src)
    if(offset<0||html.indexOf(image.src,offset+1)!==-1)throw Error("Expected one local copy of "+name)
  }
  if(process.argv.includes("--verify")){
    if(html!==await readFile(file,"utf8"))throw Error("Regenerate "+fileURLToPath(file))
  } else {
    await writeFile(file,html)
  }
  console.log(fileURLToPath(file))
}
