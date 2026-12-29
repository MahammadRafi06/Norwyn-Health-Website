import { applyEditorial } from "./editorial.mjs"
function buildModel(en,ar,map) {
  const data={en,ar}
  const {paths,practices,serviceProducts,synonyms,families}=map
  const retired={enrolment:"claims",members:"engineering",authorisation:"automation",access:"coordination",operations:"clinicalSystems",identity:"governance",networks:"governance",diagnostics:"integration"}
  const ids=families.flatMap(f=>f.items)
  const grouped=practices.map(g=>({...g,items:g.items.filter(k=>!(k in retired))}))
  const audienceServices={payers:"programme risk claims value automation analytics integration governance engineering testing strategy rollout support",providers:"clinicalSystems coordination revenue programme value integration analytics governance engineering automation testing rollout support strategy",agencies:"programme integration governance analytics automation engineering testing rollout support strategy"}
  const names={measure:"Quality",stars:"Stars",riskAdjustment:"Risk Adjustment",retrieval:"Chart Retrieval",population:"Population Health",careManagement:"Care Management",authorization:"Prior Authorization",enterprise:"Analytics",medicalCost:"Cost of Care",network:"Network",pharmacy:"Pharmacy",contracts:"Value-Based Contracts",pricing:"Price Transparency",integrity:"Payment Integrity",rcm:"Revenue Cycle",intake:"Data Intake",validation:"FHIR Validator",exchange:"Data Exchange",ehr:"EHR",patient:"Patient"}
  const brands=Object.fromEntries(ids.map(k=>[en.offering[k].product,"NorwynOne "+names[k]]))
  const sourceKeys=["hedisBrief","cmsBrief","gulfBrief"]
  const sources={
    hedisBrief:["NCQA · HEDIS ECDS","https://www.ncqa.org/resources/hedis-electronic-clinical-data-systems-ecds-reporting/"],
    cmsBrief:["CMS · CMS-0057-F","https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f"],
    gulfBrief:["Department of Health – Abu Dhabi · Muashir","https://www.doh.gov.ae/en/programs-initiatives/muashir/muashir-abudhabi"]
  }
  const sNames={rollout:["NorwynOne Implementation & Cloud Migration","تطبيق NorwynOne والترحيل السحابي"],clinicalSystems:["EHR & Clinical Operations","السجل الصحي والعمليات السريرية"],coordination:["Patient Access & Care Coordination","الوصول إلى الرعاية وتنسيقها"],claims:["Claims, Enrollment & Benefits","المطالبات والتسجيل والمنافع"]}
  const old={...paths}
  const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")
  for(const k in retired){
    const target=retired[k]
    synonyms[target]+=" "+synonyms[k]
    delete paths[k]
  }
  for(const k in paths)paths[k]=paths[k].replace("/resources/","/insights/")
  for(const k in names)paths[k]="/products/"+slug(names[k])+"/"
  for(const k of grouped.flatMap(g=>g.items))paths[k]="/services/"+slug(sNames[k]?.[0]||en.offering[k].label)+"/"
  for(const f of families){f.page="family-"+f.id;paths[f.page]="/products/families/"+slug(en.corp[f.id])+"/"}
  Object.assign(paths,{payers:"/who-we-serve/payers/",controls:"/company/trust-and-security/",planning:"/products/implementation/",updates:"/products/guides/",hedisBrief:"/insights/hedis-ecds-transition/",cmsBrief:"/insights/prior-authorization-apis/",gulfBrief:"/insights/abu-dhabi-quality-reporting/",evaluation:"/products/evaluation/",pilot:"/products/pilot/",partner:"/company/design-partners/",careers:"/company/careers/",technical:"/products/technical-evaluation/"})
  const redirects=Object.fromEntries(Object.keys(old).filter(k=>old[k]!==paths[k]).map(k=>[old[k],retired[k]||k]))
  Object.assign(synonyms,{hedisBrief:"HEDIS NCQA MY2029 ECDS dQM",cmsBrief:"CMS-0057-F CMS prior authorization FHIR",gulfBrief:"JAWDA Muashir DOH جودة مؤشر أبوظبي",careers:"jobs employment وظائف التوظيف",partner:"early access design partnerships شركاء",technical:"API reference measure inventory CQL",riskAdjustment:synonyms.riskAdjustment+" CMS-HCC"})
  for(const [lang,c] of Object.entries(data)){
    const ar=lang==="ar",x=c.offering,u=c.corp,v=c.edition,d=c.study={pages:{},service:{},product:{},family:{}}
    const pair=(a,b)=>ar?b:a
    function rows(input,fn){for(const line of input.trim().split("\n")){const [key,...parts]=line.split("|");if(parts.length%2)throw new Error(line);fn(key,...parts.filter((_,i)=>i%2===Number(ar)))}}
    for(const k in retired){const child=x[k];x[retired[k]].points.push([child.label,child.points[0][1]]);delete x[k]}
    for(const k in sNames)x[k].label=sNames[k][Number(ar)]
    for(const k in names)if(!ar)x[k].label=names[k]
    x.rollout.lead=pair("Norwyn configures NorwynOne and migrates existing applications around critical service windows. A rehearsal tests data reconciliation, access, and recovery before the switch.","نهيئ NorwynOne وننقل التطبيقات القائمة وفق متطلبات استمرارية الخدمة. ونختبر مطابقة البيانات والصلاحيات والاستعادة قبل التحويل.")
    x.measure.lead=pair("NorwynOne Quality calculates clinical quality measures and connects each reported rate to the eligible population, supporting records, and applicable rules.","يحتسب NorwynOne Quality مؤشرات الجودة السريرية ويربط كل نسبة بالفئة المستوفية للشروط والسجلات الداعمة والقواعد المعتمدة.")
    x.population.lead=pair("NorwynOne Population Health turns results from NorwynOne Quality into patient groups and outreach priorities. Care teams track who needs follow-up, who owns the next step, and what changed.","يحوّل NorwynOne Population Health نتائج NorwynOne Quality إلى فئات سكانية وأولويات للتواصل. تتابع فرق الرعاية المرضى المحتاجين للمتابعة والمسؤول عن كل خطوة وما طرأ من تغيير.")
    x.payers.lead=pair("Medicare Advantage, Medicaid, and commercial plans need to explain why quality, cost, or risk results change. Norwyn connects the reported numbers to eligibility, claims, and clinical evidence.","تحتاج شركات التأمين إلى تفسير تغيّر مؤشرات الجودة والتكلفة والمخاطر حسب وثيقة التأمين والشبكة. تربط Norwyn النتائج ببيانات الأهلية والمطالبات والأدلة السريرية.")
    c.legal.openSource.sections[1].body=pair("NorwynOne EHR, NorwynOne Patient, and their administrative tools are built on Medplum, an open-source platform licensed under the Apache License 2.0.","يعتمد NorwynOne EHR وNorwynOne Patient وأدوات إدارتهما على منصة Medplum المفتوحة المصدر والمرخّصة بموجب Apache License 2.0.")
    c.legal.privacy.sections[0].body=pair("The inquiry form prepares a draft on your device. No entries are submitted or stored by Norwyn. You decide whether to save a copy.","يُعدّ نموذج التواصل مسودة على جهازكم. لا تتلقى Norwyn المدخلات ولا تحتفظ بها. يمكنكم اختيار حفظ نسخة محلية.")
    c.legal.accessibility.sections[2].body=pair("Use the skip link, native controls, and browser zoom to navigate the site. Testing with screen reader users is still required.","يمكن استخدام رابط تجاوز التنقّل والأزرار الأصلية وتكبير المتصفح. ما زالت المراجعة مع مستخدمي قارئات الشاشة مطلوبة.")
    u.measureDemo.labels[2]=pair("Open Gaps","فجوات مفتوحة")
    v.heroText=pair("Norwyn Health builds software and modernizes the systems health plans and providers use to manage quality, care, and cost. Our teams connect reported results to the records and rules behind them.","تطوّر Norwyn Health البرمجيات وتحدّث الأنظمة التي تعتمد عليها شركات التأمين ومؤسسات الرعاية لإدارة الجودة والرعاية والتكلفة. ونربط النتائج المعلنة بالسجلات والقواعد التي استندت إليها.")
    v.servicesTitle=pair("Consulting & Engineering","الاستشارات والهندسة الرقمية")
    v.cta=pair("What Would You Like to Evaluate?","ما الذي ترغبون في تقييمه؟")
    v.ctaText=pair("Choose a product demonstration or discuss a project on your existing systems.","اختاروا عرضاً لأحد المنتجات أو ناقشوا معنا مشروعاً يخص أنظمتكم الحالية.")
    c.contact.preview=pair("Prepare a draft on this device. No details are sent to Norwyn.","أعدّوا مسودة على جهازكم. لن تُرسل أي بيانات إلى Norwyn.")
    c.contact.fallback=c.contact.preview
    u.qualityExample=ar?"أثر نتائج المختبر في معدل الجودة":"How 15 Lab Results Changed a Quality Rate"
    u.qualityExampleDesc=ar?"تغيّرت النسبة المسجّلة من 77٪ إلى 80٪ بعد إضافة نتائج مختبر تخص الفترة ذاتها.":"The reported rate rose from 77% to 80% when an additional laboratory file arrived for the same reporting period."
    c.historyLead=pair("Compare clinical, financial, and data products and open a technical brief for the applications on your shortlist.","قارنوا بين المنتجات السريرية والمالية ومنتجات البيانات وراجعوا الموجز التقني للتطبيقات المختارة.")
    x.rollout.desc=pair("NorwynOne configuration, workload migration, and service continuity.","تهيئة NorwynOne وترحيل الأنظمة واستمرارية الخدمة.")
    x.claims.desc=pair("Coverage, benefit configuration, and claims payment.","التغطية وتهيئة المنافع وسداد المطالبات.")
    x.clinicalSystems.desc=pair("Clinical documentation, orders, and operational handoffs.","التوثيق السريري والأوامر وتنسيق العمليات.")
    x.coordination.desc=pair("Scheduling, referrals, and patient follow-up.","المواعيد والإحالات ومتابعة المرضى.")
    x.governance.desc=pair("Patient identity, provider network data, and responsibility for access.","هوية المريض وبيانات شبكات مقدّمي الخدمة ومسؤوليات الوصول.")
    x.automation.desc=pair("Prior authorization, document routing, and exception review.","الموافقات المسبقة وتوجيه الوثائق ومراجعة الاستثناءات.")
    c.legal.openSource.summary=pair("Trademarks, selected software components, and font licenses used by Norwyn Health.","العلامات التجارية ومكوّنات برمجية مختارة وتراخيص الخطوط التي تستخدمها Norwyn Health.")
    d.document=pair("Download Brief","تنزيل الموجز")
    d.technicalScope=pair("Project scope","نطاق المشروع")
    d.available=pair("Confirm product availability and implementation scope for your market.","تحقّقوا من توافر المنتج ونطاق تنفيذه في سوقكم.")
    d.resources=pair("Implementation & Procurement","التنفيذ والمشتريات")
    d.searchExtra=pair("Search by product, standard, or program.","ابحثوا حسب المنتج أو المعيار أو البرنامج.")
    delete c.media


    rows(`date|December 28, 2026|28 ديسمبر 2026
source|Official Guidance|المرجع الرسمي
review|What to Verify|ما ينبغي التحقق منه
both|Software & Services|البرمجيات والخدمات
platform|NorwynOne Software|برمجيات NorwynOne
platformBody|Use the same clinical evidence to report quality, plan outreach, and review contract performance.|استفيدوا من الأدلة السريرية ذاتها في تقارير الجودة ومتابعة المرضى ومراجعة أداء العقود.
services|Healthcare IT Services|خدمات تقنية المعلومات الصحية
servicesBody|Bring our consultants and engineers into a project on your existing systems, with or without a NorwynOne implementation.|استعينوا باستشاريينا ومهندسينا في مشروعات أنظمتكم القائمة، سواء اعتمدتم NorwynOne أم لم تعتمدوه.
expect|What to Expect from Norwyn|ما الذي يميّز العمل مع Norwyn؟
standards|Standards & Trust|المعايير والثقة
standardsBody|Quality measurement uses FHIR R4 and CQL. Interface design depends on the systems and standards each trading partner uses.|يعتمد قياس الجودة على FHIR R4 وCQL. ويتحدّد تصميم الواجهات حسب أنظمة الشركاء ومعاييرهم.
clinicalStandard|Clinical exchange|تبادل البيانات السريرية
transactions|Payer transactions|معاملات التأمين
measures|Measure logic|قواعد القياس
terminology|Clinical terminology|المصطلحات السريرية
modules|Modules|الوحدات
apps|Applications in This Family|تطبيقات المجموعة
flow|Data Flow|تدفّق البيانات
controls|Governance Across Layers|الحوكمة على مستوى المنصة
overviewArch|Reference Architecture|البنية المرجعية
inputs|Inputs|المدخلات
process|Processing|المعالجة
outputs|Results|النتائج
integration|Integration & Data Requirements|متطلبات التكامل والبيانات
support|Technical Brief|الموجز التقني
pdf|Print or Save as PDF|طباعة أو حفظ بصيغة PDF
focus|Business Question|سؤال الأعمال
interfaces|Interface Scope|نطاق الربط
fields|Key Fields|الحقول الأساسية
check|Validation Check|اختبار التحقق
owner|Teams Involved|الفرق المعنية
deployment|Deployment & Controls|النشر والضوابط
deploymentBody|Compare private cloud, in-country hosting, and on-premises deployment. Confirm identity integration, data location, audit access, retention, and recovery requirements during design.|قارنوا بين السحابة الخاصة والاستضافة داخل الدولة والنشر المحلي. حدّدوا متطلبات الهوية وموقع البيانات والوصول إلى سجلات التدقيق والاحتفاظ والاستعادة عند التصميم.
scope|Confirm interface versions, licensed content, availability, and deployment scope for your market. References to a program or standard do not imply certification.|تحقّقوا من إصدارات الواجهات والمحتوى المرخّص والتوافر ونطاق النشر في سوقكم. الإشارة إلى برنامج أو معيار لا تعني الحصول على اعتماد.
start|When to Engage Us|متى تستعينون بنا؟
systems|Systems & Standards in Scope|الأنظمة والمعايير المعنية
engagement|Evaluation Path|مسار التقييم
any|All Evaluation Options|كل خيارات التقييم
demo|Product Demonstration|عرض المنتج
consult|Specialist Consultation|استشارة متخصصة
eligibility|The evaluation path describes how to explore each product. Confirm availability and scope for your market with Norwyn.|يبيّن مسار التقييم كيف تتعرّفون على كل منتج. يرجى التأكد من التوافر والنطاق في سوقكم مع Norwyn.
teamTitle|The Teams Behind an Implementation|الفرق المعنية بالتطبيق
lead|How We Work|كيف نعمل
clinicalUse|Clinical Operations|العمليات السريرية
advisory|Governance & Procurement|الحوكمة والمشتريات
trustIntro|Start with the proposed deployment. Agree on the documents, tests, and decisions needed before production.|ابدؤوا ببيئة النشر المقترحة، واتّفقوا على المستندات والاختبارات والقرارات اللازمة قبل التشغيل.
screen|Illustrative Calculation|مثال حسابي توضيحي
labs|Diabetes Testing|فحوص السكري
qualityCopy|15 completed tests were missing from the original file. The care stayed the same.|لم يظهر في الملف الأصلي 15 فحصاً أُجريت بالفعل. لم تتغيّر الرعاية المقدّمة.
changed|15 additional lab results raised the reported rate by three percentage points.|أضاف المختبر 15 نتيجة فارتفعت النسبة المسجّلة بثلاث نقاط مئوية.
proofLink|Trace the Change|تتبّع التغيّر
programs|Program Context|البرامج المحلية
serviceAll|All Service Areas|كل مجالات الخدمة
learn|Further Reading|للمزيد من المعلومات
guide|Evaluation Guide|دليل التقييم
scenario|Illustrative Scenario|سيناريو توضيحي
seePlan|Explore a 90-Day Pilot|استعرضوا تجربة لمدة 90 يوماً
save|Save Draft|حفظ المسودة
topic|Topic|الموضوع
regulatory|Policy & Reporting|السياسات والتقارير
noresults|No matches. Try a different selection.|لا توجد نتائج. جرّبوا خيارات أخرى.
previous|Back|رجوع`,(k,s)=>d[k]=s)
    rows(`principles|Clinical evidence behind each rate|أدلة سريرية لكل نسبة|See which records, rules, and reporting periods explain the result.|راجعوا السجلات والقواعد والفترات التي استندت إليها النتيجة.
principles|A financial view of quality|الأثر المالي للجودة|Test how a change in performance affects a contract settlement before sign-off.|اختبروا أثر تغيّر الأداء على تسوية العقد قبل اعتمادها.
principles|A place for existing systems|الاستفادة من الأنظمة القائمة|Choose software, consulting, or an engineering team to extend the platforms you already use.|اختاروا برمجيات أو استشارات أو فريقاً هندسياً لتطوير منصاتكم الحالية.
principles|An agreed acceptance test|اختبار قبول متّفق عليه|Set the reference data, expected outcome, and review owner before the pilot starts.|حدّدوا البيانات المرجعية والنتيجة المتوقعة ومسؤول المراجعة قبل التجربة.
architecture|Source Systems|الأنظمة المصدرية|Payer files, clinical records, lab results, and partner feeds|ملفات التأمين والسجلات السريرية ونتائج المختبر وبيانات الشركاء
architecture|Intake & Validation|الاستقبال والتحقق|File totals, agreed CSV mappings, FHIR R4 profiles, and terminology checks|مجاميع الملفات وخرائط CSV وملفات FHIR R4 والتحقق من المصطلحات
architecture|Quality Engine|محرك الجودة|CQL rules, eligible populations, exclusions, and evidence|قواعد CQL والفئات المؤهلة والاستبعادات والأدلة
architecture|Business Applications|تطبيقات الأعمال|MeasureReport, outreach lists, and contract thresholds|تقارير MeasureReport وقوائم التواصل وحدود الأداء في العقود
architecture|Governance Across Layers|الحوكمة على مستوى المنصة|Identity, permissions, record history, and approval of corrections|الهوية والصلاحيات وسجل التغييرات واعتماد التصحيحات
team|Clinical & Quality Leads|مسؤولو الجودة والرعاية|Define the eligible population and review exceptions with the reporting team.|يحدّدون الفئات المؤهلة ويراجعون الاستثناءات مع فريق التقارير.
team|Data & Engineering Leads|مسؤولو البيانات والهندسة|Reconcile source records, document interfaces, and test corrections.|يطابقون السجلات ويوثّقون الواجهات ويختبرون التصحيحات.
team|Delivery & Operations Leads|مسؤولو التنفيذ والتشغيل|Plan cutover, agree on support responsibilities, and rehearse recovery.|يخطّطون للتحويل ويحدّدون مسؤوليات الدعم ويختبرون الاستعادة.
trust|Hosting & Data Residency|الاستضافة وإقامة البيانات|Map where primary records, backups, support logs, and exports reside. Document who administers each environment.|حدّدوا مواقع السجلات والنسخ الاحتياطية وسجلات الدعم والتصدير والمسؤول عن كل بيئة.
trust|Identity & Access|الهوية والصلاحيات|Review the identity provider, privileged roles, approval workflow, and procedure for revoking access.|راجعوا مزوّد الهوية والأدوار المميزة ومسار الاعتماد وآلية سحب الصلاحيات.
trust|Audit & Retention|التدقيق والاحتفاظ|Verify a sample access log, the history of a corrected record, retention periods, and a deletion request.|تحقّقوا من سجل وصول نموذجي وتاريخ التصحيح ومدد الاحتفاظ وآلية طلب الحذف.
trust|Business Continuity|استمرارية الأعمال|Agree on recovery objectives and inspect evidence from a representative restore test.|اتّفقوا على أهداف الاستعادة وراجعوا نتائج اختبار عملي.
trust|Incident Response|الاستجابة للحوادث|Define escalation contacts, notification expectations, and the evidence required to close an incident.|حدّدوا جهات التصعيد ومتطلبات الإخطار والأدلة اللازمة لإغلاق الحادث.
`,(k,a,b)=>(d[k]??=[]).push([a,b]))
    rows(`quality|Quality and risk teams need to separate clinical changes from differences in the reporting evidence.|تحتاج فرق الجودة والمخاطر إلى التمييز بين تغيّر الرعاية واختلاف الأدلة المتاحة.|Eligibility, claims, chart evidence|الأهلية والمطالبات والسجلات|Measure rules and risk models|قواعد القياس ونماذج المخاطر|Rates, risk scores, and exceptions|المعدلات ودرجات المخاطر والاستثناءات
populationCare|Care teams need a clear next step for each patient after a gap is identified.|تحتاج فرق الرعاية إلى تحديد الخطوة التالية لكل مريض بعد اكتشاف فجوة.|Quality results and care history|نتائج الجودة وتاريخ الرعاية|Segmentation and assignment|التصنيف والتكليف|Outreach lists and follow-up status|قوائم التواصل وحالة المتابعة
intelligence|Finance and network leaders need to explain changes in spending across populations and providers.|تحتاج فرق المالية والشبكات إلى تفسير تغيّر الإنفاق بين الفئات ومقدّمي الخدمة.|Paid claims and enrollment|المطالبات المسدّدة والتسجيل|Cohorts and cost drivers|الفئات ومسببات التكلفة|Financial and network comparisons|المقارنات المالية وأداء الشبكة
finance|Contracting teams need a common record of what was billed, allowed, and paid.|تحتاج فرق التعاقد إلى سجل موحّد للمبالغ المفوترة والمعتمدة والمدفوعة.|Contracts, rates, and claims|العقود والتعرفة والمطالبات|Reconciliation and review|المطابقة والمراجعة|Settlements and payment exceptions|التسويات واستثناءات السداد
data|Data teams need to find incomplete and conflicting records before a downstream report uses them.|تحتاج فرق البيانات إلى رصد السجلات الناقصة والمتعارضة قبل استخدامها في التقارير.|Files and partner interfaces|الملفات وواجهات الشركاء|Mapping and profile validation|المواءمة والتحقق من المواصفات|Accepted records and correction lists|السجلات المقبولة وقوائم التصحيح
care|Clinicians and patients need a consistent record of the visit and the agreed next step.|يحتاج الأطباء والمرضى إلى سجلّ متّسق للزيارة والخطوة التالية.|Appointments and clinical history|المواعيد والتاريخ السريري|Documentation and review|التوثيق والمراجعة|Visit summaries and follow-up|ملخصات الزيارات والمتابعة`,(k,lead,source,action,result)=>d.family[k]={lead,source,action,result})


    rows(`measure|Did performance change, or did new evidence arrive?|هل تغيّر الأداء أم وردت أدلة جديدة؟|Member ID, observation date, code, value, and exclusion|معرّف المستفيد وتاريخ الملاحظة والرمز والقيمة والاستبعاد|FHIR R4, CQL, and MeasureReport|FHIR R4 وCQL وMeasureReport
stars|Which measures put a rating objective at risk?|أي مؤشرات تهدّد هدف التصنيف؟|Contract, year, measure, weight, and cut point|العقد والسنة والمؤشر والوزن والحد الفاصل|CMS reference tables and measure results|جداول CMS المرجعية ونتائج المؤشرات
riskAdjustment|How much of the score change comes from the model?|ما مقدار تغيّر الدرجة الناتج عن النموذج؟|Enrollment month, diagnosis, date of service, and model version|شهر التسجيل والتشخيص وتاريخ الخدمة وإصدار النموذج|Enrollment and accepted encounter extracts|ملفات التسجيل والزيارات المقبولة
retrieval|Which outstanding charts support multiple reviews?|ما الملفات المطلوبة لأكثر من مراجعة؟|Request ID, practice, date range, status, and document type|رقم الطلب والمنشأة والفترة والحالة ونوع المستند|Chart requests and provider document feeds|طلبات السجلات وملفات مقدّمي الخدمة
population|Which patients still need follow-up?|من يحتاج إلى متابعة إضافية؟|Patient ID, attribution, measure, gap, and outreach status|معرّف المريض والإسناد والمؤشر والفجوة وحالة التواصل|Quality results and patient rosters|نتائج الجودة وقوائم المرضى
careManagement|Which care plans have overdue actions?|أي خطط الرعاية تشمل مهاماً متأخرة؟|Care team, task owner, due date, and disposition|فريق الرعاية والمسؤول والموعد والقرار|Care plans, tasks, and encounter updates|خطط الرعاية والمهام وتحديثات الزيارات
authorization|What is delaying the authorization decision?|ما سبب تأخّر قرار الموافقة؟|Request ID, service, submission time, status, and reason|رقم الطلب والخدمة ووقت الإرسال والحالة والسبب|Authorization records and supporting documentation|طلبات الموافقة والمستندات الداعمة
enterprise|Why do two business units report different totals?|لماذا تختلف نتائج إدارتين؟|Metric ID, business unit, period, numerator, and denominator|معرّف المقياس والإدارة والفترة والبسط والمقام|Governed data marts and reporting extracts|مستودعات البيانات الخاضعة للحوكمة وملفات التقارير
medicalCost|Did utilization or unit price drive the increase?|هل الزيادة نتيجة الاستخدام أم سعر الوحدة؟|Service category, member months, units, and allowed amount|فئة الخدمة وأشهر التغطية والوحدات والمبلغ المعتمد|Claims lines and eligibility history|بنود المطالبات وتاريخ الأهلية
network|Where are referrals leaving the network?|أين تتجه الإحالات إلى خارج الشبكة؟|Referring and rendering provider, specialty, plan, and location|الطبيب المحيل والمنفّذ والتخصص والخطة والموقع|Provider directories, attribution, and referral records|أدلة مقدّمي الخدمة والإسناد والإحالات
pharmacy|Which drugs explain the shift in pharmacy spend?|ما الأدوية التي تفسّر تغيّر الإنفاق الدوائي؟|Drug code, dispensing date, quantity, days supplied, and cost|رمز الدواء وتاريخ الصرف والكمية وعدد الأيام والتكلفة|Pharmacy claims and formulary extracts|مطالبات الأدوية وقوائم الأدوية المعتمدة
contracts|Does the network qualify for shared savings?|هل تستحق الشبكة حصة من الوفورات؟|Attribution, budget, spend, quality threshold, and share|الإسناد والميزانية والإنفاق وحد الجودة ونسبة المشاركة|Contract schedules, paid claims, and quality results|ملاحق العقود والمطالبات المسدّدة ونتائج الجودة
pricing|Are the published rates comparable?|هل يمكن مقارنة الأسعار المنشورة؟|Plan, provider, billing code, rate type, and effective date|الخطة ومقدّم الخدمة ورمز الفوترة ونوع السعر وتاريخ السريان|Machine-readable rate files and provider directories|ملفات التعرفة المقروءة آلياً وأدلة مقدّمي الخدمة
integrity|Is the second payment a duplicate or an adjustment?|هل الدفعة الثانية مكرّرة أم تعديل مستحق؟|Claim ID, line number, replacement reference, and amount|رقم المطالبة والبند ومرجع الاستبدال والمبلغ|Claim history, reversals, and remittances|سجل المطالبات والإلغاءات وإشعارات السداد
rcm|Where is collectible revenue being lost?|أين تُفقد الإيرادات القابلة للتحصيل؟|Account, payer, service code, denial reason, and balance|الحساب والجهة الدافعة ورمز الخدمة وسبب الرفض والرصيد|Billing, remittance, and contract extracts|ملفات الفوترة والسداد والعقود
intake|Did every expected record arrive?|هل اكتمل استلام جميع السجلات؟|File ID, source, version, count, and receipt status|معرّف الملف والمصدر والإصدار والعدد وحالة الاستلام|Agreed CSV mappings and FHIR R4 files|خرائط CSV المتفق عليها وملفات FHIR R4
validation|Which records fail the agreed data profile?|ما السجلات المخالفة لمواصفات البيانات المتفق عليها؟|Resource ID, profile, version, element path, and severity|معرّف المورد وملف التعريف والإصدار ومسار العنصر والشدة|FHIR R4 profiles, terminology bindings, and validation results|ملفات تعريف FHIR R4 وروابط المصطلحات ونتائج التحقق
exchange|Did the receiving team get the corrected record?|هل تلقّى الفريق المستقبِل السجل المصحّح؟|Message ID, sender, destination, timestamp, and acknowledgment|معرّف الرسالة والمرسل والوجهة والوقت وإقرار الاستلام|HL7 v2 messages and agreed FHIR interfaces|رسائل HL7 v2 وواجهات FHIR المتفق عليها
ehr|What information follows a patient between visits?|ما المعلومات التي تنتقل مع المريض بين الزيارات؟|Patient, encounter, allergy, medication, and order|المريض والزيارة والحساسية والدواء والطلب|Scheduling, laboratory, and prescribing systems|أنظمة المواعيد والمختبر والوصفات
patient|What follow-up instructions can the patient see?|ما تعليمات المتابعة المتاحة للمريض؟|Patient account, visit, appointment, and release status|حساب المريض والزيارة والموعد وحالة النشر|Patient identity, scheduling, and released visit summaries|هوية المريض والمواعيد وملخصات الزيارات المنشورة`,(k,question,fields,interfaceScope)=>d.product[k]={question,fields,interfaceScope})
    rows(`strategy|A core system nears retirement / An acquisition changes the portfolio / Capital requests compete|تقادم نظام أساسي / استحواذ يغيّر التطبيقات / تنافس مشاريع على الميزانية|Application inventories, vendor contracts, and costs|قوائم التطبيقات وعقود الموردين والتكاليف
programme|A measure changes / Submissions disagree / A new network joins|تغيّر المؤشرات / اختلاف التقارير / انضمام شبكة جديدة|Measure specifications, FHIR R4, CQL, and reporting templates|مواصفات المؤشرات وFHIR R4 وCQL ونماذج التقارير
risk|A model changes / Chart reviews fall behind / Scores diverge|تغيّر النموذج / تأخر مراجعة السجلات / اختلاف الدرجات|Diagnosis codes, encounter files, and model versions|رموز التشخيص وملفات الزيارات وإصدارات النماذج
value|A new contract is proposed / Attribution changes / A settlement is disputed|اقتراح عقد جديد / تغيّر الإسناد / اعتراض على تسوية|Contract schedules, quality results, and paid claims|ملاحق العقد ونتائج الجودة والمطالبات المسدّدة
revenue|Denials rise / Posting falls behind / Paid amounts differ from contract terms|زيادة الرفض / تأخر التسجيل / اختلاف المبالغ عن العقد|Billing systems, remittance files, and fee schedules|أنظمة الفوترة وملفات السداد وجداول التعرفة
analytics|Reports conflict / A warehouse needs replacement / New clinical feeds arrive|اختلاف التقارير / استبدال مستودع / ورود بيانات جديدة|Claims, clinical feeds, SQL, and data catalogs|المطالبات والبيانات السريرية وSQL وأدلة البيانات
integration|A lab joins / Interface errors delay referrals / A partner requires an API|انضمام مختبر / تعطل الإحالات / اشتراط واجهة برمجية|HL7 v2, FHIR R4, X12, and interface engines|محركات الربط وHL7 v2 وFHIR R4 وX12
governance|Records overlap / Directories disagree / Excess access is discovered|تداخل الهويات / اختلاف الأدلة / اكتشاف صلاحيات زائدة|Patient indexes, provider rosters, and audit logs|فهارس المرضى وقوائم مقدّمي الخدمة وسجلات التدقيق
engineering|A portal needs redesign / Patients need a new workflow / Old integrations block releases|إعادة تصميم بوابة / إضافة مسار للمريض / تأخر الإصدارات بسبب الربط|Web and mobile applications, APIs, and delivery pipelines|تطبيقات الويب والهاتف والواجهات ومسارات الإصدار
claims|Benefits change / Duplicate payments rise / Coverage details conflict|تغيّر المنافع / زيادة المدفوعات المكررة / اختلاف بيانات التغطية|Benefit rules, enrollment files, and X12 834, 837, and 835|قواعد المنافع وملفات التسجيل ومعاملات X12 834 و837 و835
automation|Approval queues grow / Staff rekey data / Requests lack an owner|تراكم الموافقات / تكرار الإدخال / غياب المسؤول|Work queues, decision tables, and authorization interfaces|قوائم العمل وجداول القرار وواجهات الموافقات
testing|Pricing rules change / Defects recur / Interface volumes grow|تغيّر التسعير / تكرار الأخطاء / زيادة الأحمال|Test data, API contracts, regression suites, and load profiles|بيانات الاختبار ومواصفات الواجهات والاختبارات والأحمال
rollout|A NorwynOne pilot expands / A hosting agreement expires / A warehouse moves|توسعة تجربة NorwynOne / انتهاء عقد استضافة / نقل مستودع|Cloud or on-premises infrastructure, manifests, and recovery plans|البنية السحابية أو المحلية وسجلات النقل وخطط الاستعادة
clinicalSystems|Documentation slows visits / Order routing changes / Supply requests stall|تأخر الزيارات بسبب التوثيق / تغيّر توجيه الأوامر / تعطّل طلبات الإمداد|EHR workflows, order sets, and inventory systems|مسارات السجل الصحي والأوامر وأنظمة المخزون
coordination|Referrals stall / Appointment backlogs grow / Staff duplicate follow-up|تعطّل الإحالات / تراكم المواعيد / تكرار المتابعة|Scheduling, referral queues, and care plans|المواعيد وقوائم الإحالة وخطط الرعاية
support|A vendor exits / Incidents repeat / A new application launches|انتهاء دور مورّد / تكرار الأعطال / تشغيل تطبيق جديد|Monitoring tools, incident records, and change calendars|أدوات المراقبة وسجلات الحوادث وجداول التغيير`,(k,a,b)=>d.service[k]={triggers:a.split(" / "),tech:b})


    rows(`hedisBrief|Preparing for the HEDIS® Transition to Electronic Reporting|الاستعداد للتحوّل إلى التقارير الإلكترونية في HEDIS®|A plan can collect more clinical data and still miss a reporting requirement. The first decision is which reporting method applies to each measure and year.|قد تجمع شركة التأمين مزيداً من البيانات السريرية دون استيفاء شروط التقرير. البداية هي تحديد آلية الإبلاغ لكل مؤشر وسنة.
cmsBrief|Prior Authorization Under CMS-0057-F|الموافقات المسبقة بموجب CMS-0057-F|Technology and operations teams have different deadlines. An authorization request should be traceable from submission through the decision, including any reason for denial.|تختلف المواعيد بين فرق التقنية والعمليات. وينبغي تتبّع الطلب من تقديمه حتى القرار، بما يشمل أسباب الرفض.
gulfBrief|Planning for Abu Dhabi’s JAWDA Reporting Calendar|الاستعداد لمواعيد تقارير «جودة» في أبوظبي|A single quarter has several submission windows. Facility leaders need to know which one applies before setting an internal deadline.|تتعدّد فترات رفع التقارير للربع الواحد. ويحتاج مسؤولو المنشأة إلى تحديد الفترة الصحيحة قبل اعتماد الموعد الداخلي.
careers|Careers at Norwyn Health|العمل في Norwyn Health|Our work brings together clinical practice, healthcare operations, and software engineering. Explore the disciplines involved in a delivery team.|يجمع عملنا بين الممارسة السريرية وتشغيل الرعاية وهندسة البرمجيات. تعرّفوا على التخصصات المشاركة في فريق التنفيذ.
partner|Design Partnerships|شراكات تطوير المنتجات|A proposed six-week collaboration for organizations that want to shape a workflow before considering a wider pilot.|مقترح تعاون لستة أسابيع للجهات الراغبة في تطوير مسار عمل قبل تجربة أوسع.
pilot|A 90-Day Pilot Plan|خطة تجربة لمدة 90 يوماً|An example for a health plan or provider evaluating quality measurement. Agree on scope, responsibilities, and exit criteria before data moves.|نموذج لشركة تأمين أو مؤسسة رعاية تقيّم قياس الجودة. اتفقوا على النطاق والمسؤوليات وشروط الخروج قبل نقل البيانات.
evaluation|Evaluating NorwynOne|تقييم NorwynOne|Use one business decision to compare the evidence, implementation effort, and operating responsibilities across products.|انطلقوا من قرار أعمال واحد لمقارنة الأدلة وجهد التطبيق ومسؤوليات التشغيل بين المنتجات.
technical|Technical Evaluation Guide|دليل التقييم التقني|Confirm the data contract, test evidence, and operating requirements for the proposed deployment.|تحقّقوا من مواصفات تبادل البيانات وأدلة الاختبار ومتطلبات التشغيل للنشر المقترح.`,(k,title,lead)=>d.pages[k]={title,lead,parts:[]})
    rows(`hedisBrief|Two decisions for each measure|قراران لكل مؤشر|NCQA describes Electronic Clinical Data Systems (ECDS) as a reporting method. A digital quality measure describes how a measure is specified. Receiving a FHIR record alone does not resolve which data sources or submission method apply.|تصف NCQA أنظمة البيانات السريرية الإلكترونية ECDS بأنها طريقة للإبلاغ، بينما يصف المؤشر الرقمي كيفية صياغة المواصفة. ولا يكفي استلام سجل FHIR لتحديد مصادر البيانات أو طريقة التقديم المقبولة.
hedisBrief|Work back from measurement year 2029|التخطيط انطلاقاً من سنة القياس 2029|NCQA plans to retire the Hybrid Method for MY 2029. Check the current transition path for each measure, including interim options. Identify which evidence still depends on manual chart review and which partners supply it electronically.|تخطط NCQA لإنهاء الطريقة الهجينة في سنة القياس 2029. راجعوا مسار كل مؤشر وخياراته الانتقالية وحدّدوا الأدلة التي تعتمد على مراجعة يدوية والشركاء القادرين على تقديمها إلكترونياً.
hedisBrief|Run a reconciliation before submission|المطابقة قبل التقديم|Select a practice and a reporting period. Compare eligible counts, exclusions, and the records that changed a result. Assign an owner to each source gap before expanding to the network. HEDIS® is a registered trademark of NCQA.|اختاروا عيادة وفترة. قارنوا أعداد المؤهلين والاستبعادات والسجلات التي غيّرت النتيجة. عيّنوا مسؤولاً عن كل نقص قبل التوسّع في الشبكة. HEDIS® علامة تجارية مسجّلة لـNCQA.
cmsBrief|Separate the operating rules from the interfaces|فصل متطلبات التشغيل عن الواجهات|For affected payers, many process changes began in 2026. API requirements generally start in 2027. Check the applicable program, payer type, and effective date before assigning a delivery deadline.|بدأت تغييرات تشغيلية عديدة للجهات المشمولة في 2026، وتبدأ متطلبات الواجهات عموماً في 2027. تحقّقوا من البرنامج ونوع الجهة وتاريخ السريان قبل اعتماد موعد التسليم.
cmsBrief|Follow one medical service request|تتبّع طلب خدمة طبية واحدة|Trace the request through documentation, review, and response. Verify how staff identify missing information and return a specific denial reason. The rule’s prior authorization provisions exclude drugs. Separate pharmacy workflows when defining test cases.|تتبّعوا الطلب عبر التوثيق والمراجعة والرد. تحقّقوا من تحديد المعلومات الناقصة وإرسال سبب محدّد للرفض. تستثني أحكام الموافقات المسبقة في القاعدة الأدوية، لذا افصلوا مسارات الصيدلة في الاختبار.
cmsBrief|Reconcile the operating report|مطابقة تقرير العمليات|Compare timestamps in the authorization system with the events exposed to the provider. Test expedited and standard decisions separately and document which requests belong in each published metric.|قارنوا الأوقات في نظام الموافقات بما يظهر لمقدّم الخدمة. اختبروا الطلبات العاجلة والعادية كلّاً على حدة ووثّقوا الطلبات الداخلة في كل مقياس منشور.
gulfBrief|Start with the facility and indicator set|ابدؤوا بالمنشأة ومجموعة المؤشرات|The Department of Health – Abu Dhabi publishes JAWDA guidance, templates, and reporting periods. Select the applicable facility type and indicator version before extracting encounters.|تنشر دائرة الصحة في أبوظبي أدلة «جودة» ونماذجها وفترات الإبلاغ. حدّدوا نوع المنشأة وإصدار المؤشر قبل استخراج الزيارات.
gulfBrief|The fourth quarter of 2026|الربع الرابع من 2026|The general reporting window is February 8–26, 2027. The orthopedic window is April 19–30, and the hematopoietic stem cell transplant window is May 10–29. Confirm the latest calendar for the specific program.|تبدأ الفترة العامة في 8 فبراير 2027 وتنتهي في 26 فبراير. وتمتد فترة العظام من 19 إلى 30 أبريل وزراعة الخلايا الجذعية المكوّنة للدم من 10 إلى 29 مايو. راجعوا آخر تحديث للمواعيد الخاصة بالبرنامج.
gulfBrief|Leave time for clinical review|تخصيص وقت للمراجعة السريرية|Choose a clinical owner for each exception. Reconcile exclusions with the source record and keep the approved file, template version, and submission receipt together.|عيّنوا مسؤولاً سريرياً لكل استثناء. طابقوا الاستبعادات مع السجل الأصلي واحفظوا الملف المعتمد وإصدار النموذج وإيصال الرفع معاً.
partner|Weeks 1–2 · Select one decision|الأسبوعان 1 و2 · اختيار قرار|A sponsor and a workflow owner define the problem, an expected result, and a de-identified example. Agree on confidentiality and rights to feedback before sharing material.|يحدّد الراعي ومسؤول المسار المشكلة والنتيجة المتوقعة ومثالاً منزوعة هويته. اتفقوا على السرية وحقوق الملاحظات قبل تبادل المواد.
partner|Weeks 3–4 · Review a prototype|الأسبوعان 3 و4 · مراجعة نموذج أولي|An operator and an engineer walk through a normal case and an exception. Record missing information, decisions, and proposed corrections.|يراجع مسؤول التشغيل والمهندس حالة عادية وأخرى استثنائية، ويوثّقان المعلومات الناقصة والقرارات والتصحيحات.
partner|Weeks 5–6 · Decide whether to pilot|الأسبوعان 5 و6 · قرار التجربة|Document what worked, what remains unresolved, and what a pilot would require. Participation, availability, and commercial terms are subject to agreement.|وثّقوا ما نجح وما بقي مفتوحاً وما تحتاج إليه التجربة. تخضع المشاركة والتوافر والشروط التجارية لاتفاق الطرفين.
pilot|Days 1–30 · Set the baseline|الأيام 1–30 · تحديد خط الأساس|A quality lead selects one measure, one reporting period, and a reference report. Data owners approve a de-identified test set and document the expected counts, tolerances, and exclusions.|يختار مسؤول الجودة مؤشراً وفترة وتقريراً مرجعياً. يعتمد مالكو البيانات عينة منزوعة الهوية ويوثّقون الأعداد المتوقعة وحدود التفاوت والاستبعادات.
pilot|Days 31–60 · Reconcile the result|الأيام 31–60 · مطابقة النتائج|Load the agreed sources and compare each difference with the reference report. Introduce a corrected record, repeat the calculation, and trace the change to its source.|حمّلوا المصادر المتفق عليها وافحصوا كل فرق مع التقرير المرجعي. أدخلوا سجلاً مصحّحاً وأعيدوا الحساب وتتبّعوا التغيّر حتى مصدره.
pilot|Days 61–90 · Make a decision|الأيام 61–90 · اتخاذ القرار|Proceed only if counts meet agreed tolerances, material differences have explanations, and the customer team can reproduce the result. Otherwise document remediation or close the pilot, revoke access, and confirm data disposition.|انتقلوا للتنفيذ إذا استوفت الأعداد حدود التفاوت وفُسّرت الفروقات الجوهرية وتمكّن فريق العميل من إعادة النتيجة. وإلا وثّقوا المعالجة أو أنهوا التجربة وألغوا الوصول وأكّدوا مصير البيانات.
evaluation|Business sponsor|راعي المشروع|Choose an outcome that would change a decision. Bring the baseline, a disputed result, and the team responsible for approving it.|اختاروا نتيجة تؤثّر في قرار. أحضروا خط الأساس ونتيجة موضع خلاف وحدّدوا الفريق المسؤول عن الاعتماد.
evaluation|Information technology|تقنية المعلومات|List the systems involved and agree on versions, data fields, correction handling, and ownership of each interface.|احصروا الأنظمة واتّفقوا على الإصدارات والحقول وآلية التصحيح ومسؤولية كل واجهة.
evaluation|Procurement and finance|المشتريات والمالية|Confirm market availability, commercial scope, implementation effort, third-party licenses, and ongoing support before comparing total cost.|تأكّدوا من التوافر في السوق والنطاق التجاري وجهد التنفيذ وتراخيص الأطراف الأخرى والدعم قبل مقارنة التكلفة الإجمالية.
technical|Measure inventory|قائمة المؤشرات|Request the measure identifier, steward, specification year, data sources, and exclusions. Verify licensed content and the reporting format for each requested program.|اطلبوا معرّف المؤشر والجهة المسؤولة وسنة المواصفة والمصادر والاستبعادات. تحقّقوا من التراخيص وصيغة التقارير لكل برنامج.
technical|API scope|نطاق الواجهات|Identify sender, receiver, direction, and cadence. Request the applicable API specification, authorization method, profile versions, sample request, and error response. Check how a correction replaces an earlier record.|حدّدوا المرسل والمستقبِل والاتجاه والدورية. اطلبوا مواصفات الربط وآلية التفويض والإصدارات ونموذج طلب واستجابة خطأ. اختبروا آلية استبدال السجل المصحّح.
technical|Capacity and recovery|السعة والاستعادة|Define daily volume, peak load, retention, and recovery targets. Interrupt a representative transfer and compare accepted and rejected counts after recovery.|حدّدوا الحجم اليومي وأحمال الذروة والاحتفاظ وأهداف الاستعادة. أوقفوا عملية نقل تجريبية وقارنوا أعداد السجلات المقبولة والمرفوضة بعد الاستعادة.
technical|Proof of a result|توثيق النتيجة|Select one reported rate. Reconcile numerator and denominator, inspect the source records, and rerun after a correction. Document the rule version and reviewer.|اختاروا نسبة واحدة وطابقوا البسط والمقام وافحصوا السجلات ثم أعيدوا الحساب بعد تصحيح. وثّقوا إصدار القاعدة وهوية المراجع.`,(k,h,b)=>d.pages[k].parts.push([h,b]))
    d.pages.careers.parts=d.team
    let str=JSON.stringify(c).replace(new RegExp(Object.keys(brands).sort((a,b)=>b.length-a.length).join("|"),"g"),k=>brands[k])
    if(ar)str=str.replaceAll("%","٪").replace(/[٠-٩]/g,v=>String("٠١٢٣٤٥٦٧٨٩".indexOf(v)))
    else str=str.replaceAll("risk forecast","projected risk score").replaceAll("Agree the","Agree on the").replaceAll("options appraisal","assessment of options").replaceAll("acknowledgements","acknowledgments").replace(/\b(teams|staff|leaders|users|reviewers|analysts|clinicians|buyers|managers|providers|plans|organizations|operators|directors|we|members|patients) can (?=[a-z])/gi,"$1 ")
    data[lang]=JSON.parse(str)
  }
  map.practices=grouped
  map.redirects=redirects
  map.sourceKeys=sourceKeys
  map.sources=sources
  map.serviceUse=Object.fromEntries(Object.entries(audienceServices).map(([id,s])=>[id,s.split(" ")]))
  map.retired=retired
  return applyEditorial(data,map)
}

export { buildModel }
