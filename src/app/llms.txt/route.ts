// /llms.txt — a plain-Markdown summary of Softmusk for AI assistants and answer engines (llmstxt.org).
// Built from the same data as the pages, so it stays in sync.
import { FULL_ADDRESS, SITE, absoluteUrl } from "@/lib/site";
import { HOME_FAQS, INTERNSHIP_FAQS, PRODUCTS_FAQS, SERVICES_FAQS, VTU_FAQS, WORKSHOP_FAQS, type Faq } from "@/lib/faqs";
import { DIPLOMA_GROUPS, DIPLOMA_TRACKS, INTERNSHIP_DURATION, INTERNSHIP_TRACKS, VTU_TRACKS, WORKSHOP_TOPICS } from "@/lib/programs";
import { servicesData } from "../(public)/services/[slug]/data";
import { productsData } from "../(public)/products/[slug]/data";

export const dynamic = "force-static";

const ALIASES = new Set(["medimusk"]);

const faqBlock = (faqs: readonly Faq[]) => faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n");

function build() {
  const services = Object.entries(servicesData)
    .map(([slug, s]) => `- [${s.title}](${absoluteUrl(`/services/${slug}`)}): ${s.tagline} Offerings: ${s.offerings.map((o) => o.title).join(", ")}.`)
    .join("\n");
  const products = Object.entries(productsData)
    .filter(([slug]) => !ALIASES.has(slug))
    .map(([slug, p]) => `- [${p.name}](${absoluteUrl(`/products/${slug}`)}) — ${p.tag}: ${p.desc}`)
    .join("\n");
  const tracks = INTERNSHIP_TRACKS.map((t) => `- ${t.title}`).join("\n");
  const diploma = DIPLOMA_GROUPS.map((g) => {
    const list = DIPLOMA_TRACKS.filter((t) => t.group === g.id).map((t) => ("badge" in t ? `${t.title} (${t.badge})` : t.title));
    return `- ${g.label}: ${list.join(", ")}`;
  }).join("\n");
  const vtu = VTU_TRACKS.map((t) => `- ${t.title} (${t.branches})${t.listed ? ", listed on VTU Internyet" : ""}`).join("\n");

  return `# ${SITE.legalName}

> ${SITE.description}

${SITE.about}

${SITE.name} (${SITE.legalName}) is an IT services and software products company based in Belagavi (also spelt Belgaum), Karnataka, India. It serves clients across India and abroad, and trains students through internships and campus workshops.

What Softmusk does:

1. Custom IT services for businesses: software, web and mobile apps, Industrial IoT, Cloud & DevOps, databases and digital marketing.
2. Ready-made software products: ERP, POS and billing software for jewellers, pharmacies, pharma distributors, restaurants and ID cards.
3. Internships and training: on-site internships in Belagavi for degree, VTU and diploma students, and workshops at colleges.

Full details (every service, product, internship domain, open role and FAQ): ${absoluteUrl("/llms-full.txt")}

## Contact

- Address: ${FULL_ADDRESS}, ${SITE.address.countryName}
- Phone / WhatsApp: ${SITE.phoneDisplay}
- Email: ${SITE.email}
- Website: ${SITE.url}
- Map: ${SITE.mapsUrl}
- LinkedIn: ${SITE.socials.linkedin}
- Facebook: ${SITE.socials.facebook}

## Services

${services}

## Products

${products}

## Internships

An on-site internship programme in Belagavi (${INTERNSHIP_DURATION.label} for degree tracks) with live projects, mentorship from senior engineers, an offer letter and a certificate. Tracks:

${tracks}

Internships for diploma (polytechnic) students:

${diploma}

Details: ${absoluteUrl("/internships")} · Apply: ${absoluteUrl("/internship-registration")}
VTU students: students of VTU-affiliated colleges apply through the VTU Internyet portal: ${SITE.vtuInternyet}

## VTU Internship in Belgaum (Belagavi)

${SITE.legalName} is listed on VTU Internyet. Students of VTU-affiliated colleges intern on site at the Belagavi office. Domains:

${vtu}

Details: ${absoluteUrl("/vtu-internship")} · Apply on VTU Internyet: ${SITE.vtuInternyet}

## Campus workshops

Hands-on technical workshops for engineering and degree colleges in Karnataka. Topics: ${WORKSHOP_TOPICS.join(", ")}. Details: ${absoluteUrl("/workshops")}

## Pages

- [Home](${absoluteUrl("/")})
- [Services](${absoluteUrl("/services")})
- [Products](${absoluteUrl("/products")})
- [Portfolio](${absoluteUrl("/portfolio")})
- [Internships](${absoluteUrl("/internships")})
- [VTU Internship in Belgaum](${absoluteUrl("/vtu-internship")})
- [Workshops](${absoluteUrl("/workshops")})
- [Careers](${absoluteUrl("/careers")})
- [Contact](${absoluteUrl("/contact")})

## FAQ

${faqBlock([...HOME_FAQS, ...SERVICES_FAQS, ...PRODUCTS_FAQS, ...INTERNSHIP_FAQS, ...VTU_FAQS, ...WORKSHOP_FAQS])}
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
