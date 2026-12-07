// Question-and-answer copy shown on pages and mirrored into FAQPage JSON-LD and /llms.txt.
// Answers are short, self-contained statements so search engines and AI assistants can quote them directly.
import { FULL_ADDRESS, SITE } from "./site";

export type Faq = { q: string; a: string };

export const HOME_FAQS: Faq[] = [
  {
    q: "What is Softmusk?",
    a: `${SITE.legalName} is an IT and software company in Belagavi (Belgaum), Karnataka, India. It builds custom software, ERP and billing systems, web and mobile apps, Cloud & DevOps and Industrial IoT solutions, and runs IT internships and campus workshops.`,
  },
  {
    q: "Where is Softmusk located?",
    a: `Softmusk's office is at ${FULL_ADDRESS}, India. The team works with clients across India and abroad.`,
  },
  {
    q: "What software services does Softmusk offer?",
    a: "Custom software development, web and mobile app development, Smart Industry (IIoT) solutions, Cloud automation and DevOps, database consultancy, and digital marketing including SEO.",
  },
  {
    q: "What software products does Softmusk make?",
    a: "GoldMusk ERP for jewellers, MediMusk Retail (SoftBill) for pharmacies and chemists, SoftBill Wholesale for pharma distributors, SoftBill Restaurant POS, and Softmusk ID ERP for student and corporate ID cards.",
  },
  {
    q: "Does Softmusk offer internships for students?",
    a: "Yes. Softmusk runs a 6-month internship programme in Belagavi with live projects in React & IIoT, Next.js full-stack, Cloud & DevOps, and UI/UX design, guided by senior engineers. Diploma students can also intern in Full Stack, Cloud, Cybersecurity, AI/ML, Data Science, IIoT, EV and PLC. Interns receive an offer letter and a certificate. Students of VTU-affiliated colleges apply through the VTU Internyet portal.",
  },
  {
    q: "How do I contact Softmusk?",
    a: `Call or WhatsApp ${SITE.phoneDisplay}, email ${SITE.email}, or send an enquiry from the contact page at ${SITE.url}/contact.`,
  },
];

export const SERVICES_FAQS: Faq[] = [
  {
    q: "Which IT services does Softmusk provide in Belagavi?",
    a: "Software development, web and app development, Smart Industry (IIoT), Cloud automation and DevOps, database consultancy, and digital marketing. Each service is delivered by Softmusk's in-house team in Belagavi, Karnataka.",
  },
  {
    q: "Does Softmusk work with clients outside Belagavi?",
    a: "Yes. Softmusk works with businesses across India and abroad. Projects are run remotely with regular reviews, and on-site visits where needed.",
  },
  {
    q: "What technologies does Softmusk use?",
    a: "Next.js, React and TypeScript for web apps; PostgreSQL and other relational databases; Docker, Kubernetes, CI/CD pipelines and AWS for cloud; and MQTT, OPC-UA and Modbus for industrial IoT.",
  },
  {
    q: "Can Softmusk build custom ERP or billing software?",
    a: "Yes. Softmusk builds custom ERP, billing, inventory and hospital management systems, and also sells ready-made ERP and POS products for jewellers, pharmacies, distributors and restaurants.",
  },
  {
    q: "How do I start a project with Softmusk?",
    a: `Share your requirements through the contact page, email ${SITE.email}, or call ${SITE.phoneDisplay}. The team reviews the scope and replies with next steps.`,
  },
];

export const PRODUCTS_FAQS: Faq[] = [
  {
    q: "What is GoldMusk ERP?",
    a: "GoldMusk ERP is an offline-first POS and ERP for Indian jewellers. It offers offline billing that keeps working when the internet drops, automated CGST/SGST/IGST and hallmarking compliance, digital karigar ledgers with melting-loss tracking, live gold rates and barcode tag printing.",
  },
  {
    q: "Which billing software does Softmusk offer for pharmacies?",
    a: "MediMusk Retail (SoftBill) is billing software for chemist shops, retail pharmacies and hospital dispensaries, with barcode billing, FIFO batch and expiry management and Schedule H compliance. SoftBill Wholesale is for pharma distributors and C&F agents, with batch tracking, credit terms and accounting integration.",
  },
  {
    q: "Does Softmusk have restaurant billing software?",
    a: "Yes. SoftBill Restaurant is a POS for restaurants, bars, lounges and food chains, with table floor maps, multi-printer KOT/BOT routing, recipe-based inventory deduction and daily cash shift balancing.",
  },
  {
    q: "What is Softmusk ID ERP?",
    a: "Softmusk ID ERP is ID card management software for schools, colleges, universities and companies. It covers student or staff data collection, webcam photo capture, card design and batch printing.",
  },
  {
    q: "How can I get a demo of a Softmusk product?",
    a: `Open the product's page and use the demo request form, or call ${SITE.phoneDisplay}. The team will arrange a walkthrough.`,
  },
];

export const INTERNSHIP_FAQS: Faq[] = [
  {
    q: "Does Softmusk offer internships in Belagavi?",
    a: `Yes. Softmusk runs a 6-month industry internship at its office in Belagavi, Karnataka, where interns work on production code with senior engineers.`,
  },
  {
    q: "Which internship domains are available?",
    a: "For degree students: React & IIoT hardware, Next.js full-stack development with PostgreSQL, Cloud & DevOps with Docker, CI/CD and AWS, and UI/UX product design with Figma and Tailwind CSS. For diploma students in Computer Science and IT: Full Stack Development, Cloud Computing, Cybersecurity, AI & Machine Learning and Data Science. For diploma students in Electronics: Industrial IoT (IIoT), Electric Vehicles (EV) and PLC & Industrial Automation.",
  },
  {
    q: "Does Softmusk offer internships for diploma students?",
    a: "Yes. Diploma students can intern in Full Stack Development, Cloud Computing, Cybersecurity, AI & Machine Learning or Data Science, and Electronics diploma students in IIoT, EV or PLC & Industrial Automation. The PLC internship is free and comes with a stipend.",
  },
  {
    q: "Do interns get a certificate?",
    a: "Yes. Selected interns receive an offer letter at the start and a certificate on completing the programme.",
  },
  {
    q: "Who can apply for a Softmusk internship?",
    a: "Engineering, BCA, MCA and other computer science students and recent graduates, and diploma (polytechnic) students in Computer Science, IT, Electronics and Electrical branches who want hands-on experience on real projects.",
  },
  {
    q: "How do I apply for an internship at Softmusk?",
    a: `Students of VTU-affiliated colleges apply through the VTU Internyet portal at ${SITE.vtuInternyet}. Everyone else fills in the form at ${SITE.url}/internship-registration and chooses a domain. The team contacts you with the next batch and schedule.`,
  },
  {
    q: "How do VTU students apply for a Softmusk internship?",
    a: `If you study at a VTU-affiliated college, apply through VTU's official internship portal, VTU Internyet, at ${SITE.vtuInternyet}. Softmusk Info Pvt Ltd is listed there as an internship provider. Domains and steps are on ${SITE.url}/vtu-internship.`,
  },
];

export const VTU_FAQS: Faq[] = [
  {
    q: "Does Softmusk offer a VTU internship in Belgaum?",
    a: `Yes. ${SITE.legalName} is an IT company in Belagavi (Belgaum) listed on VTU Internyet, VTU's official internship portal. Students of VTU-affiliated colleges intern on site at our office, ${FULL_ADDRESS}.`,
  },
  {
    q: "How do I apply for the Softmusk VTU internship?",
    a: `Open Softmusk's page on VTU Internyet at ${SITE.vtuInternyet}, sign in with your VTU Internyet student account and apply. Our team reviews your application and contacts you with the batch and joining date.`,
  },
  {
    q: "Is there a CS VTU internship at Softmusk?",
    a: "Yes. CSE, ISE, AI & ML and CSE (Data Science) students can intern in Full Stack Development or Cloud & DevOps, working on live client projects with senior engineers.",
  },
  {
    q: "Does Softmusk offer a Full Stack internship for VTU students?",
    a: "Yes. Full Stack Development is our listing on VTU Internyet. You build a complete web app with React, Next.js, Node.js and PostgreSQL, use Git and pull requests, and deploy it.",
  },
  {
    q: "Is there a Cloud or DevOps internship for VTU students in Belgaum?",
    a: `Yes. The Cloud & DevOps internship covers Linux, Docker, CI/CD pipelines and AWS deployments at our Belagavi office. Message us on WhatsApp at ${SITE.phoneDisplay} to confirm seats for your batch, then apply through VTU Internyet.`,
  },
  {
    q: "Is there an Electronics VTU internship at Softmusk?",
    a: `Yes. ECE, EEE and Instrumentation students can intern in Electronics & Industrial IoT: sensor interfacing with ESP32 and Arduino, MQTT and live dashboards. Message us on WhatsApp at ${SITE.phoneDisplay} to confirm seats for your batch, then apply through VTU Internyet.`,
  },
  {
    q: "Is the Softmusk VTU internship online or offline?",
    a: "It is on site (offline) at the Softmusk office in Belagavi, so you work alongside the engineering team every day.",
  },
  {
    q: "Will I get a certificate for the VTU internship?",
    a: "Yes. Softmusk issues an internship certificate when you complete the internship. How it counts towards your VTU internship requirement is set by VTU and your college.",
  },
];

export const WORKSHOP_FAQS: Faq[] = [
  {
    q: "Does Softmusk conduct workshops in colleges?",
    a: "Yes. Softmusk runs hands-on technical workshops on campus for engineering and degree colleges across Karnataka, led by engineers who build production software.",
  },
  {
    q: "Which topics do Softmusk workshops cover?",
    a: "Next.js and React, full-stack web development, Cloud deployment on AWS and Vercel, and UI/UX with Tailwind CSS and Framer Motion.",
  },
  {
    q: "What do students get from a workshop?",
    a: "Students build and deploy a working project they can add to their resume, and get the workshop slides and a portfolio user manual to keep.",
  },
  {
    q: "How can a college book a workshop?",
    a: `Use the request form on the workshops page, email ${SITE.email}, or call ${SITE.phoneDisplay} to plan dates and topics.`,
  },
];

const listJoin = (items: readonly string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** Per-service questions, built from the service's own page data so answers always match what the page says. */
export function serviceFaqs(s: {
  title: string;
  category: string;
  description: string;
  offerings: readonly { title: string }[];
  useCases: readonly { title: string; description: string }[];
}): Faq[] {
  return [
    {
      q: `What does Softmusk's ${s.title} service include?`,
      a: `Softmusk's ${s.title} service covers ${listJoin(s.offerings.map((o) => o.title))}. ${s.description}`,
    },
    {
      q: `Which company provides ${s.title} services in Belgaum (Belagavi)?`,
      a: `${SITE.legalName} provides ${s.title} (${s.category}) from its office at ${FULL_ADDRESS}. The in-house team works with businesses in Belagavi, across India and abroad.`,
    },
    {
      q: `Which industries does Softmusk deliver ${s.title} for?`,
      a: s.useCases.map((u) => `${u.title}: ${u.description}`).join(" "),
    },
    {
      q: `How do I get a quote for ${s.title} from Softmusk?`,
      a: `Send your requirements through ${SITE.url}/contact, email ${SITE.email}, or call or WhatsApp ${SITE.phoneDisplay}. The team reviews the scope and replies with next steps.`,
    },
  ];
}

/** Per-product questions, built from the product's own page data. */
export function productFaqs(p: {
  name: string;
  tag: string;
  tagline: string;
  features: readonly { title: string }[];
  externalUrl?: string;
}): Faq[] {
  return [
    {
      q: `What is ${p.name}?`,
      a: `${p.name} (${p.tag}) is a software product made by ${SITE.legalName}, Belagavi (Belgaum), Karnataka. ${p.tagline}`,
    },
    {
      q: `What are the main features of ${p.name}?`,
      a: `${p.name} includes ${listJoin(p.features.map((f) => f.title))}.`,
    },
    {
      q: `How do I get a demo or price for ${p.name}?`,
      a: `Use the demo request form on this page, call or WhatsApp ${SITE.phoneDisplay}, or email ${SITE.email}. The team will arrange a walkthrough and discuss pricing.${
        p.externalUrl ? ` The product site is ${p.externalUrl}.` : ""
      }`,
    },
  ];
}
