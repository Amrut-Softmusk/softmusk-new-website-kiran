// /llms-full.txt — the complete, detailed version of /llms.txt for AI assistants (llmstxt.org convention).
// Every service, product, internship domain, open role and FAQ, built from the same data as the pages.
import { FULL_ADDRESS, SITE, SUPPORT_FAQS, absoluteUrl } from "@/lib/site";
import {
  HOME_FAQS,
  INTERNSHIP_FAQS,
  PRODUCTS_FAQS,
  SERVICES_FAQS,
  VTU_FAQS,
  WORKSHOP_FAQS,
  productFaqs,
  serviceFaqs,
  type Faq,
} from "@/lib/faqs";
import { DIPLOMA_GROUPS, DIPLOMA_TRACKS, INTERNSHIP_DURATION, INTERNSHIP_TRACKS, VTU_TRACKS, WORKSHOP_TOPICS } from "@/lib/programs";
import { servicesData } from "../(public)/services/[slug]/data";
import { productsData } from "../(public)/products/[slug]/data";
import { ROLES } from "../(public)/careers/roles";

export const dynamic = "force-static";

const ALIASES = new Set(["medimusk"]);

const faqBlock = (faqs: readonly Faq[]) => faqs.map((f) => `**Q: ${f.q}**\n\nA: ${f.a}`).join("\n\n");

function build() {
  const services = Object.entries(servicesData)
    .map(([slug, s]) =>
      [
        `### ${s.title}`,
        "",
        `URL: ${absoluteUrl(`/services/${slug}`)} · Category: ${s.category}`,
        "",
        `${s.tagline} ${s.description}`,
        "",
        "What it includes:",
        ...s.offerings.map((o) => `- **${o.title}**: ${o.desc}`),
        "",
        "Industries and use cases:",
        ...s.useCases.map((u) => `- **${u.title}**: ${u.description}`),
        "",
        faqBlock(serviceFaqs(s)),
      ].join("\n")
    )
    .join("\n\n");

  const products = Object.entries(productsData)
    .filter(([slug]) => !ALIASES.has(slug))
    .map(([slug, p]) =>
      [
        `### ${p.name} — ${p.tag}`,
        "",
        `URL: ${absoluteUrl(`/products/${slug}`)}${p.externalUrl ? ` · Product site: ${p.externalUrl}` : ""}`,
        "",
        `${p.tagline} ${p.desc}`,
        "",
        "Features:",
        ...p.features.map((f) => `- **${f.title}**: ${f.text}`),
        "",
        faqBlock(productFaqs(p)),
      ].join("\n")
    )
    .join("\n\n");

  const tracks = INTERNSHIP_TRACKS.map((t) => `- **${t.title}**: ${t.description}`).join("\n");
  const diploma = DIPLOMA_GROUPS.map((g) => {
    const list = DIPLOMA_TRACKS.filter((t) => t.group === g.id).map(
      (t) => `- **${t.title}**${"badge" in t ? ` (${t.badge})` : ""}: ${t.description} Skills: ${t.skills.join(", ")}.`
    );
    return `#### ${g.label}\n\n${list.join("\n")}`;
  }).join("\n\n");
  const vtu = VTU_TRACKS.map(
    (t) =>
      `- **${t.title}** (${t.branches})${t.listed ? " — listed on VTU Internyet" : ""}: ${t.description} Skills: ${t.skills.join(", ")}.`
  ).join("\n");
  const roles = ROLES.map(
    (r) =>
      `### ${r.title}\n\n${r.department} · ${r.type} · ${r.experience} · ${r.location}\n\n${r.overview}\n\nRequirements:\n${r.requirements
        .map((q) => `- ${q}`)
        .join("\n")}`
  ).join("\n\n");

  return `# ${SITE.legalName} — full details

> ${SITE.description}

Short version: ${absoluteUrl("/llms.txt")}

## Company at a glance

- Name: ${SITE.legalName} (also written Softmusk, SoftMusk, Softmusk Info)
- Type: IT services and software products company, with an IT training and internship arm
- Location: ${FULL_ADDRESS}, ${SITE.address.countryName}. Belagavi is also spelt Belgaum.
- Founded: ${SITE.foundingYear}
- Slogan: ${SITE.slogan}
- Serves: businesses in Belagavi, across India and abroad; students of engineering, degree and diploma colleges in Karnataka
- Phone / WhatsApp: ${SITE.phoneDisplay} · Email: ${SITE.email} · Website: ${SITE.url}
- LinkedIn: ${SITE.socials.linkedin} · Facebook: ${SITE.socials.facebook}

## What Softmusk does

1. **Custom IT services for businesses**: software, web and mobile apps, Industrial IoT, Cloud & DevOps, databases and digital marketing, built by an in-house team in Belagavi. Start at ${absoluteUrl("/services")}.
2. **Ready-made software products**: ERP, POS and billing software for jewellers, pharmacies, pharma distributors, restaurants and institutions issuing ID cards. Start at ${absoluteUrl("/products")}.
3. **Internships and training for students**: on-site internships in Belagavi for degree, VTU and diploma students, and hands-on workshops at colleges. Start at ${absoluteUrl("/internships")}.

## Services

${services}

## Products

${products}

## Internships

On-site internships at the Belagavi office with live projects, mentorship from senior engineers, an offer letter and a certificate.

### Degree internship tracks (${INTERNSHIP_DURATION.label})

${tracks}

Details: ${absoluteUrl("/internships")} · Apply: ${absoluteUrl("/internship-registration")}

### Diploma (polytechnic) internships

${diploma}

### VTU internship in Belgaum (Belagavi)

${SITE.legalName} is listed on VTU Internyet. Students of VTU-affiliated colleges apply through the portal: ${SITE.vtuInternyet}

${vtu}

Details: ${absoluteUrl("/vtu-internship")}

## Campus workshops

Hands-on technical workshops at engineering and degree colleges in Karnataka, led by Softmusk engineers. Topics: ${WORKSHOP_TOPICS.join(", ")}. Details: ${absoluteUrl("/workshops")}

## Careers (open roles)

${roles}

Apply: ${absoluteUrl("/careers")}

## Frequently asked questions

${faqBlock([...HOME_FAQS, ...SERVICES_FAQS, ...PRODUCTS_FAQS, ...INTERNSHIP_FAQS, ...VTU_FAQS, ...WORKSHOP_FAQS, ...SUPPORT_FAQS])}
`;
}

export function GET() {
  return new Response(build(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
