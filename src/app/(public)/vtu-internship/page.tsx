"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  Code2,
  Landmark,
  MapPin,
  Users,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { VTU_TRACKS } from "@/lib/programs";
import { FULL_ADDRESS, SITE } from "@/lib/site";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

const HERO_FACTS = [
  { icon: MapPin, label: "On site in Belagavi" },
  { icon: Code2, label: "Live client projects" },
  { icon: Users, label: "Senior engineer mentors" },
  { icon: Award, label: "Internship certificate" },
];

const STEPS = [
  {
    title: "Open our VTU Internyet page",
    text: "Go to Softmusk Info Pvt Ltd on VTU Internyet, VTU's official internship portal.",
  },
  {
    title: "Sign in and apply",
    text: "Log in with your VTU Internyet student account and submit your application.",
  },
  {
    title: "Hear back from us",
    text: "Our team reviews your application and contacts you with the batch and joining date.",
  },
  {
    title: "Start at our Belagavi office",
    text: "Join the engineering team on site and start work on a live project from the first week.",
  },
];

const REASONS = [
  {
    icon: Building2,
    title: "A working IT company",
    text: "Softmusk builds ERP, billing, cloud and IIoT software for real clients. You work on that code, not on practice exercises.",
  },
  {
    icon: Users,
    title: "Mentored by senior engineers",
    text: "Your work is reviewed in pull requests and stand-ups, the same way our own developers work every day.",
  },
  {
    icon: MapPin,
    title: "Right here in Belgaum",
    text: `The internship is on site at our office: ${FULL_ADDRESS}. No relocation to Bengaluru or Pune.`,
  },
  {
    icon: BadgeCheck,
    title: "Certificate and placement help",
    text: "Finish the internship with a certificate, a project you can show in interviews and help preparing for placements.",
  },
];

function ExternalApplyLink({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a href={SITE.vtuInternyet} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

const primaryButton =
  "group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-[10px] bg-blue-600 px-8 py-3.5 font-bold text-white transition-[scale,box-shadow] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]";

export default function VtuInternshipPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-slate-900">
      {/* ══════ HERO ══════ */}
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-slate-950 px-6 pb-20 pt-32 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/15 blur-[160px]" />

        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <motion.nav aria-label="Breadcrumb" initial="hidden" animate="visible" variants={fadeUp} custom={0} className="mb-8">
            <ol className="inline-flex items-center gap-2 text-xs font-bold text-slate-400">
              <li>
                <Link href="/internships" className="transition-colors hover:text-white">Internships</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-blue-400">VTU Internship</li>
            </ol>
          </motion.nav>

          <motion.h1
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
            className="mb-8 font-heading text-[2.75rem] font-black leading-[0.95] tracking-tight sm:text-7xl md:text-8xl"
          >
            VTU Internship in <span className="text-blue-500">Belgaum</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
            className="mx-auto mb-12 max-w-3xl text-lg font-medium leading-relaxed text-slate-400 md:text-2xl"
          >
            Softmusk Info Pvt Ltd is listed on VTU Internyet. Students of VTU-affiliated colleges in CS, IS, AI &amp; ML and Electronics
            intern on site at our Belagavi office, building Full Stack, Cloud &amp; DevOps and IIoT projects with our engineers.
          </motion.p>

          <motion.div
            initial="hidden" animate="visible" variants={fadeUp} custom={3}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
          >
            <ExternalApplyLink className={primaryButton}>
              <span className="relative z-10 flex items-center gap-2">
                <Landmark aria-hidden="true" className="h-4 w-4" />
                Apply on VTU Internyet
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
            </ExternalApplyLink>
            <a
              href="#how-to-apply"
              className="group inline-flex min-h-12 items-center gap-2 rounded-[10px] border border-white/15 bg-white/5 px-5 text-sm font-bold text-slate-200 backdrop-blur transition-colors hover:bg-white/10 hover:text-white"
            >
              How to apply
              <ArrowDown aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.ul
            initial="hidden" animate="visible" variants={fadeUp} custom={4}
            className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {HERO_FACTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 rounded-[10px] border border-white/10 bg-white/5 px-3 py-3 text-left text-xs font-bold text-slate-300 sm:justify-center sm:text-sm">
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-400" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ══════ DOMAINS ══════ */}
      <section id="domains" className="relative scroll-mt-24 bg-white px-4 py-20 sm:px-6 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}
            className="mb-12 text-center md:mb-20"
          >
            <h2 className="mb-6 font-heading text-4xl font-black text-slate-900 md:text-5xl">
              Internship Domains for <span className="text-blue-500">VTU Students</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-500">
              Pick the domain that fits your branch. Every domain runs on site in Belagavi on the same projects our team ships to clients.
            </p>
          </motion.div>

          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {VTU_TRACKS.map((track, i) => (
              <motion.li
                key={track.slug}
                id={track.slug}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.12 }}
                className="group flex scroll-mt-24 flex-col overflow-hidden rounded-[10px] border border-slate-200 bg-white transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.35)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <Image
                    src={track.image}
                    alt={`${track.title} internship for VTU students at Softmusk, Belgaum`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {track.listed && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-[10px] bg-emerald-500 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                      <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5" />
                      On VTU Internyet
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600">{track.keyword}</p>
                  <h3 className="mt-3 text-2xl font-bold text-slate-900">{track.title} Internship</h3>
                  <p className="mt-2 text-sm font-semibold text-slate-500">For {track.branches}</p>
                  <p className="mt-4 leading-relaxed text-slate-500">{track.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${track.title} skills`}>
                    {track.skills.map((skill) => (
                      <li key={skill} className="rounded-[10px] border border-slate-100 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="mt-12 rounded-[10px] border border-blue-100 bg-blue-50 p-6 sm:p-8 md:mt-16 md:flex md:items-center md:justify-between md:gap-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Want Cloud, Electronics or UI/UX?</h3>
              <p className="mt-2 max-w-xl text-slate-500">
                Our current VTU Internyet listing is Full Stack Development. For any other domain, message us your branch and
                we&apos;ll confirm seats for your batch before you apply.
              </p>
            </div>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-[10px] border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 md:mt-0 md:shrink-0"
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald-500" />
              Ask on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* ══════ HOW TO APPLY ══════ */}
      <section id="how-to-apply" className="relative scroll-mt-24 border-y border-slate-100 bg-slate-50 px-4 py-20 sm:px-6 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}
            className="mb-12 text-center md:mb-20"
          >
            <h2 className="mb-6 font-heading text-4xl font-black text-slate-900 md:text-5xl">
              How to Apply Through <span className="text-blue-500">VTU Internyet</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-500">
              VTU students apply for the Softmusk internship on VTU&apos;s official internship portal. It takes a few minutes.
            </p>
          </motion.div>

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                className="rounded-[10px] border border-slate-200 bg-white p-6 sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-blue-500 font-heading text-xl font-black text-white">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-500">{step.text}</p>
              </motion.li>
            ))}
          </ol>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={fadeUp}
            className="mt-12 text-center md:mt-16"
          >
            <ExternalApplyLink className={primaryButton}>
              <span className="relative z-10 flex items-center gap-2">
                Apply on VTU Internyet
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
            </ExternalApplyLink>
            <p className="mt-6 text-sm text-slate-500">
              Not at a VTU-affiliated college?{" "}
              <Link href="/internship-registration" className="font-bold text-blue-600 underline-offset-4 hover:underline">
                Apply with our registration form
              </Link>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════ WHY SOFTMUSK ══════ */}
      <section className="relative bg-white px-4 py-20 sm:px-6 md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}
            className="mb-12 text-center md:mb-20"
          >
            <h2 className="mb-6 font-heading text-4xl font-black text-slate-900 md:text-5xl">
              Why Do Your VTU Internship at <span className="text-blue-500">Softmusk</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-500">
              An internship is only worth it if you come out able to do the job. Here is what you get in Belagavi.
            </p>
          </motion.div>

          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {REASONS.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
                className="flex gap-5 rounded-[10px] border border-slate-100 bg-slate-50 p-6 sm:p-8"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-blue-500/10 text-blue-600">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-500">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={fadeUp}
            className="mt-12 text-center text-slate-500 md:mt-16"
          >
            Diploma student or from a non-VTU college?{" "}
            <Link href="/internships" className="inline-flex items-center gap-1 font-bold text-blue-600 underline-offset-4 hover:underline">
              See all Softmusk internships
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </motion.p>
        </div>
      </section>
    </div>
  );
}
