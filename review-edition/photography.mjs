// The same editorial photograph accompanies each topic in both languages.
// Keys point to existing project WebP files. No product screenshots, endorsements,
// or individual identities are inferred from these illustrative scenes.
const library = {
  software: ["Two software specialists examine an issue at a shared workstation.", "مختصّان في البرمجيات يراجعان مشكلة على شاشة مشتركة."],
  development: ["A developer reviews code at a workstation beside a window.", "مطوّر يراجع الشيفرة البرمجية في مكتبه بجوار النافذة."],
  analysis: ["An analyst studies a report on a monitor.", "محلّل يراجع تقريراً على شاشة الحاسوب."],
  benefits: ["Two colleagues review a document alongside a laptop.", "زميلان يراجعان مستنداً بجوار حاسوب محمول."],
  reporting: ["Two colleagues check a printed report together.", "موظفان يدقّقان معاً في تقرير مطبوع."],
  finance: ["A finance specialist and a clinician discuss a document.", "مختصّ مالي يناقش مستنداً مع طبيبة."],
  regional: ["Two planners compare locations on a map.", "مختصّان في التخطيط يقارنان المواقع على خريطة."],
  informatics: ["A clinician and a technology specialist review information on a monitor.", "طبيبة ومختصّ في تقنية المعلومات يراجعان بيانات على شاشة الحاسوب."],
  outreach: ["A care coordinator makes a follow-up call.", "منسّقة رعاية تجري اتصالاً للمتابعة."],
  chart: ["A clinician enters notes on a tablet.", "ممارس صحي يدوّن ملاحظات على جهاز لوحي."],
  rounds: ["Two clinicians consult a shared tablet during rounds.", "ممارسان صحيّان يراجعان معلومات على جهاز لوحي خلال الجولة السريرية."],
  provider: ["Two members of a care team discuss a case with a tablet in hand.", "عضوان في فريق الرعاية يناقشان حالة بالاستعانة بجهاز لوحي."],
  home: ["A patient checks a phone at home.", "مريضة تتفقّد هاتفها في المنزل."],
  inventory: ["A pharmacy team member scans a medicine package.", "موظّف في الصيدلية يمسح الرمز على عبوة دواء."],
  dispensing: ["A barcode is scanned on a medicine box before dispensing.", "مسح الرمز الشريطي على عبوة الدواء قبل صرفها."],
  diagnostics: ["A laboratory specialist works at an analyzer.", "أخصائي مختبر يعمل على جهاز التحاليل."],
  samples: ["A laboratory worker selects a specimen tube from a rack.", "أحد أفراد فريق المختبر يختار أنبوب عيّنة من الحامل."],
  automation: ["Automated pipettes prepare a tray of laboratory samples.", "ماصّات آلية تحضّر مجموعة من العيّنات في المختبر."],
  cloud: ["An engineer checks a device between rows of servers.", "مهندس يفحص جهازاً بين صفوف الخوادم."],
  badge: ["A staff member presents an access card to a reader.", "موظّف يمرّر بطاقة الدخول على القارئ."],
  rates: ["Colleagues compare figures in a printed chart.", "زملاء يقارنون الأرقام في رسم بياني مطبوع."],
  claims: ["A claims specialist reviews a case at her workstation.", "مختصّة في المطالبات تراجع حالة على حاسوبها."]
}

const topics = {
  home:"software", company:"finance", audiences:"software",
  products:"analysis", platform:"informatics", services:"development", resources:"analysis",
  us:"benefits", gulf:"reporting", payers:"claims", providers:"provider", agencies:"regional",

  "family-quality":"reporting", "family-populationCare":"provider",
  "family-intelligence":"software", "family-finance":"benefits",
  "family-data":"cloud", "family-care":"rounds",

  measure:"informatics", stars:"rates", riskAdjustment:"benefits", retrieval:"chart",
  population:"outreach", careManagement:"rounds", authorization:"claims",
  enterprise:"analysis", medicalCost:"reporting", network:"regional", pharmacy:"inventory",
  contracts:"finance", pricing:"rates", integrity:"software", rcm:"claims",
  intake:"cloud", validation:"development", exchange:"diagnostics", ehr:"chart", patient:"home",

  strategy:"benefits", programme:"diagnostics", risk:"reporting", value:"finance",
  revenue:"rates", analytics:"analysis", governance:"badge", integration:"informatics",
  engineering:"software", automation:"claims", claims:"benefits", testing:"development",
  clinicalSystems:"informatics", coordination:"outreach", rollout:"cloud", support:"software",

  qualityExample:"samples", clinical:"provider", modernizationGuide:"cloud",
  fileGuide:"development", settlementGuide:"rates", rateGuide:"diagnostics",
  hedisBrief:"automation", cmsBrief:"reporting", gulfBrief:"informatics",
  planning:"benefits", controls:"badge", technical:"cloud", pilot:"samples",
  evaluation:"reporting", partner:"finance", careers:"development"
}

export async function loadPhotography(read) {
  const pictures = {}
  for (const [key,[en,ar]] of Object.entries(library)) {
    const file=await read("../public/photos/"+key+".webp")
    if(file.toString("ascii",8,12)!=="WEBP")throw Error("Invalid WebP "+key)
    const [width,height]=key==="provider"?[1536,1024]:[760,504]
    pictures[key]={en,ar,width,height,src:"data:image/webp;base64,"+file.toString("base64")}
  }
  return {topics,pictures}
}
