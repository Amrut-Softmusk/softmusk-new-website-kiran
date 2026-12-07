import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, internshipCourses } from "@/lib/schema";
import { VTU_FAQS } from "@/lib/faqs";
import { VTU_TRACKS } from "@/lib/programs";

export const metadata = pageMetadata({
  title: "VTU Internship in Belgaum for CS & Electronics Students",
  description: "Softmusk VTU internship in Belgaum (Belagavi) for CS and Electronics students: Full Stack, Cloud & DevOps and IIoT on live projects. Apply through VTU Internyet.",
  path: "/vtu-internship",
  image: "/slide-intern.jpg",
  keywords: [
    "VTU internship in Belgaum",
    "VTU internship in Belagavi",
    "Softmusk VTU internship",
    "CS VTU internship",
    "CSE VTU internship Belgaum",
    "Cs Softmusk VTU",
    "Electronics VTU internship",
    "ECE VTU internship Belgaum",
    "Fullstack internship VTU",
    "Full stack internship VTU Belgaum",
    "Softmusk fullstack VTU",
    "Cloud internship VTU Belgaum",
    "DevOps VTU internship Belgaum",
    "VTU Internyet internship",
    "VTU internship company in Belgaum",
    "offline VTU internship Belagavi",
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          internshipCourses(VTU_TRACKS, undefined, {
            listName: "Softmusk VTU internship domains",
            courseSuffix: "Internship for VTU Students",
            path: "/vtu-internship",
          }),
          breadcrumbs([
            { name: "Internships", path: "/internships" },
            { name: "VTU Internship", path: "/vtu-internship" },
          ]),
        ]}
      />
      {children}
      <FaqSection
        id="faq"
        faqs={VTU_FAQS}
        title="VTU internship questions"
        intro="What VTU students ask before applying for an internship at Softmusk in Belgaum."
      />
    </>
  );
}
