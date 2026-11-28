import type { Metadata } from "next";
import Navbar from "../../components/layout/Navbar";
import FeaturedCampaigns from "../../components/pr/FeaturedCampaigns";
import PortfolioGallery from "../../components/pr/PortfolioGallery";
import PRHero from "../../components/pr/PRHero";
import PRServices from "../../components/pr/PRServices";
import ProjectContact from "../../components/pr/ProjectContact";

export const metadata: Metadata = {
  title: "PR & Media | Cultre Boat",
  description: "Media relations, celebrity sourcing, and creator collaborations by Cultre Boat.",
};

export default function PRPage() {
  return (
    <>
      <Navbar page="pr" />
      <main>
        <PRHero />
        <FeaturedCampaigns />
        <PRServices />
        <PortfolioGallery />
        <ProjectContact />
      </main>
    </>
  );
}
