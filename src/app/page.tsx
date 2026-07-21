import { Hero } from "@/sections/hero";
import { WhoWeAre } from "@/sections/who-we-are";
import { FeaturedProject } from "@/sections/featured-project";
import { ProjectGallery } from "@/sections/project-gallery";
import { Timeline } from "@/sections/timeline";
import { WhySvg } from "@/sections/why-svg";
import { Team } from "@/sections/team";
import { Testimonials } from "@/sections/testimonials";
import { Contact } from "@/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <FeaturedProject />
      <ProjectGallery />
      <Timeline />
      <WhySvg />
      <Team />
      <Testimonials />
      <Contact />
    </>
  );
}
