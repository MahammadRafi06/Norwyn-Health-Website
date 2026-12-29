import type { Language } from "@/lib/routing"

// Isolate brand names and standards so left-to-right phrases retain their order in Arabic prose.
const latin =
  /(NorwynOne(?: (?:Population Health|Quality|Stars|Risk|Records|Care|Authorize|Analytics|Cost|Network|Pharmacy|Contracts|Rates|Integrity|Revenue|Intake|Validator|Exchange|EHR|Patient|Admin))?|Norwyn Health™?|Health Level Seven International|Alexandria|DM Sans|Source Serif 4|HL7®? FHIR®? R4|FHIR (?:Bulk Data|MeasureReports?|API|Measure|R4)|HL7 v2|SNOMED CT|Apache License 2\.0|HAPI FHIR|WCAG 2\.1 AA|Medplum NOTICE|Bulk Data|[A-Za-z][A-Za-z0-9®™-]*)/g
export const translate = (lang: Language) =>
  function text(value: string) {
    if (lang === "en" || !/[a-z]/i.test(value)) return value
    return value.split(latin).map((part, i) =>
      i % 2 === 1 ? (
        <bdi key={i} dir="ltr" lang="en">
          {part}
        </bdi>
      ) : (
        part
      ),
    )
  }
export function SuiteMark({ product }: { product?: string }) {
  return (
    <bdi lang="en" dir="ltr" className="suite-mark">
      <b>
        Norwyn<i>One</i>
      </b>
      {product?.slice("NorwynOne".length)}
    </bdi>
  )
}
