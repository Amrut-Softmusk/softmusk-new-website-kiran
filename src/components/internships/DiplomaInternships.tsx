"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BatteryCharging,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Factory,
  GraduationCap,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { DIPLOMA_GROUPS, DIPLOMA_TRACKS, diplomaProgram, type DiplomaGroupId } from "@/lib/programs";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type Track = (typeof DIPLOMA_TRACKS)[number];

const ICONS: Record<Track["slug"], LucideIcon> = {
  fullstack: Code2,
  cloud: Cloud,
  cybersecurity: ShieldCheck,
  aiml: BrainCircuit,
  "data-science": BarChart3,
  iiot: Cpu,
  ev: BatteryCharging,
  plc: Factory,
};

const HIGHLIGHTS = [
  { icon: GraduationCap, text: "For polytechnic / diploma students" },
  { icon: Wrench, text: "Hands-on lab and project work" },
  { icon: Users, text: "Mentored by our engineers" },
  { icon: Award, text: "Certificate on completion" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

// Same entrance the rest of the internships page uses.
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: i * 0.1 } }),
};

// Each card reveals when it reaches the viewport, so on phones every card plays as you scroll to it.
const cardV: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: (col: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: col * 0.12, delayChildren: col * 0.12 },
  }),
};

/** Solid brand panel that slides up and off the card to uncover the photo. */
const curtainV: Variants = {
  hidden: { scaleY: 1 },
  visible: { scaleY: 0, transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.1 } },
};

const photoV: Variants = {
  hidden: { scale: 1.3 },
  visible: { scale: 1, transition: { duration: 1.4, ease: EASE, delay: 0.1 } },
};

const iconV: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 18, delay: 0.6 } },
};

const contentV: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.5, staggerChildren: 0.08 } },
};

const lineV: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const chipsV: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const chipV: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
};

/** Grid spans so 5 and 3 cards both fill clean rows at every width. */
const SPANS: Record<DiplomaGroupId, (i: number, n: number) => string> = {
  // 5 cards → lg: [A A B][C D E], md: [A A][B C][D E]
  it: (i) => (i === 0 ? "md:col-span-2" : ""),
  // 3 cards → lg: [A B C], md: [A B][C C]
  electronics: (i, n) => (i === n - 1 ? "md:col-span-2 lg:col-span-1" : ""),
};

/** Column of a card in the desktop grid, so cards in one row come in one after another. */
const COLUMN: Record<DiplomaGroupId, (i: number) => number> = {
  it: (i) => (i === 0 ? 0 : i === 1 ? 1 : (i - 2) % 3),
  electronics: (i) => i % 3,
};

function TrackCard({
  track,
  index,
  column,
  wide,
  className,
}: {
  track: Track;
  index: number;
  column: number;
  wide: boolean;
  className?: string;
}) {
  const Icon = ICONS[track.slug];
  const badge = "badge" in track ? track.badge : undefined;
  const href = `/internship-registration?program=${encodeURIComponent(diplomaProgram(track.title))}`;
  const ref = useRef<HTMLLIElement>(null);

  // Photo moves a little slower than the page for depth.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.li
      ref={ref}
      variants={cardV}
      custom={column}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={cn(
        "group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[10px] border border-slate-800 bg-slate-950 text-white shadow-2xl sm:min-h-[400px]",
        "transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(59,130,246,0.25)]",
        "focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2",
        className
      )}
    >
      <motion.div aria-hidden="true" style={{ y: photoY }} className="absolute inset-x-0 -bottom-[10%] -top-[10%] -z-20">
        <motion.div variants={photoV} className="relative h-full w-full">
          <Image
            src={track.image}
            alt=""
            fill
            sizes={`(min-width: 1024px) ${wide ? "780px" : "390px"}, (min-width: 768px) ${className?.includes("md:col-span-2") ? "100vw" : "50vw"}, 100vw`}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </motion.div>
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/10" />

      <motion.div aria-hidden="true" variants={curtainV} className="pointer-events-none absolute inset-0 z-30 origin-top bg-blue-600" />

      <div className="absolute inset-x-6 top-6 flex items-start justify-between gap-3 sm:inset-x-8 sm:top-8">
        <motion.span
          aria-hidden="true"
          variants={iconV}
          className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/15 bg-white/10 backdrop-blur-md transition-colors duration-300 group-hover:border-blue-500 group-hover:bg-blue-500"
        >
          <Icon className="h-5 w-5" />
        </motion.span>
        {badge ? (
          <motion.span
            variants={iconV}
            className="inline-flex items-center gap-1.5 rounded-[10px] bg-emerald-500 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-white"
          >
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            {badge}
          </motion.span>
        ) : (
          <motion.span aria-hidden="true" variants={iconV} className="font-heading text-sm font-black text-white/40">
            {String(index + 1).padStart(2, "0")}
          </motion.span>
        )}
      </div>

      <motion.div variants={contentV} className="p-6 sm:p-8">
        <motion.h4 variants={lineV} className={cn("font-heading font-black leading-tight", wide ? "text-2xl sm:text-3xl" : "text-2xl")}>
          {track.title}
        </motion.h4>
        <motion.p variants={lineV} className={cn("mt-3 text-sm leading-relaxed text-slate-400 sm:text-base", wide && "max-w-xl")}>
          {track.description}
        </motion.p>

        <motion.ul variants={chipsV} aria-label={`${track.title} skills`} className="mt-5 flex flex-wrap gap-2">
          {track.skills.map((s) => (
            <motion.li
              key={s}
              variants={chipV}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200"
            >
              {s}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div variants={lineV}>
          {/* The link covers the whole card so any tap opens the form for this domain. */}
          <Link
            href={href}
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-400 outline-none transition-colors after:absolute after:inset-0 after:z-20 after:content-[''] group-hover:text-blue-300"
          >
            Apply for this domain
            <span className="sr-only">: {track.title} (diploma)</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>
    </motion.li>
  );
}

function GroupHeader({ index, label, short, count }: { index: number; label: string; short: string; count: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      className="mb-8 flex items-center gap-4"
    >
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scale: 0 },
          visible: { scale: 1, transition: { type: "spring", stiffness: 300, damping: 15 } },
        }}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-blue-500 text-sm font-black text-white shadow-[0_4px_15px_rgba(59,130,246,0.3)]"
      >
        {index + 1}
      </motion.span>
      <motion.div variants={fadeUp} className="min-w-0">
        <h3 className="text-2xl font-bold text-slate-900">{label}</h3>
        <p className="text-sm font-medium text-slate-500">
          {short} · {count} domains
        </p>
      </motion.div>
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          visible: { scaleX: 1, transition: { duration: 1, ease: EASE, delay: 0.2 } },
        }}
        className="ml-2 hidden h-px flex-1 origin-left bg-slate-200 sm:block"
      />
    </motion.div>
  );
}

export function DiplomaInternships() {
  return (
    <section
      id="diploma-internships"
      aria-labelledby="diploma-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white px-4 py-20 sm:px-6 md:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center md:mb-20"
        >
          <motion.span
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-[10px] border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.25em] text-blue-600"
          >
            <GraduationCap aria-hidden="true" className="h-4 w-4" />
            Diploma Internships
          </motion.span>

          <h2 id="diploma-heading" className="mb-6 font-heading text-4xl font-black text-slate-900 md:text-5xl">
            <span className="sr-only">Built for Diploma Students</span>
            <span aria-hidden="true">
              {["Built", "for", "Diploma", "Students"].map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span
                    className={cn("inline-block", i >= 2 && "text-blue-500")}
                    variants={{
                      hidden: { y: "110%" },
                      visible: { y: "0%", transition: { duration: 0.7, ease: EASE, delay: 0.1 + i * 0.08 } },
                    }}
                  >
                    {w}
                  </motion.span>
                  {i < 3 && " "}
                </span>
              ))}
            </span>
          </h2>

          <motion.p variants={fadeUp} custom={4} className="mx-auto max-w-2xl text-lg text-slate-500">
            Studying Computer Science, IT, Electronics or Electrical at a polytechnic? Pick a domain, learn on real tools with an
            engineer beside you, and finish with a working project and a certificate.
          </motion.p>

          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {HIGHLIGHTS.map(({ icon: Icon, text }, i) => (
              <motion.li
                key={text}
                variants={fadeUp}
                custom={5 + i}
                className="inline-flex items-center gap-2 rounded-[10px] border border-slate-100 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-blue-500" />
                {text}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <div className="space-y-16 md:space-y-24">
          {DIPLOMA_GROUPS.map((group, gi) => {
            const tracks = DIPLOMA_TRACKS.filter((t) => t.group === group.id);
            return (
              <div key={group.id}>
                <GroupHeader index={gi} label={group.label} short={group.short} count={tracks.length} />
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {tracks.map((t, i) => (
                    <TrackCard
                      key={t.slug}
                      track={t}
                      index={i}
                      column={COLUMN[group.id](i)}
                      wide={group.id === "it" && i === 0}
                      className={SPANS[group.id](i, tracks.length)}
                    />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Help strip, styled like the "Softmusk Production" card above */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="mt-16 rounded-[10px] border border-blue-100 bg-blue-50 p-6 sm:p-8 md:mt-24 md:flex md:items-center md:justify-between md:gap-8"
        >
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Not sure which domain fits your branch?</h3>
            <p className="mt-2 max-w-xl text-slate-500">
              Message us your branch and year. We&apos;ll suggest the right domain and share the next batch dates.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-0 md:shrink-0">
            <Link
              href={`/internship-registration?program=${encodeURIComponent(diplomaProgram("Not sure yet"))}`}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-[10px] bg-blue-600 px-6 py-3.5 font-bold text-white transition-[scale,box-shadow] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Apply as a diploma student
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald-500" />
              Ask on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
