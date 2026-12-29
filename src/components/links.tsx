import { isConsultation, services, type SiteProps } from "@/lib/content"
import type { Page } from "@/lib/routing"
import { Icon } from "./icons"
import { translate } from "./text"

type LinkProps = SiteProps & {
  to: Page
  label?: string
  className?: string
  arrow?: boolean
  fragment?: string
}
export function PageLink({ site, to, label, className, arrow, fragment }: LinkProps) {
  return (
    <a
      href={site.href(to, fragment)}
      className={className}
      aria-current={site.id === to && !fragment ? "page" : undefined}
    >
      {translate(site.lang)(label ?? site.title(to))}
      {arrow && <Icon />}
    </a>
  )
}
export function Jump(props: LinkProps) {
  return <PageLink className="jump" arrow {...props} />
}
export function InquiryLink({
  site,
  topic = "contact",
  inline = false,
}: SiteProps & { topic?: Page | "contact" | "demo"; inline?: boolean }) {
  const { u, c } = site
  const name =
    topic === "contact"
      ? u.contact
      : topic === "demo"
        ? c.demo
        : topic === "services" || services.includes(topic)
          ? u.serviceAction
          : isConsultation(topic)
            ? u.salesAction
            : c.demo
  const fragment =
    topic === "contact" ? "contact" : topic === "demo" ? "request-a-demo" : "interest-" + topic
  return (
    <PageLink
      site={site}
      to="contact"
      label={name}
      fragment={fragment}
      className={inline ? "jump" : "button primary"}
      arrow={!inline}
    />
  )
}
