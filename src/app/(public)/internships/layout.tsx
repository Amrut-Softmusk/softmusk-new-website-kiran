import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, internshipCourses } from "@/lib/schema";
import { INTERNSHIP_FAQS } from "@/lib/faqs";
import { DIPLOMA_TRACKS, INTERNSHIP_DURATION, INTERNSHIP_TRACKS } from "@/lib/programs";

export const metadata = pageMetadata({
  title: "IT Internships in Belagavi for Students",
  description: "Industry internships at Softmusk, Belagavi for degree and diploma students: full stack, cloud, cybersecurity, AI/ML, data science, IIoT, EV and PLC. VTU students apply via VTU Internyet.",
  path: "/internships",
  image: "/slide-intern.jpg",
  keywords: ["internship in Belagavi", "internship in Belgaum", "IT internship Karnataka", "engineering internship", "BCA MCA internship", "software internship with certificate", "full stack internship", "Cloud DevOps internship", "diploma internship", "polytechnic internship Belagavi", "diploma CSE internship", "diploma ECE internship", "PLC internship with stipend", "EV internship", "IIoT internship", "cybersecurity internship", "AIML internship", "data science internship", "VTU internship in Belgaum", "Softmusk VTU internship", "CS VTU internship", "Electronics VTU internship", "Fullstack internship VTU", "Cloud internship VTU Belgaum", "DevOps VTU internship Belgaum"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          internshipCourses(INTERNSHIP_TRACKS, INTERNSHIP_DURATION.iso),
          internshipCourses(DIPLOMA_TRACKS, undefined, { listName: "Softmusk diploma internship tracks", courseSuffix: "Internship for Diploma Students" }),
          breadcrumbs([{ name: "Internships", path: "/internships" }]),
        ]}
      />
      {children}
      <FaqSection
        id="faq"
        faqs={INTERNSHIP_FAQS}
        title="Internship questions"
        intro="Everything students ask before applying to a Softmusk internship."
      />
    </>
  );
}
