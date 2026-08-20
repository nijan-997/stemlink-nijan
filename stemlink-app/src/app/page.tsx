import TopBar from "@/components/TopBar";
import HeroSection from "@/components/HeroSection";
import TableOfContents from "@/components/TableOfContents";
import AnimatedSection from "@/components/AnimatedSection";
import {
  AnatomySection,
  MethodSection,
  CompanySection,
  SolutionSection,
  IdeateSection,
  DocumentsSection,
} from "@/components/Sections";
import { BuildPromptSection } from "@/components/BuildPromptSection";
import { TestingSection } from "@/components/TestingSection";

export default function Home() {
  const shell = { width: "min(1180px, calc(100% - 32px))", margin: "0 auto" };

  return (
    <>
      <TopBar />

      {/* Hero */}
      <div style={shell} className="px-0">
        <AnimatedSection>
          <HeroSection />
        </AnimatedSection>
      </div>

      {/* Main layout */}
      <div style={shell} className="pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-7 items-start">

          {/* Table of Contents */}
          <AnimatedSection delay={80}>
            <TableOfContents />
          </AnimatedSection>

          {/* Sections */}
          <main className="flex flex-col gap-5 min-w-0">
            <AnimatedSection delay={0}>
              <AnatomySection />
            </AnimatedSection>

            <AnimatedSection delay={0}>
              <MethodSection />
            </AnimatedSection>

            <AnimatedSection delay={0}>
              <CompanySection />
            </AnimatedSection>

            <AnimatedSection delay={0}>
              <SolutionSection />
            </AnimatedSection>

            <AnimatedSection delay={0}>
              <IdeateSection />
            </AnimatedSection>

            <AnimatedSection delay={0}>
              <DocumentsSection />
            </AnimatedSection>

            <AnimatedSection delay={0}>
              <BuildPromptSection />
            </AnimatedSection>

            <AnimatedSection delay={0}>
              <TestingSection />
            </AnimatedSection>

            {/* Closing card */}
            <AnimatedSection delay={0}>
              <section
                className="rounded-[22px] p-10 text-center text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--indigo), var(--indigo-dark))",
                }}
              >
                <h2
                  className="font-bold text-2xl"
                  style={{ margin: "0 0 10px" }}
                >
                  Keep the loop human
                </h2>
                <p
                  style={{
                    maxWidth: "680px",
                    color: "rgba(255,255,255,.82)",
                    margin: "0 auto",
                  }}
                >
                  Every decision is drafted, never sent. The agent decides what
                  to propose — a person decides what happens next.
                </p>
              </section>
            </AnimatedSection>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer
        className="text-center pb-12 pt-7"
        style={{ color: "var(--muted)", fontSize: "0.82rem" }}
      >
        Workflow Agents · Business Track Session 5 · Meridian Home Goods Case Study
      </footer>

      {/* SR-only copy status */}
      <div id="copyStatus" className="sr-only" aria-live="polite" />
    </>
  );
}
