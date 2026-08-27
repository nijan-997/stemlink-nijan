import type { Metadata } from "next";
import "./creative.css";
import CreativePageShell from "@/components/creative/PageShell";
import CreativeTopBar from "@/components/creative/TopBar";
import CreativeTableOfContents from "@/components/creative/TableOfContents";
import CreativeHeroSection from "@/components/creative/HeroSection";
import {
  RecapSection,
  SubjectSection,
  ScenarioSection,
  FrameworkSection,
  FlowSection,
  BlueprintSection,
  IdeationSection,
  HandoverSection,
  MapSection,
} from "@/components/creative/Sections";
import { BuildSection } from "@/components/creative/BuildSection";
import { TestLabSection } from "@/components/creative/TestLabSection";

export const metadata: Metadata = {
  title: "The Front Desk — Creative Track",
  description:
    "Creative Track session guide. Build a Noor comment-handling automation with n8n, brand docs, and a human gate.",
};

export default function CreativeTrackPage() {
  return (
    <CreativePageShell>
      <div className="ct-shell">
        <CreativeTopBar />
        <CreativeHeroSection />
        <div className="ct-layout">
          <CreativeTableOfContents />
          <main className="ct-paper">
            <RecapSection />
            <SubjectSection />
            <ScenarioSection />
            <FrameworkSection />
            <FlowSection />
            <BlueprintSection />
            <IdeationSection />
            <BuildSection />
            <TestLabSection />
            <HandoverSection />
            <MapSection />
          </main>
        </div>
        <div className="ct-footer">
          STEM Link · AI Foundations Programme · Creatives Track
        </div>
      </div>
    </CreativePageShell>
  );
}
